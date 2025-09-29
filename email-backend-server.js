const express = require('express');
const cors = require('cors');
const https = require('https');
const { URLSearchParams } = require('url');

const app = express();
const PORT = 3002;

// Enable CORS for your frontend
app.use(cors({
  origin: ['https://127.0.0.1:5175', 'https://localhost:5175'],
  methods: ['POST'],
  allowedHeaders: ['Content-Type']
}));

app.use(express.json());

// SendGrid configuration (from your provided credentials)
const SENDGRID_CONFIG = {
  apiKey: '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',
  fromEmail: 'noreply@yourcompany.com'
};

// Email sending endpoint
app.post('/api/send-email', async (req, res) => {
  console.log('📧 Received email request:', req.body);

  try {
    const { to, subject, body, cc, bcc, priority } = req.body;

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
        value: body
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
    res.json({
      success: true,
      messageId: result.messageId || 'sent-via-sendgrid'
    });

  } catch (error) {
    console.error('❌ Email sending failed:', error.message);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Function to send email to SendGrid API
function sendToSendGrid(payload) {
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
        if (res.statusCode === 202) {
          resolve({ messageId: res.headers['x-message-id'] });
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
}

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'OK', service: 'Email Backend Server' });
});

app.listen(PORT, () => {
  console.log(`🚀 Email Backend Server running on http://localhost:${PORT}`);
  console.log(`📧 Ready to send emails via SendGrid API`);
  console.log(`🔑 Using API key: ${SENDGRID_CONFIG.apiKey.substring(0, 20)}...`);
});
