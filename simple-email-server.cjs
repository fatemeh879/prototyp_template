const http = require('http');
const https = require('https');
const { URL } = require('url');

// Disable SSL certificate validation for development
process.env["NODE_TLS_REJECT_UNAUTHORIZED"] = 0;

const PORT = 3002;

// SendGrid configuration (from your provided credentials)
const SENDGRID_CONFIG = {
  apiKey: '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',
  fromEmail: 'noreply@yourcompany.com'
};

// Simple CORS headers
const setCORSHeaders = (res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
};

// Parse JSON body
const parseBody = (req) => {
  return new Promise((resolve) => {
    let body = '';
    req.on('data', chunk => {
      body += chunk.toString();
    });
    req.on('end', () => {
      try {
        resolve(JSON.parse(body));
      } catch (e) {
        resolve({});
      }
    });
  });
};

// Send email to SendGrid API
const sendToSendGrid = (payload) => {
  return new Promise((resolve, reject) => {
    const data = JSON.stringify(payload);

    const options = {
      hostname: 'api.sendgrid.com',
      port: 443,
      path: '/v3/mail/send',
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${SENDGRID_CONFIG.apiKey}`,
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(data)
      }
    };

    const req = https.request(options, (res) => {
      let responseData = '';

      res.on('data', (chunk) => {
        responseData += chunk;
      });

      res.on('end', () => {
        console.log(`📧 SendGrid Response: ${res.statusCode} - ${responseData}`);
        if (res.statusCode === 202) {
          resolve({ messageId: res.headers['x-message-id'] || 'sent' });
        } else {
          reject(new Error(`SendGrid API error: ${res.statusCode} ${responseData}`));
        }
      });
    });

    req.on('error', (error) => {
      reject(new Error(`Request error: ${error.message}`));
    });

    req.write(data);
    req.end();
  });
};

// Create HTTP server
const server = http.createServer(async (req, res) => {
  setCORSHeaders(res);

  // Handle preflight requests
  if (req.method === 'OPTIONS') {
    res.writeHead(200);
    res.end();
    return;
  }

  const url = new URL(req.url, `http://localhost:${PORT}`);

  // Health check endpoint
  if (url.pathname === '/health' && req.method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ status: 'OK', service: 'Simple Email Server' }));
    return;
  }

  // Email sending endpoint
  if (url.pathname === '/api/send-email' && req.method === 'POST') {
    try {
      const body = await parseBody(req);
      console.log('📧 Received email request:', body);

      const { to, subject, body: emailBody, cc, bcc, priority } = body;

      // Prepare SendGrid email payload
      const emailPayload = {
        personalizations: [{
          to: to.map(email => ({ email })),
          ...(cc && cc.length && { cc: cc.map(email => ({ email })) }),
          ...(bcc && bcc.length && { bcc: bcc.map(email => ({ email })) }),
          subject: subject
        }],
        from: {
          email: SENDGRID_CONFIG.fromEmail,
          name: 'CRM System'
        },
        content: [{
          type: 'text/plain',
          value: emailBody
        }],
        ...(priority && priority !== 'normal' && {
          headers: {
            'X-Priority': priority === 'high' ? '1' : '5'
          }
        })
      };

      // Send to SendGrid API
      const result = await sendToSendGrid(emailPayload);

      console.log('✅ Email sent successfully via SendGrid');

      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({
        success: true,
        messageId: result.messageId
      }));

    } catch (error) {
      console.error('❌ Email sending failed:', error.message);

      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({
        success: false,
        error: error.message
      }));
    }
    return;
  }

  // 404 for other routes
  res.writeHead(404, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ error: 'Not found' }));
});

server.listen(PORT, () => {
  console.log(`🚀 Simple Email Server running on http://localhost:${PORT}`);
  console.log(`📧 Ready to send emails via SendGrid API`);
  console.log(`🔑 Using API key: ${SENDGRID_CONFIG.apiKey.substring(0, 20)}...`);
  console.log(`📨 From email: ${SENDGRID_CONFIG.fromEmail}`);
  console.log('');
  console.log('✅ No dependencies required - uses only Node.js built-ins!');
  console.log('🔗 Test endpoint: http://localhost:3002/health');
});
