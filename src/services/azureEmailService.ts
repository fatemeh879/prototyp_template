import type { EmailData, EmailResponse } from '@/types/email';

/**
 * Azure Communication Services Email Service
 * Handles email sending via Azure Communication Services
 */
export class AzureEmailService {
  private connectionString: string;
  private endpoint: string;
  private accessKey: string;
  private apiVersion = '2023-03-31';

  constructor() {
    // Get connection string from environment variables
    this.connectionString = import.meta.env.VITE_AZURE_COMMUNICATION_CONNECTION_STRING || '';

    // Parse connection string
    this.parseConnectionString();
  }

  private parseConnectionString(): void {
    if (!this.connectionString) {
      console.warn('Azure Communication Services connection string not found');
      return;
    }

    // Extract endpoint and access key from connection string
    const endpointMatch = this.connectionString.match(/endpoint=([^;]+)/);
    const accessKeyMatch = this.connectionString.match(/accesskey=([^;]+)/);

    this.endpoint = endpointMatch ? endpointMatch[1] : '';
    this.accessKey = accessKeyMatch ? accessKeyMatch[1] : '';
  }

  /**
   * Check if Azure Communication Services is configured
   */
  isConfigured(): boolean {
    return !!(this.connectionString && this.endpoint && this.accessKey);
  }

  /**
   * Generate HMAC authentication header for Azure Communication Services
   */
  private async generateAuthHeader(method: string, url: string, body: string): Promise<string> {
    const uri = new URL(url);
    const dateHeader = new Date().toUTCString();
    const contentHash = await this.computeHash(body);

    const stringToSign = [
      method.toUpperCase(),
      uri.pathname + uri.search,
      dateHeader,
      uri.host,
      contentHash,
    ].join('\n');

    const signature = await this.computeSignature(stringToSign, this.accessKey);

    return `HMAC-SHA256 SignedHeaders=date;host;x-ms-content-sha256&Signature=${signature}`;
  }

  private async computeHash(content: string): Promise<string> {
    const encoder = new TextEncoder();
    const data = encoder.encode(content);
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    return btoa(String.fromCharCode(...new Uint8Array(hashBuffer)));
  }

  private async computeSignature(stringToSign: string, key: string): Promise<string> {
    const encoder = new TextEncoder();
    const keyData = encoder.encode(atob(key));
    const stringData = encoder.encode(stringToSign);

    const cryptoKey = await crypto.subtle.importKey(
      'raw',
      keyData,
      { name: 'HMAC', hash: 'SHA-256' },
      false,
      ['sign']
    );

    const signature = await crypto.subtle.sign('HMAC', cryptoKey, stringData);
    return btoa(String.fromCharCode(...new Uint8Array(signature)));
  }

  /**
   * Send email via Azure Communication Services
   */
  async sendEmail(emailData: EmailData): Promise<EmailResponse> {
    if (!this.isConfigured()) {
      return {
        success: false,
        error:
          'Azure Communication Services not configured. Please set VITE_AZURE_COMMUNICATION_CONNECTION_STRING environment variable.',
      };
    }

    try {
      // Get sender address from environment or use default
      const senderAddress =
        import.meta.env.VITE_AZURE_EMAIL_SENDER || 'noreply@your-domain.azurecomm.net';

      const emailPayload = {
        senderAddress,
        content: {
          subject: emailData.subject,
          html: emailData.body,
          ...(emailData.isHtml ? {} : { plainText: emailData.body }),
        },
        recipients: {
          to: emailData.to.map(email => ({ address: email })),
          ...(emailData.cc?.length && { cc: emailData.cc.map(email => ({ address: email })) }),
          ...(emailData.bcc?.length && { bcc: emailData.bcc.map(email => ({ address: email })) }),
        },
        ...(emailData.priority &&
          emailData.priority !== 'normal' && {
            importance: emailData.priority === 'high' ? 'high' : 'low',
          }),
      };

      const url = `${this.endpoint}/emails:send?api-version=${this.apiVersion}`;
      const body = JSON.stringify(emailPayload);
      const dateHeader = new Date().toUTCString();
      const contentHash = await this.computeHash(body);

      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Date: dateHeader,
          'x-ms-content-sha256': contentHash,
          Authorization: await this.generateAuthHeader('POST', url, body),
        },
        body,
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
      console.error('Azure email sending error:', error);
      return {
        success: false,
        error:
          error instanceof Error
            ? error.message
            : 'Failed to send email via Azure Communication Services',
      };
    }
  }

  /**
   * Get email operation status
   */
  async getEmailStatus(messageId: string): Promise<{ status: string; error?: string }> {
    if (!this.isConfigured()) {
      return { status: 'error', error: 'Service not configured' };
    }

    try {
      const url = `${this.endpoint}/emails/operations/${messageId}?api-version=${this.apiVersion}`;
      const dateHeader = new Date().toUTCString();

      const response = await fetch(url, {
        method: 'GET',
        headers: {
          Date: dateHeader,
          Authorization: await this.generateAuthHeader('GET', url, ''),
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: Failed to get email status`);
      }

      const result = await response.json();
      return { status: result.status || 'unknown' };
    } catch (error) {
      console.error('Email status check error:', error);
      return {
        status: 'error',
        error: error instanceof Error ? error.message : 'Unknown error occurred',
      };
    }
  }

  /**
   * Validate email addresses (same as the original service)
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
export const azureEmailService = new AzureEmailService();
