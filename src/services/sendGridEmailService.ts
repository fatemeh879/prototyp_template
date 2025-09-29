import type { EmailData, EmailResponse } from '@/types/email';
import { sendGridConfig, validateSendGridConfig } from '@/config/sendgrid';

/**
 * SendGrid Email Service
 * Handles email sending via SendGrid API with SMTP fallback
 */
export class SendGridEmailService {
  private apiUrl = 'https://api.sendgrid.com/v3/mail/send';

  constructor() {
    // Validate configuration on initialization
    if (!validateSendGridConfig()) {
      console.warn('SendGrid service initialized with invalid configuration');
    } else {
      console.log('✅ SendGrid email service initialized successfully');
      console.log(`📧 From email: ${sendGridConfig.fromEmail}`);
      console.log(`🔑 API key: ${sendGridConfig.apiKey.substring(0, 20)}...`);
    }
  }

  /**
   * Check if SendGrid is configured
   */
  isConfigured(): boolean {
    return sendGridConfig.isConfigured && validateSendGridConfig();
  }

  /**
   * Send email via SendGrid API
   */
  async sendEmail(emailData: EmailData): Promise<EmailResponse> {
    if (!this.isConfigured()) {
      return {
        success: false,
        error:
          'SendGrid not configured. Please check your SendGrid API key and from email settings.',
      };
    }

    try {
      // Prepare SendGrid email payload
      const sendGridPayload = {
        personalizations: [
          {
            to: emailData.to.map(email => ({ email })),
            ...(emailData.cc?.length && {
              cc: emailData.cc.map(email => ({ email })),
            }),
            ...(emailData.bcc?.length && {
              bcc: emailData.bcc.map(email => ({ email })),
            }),
            subject: emailData.subject,
          },
        ],
        from: {
          email: sendGridConfig.fromEmail,
          name: 'CRM System', // You can customize this
        },
        content: [
          {
            type: emailData.isHtml ? 'text/html' : 'text/plain',
            value: emailData.body,
          },
        ],
        ...(emailData.priority &&
          emailData.priority !== 'normal' && {
            headers: {
              'X-Priority': emailData.priority === 'high' ? '1' : '5',
            },
          }),
        // Optional: Add tracking
        tracking_settings: {
          click_tracking: {
            enable: true,
          },
          open_tracking: {
            enable: true,
          },
        },
      };

      const response = await fetch(this.apiUrl, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${sendGridConfig.apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(sendGridPayload),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(
          errorData.errors?.[0]?.message || `HTTP ${response.status}: ${response.statusText}`
        );
      }

      // SendGrid returns 202 for successful sends
      return {
        success: true,
        messageId: response.headers.get('X-Message-Id') || undefined,
      };
    } catch (error) {
      console.error('SendGrid email sending error:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to send email via SendGrid',
      };
    }
  }

  /**
   * Validate email addresses (same as other services)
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

  /**
   * Get sending statistics (if needed)
   */
  async getStats(): Promise<{ sent: number; delivered: number; bounced: number } | null> {
    if (!this.isConfigured()) {
      return null;
    }

    try {
      const response = await fetch('https://api.sendgrid.com/v3/stats', {
        headers: {
          Authorization: `Bearer ${sendGridConfig.apiKey}`,
        },
      });

      if (response.ok) {
        const stats = await response.json();
        // Process stats as needed
        return {
          sent: stats[0]?.stats?.[0]?.metrics?.requests || 0,
          delivered: stats[0]?.stats?.[0]?.metrics?.delivered || 0,
          bounced: stats[0]?.stats?.[0]?.metrics?.bounces || 0,
        };
      }
    } catch (error) {
      console.warn('Failed to fetch SendGrid stats:', error);
    }

    return null;
  }
}

// Export singleton instance
export const sendGridEmailService = new SendGridEmailService();
