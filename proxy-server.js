const express = require('express');
const cors = require('cors');
const fetch = require('node-fetch');

const app = express();
const PORT = 3001;

// Enable CORS for your frontend
app.use(cors({
  origin: ['https://127.0.0.1:5175', 'https://localhost:5175', 'http://127.0.0.1:5175', 'http://localhost:5175'],
  credentials: true
}));

app.use(express.json());

// Visma API Configuration
const VISMA_CONFIG = {
  clientId: 'isv_one_business_ab_litium_test',
  clientSecret: 'HoN0Ikx38xE1A6xSAUOr43J2Nx047L37im40A6iz7lynPDuCuLEmOlckdR60QcoP',
  tenantId: 'd7d43f29-03a0-11ef-8057-025417856183',
  apiBaseUrl: 'https://salesorder.visma.net',
  tokenEndpoint: 'https://connect.visma.com/connect/token',
  scopes: 'salesorder_api:read salesorder_api:write offline_access'
};

// Token storage
let tokenCache = {
  accessToken: null,
  expiresAt: 0
};

// Get access token
async function getAccessToken() {
  // Check if we have a valid cached token
  if (tokenCache.accessToken && Date.now() < tokenCache.expiresAt) {
    return tokenCache.accessToken;
  }

  console.log('🔄 Fetching new Visma access token...');

  try {
    const params = new URLSearchParams();
    params.append('grant_type', 'client_credentials');
    params.append('client_id', VISMA_CONFIG.clientId);
    params.append('client_secret', VISMA_CONFIG.clientSecret);
    params.append('scope', VISMA_CONFIG.scopes);
    params.append('tenant_id', VISMA_CONFIG.tenantId);

    const response = await fetch(VISMA_CONFIG.tokenEndpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: params.toString(),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error_description || errorData.error || `HTTP ${response.status}`);
    }

    const tokenResponse = await response.json();

    // Cache the token with 5-minute buffer
    tokenCache.accessToken = tokenResponse.access_token;
    tokenCache.expiresAt = Date.now() + (tokenResponse.expires_in - 300) * 1000;

    console.log('✅ Visma access token obtained successfully');
    return tokenCache.accessToken;
  } catch (error) {
    console.error('❌ Failed to get Visma access token:', error);
    throw error;
  }
}

// Proxy endpoint for Visma API calls
app.all('/api/visma/*', async (req, res) => {
  try {
    // Extract the Visma API path
    const vismaPath = req.url.replace('/api/visma', '');
    const vismaUrl = `${VISMA_CONFIG.apiBaseUrl}${vismaPath}`;

    console.log(`🔄 Proxying ${req.method} request to: ${vismaUrl}`);

    // Get access token
    const accessToken = await getAccessToken();

    // Forward the request to Visma API
    const response = await fetch(vismaUrl, {
      method: req.method,
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        ...req.headers
      },
      body: req.method !== 'GET' ? JSON.stringify(req.body) : undefined
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.error('❌ Visma API error:', response.status, errorData);
      return res.status(response.status).json({
        error: errorData.message || errorData.error || `HTTP ${response.status}`,
        details: errorData
      });
    }

    const data = await response.json();
    console.log(`✅ Visma API response: ${data.value?.length || 'N/A'} items`);

    res.json(data);
  } catch (error) {
    console.error('❌ Proxy error:', error);
    res.status(500).json({
      error: error.message || 'Internal server error',
      details: error
    });
  }
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    vismaConfig: {
      clientId: VISMA_CONFIG.clientId,
      tenantId: VISMA_CONFIG.tenantId,
      hasToken: !!tokenCache.accessToken,
      tokenExpiresAt: new Date(tokenCache.expiresAt).toISOString()
    }
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Visma Proxy Server running on http://localhost:${PORT}`);
  console.log(`📋 Health check: http://localhost:${PORT}/health`);
  console.log(`🔗 Proxy endpoint: http://localhost:${PORT}/api/visma/*`);
});
