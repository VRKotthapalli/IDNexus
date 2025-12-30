# Vercel Deployment Guide

## Environment Variables Setup

To deploy successfully to Vercel, you **must** add these environment variables in your Vercel project settings:

### Required Environment Variables

1. Go to your Vercel project dashboard
2. Navigate to **Settings** → **Environment Variables**
3. Add the following variables:

```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### How to Add Environment Variables in Vercel

1. **Via Dashboard:**
   - Go to your project on Vercel
   - Click **Settings**
   - Click **Environment Variables**
   - Click **Add New**
   - Enter variable name and value
   - Select environments (Production, Preview, Development)
   - Click **Save**

2. **Via Vercel CLI:**
   ```bash
   vercel env add NEXT_PUBLIC_SUPABASE_URL
   vercel env add NEXT_PUBLIC_SUPABASE_ANON_KEY
   ```

### Important Notes

- **NEXT_PUBLIC_** prefix is required for client-side accessible variables
- Make sure to add these to **all environments** (Production, Preview, Development)
- After adding env vars, you may need to **redeploy** your project
- Never commit `.env.local` to git - these should only be in Vercel

### Verification

After adding environment variables:
1. Trigger a new deployment
2. Check the build logs to ensure no errors
3. Test the login functionality on the deployed site

### Common Issues

**Error: "either NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY env variables or supabaseUrl and supabaseKey are required!"**

- **Solution:** Make sure you've added both environment variables in Vercel
- Check that variable names are exactly correct (case-sensitive)
- Ensure variables are added to the correct environment (Production/Preview)

**Build succeeds but app doesn't work:**

- Check that variables are set for the correct environment
- Verify the values are correct (no extra spaces, correct URLs)
- Clear Vercel cache and redeploy

