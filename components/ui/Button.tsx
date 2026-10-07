'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
  external?: boolean;
  icon?: 'arrow-up-right' | 'arrow-right' | 'none';
  children: React.ReactNode;
}

export function Button({
  variant = 'primary',
  size = 'md',
  href,
  external = false,
  icon = 'none',
  children,
  className = '',
  ...props
}: ButtonProps) {
  const baseStyles = 'group relative inline-flex items-center justify-center font-mono font-medium tracking-wider uppercase transition-all duration-300 select-none overflow-hidden';

  const sizeStyles = {
    sm: 'text-xs px-4 py-2 gap-2',
    md: 'text-xs px-6 py-3.5 gap-3',
    lg: 'text-sm px-8 py-4 gap-3.5',
  };

  const variantStyles = {
    primary: 'bg-[#F6F3EC] text-[#0C0B0A] hover:bg-[#E05A38] hover:text-[#F6F3EC] border border-transparent shadow-sm',
    secondary: 'bg-[#1C1B18] text-[#F6F3EC] hover:bg-[#252421] border border-[rgba(246,243,236,0.12)] hover:border-[#E05A38]',
    outline: 'bg-transparent text-[#F6F3EC] border border-[rgba(246,243,236,0.2)] hover:border-[#E05A38] hover:text-[#E05A38]',
    ghost: 'bg-transparent text-[#9E9B91] hover:text-[#F6F3EC] px-0',
  };

  const iconElement = () => {
    if (icon === 'arrow-up-right') {
      return (
        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      );
    }
    if (icon === 'arrow-right') {
      return (
        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
      );
    }
    return null;
  };

  const combinedClass = cn(baseStyles, sizeStyles[size], variantStyles[variant], className);

  if (href) {
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={combinedClass}
        >
          <span>{children}</span>
          {iconElement()}
        </a>
      );
    }
    return (
      <Link href={href} className={combinedClass}>
        <span>{children}</span>
        {iconElement()}
      </Link>
    );
  }

  return (
    <button className={combinedClass} {...props}>
      <span>{children}</span>
      {iconElement()}
    </button>
  );
}
