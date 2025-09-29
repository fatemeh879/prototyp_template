import type { EmailData, EmailResponse } from '@/types/email';
import { authService } from './authService';

/**
 * Email Service
 * Handles email sending via Microsoft Graph API (Outlook integration)
 */
export class EmailService {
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
   * Send email via Microsoft Graph API
   */
  async sendEmail(emailData: EmailData): Promise<EmailResponse> {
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
      const message = {
        subject: emailData.subject,
        body: {
          contentType: emailData.isHtml ? 'HTML' : 'Text',
          content: emailData.body,
        },
        toRecipients: emailData.to.map(email => ({
          emailAddress: {
            address: email,
          },
        })),
        ccRecipients:
          emailData.cc?.map(email => ({
            emailAddress: {
              address: email,
            },
          })) || [],
        bccRecipients:
          emailData.bcc?.map(email => ({
            emailAddress: {
              address: email,
            },
          })) || [],
        importance: emailData.priority || 'normal',
        attachments:
          emailData.attachments?.map(attachment => ({
            '@odata.type': '#microsoft.graph.fileAttachment',
            name: attachment.name,
            contentType: attachment.contentType,
            contentBytes: attachment.contentBytes,
          })) || [],
      };

      const response = await fetch(`${this.graphApiUrl}/me/sendMail`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message,
          saveToSentItems: true,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(
          errorData.error?.message || `HTTP ${response.status}: ${response.statusText}`
        );
      }

      return {
        success: true,
        messageId: response.headers.get('Location') || undefined,
      };
    } catch (error) {
      console.error('Error sending email:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to send email',
      };
    }
  }

  /**
   * Send email with draft creation (for review before sending)
   */
  async createDraft(emailData: EmailData): Promise<EmailResponse> {
    if (!this.accessToken) {
      return {
        success: false,
        error: 'Not authenticated. Please sign in to Outlook first.',
      };
    }

    try {
      const message = {
        subject: emailData.subject,
        body: {
          contentType: emailData.isHtml ? 'HTML' : 'Text',
          content: emailData.body,
        },
        toRecipients: emailData.to.map(email => ({
          emailAddress: {
            address: email,
          },
        })),
        ccRecipients:
          emailData.cc?.map(email => ({
            emailAddress: {
              address: email,
            },
          })) || [],
        bccRecipients:
          emailData.bcc?.map(email => ({
            emailAddress: {
              address: email,
            },
          })) || [],
        importance: emailData.priority || 'normal',
      };

      const response = await fetch(`${this.graphApiUrl}/me/messages`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(message),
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
        messageId: result.id,
      };
    } catch (error) {
      console.error('Error creating draft:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to create draft',
      };
    }
  }

  /**
   * Get user's email address
   */
  async getUserEmail(): Promise<string | null> {
    if (!this.accessToken) {
      return null;
    }

    try {
      const response = await fetch(`${this.graphApiUrl}/me`, {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      const user = await response.json();
      return user.mail || user.userPrincipalName || null;
    } catch (error) {
      console.error('Error getting user email:', error);
      return null;
    }
  }

  /**
   * Validate email addresses
   */
  validateEmailAddresses(emails: string[]): { valid: string[]; invalid: string[] } {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const valid: string[] = [];
    const invalid: string[] = [];

    emails.forEach(email => {
      const trimmedEmail = email.trim();
      if (emailRegex.test(trimmedEmail)) {
        valid.push(trimmedEmail);
      } else {
        invalid.push(trimmedEmail);
      }
    });

    return { valid, invalid };
  }
}

// Export singleton instance
export const emailService = new EmailService();
