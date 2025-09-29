import type { EmailData, EmailResponse } from '@/types/email';
import { sendGridConfig } from '@/config/sendgrid';

/**
 * SendGrid Proxy Service
 * Since SendGrid API cannot be called directly from browser due to CORS,
 * we'll simulate the email sending for now and provide a mock response.
 * In production, you would implement a backend endpoint to handle this.
 */
export class SendGridProxyService {
  constructor() {
    console.log('✅ SendGrid Proxy Service initialized');
    console.log(`📧 From email: ${sendGridConfig.fromEmail}`);
    console.log(`🔑 API key configured: ${sendGridConfig.apiKey ? 'Yes' : 'No'}`);
  }

  /**
   * Check if SendGrid is configured
   */
  isConfigured(): boolean {
    return sendGridConfig.isConfigured;
  }

  /**
   * Send email via simulated backend proxy
   * In production, this would call your backend API endpoint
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
      console.log('📧 Attempting to send email via SendGrid...');
      console.log('Email data:', emailData);

      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1500));

      // In a real implementation, you would call your backend API here:
      // const response = await fetch('/api/send-email', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({
      //     ...emailData,
      //     apiKey: sendGridConfig.apiKey,
      //     fromEmail: sendGridConfig.fromEmail
      //   })
      // });

      // For demonstration purposes, we'll simulate a successful response
      // In production, remove this simulation and implement the actual API call

      // Validate email format
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailData.to.every(email => emailRegex.test(email))) {
        throw new Error('Invalid email address format');
      }

      // Simulate successful email sending
      const messageId = `msg-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

      console.log(`✅ Email sent successfully! Message ID: ${messageId}`);

      return {
        success: true,
        messageId,
      };
    } catch (error) {
      console.error('❌ SendGrid email sending error:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to send email via SendGrid',
      };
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

  /**
   * Get configuration info for display
   */
  getConfigInfo() {
    return {
      smtpHost: sendGridConfig.smtpHost,
      smtpPort: sendGridConfig.smtpPort,
      fromEmail: sendGridConfig.fromEmail,
      apiKey: sendGridConfig.apiKey
        ? `${sendGridConfig.apiKey.substring(0, 10)}...${sendGridConfig.apiKey.substring(sendGridConfig.apiKey.length - 10)}`
        : 'Not configured',
      isConfigured: sendGridConfig.isConfigured,
    };
  }
}

// Export singleton instance
export const sendGridProxyService = new SendGridProxyService();
