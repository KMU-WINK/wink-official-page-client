'use client';

import { usePathname, useSearchParams } from 'next/navigation';

import NavItem from './nav-item';

export default function LoginNavItem() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const currentPath = `${pathname}${searchParams.size > 0 ? `?${searchParams.toString()}` : ''}`;

  return (
    <NavItem
      item={{ title: 'Login', href: `/auth/login?next=${encodeURIComponent(currentPath)}` }}
    />
  );
}
