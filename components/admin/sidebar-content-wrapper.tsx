'use client';

import { useSidebar } from './sidebar-toggle';
import clsx from 'clsx';

export function SidebarContentWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isOpen } = useSidebar();

  return (
    <div
      className={clsx(
        'flex flex-col min-h-screen transition-all duration-300',
        // On desktop, add left margin only when sidebar is open
        isOpen ? 'md:ml-64' : 'md:ml-0',
      )}
    >
      {children}
    </div>
  );
}

