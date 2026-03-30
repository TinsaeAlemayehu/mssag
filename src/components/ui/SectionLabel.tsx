import React from 'react';
import { cn } from '../../lib/utils';

interface SectionLabelProps {
  children: React.ReactNode;
  className?: string;
}

export const SectionLabel = ({ children, className }: SectionLabelProps) => {
  return (
    <span className={cn(
      "text-gold text-xs font-semibold uppercase tracking-[0.3em] mb-4 block",
      className
    )}>
      {children}
    </span>
  );
};
