# 📧 SendGrid Email Setup Guide

This guide will walk you through setting up SendGrid for email functionality in your CRM application.

## 🚀 Step 1: Create SendGrid Account

1. **Go to**: https://sendgrid.com/
2. **Click "Start for Free"**
3. **Sign up** with your email address
4. **Verify your email** and complete the registration process
5. **Choose the free plan** (100 emails/day forever free)

## 🔑 Step 2: Generate API Key

1. **In SendGrid dashboard**, navigate to **Settings** → **API Keys**
2. **Click "Create API Key"**
3. **Name**: Enter "CRM Integration" (or any name you prefer)
4. **API Key Permissions**: Select **"Full Access"** (for simplicity)
5. **Click "Create & View"**
6. **⚠️ CRITICAL**: Copy the API key immediately and save it securely
   - You will NOT be able to see this key again
   - Example: `SG.abc123xyz789...`

## 📬 Step 3: Set Up Sender Identity

### Option A: Single Sender Verification (Easiest)
1. **Go to**: **Settings** → **Sender Authentication** → **Single Sender Verification**
2. **Click "Create New Sender"**
3. **Fill in your details**:
   - **From Name**: Your CRM Name
   - **From Email**: your-email@yourdomain.com
   - **Reply To**: Same as From Email
   - **Company**: Your company name
   - **Address**: Your business address
4. **Click "Create"**
5. **Check your email** and verify the sender

### Option B: Domain Authentication (For Production)
1. **Go to**: **Settings** → **Sender Authentication** → **Domain Authentication**
2. **Click "Get Started"**
3. **Enter your domain** (e.g., yourdomain.com)
4. **Add the DNS records** provided by SendGrid to your domain
5. **Wait for verification** (can take up to 48 hours)

## ⚙️ Step 4: Configure Your Application

Create a `.env` file in your project root:

```env
# SendGrid Configuration
VITE_SENDGRID_API_KEY=SG.your-api-key-here
VITE_SENDGRID_FROM_EMAIL=your-verified-email@yourdomain.com
```

**Replace**:
- `SG.your-api-key-here` with your actual SendGrid API key
- `your-verified-email@yourdomain.com` with the email you verified in Step 3

## 🧪 Step 5: Test Email Functionality

1. **Start your development server**:
   ```bash
   npm run dev
   ```

2. **Navigate to your CRM dashboard**
3. **Find a task with type "Email"**
4. **Click the email button**
5. **In the modal**:
   - **Select "SendGrid"** as the email service
   - **Fill in the email details**
   - **Click "Send"**

## 🔍 Troubleshooting

### Common Issues:

**1. "SendGrid not configured" error**
- ✅ Check that your `.env` file exists and has the correct variables
- ✅ Restart your development server after creating `.env`
- ✅ Verify the API key format starts with `SG.`

**2. "Forbidden" or "Unauthorized" error**
- ✅ Check that your API key is correct and has Full Access permissions
- ✅ Ensure no extra spaces in the API key
- ✅ Regenerate the API key if needed

**3. "The from address does not match a verified Sender Identity" error**
- ✅ Complete Single Sender Verification (Step 3)
- ✅ Use the exact email address you verified
- ✅ Wait for the verification email and click the link

**4. Emails going to spam**
- ✅ Complete Domain Authentication for better deliverability
- ✅ Add SPF and DKIM records to your DNS
- ✅ Avoid spam trigger words in subject/content

## 📊 SendGrid Features

**Free Plan Includes**:
- 100 emails/day forever
- Email API
- SMTP relay
- Email validation
- Basic analytics

**Paid Plans Include**:
- Higher sending limits
- Advanced analytics
- Dedicated IP addresses
- Advanced security features

## 🔐 Security Best Practices

1. **Never commit `.env` files** to version control
2. **Use different API keys** for development and production
3. **Regularly rotate API keys** (monthly recommended)
4. **Monitor usage** in SendGrid dashboard
5. **Set up alerts** for unusual activity

## 📞 Support

- **SendGrid Documentation**: https://docs.sendgrid.com/
- **SendGrid Support**: Available through SendGrid dashboard
- **Community**: Stack Overflow with `sendgrid` tag

---

## ✅ Quick Verification Checklist

- [ ] SendGrid account created and verified
- [ ] API key generated and saved securely
- [ ] Single Sender Verification completed
- [ ] `.env` file created with correct variables
- [ ] Development server restarted
- [ ] Test email sent successfully

**🎉 Once all steps are complete, you'll be able to send emails directly from your CRM using SendGrid!**

## 🚀 Next Steps

After successful setup:
1. **Set up Domain Authentication** for production use
2. **Configure email templates** in SendGrid dashboard
3. **Set up webhooks** for delivery tracking (optional)
4. **Monitor analytics** to track email performance
