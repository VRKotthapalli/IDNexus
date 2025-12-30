# Supabase Auth Integration Guide

This project is fully integrated with Supabase Authentication using the Next.js App Router pattern with cookie-based sessions.

## 📦 Dependencies

All required packages are already installed:
- `@supabase/supabase-js` - Core Supabase client
- `@supabase/auth-helpers-nextjs` - Next.js App Router helpers

## 🔧 Environment Variables

Make sure you have these in your `.env.local` file:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

## 📁 Helper Files

### 1. Client Components (`lib/supabaseClient.ts`)

Use `createSupabaseBrowserClient()` in components marked with `'use client'`:

```tsx
'use client'
import { createSupabaseBrowserClient } from '@/lib/supabaseClient'

export function LoginForm() {
  const supabase = createSupabaseBrowserClient()
  
  const handleLogin = async (email: string, password: string) => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })
    // Handle response
  }
  
  return (
    // Your form JSX
  )
}
```

**Use cases:**
- Login forms
- Sign up forms
- Client-side auth state checks
- Any interactive auth components

### 2. Server Components (`lib/supabaseServer.ts`)

Use `getSupabaseServerClient()` in Server Components (default in App Router):

```tsx
import { getSupabaseServerClient } from '@/lib/supabaseServer'
import { redirect } from 'next/navigation'

export default async function ProtectedPage() {
  const supabase = getSupabaseServerClient()
  const { data: { user }, error } = await supabase.auth.getUser()
  
  if (!user) {
    redirect('/login')
  }
  
  return <div>Welcome, {user.email}!</div>
}
```

**Use cases:**
- Protected pages (admin, org dashboards)
- Reading user data server-side
- Server-side redirects based on auth state
- Layout components that need user info

### 3. Route Handlers (`lib/supabaseRoute.ts`)

Use `getSupabaseRouteClient()` in API routes (`app/api/.../route.ts`):

```tsx
import { getSupabaseRouteClient } from '@/lib/supabaseRoute'
import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  const supabase = getSupabaseRouteClient()
  const { data: { user } } = await supabase.auth.getUser()
  
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  
  // Handle authenticated request
  return NextResponse.json({ success: true })
}
```

**Use cases:**
- API endpoints that need authentication
- Custom auth logic
- Webhook handlers
- Data mutations requiring auth

## 🔐 Auth Routes

### `/auth/callback` - OAuth & Email Confirmation

This route handles:
- OAuth provider redirects (Google, GitHub, etc.)
- Email confirmation links
- Password reset callbacks

Automatically redirects to `/` after successful authentication.

### `/auth/signout` - Logout

POST to this route to sign out:

```tsx
await fetch('/auth/signout', { method: 'POST' })
```

## 🧩 Components

### `LogoutButton`

A ready-to-use logout button component:

```tsx
import { LogoutButton } from '@/components/logout-button'

export default function Dashboard() {
  return (
    <div>
      <LogoutButton />
    </div>
  )
}
```

## 📄 Example: Profile Page

See `app/profile/page.tsx` for a complete example of:
- Reading authenticated user in a Server Component
- Redirecting unauthenticated users
- Displaying user information
- Using the LogoutButton component

## 🛡️ Protecting Routes

### Server Component Protection

```tsx
import { getSupabaseServerClient } from '@/lib/supabaseServer'
import { redirect } from 'next/navigation'

export default async function AdminPage() {
  const supabase = getSupabaseServerClient()
  const { data: { user } } = await supabase.auth.getUser()
  
  if (!user) {
    redirect('/login')
  }
  
  // Check user role if needed
  // const { data: profile } = await supabase
  //   .from('profiles')
  //   .select('role')
  //   .eq('id', user.id)
  //   .single()
  
  // if (profile?.role !== 'admin') {
  //   redirect('/unauthorized')
  // }
  
  return <div>Admin Dashboard</div>
}
```

### Client Component Protection

```tsx
'use client'
import { createSupabaseBrowserClient } from '@/lib/supabaseClient'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'

export function ProtectedComponent() {
  const supabase = createSupabaseBrowserClient()
  const router = useRouter()
  const [user, setUser] = useState(null)
  
  useEffect(() => {
    supabase.auth.getUser().then(({ data: { user } }) => {
      if (!user) {
        router.push('/login')
      } else {
        setUser(user)
      }
    })
  }, [])
  
  if (!user) return null
  
  return <div>Protected Content</div>
}
```

## 🔄 Session Management

Sessions are automatically managed via cookies. The auth helpers handle:
- Cookie storage and retrieval
- Session refresh
- Token expiration handling

No manual cookie management needed!

## 📝 Next Steps

1. **Generate Database Types** (optional but recommended):
   ```bash
   npx supabase gen types typescript --project-id YOUR_PROJECT_ID > lib/database.types.ts
   ```
   Then update `lib/types.ts` to import and use the generated types.

2. **Set up your Supabase project:**
   - Enable Email/Password auth in Supabase Dashboard
   - Configure OAuth providers if needed
   - Set up email templates

3. **Create login/signup forms** using `createSupabaseBrowserClient()`

4. **Protect your admin/org routes** using `getSupabaseServerClient()`

## 🚀 Quick Start Example

1. Create a login form at `app/login/page.tsx`:
   ```tsx
   'use client'
   import { createSupabaseBrowserClient } from '@/lib/supabaseClient'
   import { useRouter } from 'next/navigation'
   
   export default function LoginPage() {
     const supabase = createSupabaseBrowserClient()
     const router = useRouter()
     
     const handleLogin = async (e: FormEvent) => {
       e.preventDefault()
       const formData = new FormData(e.target)
       const { data, error } = await supabase.auth.signInWithPassword({
         email: formData.get('email') as string,
         password: formData.get('password') as string,
       })
       
       if (data.user) {
         router.push('/profile')
         router.refresh()
       }
     }
     
     return (
       <form onSubmit={handleLogin}>
         {/* Form fields */}
       </form>
     )
   }
   ```

2. Protect a page:
   ```tsx
   import { getSupabaseServerClient } from '@/lib/supabaseServer'
   import { redirect } from 'next/navigation'
   
   export default async function Dashboard() {
     const supabase = getSupabaseServerClient()
     const { data: { user } } = await supabase.auth.getUser()
     
     if (!user) redirect('/login')
     
     return <div>Dashboard for {user.email}</div>
   }
   ```

That's it! Your Supabase Auth is fully wired and ready to use.

