"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const links = [
  ['/', 'FIELD'],
  ['/archive', 'Archive'],
  ['/statistics', 'Statistics'],
  ['/rhizome', 'Rhizome'],
  ['/admin', 'Admin'],
  ['/login', 'Login'],
];

export default function Navigation() {
  const pathname = usePathname();
  return (
    <nav className="nav">
      {links.map(([href, label]) => (
        <Link key={href} href={href} className={pathname === href ? 'active' : ''}>
          {label}
        </Link>
      ))}
    </nav>
  );
}
