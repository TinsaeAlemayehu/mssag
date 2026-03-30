import React from 'react';
import { cn } from '../../lib/utils';

interface ButtonProps {
  variant?: 'primary' | 'outline';
  className?: string;
  children: React.ReactNode;
  onClick?: any;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
}

export const Button = ({ variant = 'primary', className, children, ...props }: ButtonProps) => {
  return (
    <button
      className={cn(
        variant === 'primary' ? 'btn-primary' : 'btn-outline',
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
};
