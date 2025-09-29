export interface VismaCustomer {
  internalId: number;
  id: string;
  name: string;
  currencyId: string;
  customerClassId: string;
  defaultLocation: {
    id: string;
    name: string;
    internalId: number;
    countryId: string;
    taxRegistrationId?: string;
    corporateId?: string;
  };
  addressLine1?: string;
  addressLine2?: string;
  postalCode?: string;
  city?: string;
  country: string;
  status: string;
  exportType: string;
  email?: string;
  phone?: string;
}

export class VismaCustomerService {
  async fetchCustomers(): Promise<VismaCustomer[]> {
    try {
      console.log('🔄 Loading customers from local Visma data...');

      // Load customers from the local JSON file (your real Visma data)
      const response = await fetch('/visma-all-customers-raw.json');

      if (!response.ok) {
        throw new Error(
          `Failed to load local customers: ${response.status} ${response.statusText}`
        );
      }

      const data = await response.json();
      console.log('✅ Successfully loaded customers from local file:', data);

      // Return the customers array (Visma API format has data in 'value' property)
      return data.value || data || [];
    } catch (error) {
      console.error('❌ Error loading customers from local file:', error);
      throw error;
    }
  }
}

export const vismaCustomerService = new VismaCustomerService();
