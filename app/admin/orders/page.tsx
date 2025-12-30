import { getSupabaseServerClient } from '@/lib/supabaseServer';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  AlertCircle,
  Clock,
  CheckCircle,
  Building2,
  Users,
  Calendar,
} from 'lucide-react';
import Link from 'next/link';
import OrderStatusButton from '@/components/admin/order-status-button';

/**
 * Orders Management Page
 * Admin can view all orders and change their status
 */
export default async function OrdersPage() {
  const supabase = getSupabaseServerClient();

  // Fetch all orders with organization details
  const { data: orders } = await supabase
    .from('orders')
    .select(
      'id, status, student_count, created_at, updated_at, organizations(name, id)',
    )
    .order('created_at', { ascending: false });

  const ordersList = orders || [];

  const getStatusBadge = (status: string) => {
    const baseClasses =
      'inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium';
    switch (status) {
      case 'received':
        return `${baseClasses} bg-blue-100 text-blue-800 border border-blue-200`;
      case 'in-progress':
      case 'processing':
        return `${baseClasses} bg-yellow-100 text-yellow-800 border border-yellow-200`;
      case 'completed':
        return `${baseClasses} bg-green-100 text-green-800 border border-green-200`;
      default:
        return `${baseClasses} bg-gray-100 text-gray-800 border border-gray-200`;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'received':
        return <AlertCircle className="h-3.5 w-3.5" />;
      case 'in-progress':
      case 'processing':
        return <Clock className="h-3.5 w-3.5" />;
      case 'completed':
        return <CheckCircle className="h-3.5 w-3.5" />;
      default:
        return null;
    }
  };

  // Group orders by status
  const receivedOrders = ordersList.filter((o) => o.status === 'received');
  const inProgressOrders = ordersList.filter(
    (o) => o.status === 'in-progress' || o.status === 'processing',
  );
  const completedOrders = ordersList.filter((o) => o.status === 'completed');

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-blue-900">Order Management</h1>
          <p className="text-blue-600 mt-1">
            Review and process ID card orders from schools
          </p>
        </div>
      </div>

      {/* Status Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="p-4 bg-blue-50 border-blue-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-blue-600 font-medium">Received</p>
              <p className="text-2xl font-bold text-blue-900">
                {receivedOrders.length}
              </p>
            </div>
            <AlertCircle className="h-8 w-8 text-blue-600" />
          </div>
        </Card>
        <Card className="p-4 bg-yellow-50 border-yellow-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-yellow-600 font-medium">
                In Progress
              </p>
              <p className="text-2xl font-bold text-yellow-900">
                {inProgressOrders.length}
              </p>
            </div>
            <Clock className="h-8 w-8 text-yellow-600" />
          </div>
        </Card>
        <Card className="p-4 bg-green-50 border-green-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-green-600 font-medium">Completed</p>
              <p className="text-2xl font-bold text-green-900">
                {completedOrders.length}
              </p>
            </div>
            <CheckCircle className="h-8 w-8 text-green-600" />
          </div>
        </Card>
      </div>

      {/* Orders Table */}
      <Card className="p-6">
        <div className="overflow-x-auto">
          {ordersList.length > 0 ? (
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
                    Organization
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
                    Students
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
                    Status
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
                    Created
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {ordersList.map((order: {
                  id: string;
                  status: string;
                  student_count: number;
                  created_at: string;
                  updated_at: string;
                  organizations?: unknown;
                }) => {
                  const org = Array.isArray(order.organizations)
                    ? order.organizations[0]
                    : order.organizations;
                  return (
                    <tr key={order.id} className="hover:bg-gray-50">
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-2">
                          <Building2 className="h-4 w-4 text-gray-400" />
                          <span className="font-medium text-gray-900">
                            {org?.name || 'Unknown School'}
                          </span>
                        </div>
                      </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-2">
                        <Users className="h-4 w-4 text-gray-400" />
                        <span className="text-gray-700">
                          {order.student_count || 0}
                        </span>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <span className={getStatusBadge(order.status)}>
                        {getStatusIcon(order.status)}
                        {order.status.replace('-', ' ')}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Calendar className="h-4 w-4" />
                        {new Date(order.created_at).toLocaleDateString()}
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-2">
                        <OrderStatusButton
                          orderId={order.id}
                          currentStatus={order.status}
                        />
                        <Link href={`/admin/orders/${order.id}`}>
                          <Button variant="ghost" size="sm">
                            View Details
                          </Button>
                        </Link>
                      </div>
                    </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          ) : (
            <div className="text-center py-12 text-gray-500">
              <AlertCircle className="h-12 w-12 mx-auto mb-3 text-gray-400" />
              <p className="font-medium">No orders found</p>
              <p className="text-sm mt-1">
                Orders from schools will appear here once they are submitted
              </p>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
}

