/**
 * Email-related types and interfaces
 */

export interface EmailTemplate {
  id: string;
  name: string;
  subject: string;
  body: string;
  variables: string[];
  category: 'followup' | 'meeting' | 'update' | 'general';
}

export interface EmailData {
  to: string[];
  cc?: string[];
  bcc?: string[];
  subject: string;
  body: string;
  attachments?: EmailAttachment[];
  priority?: 'low' | 'normal' | 'high';
  isHtml?: boolean;
}

export interface EmailAttachment {
  name: string;
  contentType: string;
  contentBytes: string;
}

export interface EmailResponse {
  success: boolean;
  messageId?: string;
  error?: string;
}

export interface CalendarEvent {
  subject: string;
  body: string;
  start: {
    dateTime: string;
    timeZone: string;
  };
  end: {
    dateTime: string;
    timeZone: string;
  };
  attendees: Array<{
    emailAddress: {
      address: string;
      name?: string;
    };
    type: 'required' | 'optional';
  }>;
  location?: {
    displayName: string;
  };
  isOnlineMeeting?: boolean;
  onlineMeetingProvider?: 'teamsForBusiness';
}

export interface CalendarResponse {
  success: boolean;
  eventId?: string;
  webLink?: string;
  error?: string;
}

export interface TemplateVariable {
  key: string;
  value: string;
  description: string;
}
