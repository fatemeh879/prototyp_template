import type { EmailTemplate, TemplateVariable } from '@/types/email';
import type { Customer, Project, Task } from '@/types/domain/entities';
import emailTemplatesData from '@/data/emailTemplates.json';

/**
 * Email Template Service
 * Handles email template loading, variable substitution, and template management
 */
export class EmailTemplateService {
  private templates: EmailTemplate[] = emailTemplatesData as EmailTemplate[];

  /**
   * Get all available email templates
   */
  getTemplates(): EmailTemplate[] {
    return this.templates;
  }

  /**
   * Get templates by category
   */
  getTemplatesByCategory(category: EmailTemplate['category']): EmailTemplate[] {
    return this.templates.filter(template => template.category === category);
  }

  /**
   * Get template by ID
   */
  getTemplate(id: string): EmailTemplate | null {
    return this.templates.find(template => template.id === id) || null;
  }

  /**
   * Get template suggestions based on task type
   */
  getTemplatesByTaskType(taskType: string): EmailTemplate[] {
    const taskTypeMapping: Record<string, EmailTemplate['category'][]> = {
      email: ['followup', 'general'],
      call: ['followup', 'meeting'],
      meeting: ['meeting', 'followup'],
      task: ['update', 'followup'],
      note: ['update', 'general'],
    };

    const categories = taskTypeMapping[taskType] || ['general'];
    return this.templates.filter(template => categories.includes(template.category));
  }

  /**
   * Generate template variables from task, project, and customer data
   */
  generateVariables(task: Task, project?: Project, customer?: Customer): Record<string, string> {
    const now = new Date();
    const variables: Record<string, string> = {
      // Task variables
      taskName: task.taskName || '',
      taskDescription: task.description || '',
      taskType: task.taskType || '',
      taskStatus: task.status || '',
      taskPriority: task.priority || '',
      dueDate: task.dueDate ? new Date(task.dueDate).toLocaleDateString() : '',

      // Project variables
      projectName: project?.projectName || '',
      projectStatus: project?.status || '',
      projectDescription: project?.description || '',

      // Customer variables
      customerName: customer?.customerName || task.assignee?.name || '',
      customerEmail: customer?.email || '',
      customerCompany: customer?.companyName || '',

      // Sender variables (these would typically come from user session)
      senderName: 'Your Name', // TODO: Get from user session
      senderTitle: 'Your Title', // TODO: Get from user session
      companyName: 'Your Company', // TODO: Get from app config

      // Date variables
      currentDate: now.toLocaleDateString(),
      currentTime: now.toLocaleTimeString(),

      // Meeting variables (defaults)
      meetingDate: now.toLocaleDateString(),
      meetingTime: '10:00 AM',
      meetingDuration: '1 hour',
      meetingLocation: 'TBD',

      // Placeholder variables
      completedTasks: 'List of completed tasks',
      upcomingTasks: 'List of upcoming tasks',
      actionItems: 'Action items from discussion',
      nextSteps: 'Next steps to be taken',
      deliverables: 'Project deliverables',
      subject: 'Subject of inquiry',
      messageBody: 'Main message content',
    };

    return variables;
  }

  /**
   * Apply variable substitution to template content
   */
  applyVariables(content: string, variables: Record<string, string>): string {
    let result = content;

    // Replace all {{variable}} placeholders
    Object.entries(variables).forEach(([key, value]) => {
      const regex = new RegExp(`{{${key}}}`, 'g');
      result = result.replace(regex, value || `[${key}]`);
    });

    // Handle any remaining unreplaced variables
    result = result.replace(/{{(\w+)}}/g, '[$1]');

    return result;
  }

  /**
   * Generate email content from template
   */
  generateEmailFromTemplate(
    templateId: string,
    task: Task,
    project?: Project,
    customer?: Customer,
    customVariables?: Record<string, string>
  ): { subject: string; body: string } | null {
    const template = this.getTemplate(templateId);
    if (!template) {
      return null;
    }

    const variables = {
      ...this.generateVariables(task, project, customer),
      ...customVariables,
    };

    return {
      subject: this.applyVariables(template.subject, variables),
      body: this.applyVariables(template.body, variables),
    };
  }

  /**
   * Get available variables for a template
   */
  getTemplateVariables(templateId: string): TemplateVariable[] {
    const template = this.getTemplate(templateId);
    if (!template) {
      return [];
    }

    const variableDescriptions: Record<string, string> = {
      taskName: 'Name of the task',
      taskDescription: 'Description of the task',
      taskType: 'Type of task (email, call, meeting, etc.)',
      taskStatus: 'Current status of the task',
      taskPriority: 'Priority level of the task',
      dueDate: 'Due date of the task',
      projectName: 'Name of the project',
      projectStatus: 'Current status of the project',
      projectDescription: 'Description of the project',
      customerName: 'Name of the customer',
      customerEmail: 'Email address of the customer',
      customerCompany: 'Company name of the customer',
      senderName: 'Name of the sender',
      senderTitle: 'Title of the sender',
      companyName: 'Name of your company',
      currentDate: 'Current date',
      currentTime: 'Current time',
      meetingDate: 'Proposed meeting date',
      meetingTime: 'Proposed meeting time',
      meetingDuration: 'Duration of the meeting',
      meetingLocation: 'Location of the meeting',
      completedTasks: 'List of completed tasks',
      upcomingTasks: 'List of upcoming tasks',
      actionItems: 'Action items from discussion',
      nextSteps: 'Next steps to be taken',
      deliverables: 'Project deliverables',
      subject: 'Subject of the inquiry',
      messageBody: 'Main message content',
    };

    return template.variables.map(variable => ({
      key: variable,
      value: '',
      description: variableDescriptions[variable] || `Variable: ${variable}`,
    }));
  }
}

// Export singleton instance
export const emailTemplateService = new EmailTemplateService();
