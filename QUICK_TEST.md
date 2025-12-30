# Quick Testing Steps

## 1. Setup (One-time)

```bash
# Make sure dependencies are installed
npm install

# Start dev server
npm run dev
```

## 2. Database Setup

1. Open Supabase Dashboard → SQL Editor
2. Run `supabase_setup.sql`
3. Run `supabase_orders_setup.sql`

## 3. Create Admin User

### In Supabase Dashboard:

1. **Authentication** → **Users** → **Add user**
2. Create user with email and password
3. **Copy the user's UUID**

### Set Role to Admin:

```sql
-- In SQL Editor, replace UUID with your user's UUID
UPDATE public.profiles 
SET role = 'admin' 
WHERE id = 'paste-user-uuid-here';
```

**OR** if you know the email:

```sql
UPDATE public.profiles 
SET role = 'admin' 
WHERE email = 'your-email@example.com';
```

## 4. Test Login

1. Go to `http://localhost:3000/login`
2. Click "Admin" tab
3. Enter your email and password
4. Click "Login as Admin"
5. Should redirect to `/admin` dashboard

## 5. Verify Dashboard

You should see:
- ✅ Statistics cards
- ✅ Navigation sidebar
- ✅ Recent orders section
- ✅ User email in topbar
- ✅ Logout button

## 6. Test Navigation

- Click "Orders" → Should show orders page
- Click "Organizations" → Should show organizations page
- Click "Users" → Should show users page
- Click "Overview" → Should return to dashboard

## 7. Create Test Data (Optional)

```sql
-- Create test organization
INSERT INTO public.organizations (name, email)
VALUES ('Test School', 'school@test.com')
RETURNING id;

-- Create test order (use the organization ID from above)
INSERT INTO public.orders (organization_id, status, student_count)
VALUES ('org-id-from-above', 'received', 50);
```

Refresh dashboard to see test data!

## Troubleshooting

**Can't login?**
- Check user exists in `auth.users`
- Check profile exists in `public.profiles`
- Check role is set to 'admin'

**Empty dashboard?**
- Normal if no data exists yet
- Create test data using step 7

**Getting redirected?**
- Your user role is not 'admin'
- Run the UPDATE query from step 3

