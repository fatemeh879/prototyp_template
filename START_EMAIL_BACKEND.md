# 🚀 Start Email Backend Server for REAL Email Sending

## ⚡ Quick Setup (2 minutes)

### **Step 1: Install Dependencies**
```bash
npm install express cors
```

### **Step 2: Start the Backend Server**
```bash
node email-backend-server.js
```

You should see:
```
🚀 Email Backend Server running on http://localhost:3002
📧 Ready to send emails via SendGrid API
🔑 Using API key: SG.yE09vDi1Q5imHDTV4...
```

### **Step 3: Test Real Email Sending**
1. **Go to your app**: `https://127.0.0.1:5175`
2. **Navigate to**: Settings → Company Settings → Email Integration Test
3. **Toggle "Real Emails" mode** (switch should turn blue)
4. **Enter your email address**
5. **Click "Send Test Email"**

---

## ✅ **Expected Results with Backend Running:**

**✅ Real Email Mode**: Toggle shows "Real Emails" (blue)
**✅ Backend Status**: "Backend server is running and ready to send emails" (green)
**✅ Success Message**: "REAL EMAIL sent successfully!"
**✅ Actual Email**: You'll receive the email in your inbox! 📧

---

## 🚨 **Without Backend Running:**

**❌ Backend Status**: "Backend server is not available" (red)
**⚠️ Fallback**: Automatically uses simulation mode
**ℹ️ No Real Email**: Email won't be sent to your inbox

---

## 🔧 **How It Works:**

1. **Frontend** → Calls `http://localhost:3002/api/send-email`
2. **Backend** → Receives request and calls SendGrid API
3. **SendGrid** → Sends real email using your API key
4. **Your Inbox** → Receives the email! 🎉

---

## 🛠️ **Troubleshooting:**

### **Port 3002 Already in Use?**
Change the port in `email-backend-server.js`:
```javascript
const PORT = 3003; // or any available port
```

### **CORS Errors?**
Make sure your frontend URL is in the CORS config:
```javascript
origin: ['https://127.0.0.1:5175', 'https://localhost:5175']
```

### **SendGrid API Errors?**
Check that your API key is correct in `email-backend-server.js`.

---

## 🎯 **Ready to Send Real Emails?**

**Run this command now:**
```bash
node email-backend-server.js
```

Then toggle to "Real Emails" mode in your app and test! 🚀📧
