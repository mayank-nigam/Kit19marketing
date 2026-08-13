export default function Toggle({ checked, onChange, label = '', disabled = false }) {
  return (
    <label
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '8px',
        cursor: disabled ? 'not-allowed' : 'pointer',
        userSelect: 'none',
      }}
    >
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        disabled={disabled}
        style={{ display: 'none' }}
      />
      <span
        style={{
          position: 'relative',
          width: '40px',
          height: '22px',
          background: checked ? '#2a9629' : '#ccc',
          borderRadius: '11px',
          transition: 'background 0.3s',
          flexShrink: 0,
        }}
      >
        <span
          style={{
            position: 'absolute',
            top: '2px',
            left: checked ? '20px' : '2px',
            width: '18px',
            height: '18px',
            background: '#fff',
            borderRadius: '50%',
            transition: 'left 0.3s',
            boxShadow: '0 1px 3px rgba(0,0,0,0.2)',
          }}
        />
      </span>
      {label && (
        <span style={{ fontSize: '12px', color: checked ? '#2a9629' : '#888', fontWeight: 500 }}>
          {checked ? 'Active' : 'Inactive'}
        </span>
      )}
    </label>
  );
}
