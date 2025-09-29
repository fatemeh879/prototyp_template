// Azure AD Configuration for Microsoft Graph API
export interface AzureConfig {
  clientId: string;
  authority: string;
  redirectUri: string;
  scopes: string[];
}

export const azureConfig: AzureConfig = {
  clientId: import.meta.env.VITE_AZURE_CLIENT_ID || '',
  authority: `https://login.microsoftonline.com/${import.meta.env.VITE_AZURE_TENANT_ID || 'common'}`,
  redirectUri: import.meta.env.VITE_AZURE_REDIRECT_URI || window.location.origin,
  scopes: [
    'https://graph.microsoft.com/Mail.Send',
    'https://graph.microsoft.com/User.Read',
    'https://graph.microsoft.com/Calendars.ReadWrite',
  ],
};

// Validation function for Azure AD config
export function validateAzureConfig(): boolean {
  try {
    if (!azureConfig.clientId) {
      console.warn(
        'Azure AD Client ID not configured. Set VITE_AZURE_CLIENT_ID environment variable.'
      );
      return false;
    }
    return true;
  } catch (error) {
    console.warn('Azure AD configuration validation failed:', error);
    return false;
  }
}

// Azure Communication Services Configuration
export interface AzureEmailConfig {
  connectionString: string;
  senderAddress: string;
  isConfigured: boolean;
}

export const azureEmailConfig: AzureEmailConfig = {
  connectionString: import.meta.env.VITE_AZURE_COMMUNICATION_CONNECTION_STRING || '',
  senderAddress: import.meta.env.VITE_AZURE_EMAIL_SENDER || 'noreply@your-domain.azurecomm.net',
  isConfigured: !!import.meta.env.VITE_AZURE_COMMUNICATION_CONNECTION_STRING,
};

// Validation function for Azure Communication Services
export function validateAzureEmailConfig(): boolean {
  if (!azureEmailConfig.connectionString) {
    console.warn('Azure Communication Services connection string not configured');
    return false;
  }

  // Validate connection string format
  if (
    !azureEmailConfig.connectionString.includes('endpoint=') ||
    !azureEmailConfig.connectionString.includes('accesskey=')
  ) {
    console.warn('Invalid Azure Communication Services connection string format');
    return false;
  }

  return true;
}

export const isDevelopment = import.meta.env.DEV;
