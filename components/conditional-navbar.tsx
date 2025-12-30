'use client';

import { usePathname } from 'next/navigation';
import Navbar from './navbar';

/**
 * Conditionally renders Navbar - hidden on admin and org routes
 */
export default function ConditionalNavbar() {
  const pathname = usePathname();

  // Hide navbar on admin and org routes
  if (pathname?.startsWith('/admin') || pathname?.startsWith('/org')) {
    return null;
  }

  return <Navbar />;
}
