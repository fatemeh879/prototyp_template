import { vismaConfig } from '@/config/visma';

export interface VismaCustomer {
  customerNumber: string;
  name: string;
  email?: string;
  phone?: string;
  address?: {
    addressLine1?: string;
    addressLine2?: string;
    city?: string;
    postalCode?: string;
    country?: string;
  };
}

export interface VismaQuote {
  quoteNumber: string;
  customerNumber: string;
  customerName: string;
  date: string;
  expiryDate?: string;
  totalAmount: number;
  currency: string;
  status: 'draft' | 'sent' | 'accepted' | 'rejected' | 'expired';
  lines: Array<{
    description: string;
    quantity: number;
    unitPrice: number;
    totalPrice: number;
  }>;
}

class VismaApiService {
  private accessToken: string | null = null;
  private refreshToken: string | null = null;

  constructor() {
    // Load tokens from localStorage if available
    this.accessToken = localStorage.getItem('visma_access_token');
    this.refreshToken = localStorage.getItem('visma_refresh_token');
  }

  /**
   * Generate OAuth authorization URL
   */
  getAuthorizationUrl(): string {
    const params = new URLSearchParams({
      client_id: vismaConfig.clientId,
      response_type: 'code',
      redirect_uri: vismaConfig.redirectUri,
      scope: vismaConfig.scopes,
      state: this.generateState(), // CSRF protection
    });

    return `${vismaConfig.authorizationEndpoint}?${params.toString()}`;
  }

  /**
   * Exchange authorization code for access token
   */
  async exchangeCodeForToken(code: string, state: string): Promise<boolean> {
    try {
      // Verify state for CSRF protection
      const storedState = sessionStorage.getItem('oauth_state');
      if (state !== storedState) {
        throw new Error('Invalid state parameter');
      }

      const response = await fetch(vismaConfig.tokenEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: new URLSearchParams({
          grant_type: 'authorization_code',
          client_id: vismaConfig.clientId,
          client_secret: vismaConfig.clientSecret,
          code,
          redirect_uri: vismaConfig.redirectUri,
        }),
      });

      if (!response.ok) {
        throw new Error(`Token exchange failed: ${response.statusText}`);
      }

      const tokenData = await response.json();

      // Store tokens
      this.accessToken = tokenData.access_token;
      this.refreshToken = tokenData.refresh_token;

      localStorage.setItem('visma_access_token', this.accessToken);
      localStorage.setItem('visma_refresh_token', this.refreshToken);

      // Clean up state
      sessionStorage.removeItem('oauth_state');

      return true;
    } catch (error) {
      console.error('Token exchange error:', error);
      return false;
    }
  }

  /**
   * Check if user is authenticated
   */
  isAuthenticated(): boolean {
    return !!this.accessToken;
  }

  /**
   * Get customers from Visma API
   */
  async getCustomers(): Promise<VismaCustomer[]> {
    try {
      // Call through proxy server (no auth check needed as proxy handles it)
      const response = await this.apiRequest('/customers');
      return response || [];
    } catch (error) {
      console.error('Failed to fetch customers:', error);
      throw error;
    }
  }

  /**
   * Get quotes from Visma API
   */
  async getQuotes(): Promise<VismaQuote[]> {
    try {
      // Call through proxy server (no auth check needed as proxy handles it)
      const response = await this.apiRequest('/quotes');
      return response || [];
    } catch (error) {
      console.error('Failed to fetch quotes:', error);
      throw error;
    }
  }

  /**
   * Create a new customer
   */
  async createCustomer(customer: Omit<VismaCustomer, 'customerNumber'>): Promise<VismaCustomer> {
    if (!this.isAuthenticated()) {
      throw new Error('Not authenticated. Please login first.');
    }

    try {
      const response = await this.apiRequest('/customers', {
        method: 'POST',
        body: JSON.stringify(customer),
      });
      return response;
    } catch (error) {
      console.error('Failed to create customer:', error);
      throw error;
    }
  }

  /**
   * Logout and clear tokens
   */
  logout(): void {
    this.accessToken = null;
    this.refreshToken = null;
    localStorage.removeItem('visma_access_token');
    localStorage.removeItem('visma_refresh_token');
  }

  /**
   * Make authenticated API request through proxy server
   */
  private async apiRequest(endpoint: string, options: RequestInit = {}): Promise<any> {
    // Use proxy server to avoid CORS issues
    const proxyUrl = `http://localhost:3001/api/visma${endpoint}`;

    const response = await fetch(proxyUrl, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
    });

    if (response.status === 401) {
      // Token expired, try to refresh
      const refreshed = await this.refreshAccessToken();
      if (refreshed) {
        // Retry the request with new token
        return this.apiRequest(endpoint, options);
      } else {
        // Refresh failed, logout user
        this.logout();
        throw new Error('Authentication expired. Please login again.');
      }
    }

    if (!response.ok) {
      throw new Error(`API request failed: ${response.statusText}`);
    }

    return response.json();
  }

  /**
   * Refresh access token using refresh token
   */
  private async refreshAccessToken(): Promise<boolean> {
    if (!this.refreshToken) {
      return false;
    }

    try {
      const response = await fetch(vismaConfig.tokenEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: new URLSearchParams({
          grant_type: 'refresh_token',
          client_id: vismaConfig.clientId,
          client_secret: vismaConfig.clientSecret,
          refresh_token: this.refreshToken,
        }),
      });

      if (!response.ok) {
        return false;
      }

      const tokenData = await response.json();

      this.accessToken = tokenData.access_token;
      if (tokenData.refresh_token) {
        this.refreshToken = tokenData.refresh_token;
      }

      localStorage.setItem('visma_access_token', this.accessToken);
      localStorage.setItem('visma_refresh_token', this.refreshToken);

      return true;
    } catch (error) {
      console.error('Token refresh error:', error);
      return false;
    }
  }

  /**
   * Generate random state for CSRF protection
   */
  private generateState(): string {
    const state =
      Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
    sessionStorage.setItem('oauth_state', state);
    return state;
  }
}

export const vismaService = new VismaApiService();
