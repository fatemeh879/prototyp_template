# 🔍 How to Find Your Visma Tenant ID

## Quick Steps to Get Your Tenant ID

### Method 1: Visma App Store (Recommended)
1. **Go to**: https://apps.visma.com/myapps
2. **Log in** with your Visma credentials
3. **Click on your name/profile** in the top-right corner
4. **Look for "Tenant ID"** in the dropdown menu
5. **Copy the Tenant ID** (usually looks like: `12345678-1234-1234-1234-123456789abc`)

### Method 2: Visma.net Admin Portal
1. **Go to**: https://admin.visma.net/
2. **Navigate to "Company"** → Select your company
3. **Check if Visma App Store is activated**
4. **Go to "User and Roles"** → Select your user profile
5. **Ensure you have "Integration Admin" role**
6. **Look for Company ID or Tenant ID** in the settings

### Method 3: Developer Portal Integration
1. **Go back to**: https://developer.visma.com/
2. **Navigate to your integration**: `isv_MY-crmucs`
3. **Look for "Tenant ID" or "Company ID"** in the integration details
4. **Check the "Connected Companies" section**

---

## What Does a Tenant ID Look Like?

Tenant IDs are usually in one of these formats:
- **GUID format**: `12345678-1234-1234-1234-123456789abc`
- **Numeric format**: `123456`
- **Company code**: `COMPANY001`

---

## ⚠️ Important Notes

1. **You need Integration Admin role** to see Tenant ID
2. **Visma App Store must be enabled** for your company
3. **The company administrator might need to approve** your application first

---

## 🚨 If You Can't Find It

**Contact your Visma administrator** or **Visma support** and ask for:
- Your company's **Tenant ID** for API integration
- Confirmation that your user has **Integration Admin** role
- Verification that **Visma App Store is enabled**

---

## Next Steps

Once you find your Tenant ID:
1. **Copy it exactly** (including dashes if it's a GUID)
2. **Send it to me** so I can update the configuration
3. **We'll test the connection** and start pulling real data!

**Example message to send me:**
```
My Tenant ID is: 12345678-1234-1234-1234-123456789abc
```
