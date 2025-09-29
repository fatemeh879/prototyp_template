const http = require('http');

// Test email data
const testEmailData = {
  to: ['test@example.com'],
  subject: 'Test Email from Simple Server',
  body: 'This is a test email to verify the server is working correctly.',
  priority: 'normal'
};

// Test the email server
const testServer = () => {
  const data = JSON.stringify(testEmailData);

  const options = {
    hostname: 'localhost',
    port: 3002,
    path: '/api/send-email',
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Content-Length': Buffer.byteLength(data)
    }
  };

  console.log('🧪 Testing email server...');
  console.log('📧 Test email data:', testEmailData);

  const req = http.request(options, (res) => {
    let responseData = '';

    res.on('data', (chunk) => {
      responseData += chunk;
    });

    res.on('end', () => {
      console.log(`\n📊 Response Status: ${res.statusCode}`);
      console.log('📨 Response Data:', responseData);

      if (res.statusCode === 200) {
        console.log('\n✅ Server test PASSED! Email server is working correctly.');
        console.log('🎉 You can now use "Real Emails" mode in your app!');
      } else {
        console.log('\n❌ Server test FAILED!');
      }
    });
  });

  req.on('error', (error) => {
    console.error('\n❌ Test request failed:', error.message);
    console.log('💡 Make sure the server is running: node simple-email-server.js');
  });

  req.write(data);
  req.end();
};

// Run the test
testServer();
