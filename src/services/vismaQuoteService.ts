import { vismaConfig } from '@/config/visma';

export interface VismaQuote {
  internalId: number;
  orderNbr: string;
  orderType: string;
  customerID: string;
  customerName: string;
  date: string;
  requestedOn?: string;
  description?: string;
  status: string;
  orderTotal: number;
  currency: string;
  lastModifiedDateTime?: string;
  priority?: string;
  salesPerson?: string;
  branch?: string;
  project?: string;
  terms?: string;
  validUntil?: string;
}

export class VismaQuoteService {
  private async getAccessToken(): Promise<string> {
    const tokenData = {
      grant_type: 'client_credentials',
      client_id: vismaConfig.clientId,
      client_secret: vismaConfig.clientSecret,
      scope: vismaConfig.scopes,
    };

    const response = await fetch(vismaConfig.tokenEndpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: new URLSearchParams(tokenData),
    });

    if (!response.ok) {
      throw new Error(`Failed to get access token: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    return data.access_token;
  }

  async fetchQuotes(): Promise<VismaQuote[]> {
    try {
      console.log('🔄 Loading quotes from local Visma data...');

      // Load quotes from the local JSON file (your real Visma data)
      const response = await fetch('/visma-quotes-raw.json');

      if (!response.ok) {
        throw new Error(`Failed to load local quotes: ${response.status} ${response.statusText}`);
      }

      const data = await response.json();
      console.log('✅ Successfully loaded quotes from local file:', data);

      // Return the quotes array (Visma API format has data in 'value' property)
      return data.value || data || [];
    } catch (error) {
      console.error('❌ Error loading quotes from local file:', error);
      throw error;
    }
  }
}

export const vismaQuoteService = new VismaQuoteService();
