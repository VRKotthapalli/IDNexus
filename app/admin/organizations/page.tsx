import { getSupabaseServerClient } from '@/lib/supabaseServer';
import { Card } from '@/components/ui/card';
import { Building2, Mail, Phone, Calendar } from 'lucide-react';

export default async function OrganizationsPage() {
  const supabase = getSupabaseServerClient();

  const { data: organizations } = await supabase
    .from('organizations')
    .select('id, name, email, phone, created_at')
    .order('created_at', { ascending: false });

  const orgsList = organizations || [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-blue-900">Organizations</h1>
        <p className="text-blue-600 mt-1">Manage school organizations</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {orgsList.length > 0 ? (
          orgsList.map((org: {
            id: string;
            name: string;
            email?: string | null;
            phone?: string | null;
            created_at: string;
          }) => (
            <Card key={org.id} className="p-6">
              <div className="flex items-start gap-3">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Building2 className="h-6 w-6 text-blue-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-gray-900 truncate">
                    {org.name}
                  </h3>
                  {org.email && (
                    <div className="flex items-center gap-2 mt-2 text-sm text-gray-600">
                      <Mail className="h-4 w-4" />
                      <span className="truncate">{org.email}</span>
                    </div>
                  )}
                  {org.phone && (
                    <div className="flex items-center gap-2 mt-1 text-sm text-gray-600">
                      <Phone className="h-4 w-4" />
                      <span>{org.phone}</span>
                    </div>
                  )}
                  <div className="flex items-center gap-2 mt-2 text-xs text-gray-500">
                    <Calendar className="h-3 w-3" />
                    Joined {new Date(org.created_at).toLocaleDateString()}
                  </div>
                </div>
              </div>
            </Card>
          ))
        ) : (
          <Card className="p-12 col-span-full text-center">
            <Building2 className="h-12 w-12 mx-auto mb-3 text-gray-400" />
            <p className="text-gray-500">No organizations found</p>
          </Card>
        )}
      </div>
    </div>
  );
}

