// SendGrid Configuration
export interface SendGridConfig {
  apiKey: string;
  fromEmail: string;
  smtpHost: string;
  smtpPort: number;
  smtpUser: string;
  smtpPass: string;
  isConfigured: boolean;
}

export const sendGridConfig: SendGridConfig = {
  // Use environment variables if available, otherwise use your provided credentials
  apiKey:
    import.meta.env.VITE_SENDGRID_API_KEY ||
    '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',
  fromEmail: import.meta.env.VITE_SENDGRID_FROM_EMAIL || 'noreply@yourcompany.com',
  smtpHost: import.meta.env.VITE_SENDGRID_SMTP_HOST || 'smtp.sendgrid.net',
  smtpPort: parseInt(import.meta.env.VITE_SENDGRID_SMTP_PORT || '587'),
  smtpUser: import.meta.env.VITE_SENDGRID_SMTP_USER || 'apikey',
  smtpPass:
    import.meta.env.VITE_SENDGRID_SMTP_PASS ||
    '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',
  isConfigured: true, // Since we have hardcoded fallbacks
};

// Validation function
export function validateSendGridConfig(): boolean {
  if (!sendGridConfig.apiKey || !sendGridConfig.fromEmail) {
    console.warn('SendGrid configuration incomplete');
    return false;
  }

  if (!sendGridConfig.apiKey.startsWith('SG.')) {
    console.warn('Invalid SendGrid API key format');
    return false;
  }

  return true;
}

export const isDevelopment = import.meta.env.DEV;
