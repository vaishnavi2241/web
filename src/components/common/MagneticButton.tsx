import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';

interface MagneticLinkProps {
  to: string;
  children: React.ReactNode;
  className?: string;
}

export function MagneticLink({ to, children, className }: MagneticLinkProps) {
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 8;
    setOffset({ x: Number(x.toFixed(2)), y: Number(y.toFixed(2)) });
  };

  return (
    <Link
      to={to}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setOffset({ x: 0, y: 0 })}
      style={{
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
        transition: 'transform 0.2s cubic-bezier(0.22, 1, 0.36, 1)',
      }}
      className={cn(
        'group relative inline-flex items-center gap-2 overflow-hidden',
        className
      )}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full"
      />
      {children}
    </Link>
  );
}
