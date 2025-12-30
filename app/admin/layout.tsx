import { redirect } from 'next/navigation';
import { getSupabaseServerClient } from '@/lib/supabaseServer';
import AdminSidebar from '@/components/admin/sidebar';
import AdminTopbar from '@/components/admin/topbar';
import { SidebarProvider } from '@/components/admin/sidebar-toggle';
import { SidebarContentWrapper } from '@/components/admin/sidebar-content-wrapper';

/**
 * Admin Layout with protected routing
 * Only users with role 'admin' can access this layout
 */
export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = getSupabaseServerClient();

  // Check authentication
  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) {
    redirect('/login');
  }

  // Check user role
  const { data: profile, error: profileError } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', user.id)
    .single();

  if (profileError || !profile) {
    redirect('/login');
  }

  // Redirect non-admins to organization dashboard
  if (profile.role !== 'admin') {
    redirect('/org');
  }

  return (
    <SidebarProvider>
      <div className="min-h-screen bg-blue-50">
        <AdminSidebar />
        {/* Main content area - adjusts margin based on sidebar state */}
        <SidebarContentWrapper>
          <AdminTopbar userEmail={user.email || 'Admin'} />
          <main className="flex-1 p-4 sm:p-6 lg:px-8 overflow-y-auto">
            {children}
          </main>
        </SidebarContentWrapper>
      </div>
    </SidebarProvider>
  );
}
