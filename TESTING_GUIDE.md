# Testing Guide for Admin Dashboard

This guide will help you test the admin dashboard step by step.

## Prerequisites

1. **Supabase Project Setup**
   - Make sure you have a Supabase project created
   - Your `.env.local` file has the correct credentials:
     ```env
     NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
     NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
     ```

2. **Database Tables**
   - Run the SQL files to create necessary tables (see below)

## Step 1: Set Up Database Tables

### 1.1 Run Profiles Table SQL

1. Open your Supabase Dashboard
2. Go to **SQL Editor**
3. Copy and paste the contents of `supabase_setup.sql`
4. Click **Run** (or press Cmd/Ctrl + Enter)
5. Verify success - you should see "Success. No rows returned"

### 1.2 Run Orders & Organizations SQL

1. In the SQL Editor, copy and paste the contents of `supabase_orders_setup.sql`
2. Click **Run**
3. Verify success

### 1.3 Verify Tables Were Created

Run this query to verify:

```sql
SELECT table_name 
FROM information_schema.tables 
WHERE table_schema = 'public' 
AND table_name IN ('profiles', 'organizations', 'orders', 'students');
```

You should see all 4 tables listed.

## Step 2: Create an Admin User

### Option A: Create User via Supabase Dashboard

1. Go to **Authentication** → **Users** in Supabase Dashboard
2. Click **Add user** → **Create new user**
3. Enter:
   - Email: `admin@test.com` (or your preferred email)
   - Password: `testpassword123` (choose a strong password)
   - Auto Confirm User: ✅ (check this box)
4. Click **Create user**
5. Copy the user's UUID (you'll need this)

### Option B: Create User via Signup (then promote to admin)

1. Start your dev server: `npm run dev`
2. Go to `http://localhost:3000/signup` (if you have a signup page)
3. Create an account
4. Note the email you used

### Step 2.1: Set User Role to Admin

After creating the user, you need to set their role to 'admin' in the profiles table:

```sql
-- Replace 'admin@test.com' with the email you used
UPDATE public.profiles 
SET role = 'admin' 
WHERE email = 'admin@test.com';
```

**OR** if you know the user's UUID:

```sql
-- Replace the UUID with your user's UUID
UPDATE public.profiles 
SET role = 'admin' 
WHERE id = 'your-user-uuid-here';
```

Verify the update:

```sql
SELECT id, email, role 
FROM public.profiles 
WHERE email = 'admin@test.com';
```

You should see `role = 'admin'`.

## Step 3: Start Your Development Server

```bash
npm run dev
```

The app should start on `http://localhost:3000`

## Step 4: Test Login Flow

1. **Go to Login Page**
   - Navigate to `http://localhost:3000/login`
   - You should see the login form with Admin/Organization tabs

2. **Select Admin Tab**
   - Click on the "Admin" tab
   - It should be highlighted

3. **Enter Credentials**
   - Email: `admin@test.com` (or the email you created)
   - Password: The password you set
   - Click "Login as Admin"

4. **Successful Login**
   - You should be redirected to `/admin`
   - You should see the Admin Dashboard

5. **Verify Redirect**
   - If you're NOT an admin, you'll be redirected to `/org` or `/login`
   - If you ARE an admin, you should see the dashboard

## Step 5: Test Admin Dashboard Features

### 5.1 Dashboard Overview (`/admin`)

1. **Check Statistics Cards**
   - Should show counts for Organizations, Users, Pending Orders, Completed Orders
   - Initially may show 0s if no data exists

2. **Check Recent Orders Section**
   - Should display recent orders (or empty state if none)
   - Should show organization name, student count, status, date

3. **Check Quick Actions**
   - Links to Organizations, Orders, Users pages
   - Should navigate correctly

4. **Check Order Status Summary**
   - Should show counts for Received, In Progress, Completed

### 5.2 Navigation Sidebar

1. **Test Navigation Links**
   - Click "Overview" → should go to `/admin`
   - Click "Orders" → should go to `/admin/orders`
   - Click "Organizations" → should go to `/admin/organizations`
   - Click "Users" → should go to `/admin/users`
   - Click "Settings" → should go to `/admin/settings`
   - Active route should be highlighted

### 5.3 Orders Page (`/admin/orders`)

1. **View Orders List**
   - Should show all orders in a table
   - Should display: Organization, Students, Status, Created date, Actions

2. **Test Order Status Updates** (if you have test orders)
   - Find an order with status "received"
   - Click "Start Processing" button
   - Status should change to "in-progress"
   - Click "Mark as Completed"
   - Status should change to "completed"

