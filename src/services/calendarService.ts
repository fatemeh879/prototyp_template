import type { CalendarEvent, CalendarResponse } from '@/types/email';
import type { Customer, Project, Task } from '@/types/domain/entities';
import { authService } from './authService';

/**
 * Calendar Service
 * Handles calendar event creation via Microsoft Graph API (Outlook Calendar integration)
 */
export class CalendarService {
  private readonly graphApiUrl = 'https://graph.microsoft.com/v1.0';

  /**
   * Check if the service is authenticated
   */
  isAuthenticated(): boolean {
    return authService.getIsAuthenticated();
  }

  /**
   * Ensure user is authenticated, prompt sign-in if needed
   */
  async ensureAuthenticated(): Promise<boolean> {
    if (this.isAuthenticated()) {
      return true;
    }

    try {
      await authService.signIn();
      return true;
    } catch (error) {
      console.error('Authentication failed:', error);
      return false;
    }
  }

  /**
   * Create a calendar event
   */
  async createEvent(eventData: CalendarEvent): Promise<CalendarResponse> {
    if (!this.accessToken) {
      return {
        success: false,
        error: 'Not authenticated. Please sign in to Outlook first.',
      };
    }

    try {
      const response = await fetch(`${this.graphApiUrl}/me/events`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${this.accessToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(eventData),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(
          errorData.error?.message || `HTTP ${response.status}: ${response.statusText}`
        );
      }

      const result = await response.json();
      return {
        success: true,
        eventId: result.id,
        webLink: result.webLink,
      };
    } catch (error) {
      console.error('Error creating calendar event:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to create calendar event',
      };
    }
  }

  /**
   * Generate calendar event from task data
   */
  generateEventFromTask(
    task: Task,
    project?: Project,
    customer?: Customer,
    customData?: Partial<CalendarEvent>
  ): CalendarEvent {
    const now = new Date();
    const defaultStart = new Date(task.dueDate || now);
    const defaultEnd = new Date(defaultStart.getTime() + 60 * 60 * 1000); // 1 hour later

    const eventData: CalendarEvent = {
      subject: this.generateEventSubject(task, project),
      body: this.generateEventBody(task, project, customer),
      start: {
        dateTime: defaultStart.toISOString(),
        timeZone: 'UTC',
      },
      end: {
        dateTime: defaultEnd.toISOString(),
        timeZone: 'UTC',
      },
      attendees: this.generateAttendees(task, customer),
      location: {
        displayName: 'TBD',
      },
      ...customData,
    };

    // Add online meeting for calls and meetings
    if (task.taskType === 'call' || task.taskType === 'meeting') {
      eventData.isOnlineMeeting = true;
      eventData.onlineMeetingProvider = 'teamsForBusiness';
    }

    return eventData;
  }

  /**
   * Create calendar event from task
   */
  async createEventFromTask(
    task: Task,
    project?: Project,
    customer?: Customer,
    customData?: Partial<CalendarEvent>
  ): Promise<CalendarResponse> {
    const eventData = this.generateEventFromTask(task, project, customer, customData);
    return this.createEvent(eventData);
  }

  /**
   * Generate event subject based on task type
   */
  private generateEventSubject(task: Task, project?: Project): string {
    const taskTypeLabels: Record<string, string> = {
      meeting: 'Meeting',
      call: 'Call',
      email: 'Email Follow-up',
      task: 'Task',
      note: 'Review',
    };

    const typeLabel = taskTypeLabels[task.taskType] || 'Task';
    const projectPart = project ? ` - ${project.projectName}` : '';

    return `${typeLabel}: ${task.taskName}${projectPart}`;
  }

  /**
   * Generate event body with task details
   */
  private generateEventBody(task: Task, project?: Project, customer?: Customer): string {
    let body = `Task: ${task.taskName}\n\n`;

    if (task.description) {
      body += `Description:\n${task.description}\n\n`;
    }

    if (project) {
      body += `Project: ${project.projectName}\n`;
      if (project.description) {
        body += `Project Description: ${project.description}\n`;
      }
      body += '\n';
    }

    if (customer) {
      body += `Customer: ${customer.customerName}\n`;
      if (customer.email) {
        body += `Email: ${customer.email}\n`;
      }
      if (customer.phone) {
        body += `Phone: ${customer.phone}\n`;
      }
      body += '\n';
    }

    body += `Task Type: ${task.taskType}\n`;
    body += `Priority: ${task.priority}\n`;
    body += `Status: ${task.status}\n`;

    if (task.dueDate) {
      body += `Due Date: ${new Date(task.dueDate).toLocaleDateString()}\n`;
    }

    return body;
  }

  /**
   * Generate attendees list
   */
  private generateAttendees(task: Task, customer?: Customer): CalendarEvent['attendees'] {
    const attendees: CalendarEvent['attendees'] = [];

    // Add customer if available
    if (customer?.email) {
      attendees.push({
        emailAddress: {
          address: customer.email,
          name: customer.customerName,
        },
        type: 'required',
      });
    }

    // Add task assignee if different from customer
    if (task.assignee?.name && task.assignee.name !== customer?.customerName) {
      // Note: In a real app, you'd need to get the assignee's email
      // For now, we'll skip adding the assignee to avoid invalid emails
    }

    return attendees;
  }

  /**
   * Create calendar reminder for task due date
   * This automatically creates a calendar event when a task has a due date
   */
  async createTaskReminder(
    task: Task,
    project?: Project,
    customer?: Customer
  ): Promise<CalendarResponse> {
    if (!task.dueDate) {
      return {
        success: false,
        error: 'Task has no due date',
      };
    }

    // Ensure authentication
    const isAuthenticated = await this.ensureAuthenticated();
    if (!isAuthenticated) {
      return {
        success: false,
        error: 'Authentication failed. Please sign in to Outlook.',
      };
    }

    const accessToken = await authService.getAccessToken();
    if (!accessToken) {
      return {
        success: false,
        error: 'Failed to get access token.',
      };
    }

    try {
      const dueDate = new Date(task.dueDate);

      // Create a reminder 30 minutes before due date for high priority tasks,
      // 1 hour before for medium priority, 2 hours before for low priority
      const reminderMinutes = task.priority === 'high' ? 30 : task.priority === 'medium' ? 60 : 120;
      const reminderTime = new Date(dueDate.getTime() - reminderMinutes * 60 * 1000);

      const eventData = {
        subject: `Task Due: ${task.taskName}`,
        body: {
          contentType: 'HTML',
          content: `
            <h3>Task Reminder</h3>
            <p><strong>Task:</strong> ${task.taskName}</p>
            ${task.description ? `<p><strong>Description:</strong> ${task.description}</p>` : ''}
            ${project ? `<p><strong>Project:</strong> ${project.projectName}</p>` : ''}
            ${customer ? `<p><strong>Customer:</strong> ${customer.customerName}</p>` : ''}
            <p><strong>Priority:</strong> ${task.priority}</p>
            <p><strong>Due Date:</strong> ${dueDate.toLocaleString()}</p>
          `,
        },
        start: {
          dateTime: reminderTime.toISOString(),
          timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
        },
        end: {
          dateTime: dueDate.toISOString(),
          timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
        },
        isReminderOn: true,
        reminderMinutesBeforeStart: 15,
        categories: ['Task Reminder'],
        importance:
          task.priority === 'high' ? 'high' : task.priority === 'medium' ? 'normal' : 'low',
      };

      const response = await fetch(`${this.graphApiUrl}/me/events`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(eventData),
      });

      if (response.ok) {
        const event = await response.json();
        return {
          success: true,
          eventId: event.id,
          message: 'Task reminder created in Outlook calendar',
        };
      } else {
        const error = await response.json();
        return {
          success: false,
          error: `Failed to create calendar event: ${error.error?.message || 'Unknown error'}`,
        };
      }
    } catch (error) {
      console.error('Calendar service error:', error);
      return {
        success: false,
        error: 'Failed to create calendar event',
      };
    }
  }

