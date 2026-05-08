import type { MouseEventHandler, ReactNode } from 'react';

type ButtonProps = {
  children: ReactNode;
  variant?: 'primary' | 'secondary';
  className?: string;
  onClick?: MouseEventHandler<HTMLButtonElement>;
};

export default function Button({ children, variant = 'primary', className = '', onClick }: ButtonProps) {
  const baseStyles =
    'inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition duration-200 focus:outline-none focus:ring-2 focus:ring-pink-300 focus:ring-offset-2';
  const variantStyles =
    variant === 'primary'
      ? 'bg-pink-500 text-white hover:bg-pink-400'
      : 'bg-white text-pink-700 border border-pink-200 hover:bg-pink-50';

  return (
    <button type="button" onClick={onClick} className={`${baseStyles} ${variantStyles} ${className}`}>
      {children}
    </button>
  );
}
