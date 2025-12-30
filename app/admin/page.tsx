import { getSupabaseServerClient } from '@/lib/supabaseServer';
import StatsCard from '@/components/admin/stats-card';
import { Card } from '@/components/ui/card';
import {
  Building2,
  Users,
  FileText,
  Clock,
  CheckCircle,
  AlertCircle,
} from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

/**
 * Admin Dashboard - Main overview page
 * Shows statistics and recent orders from schools
 */
export default async function AdminDashboard() {
  const supabase = getSupabaseServerClient();

  // Fetch statistics
  // Note: These queries assume you have 'organizations' and 'orders' tables
  // For now, we'll use placeholder data structure

  // Get total organizations count
  const { count: orgCount } = await supabase
    .from('organizations')
    .select('*', { count: 'exact', head: true });

  // Get total users count (from profiles)
  const { count: userCount } = await supabase
    .from('profiles')
    .select('*', { count: 'exact', head: true });

  // Get orders statistics
  const { data: ordersData } = await supabase.from('orders').select('status');

  const orders = ordersData || [];
  const receivedCount = orders.filter((o) => o.status === 'received').length;
  const inProgressCount = orders.filter(
    (o) => o.status === 'in-progress' || o.status === 'processing',
  ).length;
  const completedCount = orders.filter((o) => o.status === 'completed').length;

  // Get recent orders
  const { data: recentOrders } = await supabase
    .from('orders')
    .select(
      'id, status, student_count, created_at, organizations(name, id)',
    )
    .order('created_at', { ascending: false })
    .limit(5);

  const getStatusBadge = (status: string) => {
    const baseClasses = 'inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium';
    switch (status) {
      case 'received':
        return `${baseClasses} bg-blue-100 text-blue-800`;
      case 'in-progress':
      case 'processing':
        return `${baseClasses} bg-yellow-100 text-yellow-800`;
      case 'completed':
        return `${baseClasses} bg-green-100 text-green-800`;
      default:
        return `${baseClasses} bg-gray-100 text-gray-800`;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'received':
        return <AlertCircle className="h-3 w-3" />;
      case 'in-progress':
      case 'processing':
        return <Clock className="h-3 w-3" />;
      case 'completed':
        return <CheckCircle className="h-3 w-3" />;
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-blue-900">Admin Overview</h1>
        <p className="text-blue-600 mt-1">
          High-level summary of platform activity and order management
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          title="Total Organizations"
          value={orgCount || 0}
          description="Schools registered"
          accentColor="blue"
        />
        <StatsCard
          title="Total Users"
          value={userCount || 0}
          description="Active users"
          accentColor="blue"
        />
        <StatsCard
          title="Pending Orders"
          value={receivedCount + inProgressCount}
          description={`${receivedCount} received, ${inProgressCount} in progress`}
          accentColor="yellow"
        />
        <StatsCard
          title="Completed Orders"
          value={completedCount}
          description="Successfully processed"
          accentColor="green"
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Orders - Takes 2 columns */}
        <div className="lg:col-span-2">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">
                Recent Orders
              </h2>
              <Link href="/admin/orders">
                <Button variant="ghost" size="sm">
                  View All
                </Button>
              </Link>
            </div>

            {recentOrders && recentOrders.length > 0 ? (
              <div className="space-y-3">
                {recentOrders.map((order: {
                  id: string;
                  status: string;
                  student_count: number;
                  created_at: string;
                  organizations?: unknown;
                }) => {
                  const org = Array.isArray(order.organizations)
                    ? order.organizations[0]
                    : order.organizations;
                  return (
                    <div
                      key={order.id}
                      className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200"
                    >
                      <div className="flex-1">
                        <div className="flex items-center gap-3">
                          <div>
                            <p className="font-medium text-gray-900">
                              {org?.name || 'Unknown School'}
                            </p>
                          <p className="text-sm text-gray-500 mt-0.5">
                            {order.student_count || 0} student
                            {order.student_count !== 1 ? 's' : ''} •{' '}
                            {new Date(order.created_at).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={getStatusBadge(order.status)}>
                        {getStatusIcon(order.status)}
                        {order.status.replace('-', ' ')}
                      </span>
                      <Link href={`/admin/orders/${order.id}`}>
                        <Button variant="ghost" size="sm">
                          View
                        </Button>
                      </Link>
                    </div>
                  </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-8 text-gray-500">
                <FileText className="h-12 w-12 mx-auto mb-3 text-gray-400" />
                <p>No orders yet</p>
                <p className="text-sm mt-1">
                  Orders from schools will appear here
                </p>
              </div>
            )}
          </Card>
        </div>

        {/* Quick Actions - Takes 1 column */}
        <div>
          <Card className="p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Quick Actions
            </h2>
            <div className="space-y-2">
              <Link href="/admin/organizations">
                <Button variant="outline" className="w-full justify-start">
                  <Building2 className="h-4 w-4 mr-2" />
                  View All Organizations
                </Button>
              </Link>
              <Link href="/admin/orders">
                <Button variant="outline" className="w-full justify-start">
                  <FileText className="h-4 w-4 mr-2" />
                  Manage Orders
                </Button>
              </Link>
              <Link href="/admin/users">
                <Button variant="outline" className="w-full justify-start">
                  <Users className="h-4 w-4 mr-2" />
                  View All Users
                </Button>
              </Link>
            </div>
          </Card>

          {/* Order Status Summary */}
          <Card className="p-6 mt-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Order Status
            </h2>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <AlertCircle className="h-4 w-4 text-blue-600" />
                  <span className="text-sm text-gray-700">Received</span>
                </div>
                <span className="text-sm font-semibold text-gray-900">
                  {receivedCount}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-yellow-600" />
                  <span className="text-sm text-gray-700">In Progress</span>
                </div>
                <span className="text-sm font-semibold text-gray-900">
                  {inProgressCount}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span className="text-sm text-gray-700">Completed</span>
                </div>
                <span className="text-sm font-semibold text-gray-900">
                  {completedCount}
                </span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
