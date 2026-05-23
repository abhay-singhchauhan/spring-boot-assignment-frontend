interface AlertProps {
  variant?: 'error' | 'success' | 'info';
  children: React.ReactNode;
}

export function Alert({ variant = 'info', children }: AlertProps) {
  return <div className={`alert alert-${variant}`}>{children}</div>;
}
