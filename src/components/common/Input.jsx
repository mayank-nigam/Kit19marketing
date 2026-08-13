import clsx from 'clsx';

export default function Input({
  label,
  error,
  helperText,
  icon: Icon,
  size = 'md',
  className = '',
  style = {},
  inputStyle = {},
  ...props
}) {
  const sizeMap = {
    sm: { padding: '5px 8px', fontSize: '12px' },
    md: { padding: '7px 10px', fontSize: '13px' },
    lg: { padding: '9px 12px', fontSize: '14px' },
  };

  return (
    <div className={clsx('kit-input-wrap', className)} style={{ marginBottom: '12px', ...style }}>
      {label && (
        <label style={{ display: 'block', marginBottom: '4px', fontSize: '13px', fontWeight: 500, color: '#333' }}>
          {label}
        </label>
      )}
      <div style={{ position: 'relative' }}>
        {Icon && (
          <span style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: '#999', display: 'flex' }}>
            <Icon size={15} />
          </span>
        )}
        <input
          style={{
            width: '100%',
            boxSizing: 'border-box',
            border: `1px solid ${error ? '#dc3545' : '#d1d5db'}`,
            borderRadius: '5px',
            outline: 'none',
            fontSize: sizeMap[size]?.fontSize || '13px',
            padding: Icon ? `${sizeMap[size]?.padding}` : `${sizeMap[size]?.padding}`,
            paddingLeft: Icon ? '32px' : sizeMap[size]?.padding,
            background: '#fff',
            color: '#333',
            transition: 'border-color 0.2s',
            ...inputStyle,
          }}
          onFocus={(e) => { e.target.style.borderColor = '#2a9629'; }}
          onBlur={(e) => { e.target.style.borderColor = error ? '#dc3545' : '#d1d5db'; }}
          {...props}
        />
      </div>
      {error && <span style={{ color: '#dc3545', fontSize: '11px', marginTop: '3px', display: 'block' }}>{error}</span>}
      {helperText && !error && <span style={{ color: '#888', fontSize: '11px', marginTop: '3px', display: 'block' }}>{helperText}</span>}
    </div>
  );
}