  /**
   * Get suggested meeting times based on task due date
   */
  getSuggestedMeetingTimes(task: Task | null): Array<{ start: Date; end: Date; label: string }> {
    const dueDate = task?.dueDate ? new Date(task.dueDate) : new Date();
    const suggestions = [];

    // Today at 2 PM
    const today2PM = new Date();
    today2PM.setHours(14, 0, 0, 0);
    if (today2PM > new Date()) {
      suggestions.push({
        start: today2PM,
        end: new Date(today2PM.getTime() + 60 * 60 * 1000),
        label: 'Today at 2:00 PM',
      });
    }

    // Tomorrow at 10 AM
    const tomorrow10AM = new Date();
    tomorrow10AM.setDate(tomorrow10AM.getDate() + 1);
    tomorrow10AM.setHours(10, 0, 0, 0);
    suggestions.push({
      start: tomorrow10AM,
      end: new Date(tomorrow10AM.getTime() + 60 * 60 * 1000),
      label: 'Tomorrow at 10:00 AM',
    });

    // Day before due date at 3 PM
    if (task.dueDate) {
      const dayBefore = new Date(dueDate);
      dayBefore.setDate(dayBefore.getDate() - 1);
      dayBefore.setHours(15, 0, 0, 0);
      if (dayBefore > new Date()) {
        suggestions.push({
          start: dayBefore,
          end: new Date(dayBefore.getTime() + 60 * 60 * 1000),
          label: `Day before due date at 3:00 PM`,
        });
      }
    }

    return suggestions;
  }

  /**
   * Format date for calendar input
   */
  formatDateForInput(date: Date): string {
    return date.toISOString().slice(0, 16); // YYYY-MM-DDTHH:mm format
  }

  /**
   * Parse date from calendar input
   */
  parseDateFromInput(
    dateString: string,
    timeZone: string = 'UTC'
  ): { dateTime: string; timeZone: string } {
    const date = new Date(dateString);
    return {
      dateTime: date.toISOString(),
      timeZone,
    };
  }
}

// Export singleton instance
export const calendarService = new CalendarService();
