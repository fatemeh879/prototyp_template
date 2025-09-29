# 📧 Azure Communication Services Email Setup Guide

This guide will walk you through setting up Azure Communication Services for email functionality in your CRM application.

## 🚀 Step 1: Create Azure Communication Services Resource

1. **Go to Azure Portal**: https://portal.azure.com/
2. **Click "Create a resource"**
3. **Search for "Communication Services"** and select it
4. **Click "Create"**

### Resource Configuration:
- **Subscription**: Select your Azure subscription
- **Resource group**: Create new or use existing (e.g., `crm-resources`)
- **Resource name**: `your-crm-email-service` (must be globally unique)
- **Data location**: Choose your preferred region (e.g., `United States`)

5. **Click "Review + Create"** → **Create**

## 📬 Step 2: Set Up Email Domain

After your resource is created:

1. **Navigate to your Communication Services resource**
2. **In the left menu, go to "Email" → "Provision domains"**
3. **Choose your domain option**:

### Option A: Azure Managed Domain (Recommended for Testing)
- **Click "Add domain"** → **"Azure managed domain"**
- **Choose subdomain**: e.g., `your-crm` (will create `@your-crm.azurecomm.net`)
- **Click "Add"**
- ✅ **Ready to use immediately!**

### Option B: Custom Domain (For Production)
- **Click "Add domain"** → **"Custom domain"**
- **Enter your domain**: e.g., `yourdomain.com`
- **Follow DNS verification steps**
- **Wait for verification** (can take up to 24 hours)

## 🔑 Step 3: Get Connection String

1. **In your Communication Services resource**
2. **Go to "Keys" in the left menu**
3. **Copy the "Connection string"** (Primary or Secondary)

Example format:
```
endpoint=https://your-crm-email-service.communication.azure.com/;accesskey=ABC123XYZ...
```

## ⚙️ Step 4: Configure Your Application

### Create `.env` file in your project root:
```env
# Azure Communication Services
VITE_AZURE_COMMUNICATION_CONNECTION_STRING=endpoint=https://your-crm-email-service.communication.azure.com/;accesskey=your-access-key-here
VITE_AZURE_EMAIL_SENDER=noreply@your-crm.azurecomm.net
```

**Important Notes:**
- Replace `your-crm-email-service` with your actual resource name
- Replace `your-access-key-here` with your actual access key
- Replace `your-crm.azurecomm.net` with your actual domain

## 🧪 Step 5: Test Email Functionality

1. **Start your development server**:
   ```bash
   npm run dev
   ```

2. **Navigate to your CRM dashboard**
3. **Find a task with type "Email"**
4. **Click the email button**
5. **In the modal, select "Azure Communication Services"**
6. **Fill in the email details and send**

## 🔍 Troubleshooting

### Common Issues:

**1. "Service not configured" error**
- ✅ Check that your `.env` file exists and has the correct variables
- ✅ Restart your development server after creating `.env`
- ✅ Verify the connection string format is correct

**2. "Authentication failed" error**
- ✅ Check that your access key is correct
- ✅ Ensure no extra spaces in the connection string
- ✅ Verify your resource is active in Azure Portal

**3. "Domain not verified" error**
- ✅ Wait for domain verification to complete
- ✅ Check DNS records if using custom domain
- ✅ Use Azure managed domain for testing

**4. "Rate limit exceeded" error**
- ✅ Azure Communication Services has sending limits
- ✅ Check your quota in Azure Portal
- ✅ Consider upgrading your pricing tier

## 💰 Pricing Information

Azure Communication Services email pricing (as of 2024):
- **Free tier**: 1,000 emails per month
- **Pay-as-you-go**: $0.0025 per email after free tier
- **No monthly fees** - pay only for what you use

## 🔐 Security Best Practices

1. **Never commit `.env` files** to version control
2. **Use different keys** for development and production
3. **Regularly rotate access keys** in Azure Portal
4. **Monitor usage** in Azure Portal
5. **Set up alerts** for unusual activity

## 📞 Support

- **Azure Documentation**: https://docs.microsoft.com/azure/communication-services/
- **Azure Support**: Available through Azure Portal
- **Community Forums**: Microsoft Q&A

---

## ✅ Quick Verification Checklist

- [ ] Azure Communication Services resource created
- [ ] Email domain provisioned and verified
- [ ] Connection string copied
- [ ] `.env` file created with correct variables
- [ ] Development server restarted
- [ ] Test email sent successfully

**🎉 Once all steps are complete, you'll be able to send emails directly from your CRM using Azure Communication Services!**
