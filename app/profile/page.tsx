import { getSupabaseServerClient } from '@/lib/supabaseServer';
import { redirect } from 'next/navigation';
import { Card } from '@/components/ui/card';
import { LogoutButton } from '@/components/logout-button';
import { User, Mail, Shield } from 'lucide-react';

/**
 * Example profile page demonstrating how to read the authenticated user
 * in a Server Component using getSupabaseServerClient().
 */
export default async function ProfilePage() {
  const supabase = getSupabaseServerClient();
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    redirect('/login');
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900">Profile</h1>
            <LogoutButton />
          </div>

          <Card className="p-8">
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center">
                  <User className="h-8 w-8 text-primary-600" />
                </div>
                <div>
                  <h2 className="text-2xl font-semibold text-gray-900">
                    {user.user_metadata?.full_name || user.email?.split('@')[0] || 'User'}
                  </h2>
                  <p className="text-gray-600">Authenticated User</p>
                </div>
              </div>

              <div className="border-t border-gray-200 pt-6 space-y-4">
                <div className="flex items-start gap-4">
                  <Mail className="h-5 w-5 text-gray-400 mt-0.5" />
                  <div>
                    <p className="text-sm text-gray-500">Email</p>
                    <p className="text-gray-900">{user.email}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Shield className="h-5 w-5 text-gray-400 mt-0.5" />
                  <div>
                    <p className="text-sm text-gray-500">User ID</p>
                    <p className="text-gray-900 font-mono text-sm">{user.id}</p>
                  </div>
                </div>

                {user.user_metadata && Object.keys(user.user_metadata).length > 0 && (
                  <div className="pt-4 border-t border-gray-200">
                    <p className="text-sm text-gray-500 mb-2">Metadata</p>
                    <pre className="text-xs bg-gray-50 p-4 rounded overflow-auto">
                      {JSON.stringify(user.user_metadata, null, 2)}
                    </pre>
                  </div>
                )}
              </div>
            </div>
          </Card>

          <div className="mt-8 p-4 bg-blue-50 rounded-lg">
            <p className="text-sm text-blue-800">
              <strong>Note:</strong> This page demonstrates reading the authenticated user in a Server
              Component. The user data is fetched server-side using{' '}
              <code className="bg-blue-100 px-1 rounded">getSupabaseServerClient()</code>.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

