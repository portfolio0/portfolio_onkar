'use client';

import React from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

interface AnimatedLinkProps {
  href: string;
  children: React.ReactNode;
  className?: string;
  external?: boolean;
  active?: boolean;
}

export function AnimatedLink({
  href,
  children,
  className = '',
  external = false,
  active = false,
}: AnimatedLinkProps) {
  const linkClasses = cn(
    'relative inline-flex items-center text-sm font-sans tracking-wide transition-colors duration-200 group',
    active ? 'text-[#F6F3EC]' : 'text-[#9E9B91] hover:text-[#F6F3EC]',
    className
  );

  const underlineClasses = cn(
    'absolute bottom-[-4px] left-0 h-[1px] bg-[#E05A38] transition-all duration-300 ease-out origin-left',
    active ? 'w-full scale-x-100' : 'w-full scale-x-0 group-hover:scale-x-100'
  );

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={linkClasses}
      >
        <span>{children}</span>
        <span className={underlineClasses} />
      </a>
    );
  }

  return (
    <Link href={href} className={linkClasses}>
      <span>{children}</span>
      <span className={underlineClasses} />
    </Link>
  );
}
