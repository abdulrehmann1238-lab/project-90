import React from 'react';
import { ArrowUpRight } from 'lucide-react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'accent' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  showArrow?: boolean;
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  showArrow = true,
  children,
  className = '',
  ...props
}) => {
  const baseStyles = "inline-flex items-center justify-center font-bold tracking-wider uppercase transition-all duration-200 rounded-precise shadow-subtle active:scale-[0.98] cursor-pointer group focus:outline-none focus:ring-2 focus:ring-brand-blue/50";
  
  const variantStyles = {
    primary: "bg-brand-navy hover:bg-brand-blue text-white",
    accent: "bg-brand-blue hover:bg-brand-blue-bright text-white",
    outline: "bg-transparent border border-brand-border hover:border-brand-navy text-brand-navy hover:bg-white",
    ghost: "bg-transparent text-brand-navy hover:text-brand-blue shadow-none hover:bg-brand-sage-light"
  };

  const sizeStyles = {
    sm: "px-3.5 py-2 text-[11px] space-x-1.5",
    md: "px-5 py-3 text-xs space-x-2",
    lg: "px-7 py-4 text-xs sm:text-sm space-x-3"
  };

  return (
    <button
      className={`${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
      {...props}
    >
      <span>{children}</span>
      {showArrow && (
        <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200 shrink-0" />
      )}
    </button>
  );
};
