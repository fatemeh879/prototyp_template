/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_AZURE_CLIENT_ID: string;
  readonly VITE_AZURE_REDIRECT_URI: string;
  readonly VITE_AZURE_TENANT_ID?: string;
  readonly VITE_AZURE_COMMUNICATION_CONNECTION_STRING?: string;
  readonly VITE_AZURE_EMAIL_SENDER?: string;
  readonly VITE_SENDGRID_API_KEY?: string;
  readonly VITE_SENDGRID_FROM_EMAIL?: string;
  readonly VITE_SENDGRID_SMTP_HOST?: string;
  readonly VITE_SENDGRID_SMTP_PORT?: string;
  readonly VITE_SENDGRID_SMTP_USER?: string;
  readonly VITE_SENDGRID_SMTP_PASS?: string;
  readonly VITE_VISMA_CLIENT_ID: string;
  readonly VITE_VISMA_CLIENT_SECRET: string;
  readonly VITE_VISMA_REDIRECT_URI: string;
  readonly VITE_VISMA_SCOPE: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