### 5.4 Test Order Status Update API

If you want to test the API directly:

```bash
# First, get your session cookie from browser DevTools
# Then test the API endpoint
curl -X PATCH http://localhost:3000/api/admin/orders/[order-id]/status \
  -H "Content-Type: application/json" \
  -H "Cookie: your-session-cookie" \
  -d '{"status": "in-progress"}'
```

### 5.5 Organizations Page (`/admin/organizations`)

1. **View Organizations**
   - Should list all organizations (schools)
   - Shows name, email, phone, join date
   - Empty state if no organizations exist

### 5.6 Users Page (`/admin/users`)

1. **View Users**
   - Should list all users with their roles
   - Shows email, name, role badge, join date
   - You should see your admin user listed

### 5.7 Topbar Features

1. **User Email Display**
   - Should show your email address in the top right

2. **Logout Button**
   - Click "Logout"
   - Should redirect to `/login`
   - Should clear your session

## Step 6: Create Test Data (Optional)

To fully test the dashboard, you may want to create some test data:

### 6.1 Create a Test Organization

```sql
INSERT INTO public.organizations (name, email, phone)
VALUES ('Test School', 'school@test.com', '123-456-7890');
```

### 6.2 Create Test Orders

```sql
-- Get organization ID first
SELECT id FROM public.organizations WHERE name = 'Test School';

-- Then create an order (replace the UUID with actual organization_id)
INSERT INTO public.orders (organization_id, status, student_count)
VALUES (
  'your-organization-uuid-here',
  'received',
  50
);

-- Create another order with different status
INSERT INTO public.orders (organization_id, status, student_count)
VALUES (
  'your-organization-uuid-here',
  'in-progress',
  75
);
```

### 6.3 Verify Test Data

```sql
SELECT 
  o.id,
  o.status,
  o.student_count,
  org.name as organization_name
FROM public.orders o
JOIN public.organizations org ON o.organization_id = org.id;
```

## Step 7: Test Protected Routes

1. **Test Non-Admin Access**
   - Create a regular user (not admin)
   - Try to access `/admin`
   - Should redirect to `/org` or `/login`

2. **Test Unauthenticated Access**
   - Log out
   - Try to access `/admin` directly
   - Should redirect to `/login`

## Step 8: Common Issues & Solutions

### Issue: "Unable to retrieve user profile"

**Solution**: Make sure the profiles table was created and the user has a profile row. Check:

```sql
SELECT * FROM public.profiles WHERE email = 'admin@test.com';
```

If no row exists, the trigger should have created one. If not, create manually:

```sql
-- Get user ID first
SELECT id FROM auth.users WHERE email = 'admin@test.com';

-- Insert profile (replace UUID)
INSERT INTO public.profiles (id, email, role)
VALUES ('user-uuid-here', 'admin@test.com', 'admin');
```

### Issue: "This account is not an admin account"

**Solution**: The user's role is not set to 'admin'. Run:

```sql
UPDATE public.profiles 
SET role = 'admin' 
WHERE email = 'admin@test.com';
```

### Issue: Tables don't exist

**Solution**: Make sure you ran both SQL files:
- `supabase_setup.sql`
- `supabase_orders_setup.sql`

### Issue: Cannot update order status

**Solution**: 
- Check browser console for errors
- Verify the API route is working
- Check that you're authenticated
- Verify the order ID exists

### Issue: Empty dashboard (no data)

**Solution**: This is normal if you haven't created any organizations or orders yet. Create test data using Step 6.

## Step 9: Browser DevTools Tips

1. **Check Network Tab**
   - See API requests
   - Check for 401/403 errors
   - Verify Supabase queries

2. **Check Console**
   - Look for JavaScript errors
   - Check for authentication errors

3. **Check Application Tab**
   - Verify cookies are set (Supabase session)
   - Check local storage

## Quick Test Checklist

- [ ] Database tables created
- [ ] Admin user created and role set
- [ ] Can log in as admin
- [ ] Redirected to `/admin` after login
- [ ] Dashboard displays correctly
- [ ] Navigation sidebar works
- [ ] All pages accessible
- [ ] Order status updates work
- [ ] Logout works
- [ ] Non-admin users cannot access `/admin`

## Next Steps

Once admin dashboard testing is complete:
1. Test the Organization Dashboard (for school users)
2. Create signup flow for organizations
3. Test order creation flow
4. Test student data entry

## Need Help?

- Check Supabase logs in Dashboard → Logs
- Check browser console for errors
- Verify environment variables in `.env.local`
- Check Supabase RLS policies if data access issues

