import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

type ButtonVariant = 'primary' | 'secondary' | 'ghost';

type ButtonLinkProps = {
  to: string;
  children: ReactNode;
  icon?: ReactNode;
  variant?: ButtonVariant;
  external?: boolean;
};

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'border-slate-950 bg-slate-950 text-white hover:bg-slate-800 hover:border-slate-800',
  secondary:
    'border-slate-300 bg-white text-slate-900 hover:border-blue-500 hover:text-blue-700',
  ghost:
    'border-transparent bg-transparent text-slate-700 hover:bg-slate-100 hover:text-slate-950',
};

const baseClasses =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-md border px-4 py-2 text-sm font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2';

export function ButtonLink({
  to,
  children,
  icon,
  variant = 'primary',
  external = false,
}: ButtonLinkProps) {
  const className = `${baseClasses} ${variantClasses[variant]}`;

  if (external) {
    return (
      <a className={className} href={to} rel="noreferrer" target="_blank">
        {icon}
        {children}
      </a>
    );
  }

  return (
    <Link className={className} to={to}>
      {icon}
      {children}
    </Link>
  );
}
