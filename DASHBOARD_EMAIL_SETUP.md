# 📧 Dashboard Email Integration - Setup Guide

## 🚀 **Quick Start (2 Commands)**

### **Step 1: Start the Email Backend Server**
Open a terminal and run:
```bash
node simple-email-server.cjs
```

You should see:
```
🚀 Simple Email Server running on http://localhost:3002
📧 Ready to send emails via SendGrid API
```

### **Step 2: Start the Vue App**
Open another terminal and run:
```bash
npm run dev
```

You should see:
```
VITE v7.1.6  ready in 3102 ms
➜  Local:   https://127.0.0.1:5173/
```

---

## 📧 **How to Send Emails from Dashboard**

### **1. Navigate to Dashboard**
Go to: `https://127.0.0.1:5173/activities/dashboard`

### **2. Find Email Tasks**
- Look for tasks with type "Email" in the right panel
- You'll see a **Mail icon** 📧 on email task cards

### **3. Send Email**
1. **Click the Mail icon** on any task card
2. **Email Composer Modal** opens with:
   - Pre-filled task details
   - Email templates
   - Recipient fields
   - Subject and body
3. **Click "Send Email"**
4. **Success!** Real email sent via SendGrid

---

## 🎯 **Email Integration Features**

### **✅ Already Working:**
- **Email buttons** on email-type task cards
- **EmailComposerModal** integrated into dashboard
- **Real email sending** via SendGrid API
- **Template system** with 6 pre-built templates
- **Variable substitution** (customer name, project details, etc.)
- **Task context** automatically filled

### **📧 Email Button Locations:**
- **Today's Tasks** section (right panel)
- **This Week's Tasks** section (right panel)
- **Only shows on email-type tasks** for clean UI

### **🔧 Email Composer Features:**
- **Pre-filled recipient** from task/customer data
- **Smart templates** based on task type
- **Variable substitution**: `{{customerName}}`, `{{projectName}}`, etc.
- **Priority handling** (normal, high, low)
- **Real-time sending** via your email backend

---

## 🚀 **Test It Now!**

1. **Start both servers** (email backend + Vue app)
2. **Go to dashboard**: `https://127.0.0.1:5173/activities/dashboard`
3. **Look for email tasks** in the right panel
4. **Click the Mail icon** 📧
5. **Send a real email** to yourself!

---

## 🔧 **Troubleshooting**

### **No Mail Icons Visible?**
- Check if you have tasks with `taskType: 'email'`
- Mail icons only appear on email-type tasks

### **"Backend server not available" Error?**
- Make sure `simple-email-server.cjs` is running
- Check that port 3002 is not blocked

### **Email Not Sending?**
- Check the email server console for errors
- Verify SendGrid API key is correct
- Check recipient email address format

---

## 🎉 **Success Indicators**

### **✅ Email Server Running:**
```
🚀 Simple Email Server running on http://localhost:3002
📧 Ready to send emails via SendGrid API
```

### **✅ Email Sent Successfully:**
```
📧 Received email request: { to: ['user@example.com'], ... }
📧 SendGrid Response: 202 -
✅ Email sent successfully via SendGrid
```

### **✅ Dashboard Shows:**
- Mail icons on email task cards
- EmailComposerModal opens when clicked
- Success toast: "Email sent successfully!"

**Your dashboard email integration is now fully functional!** 🎉📧
