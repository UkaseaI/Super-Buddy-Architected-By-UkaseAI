# Custom Domain Setup Guide for UkaseAI Super Buddy

## Your Current Firebase Hosting URL
**https://ukaseapp.web.app**

## Step 1: Set up Custom Domain in Firebase Console

1. Go to [Firebase Console](https://console.firebase.google.com/project/ukaseapp/overview)
2. Click on "Hosting" in the left sidebar
3. Click on "Custom domains" tab
4. Click "Add custom domain"
5. Enter your domain from Hostinger (e.g., `yourdomain.com` or `www.yourdomain.com`)
6. Click "Continue"

## Step 2: Configure DNS in Hostinger

Firebase will provide you with DNS records to add. You'll need to add these in your Hostinger control panel:

### Option A: Using A Records (Recommended)
Add these A records in your Hostinger DNS settings:

```
Type: A
Name: @
Value: 151.101.1.195
TTL: 3600

Type: A  
Name: @
Value: 151.101.65.195
TTL: 3600
```

### Option B: Using CNAME Record
If you want to use a subdomain (e.g., `app.yourdomain.com`):

```
Type: CNAME
Name: app (or your preferred subdomain)
Value: ukaseapp.web.app
TTL: 3600
```

## Step 3: Verify Domain in Firebase

1. After adding DNS records, wait 5-10 minutes for propagation
2. Go back to Firebase Console > Hosting > Custom domains
3. Click "Verify" next to your domain
4. Once verified, click "Continue"

## Step 4: SSL Certificate (Automatic)

Firebase will automatically provision an SSL certificate for your custom domain.

## Step 5: Test Your Custom Domain

Once setup is complete, your app will be accessible at:
- `https://yourdomain.com` (if using A records)
- `https://app.yourdomain.com` (if using CNAME)

## Troubleshooting

### DNS Propagation
- DNS changes can take up to 48 hours to propagate globally
- You can check propagation using tools like [whatsmydns.net](https://whatsmydns.net)

### Common Issues
1. **Domain not verified**: Wait longer for DNS propagation
2. **SSL certificate issues**: Firebase handles this automatically
3. **Redirect issues**: Check your DNS records are correct

## Automatic Deployment Setup

To enable automatic deployment when you push to GitHub:

1. Create a GitHub repository and push your code
2. In Firebase Console, go to Hosting > Custom domains
3. Enable "GitHub Actions" for automatic deployment
4. Add the Firebase token as a GitHub secret

## Support

If you encounter issues:
1. Check Firebase Console for error messages
2. Verify DNS records in Hostinger
3. Contact Firebase support if needed

Your app is now live at: **https://ukaseapp.web.app** 