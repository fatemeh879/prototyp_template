import { vismaConfig } from '@/config/visma';

interface VismaTokenResponse {
  access_token: string;
  token_type: string;
  expires_in: number;
  scope?: string;
}

interface VismaCustomer {
  customerID: string;
  customerName: string;
  customerClass?: string;
  status?: string;
  creditLimit?: number;
  email?: string;
  phone?: string;
  address?: {
    addressLine1?: string;
    addressLine2?: string;
    city?: string;
    postalCode?: string;
    country?: string;
  };
  lastModifiedDateTime?: string;
}

interface VismaSalesOrder {
  orderNbr: string;
  orderType?: string;
  customerID: string;
  customerName?: string;
  date?: string;
  requestedOn?: string;
  description?: string;
  status?: string;
  orderTotal?: number;
  currency?: string;
  lastModifiedDateTime?: string;
}

interface VismaApiResponse<T> {
  success: boolean;
  data?: T[];
  error?: string;
  totalCount?: number;
}

/**
 * Visma API Service
 * Handles API calls to Visma Sales Order API via proxy server
 */
export class VismaApiService {
  private readonly proxyBaseUrl = 'http://localhost:3001/api/visma';

  /**
   * Make API request via proxy server
   */
  private async apiRequest<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const response = await fetch(`${this.proxyBaseUrl}${endpoint}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        ...options.headers,
      },
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(
        `API request failed: ${response.status} - ${errorData.error || errorData.message || response.statusText}`
      );
    }

    return response.json();
  }

  /**
   * Get customers from Visma
   */
  async getCustomers(
    limit: number = 50,
    skip: number = 0
  ): Promise<VismaApiResponse<VismaCustomer>> {
    try {
      console.log('🔄 Fetching customers from Visma API...');

      const queryParams = new URLSearchParams({
        pageSize: limit.toString(),
        pageIndex: Math.floor(skip / limit).toString(),
      });

      const response = await this.apiRequest<{ value: VismaCustomer[]; totalCount?: number }>(
        `/api/v3/Customers?${queryParams}`
      );

      console.log(`✅ Successfully fetched ${response.value?.length || 0} customers from Visma`);

      return {
        success: true,
        data: response.value || [],
        totalCount: response.totalCount || response.value?.length || 0,
      };
    } catch (error) {
      console.error('❌ Failed to fetch customers from Visma:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to fetch customers',
      };
    }
  }

  /**
   * Get a specific customer by ID
   */
  async getCustomer(customerID: string): Promise<VismaApiResponse<VismaCustomer>> {
    try {
      console.log(`🔄 Fetching customer ${customerID} from Visma API...`);

      const customer = await this.apiRequest<VismaCustomer>(`/api/v3/Customers('${customerID}')`);

      console.log(`✅ Successfully fetched customer ${customerID} from Visma`);

      return {
        success: true,
        data: [customer],
        totalCount: 1,
      };
    } catch (error) {
      console.error(`❌ Failed to fetch customer ${customerID} from Visma:`, error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to fetch customer',
      };
    }
  }

  /**
   * Get sales orders/quotes from Visma
   */
  async getQuotes(
    limit: number = 50,
    skip: number = 0
  ): Promise<VismaApiResponse<VismaSalesOrder>> {
    try {
      console.log('🔄 Fetching quotes/sales orders from Visma API...');

      const queryParams = new URLSearchParams({
        pageSize: limit.toString(),
        pageIndex: Math.floor(skip / limit).toString(),
      });

      const response = await this.apiRequest<{ value: VismaSalesOrder[]; totalCount?: number }>(
        `/api/v3/SalesOrders?${queryParams}`
      );

      console.log(`✅ Successfully fetched ${response.value?.length || 0} quotes from Visma`);

      return {
        success: true,
        data: response.value || [],
        totalCount: response.totalCount || response.value?.length || 0,
      };
    } catch (error) {
      console.error('❌ Failed to fetch quotes from Visma:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to fetch quotes',
      };
    }
  }

  /**
   * Test API connection
   */
  async testConnection(): Promise<{ success: boolean; message: string }> {
    try {
      console.log('🔄 Testing Visma API connection...');

      // Try to get a small number of customers to test the connection
      const result = await this.getCustomers(1, 0);

      if (result.success) {
        console.log('✅ Visma API connection test successful');
        return {
          success: true,
          message: `Connection successful! Found ${result.totalCount} customers.`,
        };
      } else {
        throw new Error(result.error || 'Unknown error');
      }
    } catch (error) {
      console.error('❌ Visma API connection test failed:', error);
      return {
        success: false,
        message: `Connection failed: ${error instanceof Error ? error.message : 'Unknown error'}`,
      };
    }
  }

  /**
   * Clear stored token (for logout) - Not needed with proxy
   */
  clearToken(): void {
    console.log('🔄 Visma token management handled by proxy server');
  }
}

// Export singleton instance
export const vismaApiService = new VismaApiService();
