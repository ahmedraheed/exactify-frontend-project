import type { MouseEventHandler, ReactNode } from 'react';

type ButtonProps = {
  children: ReactNode;
  variant?: 'primary' | 'secondary';
  className?: string;
  onClick?: MouseEventHandler<HTMLButtonElement>;
};

export default function Button({ children, variant = 'primary', className = '', onClick }: ButtonProps) {
  const baseStyles =
    'inline-flex items-center justify-center rounded-2xl px-5 py-3 text-sm font-semibold transition duration-200 focus:outline-none focus:ring-2 focus:ring-cyan-300';
  const variantStyles =
    variant === 'primary'
      ? 'bg-cyan-500 text-slate-950 hover:bg-cyan-400'
      : 'bg-slate-800 text-slate-100 hover:bg-slate-700';

  return (
    <button type="button" onClick={onClick} className={`${baseStyles} ${variantStyles} ${className}`}>
      {children}
    </button>
  );
}
