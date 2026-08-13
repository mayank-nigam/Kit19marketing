import { ChevronDown } from 'lucide-react';
import clsx from 'clsx';

export default function Select({
  label,
  error,
  options = [],
  placeholder = 'Select...',
  size = 'md',
  className = '',
  style = {},
  selectStyle = {},
  ...props
}) {
  const sizeMap = {
    sm: { padding: '5px 8px', fontSize: '12px' },
    md: { padding: '7px 10px', fontSize: '13px' },
    lg: { padding: '9px 12px', fontSize: '14px' },
  };

  return (
    <div className={clsx('kit-select-wrap', className)} style={{ marginBottom: '12px', ...style }}>
      {label && (
        <label style={{ display: 'block', marginBottom: '4px', fontSize: '13px', fontWeight: 500, color: '#333' }}>
          {label}
        </label>
      )}
      <div style={{ position: 'relative' }}>
        <select
          style={{
            width: '100%',
            boxSizing: 'border-box',
            border: `1px solid ${error ? '#dc3545' : '#d1d5db'}`,
            borderRadius: '5px',
            outline: 'none',
            appearance: 'none',
            background: '#fff',
            color: props.value ? '#333' : '#999',
            fontSize: sizeMap[size]?.fontSize || '13px',
            padding: `${sizeMap[size]?.padding} 32px ${sizeMap[size]?.padding} 10px`,
            cursor: 'pointer',
            transition: 'border-color 0.2s',
            ...selectStyle,
          }}
          onFocus={(e) => { e.target.style.borderColor = '#2a9629'; }}
          onBlur={(e) => { e.target.style.borderColor = error ? '#dc3545' : '#d1d5db'; }}
          {...props}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <ChevronDown
          size={14}
          style={{
            position: 'absolute',
            right: '10px',
            top: '50%',
            transform: 'translateY(-50%)',
            pointerEvents: 'none',
            color: '#999',
          }}
        />
      </div>
      {error && <span style={{ color: '#dc3545', fontSize: '11px', marginTop: '3px', display: 'block' }}>{error}</span>}
    </div>
  );
}
