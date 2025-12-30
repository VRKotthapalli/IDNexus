'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import {
  CheckCircle,
  Clock,
  AlertCircle,
  Loader2,
} from 'lucide-react';

interface OrderStatusButtonProps {
  orderId: string;
  currentStatus: string;
}

type OrderStatus = 'received' | 'in-progress' | 'completed';

const statusFlow: Record<OrderStatus, OrderStatus | null> = {
  received: 'in-progress',
  'in-progress': 'completed',
  completed: null, // No next status
};

const statusLabels: Record<OrderStatus, string> = {
  received: 'Start Processing',
  'in-progress': 'Mark as Completed',
  completed: 'Completed',
};

const statusIcons: Record<OrderStatus, typeof CheckCircle> = {
  received: AlertCircle,
  'in-progress': Clock,
  completed: CheckCircle,
};

export default function OrderStatusButton({
  orderId,
  currentStatus,
}: OrderStatusButtonProps) {
  const router = useRouter();
  const [isUpdating, setIsUpdating] = useState(false);

  const nextStatus = statusFlow[currentStatus as OrderStatus];

  const handleStatusUpdate = async () => {
    if (!nextStatus) return;

    setIsUpdating(true);
    try {
      const response = await fetch(`/api/admin/orders/${orderId}/status`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status: nextStatus }),
      });

      if (response.ok) {
        router.refresh();
      } else {
        const error = await response.json();
        alert(error.message || 'Failed to update order status');
        setIsUpdating(false);
      }
    } catch (error) {
      console.error('Error updating order status:', error);
      alert('An error occurred while updating the order status');
      setIsUpdating(false);
    }
  };

  if (currentStatus === 'completed') {
    const Icon = statusIcons.completed;
    return (
      <Button variant="outline" size="sm" disabled>
        <Icon className="h-4 w-4 mr-1.5" />
        Completed
      </Button>
    );
  }

  const Icon = statusIcons[currentStatus as OrderStatus] || AlertCircle;

  return (
    <Button
      variant="primary"
      size="sm"
      onClick={handleStatusUpdate}
      disabled={isUpdating || !nextStatus}
    >
      {isUpdating ? (
        <>
          <Loader2 className="h-4 w-4 mr-1.5 animate-spin" />
          Updating...
        </>
      ) : (
        <>
          <Icon className="h-4 w-4 mr-1.5" />
          {statusLabels[currentStatus as OrderStatus]}
        </>
      )}
    </Button>
  );
}

