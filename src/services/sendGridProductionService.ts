import type { EmailData, EmailResponse } from '@/types/email';

/**
 * SendGrid Production Service
 * Calls backend API to send real emails via SendGrid
 */
export class SendGridProductionService {
  private backendUrl = 'http://localhost:3002'; // Simple email server URL (simple-email-server.cjs)

  constructor() {
    console.log('✅ SendGrid Production Service initialized');
    console.log(`🔗 Backend URL: ${this.backendUrl}`);
  }

  /**
   * Check if backend is available
   */
  async isBackendAvailable(): Promise<boolean> {
    try {
      const response = await fetch(`${this.backendUrl}/health`);
      return response.ok;
    } catch (error) {
      return false;
    }
  }

  /**
   * Send email via backend API (REAL EMAIL SENDING)
   */
  async sendEmail(emailData: EmailData): Promise<EmailResponse> {
    try {
      console.log('📧 Sending REAL email via backend...', emailData);

      // Check if backend is available
      const backendAvailable = await this.isBackendAvailable();
      if (!backendAvailable) {
        throw new Error('Backend server not available. Please start the email backend server.');
      }

      const response = await fetch(`${this.backendUrl}/api/send-email`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(emailData),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || `HTTP ${response.status}: ${response.statusText}`);
      }

      const result = await response.json();

      console.log('✅ REAL email sent successfully!', result);

      return {
        success: true,
        messageId: result.messageId,
      };
    } catch (error) {
      console.error('❌ Real email sending failed:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to send real email',
      };
    }
  }

  /**
   * Get service status
   */
  async getStatus(): Promise<{ available: boolean; message: string }> {
    const available = await this.isBackendAvailable();
    return {
      available,
      message: available
        ? 'Backend server is running and ready to send emails'
        : 'Backend server is not available. Start with: npm run start-email-backend',
    };
  }
}

// Export singleton instance
export const sendGridProductionService = new SendGridProductionService();
