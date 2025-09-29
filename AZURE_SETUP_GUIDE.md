# Azure AD Integration Setup Guide

This guide will help you set up real Azure AD integration for Outlook email functionality in your application.

## 🔧 **Step 1: Register Your Application in Azure Portal**

### 1.1 Access Azure Portal
- Go to [Azure Portal](https://portal.azure.com/)
- Sign in with your Microsoft/Office 365 account

### 1.2 Create App Registration
1. Navigate to **Azure Active Directory** → **App registrations**
2. Click **"New registration"**
3. Fill in the details:
   - **Name**: `Your App Email Integration` (or any descriptive name)
   - **Supported account types**: Choose one:
     - **Single tenant**: Only your organization
     - **Multitenant**: Any Azure AD directory
     - **Personal + Work accounts**: Recommended for broader compatibility
   - **Redirect URI**:
     - Type: `Single-page application (SPA)`
     - URI: `https://127.0.0.1:5173` (or your app's URL)

### 1.3 Configure Authentication
1. Go to **Authentication** in your app registration
2. Under **Single-page application**, ensure your redirect URI is listed
3. Under **Implicit grant and hybrid flows**, check:
   - ✅ **Access tokens**
   - ✅ **ID tokens**

### 1.4 Set API Permissions
1. Go to **API permissions**
2. Click **"Add a permission"**
3. Select **Microsoft Graph**
4. Choose **Delegated permissions**
5. Add these permissions:
   - `Mail.Send` - Send emails as the user
   - `User.Read` - Read user profile
   - `Calendars.ReadWrite` - Read and write to user's calendar (for task due dates)
6. Click **"Grant admin consent"** (if you're an admin)

### 1.5 Get Your Client ID
1. Go to **Overview** in your app registration
2. Copy the **Application (client) ID**
3. Save this - you'll need it for configuration

## 🔧 **Step 2: Configure Your Application**

### 2.1 Create Environment File
Create a `.env` file in your project root:

```env
# Azure AD Configuration
VITE_AZURE_CLIENT_ID=your-client-id-from-step-1.5
VITE_AZURE_REDIRECT_URI=https://127.0.0.1:5173

# Optional: Specific tenant ID (leave empty for multi-tenant)
VITE_AZURE_TENANT_ID=
```

**Note**: Vite uses `import.meta.env` instead of `process.env` for environment variables. All variables must be prefixed with `VITE_` to be accessible in the browser.

### 2.2 Install Required Packages
Run this command in your terminal:

```bash
npm install @azure/msal-browser
```

Or with yarn:

```bash
yarn add @azure/msal-browser
```

## 🔧 **Step 3: Enable Real Authentication**

### 3.1 Update AuthService
The `src/services/authService.ts` file is currently using mock authentication. To enable real Azure AD:

1. **Uncomment the MSAL imports** at the top of the file
2. **Replace mock implementations** with actual MSAL calls
3. **Initialize MSAL** in the `initialize()` method

### 3.2 Test the Integration
1. Start your development server: `npm run dev`
2. Navigate to your app
3. Click on an email task to open the email composer
4. You should see a Microsoft sign-in popup
5. After signing in, you can send real emails through Outlook

## 🔧 **Step 4: Calendar Integration for Task Due Dates**

### 4.1 Calendar Permissions
The API permissions you added in Step 1.4 include `Calendars.ReadWrite`, which allows:
- Creating calendar events when tasks have due dates
- Setting reminders/notifications for task deadlines

### 4.2 Implementation
When you create or edit tasks with due dates in `/activities/PROJ-001`, the system will:
- Automatically create calendar events in Outlook
- Set appropriate reminders based on task priority
- Update calendar events when task dates change

## 🔧 **Step 5: Production Deployment**

### 5.1 Update Redirect URIs
When deploying to production:
1. Go back to your Azure app registration
2. Add your production URL to **Redirect URIs**
3. Update your `.env` file with production values

### 5.2 Security Considerations
- Never commit your `.env` file to version control
- Use different Azure app registrations for development and production
- Regularly review API permissions and remove unused ones

## 🔧 **Troubleshooting**

### Common Issues:

**"AADSTS50011: The reply URL specified in the request does not match"**
- Check that your redirect URI in Azure matches your app's URL exactly

**"Authentication failed"**
- Verify your Client ID is correct
- Check that API permissions are granted
- Ensure your app is running on HTTPS (required for Azure AD)

**"Insufficient privileges to complete the operation"**
- Make sure admin consent is granted for API permissions
- Check that the user has permission to send emails

### Need Help?
- Check the browser console for detailed error messages
- Review the Azure AD logs in the Azure Portal
- Ensure your development server is running on HTTPS

## 🎯 **What This Enables**

Once configured, your application will have:
- ✅ **Real email sending** through user's Outlook account
- ✅ **Calendar integration** for task due dates and notifications
- ✅ **Secure authentication** with Microsoft accounts
- ✅ **No hardcoded credentials** - uses OAuth 2.0 flow
- ✅ **User consent** - users control what permissions they grant

The email composer will now send actual emails, and task due dates will create real calendar events with notifications in Outlook!
