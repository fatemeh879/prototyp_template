// Simple Node.js proxy server for Visma API
// This solves the CORS issue by making API calls from server-side

const express = require('express');
const cors = require('cors');
const fetch = require('node-fetch');
const app = express();

// Enable CORS for your frontend
app.use(cors({
  origin: 'https://127.0.0.1:5173' // Your frontend URL
}));

app.use(express.json());

// Visma API configuration
const VISMA_CONFIG = {
  apiBaseUrl: 'https://api.visma.net',
  authUrl: 'https://connect.visma.com',
  clientId: 'isv_visma-prototype-test-app',
  clientSecret: 'xPnJvTFTb5fgE5gQ0npxacc4INxQvndrMjLiHcTloy7oeEvg3l6MZq9ZkUyb5Yi8',
  redirectUri: 'https://127.0.0.1:5173/auth/callback'
};

// Store tokens temporarily (use database in production)
let accessToken = null;
let refreshToken = null;

// Proxy endpoint for OAuth token exchange
app.post('/api/visma/token', async (req, res) => {
  try {
    const { code, state } = req.body;

    const response = await fetch(`${VISMA_CONFIG.authUrl}/connect/token`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: new URLSearchParams({
        grant_type: 'authorization_code',
        client_id: VISMA_CONFIG.clientId,
        client_secret: VISMA_CONFIG.clientSecret,
        code,
        redirect_uri: VISMA_CONFIG.redirectUri,
      }),
    });

    if (!response.ok) {
      throw new Error(`Token exchange failed: ${response.statusText}`);
    }

    const tokenData = await response.json();

    // Store tokens
    accessToken = tokenData.access_token;
    refreshToken = tokenData.refresh_token;

    res.json({ success: true, tokens: tokenData });
  } catch (error) {
    console.error('Token exchange error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Proxy endpoint for Visma API calls
app.get('/api/visma/customers', async (req, res) => {
  try {
    if (!accessToken) {
      return res.status(401).json({ error: 'Not authenticated' });
    }

    const response = await fetch(`${VISMA_CONFIG.apiBaseUrl}/controller/api/v1/customer`, {
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`API request failed: ${response.statusText}`);
    }

    const customers = await response.json();
    res.json(customers);
  } catch (error) {
    console.error('Customer fetch error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Proxy endpoint for quotes
app.get('/api/visma/quotes', async (req, res) => {
  try {
    if (!accessToken) {
      return res.status(401).json({ error: 'Not authenticated' });
    }

    const response = await fetch(`${VISMA_CONFIG.apiBaseUrl}/controller/api/v1/salesquote`, {
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`API request failed: ${response.statusText}`);
    }

    const quotes = await response.json();
    res.json(quotes);
  } catch (error) {
    console.error('Quote fetch error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Visma Proxy Server is running' });
});

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`🚀 Visma Proxy Server running on http://localhost:${PORT}`);
  console.log(`📋 Health check: http://localhost:${PORT}/api/health`);
});
