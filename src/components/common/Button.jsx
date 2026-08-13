import { Loader2 } from 'lucide-react';
import clsx from 'clsx';

const variants = {
  primary: {
    background: '#2a9629',
    color: '#fff',
    border: '1px solid #2a9629',
  },
  secondary: {
    background: '#6c757d',
    color: '#fff',
    border: '1px solid #6c757d',
  },
  success: {
    background: '#28a745',
    color: '#fff',
    border: '1px solid #28a745',
  },
  danger: {
    background: '#dc3545',
    color: '#fff',
    border: '1px solid #dc3545',
  },
  outline: {
    background: 'transparent',
    color: '#2a9629',
    border: '1px solid #2a9629',
  },
  ghost: {
    background: 'transparent',
    color: '#333',
    border: '1px solid transparent',
  },
};

const sizes = {
  sm: { padding: '4px 10px', fontSize: '12px', borderRadius: '4px' },
  md: { padding: '6px 16px', fontSize: '13px', borderRadius: '5px' },
  lg: { padding: '10px 24px', fontSize: '14px', borderRadius: '6px' },
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  className = '',
  style = {},
  ...props
}) {
  const v = variants[variant] || variants.primary;
  const s = sizes[size] || sizes.md;

  return (
    <button
      className={clsx('kit-btn', className)}
      disabled={disabled || loading}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '6px',
        cursor: disabled || loading ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.6 : 1,
        fontWeight: 500,
        fontFamily: 'inherit',
        transition: 'all 0.2s',
        ...v,
        ...s,
        ...style,
      }}
      {...props}
    >
      {loading && <Loader2 size={14} style={{ animation: 'spin 1s linear infinite' }} />}
      {children}
    </button>
  );
}
