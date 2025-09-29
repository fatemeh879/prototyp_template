// Visma API Configuration - Real Test Environment
export const vismaConfig = {
  clientId: 'isv_one_business_ab_litium_test', // Real test Client ID
  clientSecret: 'HoN0Ikx38xE1A6xSAUOr43J2Nx047L37im40A6iz7lynPDuCuLEmOlckdR60QcoP',
  tenantId: 'd7d43f29-03a0-11ef-8057-025417856183', // Required for tenant-enabled API
  redirectUri: 'https://127.0.0.1:5173/auth/callback',

  // Visma Sales Order API URLs
  apiBaseUrl: 'https://salesorder.visma.net',
  authUrl: 'https://connect.visma.com',

  // OAuth endpoints
  authorizationEndpoint: 'https://connect.visma.com/connect/authorize',
  tokenEndpoint: 'https://connect.visma.com/connect/token',

  // API endpoints
  endpoints: {
    customers: '/api/v3/Customers',
    quotes: '/api/v3/SalesOrders', // Assuming quotes are sales orders
  },

  // Required scopes for Sales Order API
  scopes: [
    'salesorder_api:read',
    'salesorder_api:write',
    'offline_access', // For refresh tokens
  ].join(' '),
};

export const isDevelopment = import.meta.env.DEV;
