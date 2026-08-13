import { useEffect, useRef } from 'react';
import { X, ChevronLeft } from 'lucide-react';

const GREEN = '#2a9629';
const GREEN_LIGHT = '#f0fdf4';
const GRAY_BORDER = '#e5e7eb';
const GRAY_TEXT = '#6b7280';

export default function Modal({ isOpen, onClose, title, children, width = 500 }) {
  const overlayRef = useRef(null);
  const panelRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      ref={overlayRef}
      onClick={(e) => { if (e.target === overlayRef.current) onClose(); }}
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0,0,0,0.5)',
        backdropFilter: 'blur(4px)',
        zIndex: 1000,
        display: 'flex',
        justifyContent: 'flex-end',
        animation: 'modalOverlayIn 0.3s ease',
      }}
    >
      <div
        ref={panelRef}
        style={{
          width: `${width}px`,
          maxWidth: '100%',
          height: '100%',
          background: '#fff',
          boxShadow: '-8px 0 30px rgba(0,0,0,0.12), -2px 0 8px rgba(0,0,0,0.06)',
          display: 'flex',
          flexDirection: 'column',
          animation: 'slideInRight 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
          overflow: 'hidden',
          borderLeft: `1px solid ${GRAY_BORDER}`,
        }}
      >
        {/* Header */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '14px 20px',
            borderBottom: `1px solid ${GRAY_BORDER}`,
            background: 'linear-gradient(180deg, #fafbfc 0%, #fff 100%)',
            flexShrink: 0,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <button
              onClick={onClose}
              style={{
                background: '#fff',
                border: `1px solid ${GRAY_BORDER}`,
                borderRadius: '8px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '6px',
                color: GRAY_TEXT,
                transition: 'all 0.2s ease',
                boxShadow: '0 1px 2px rgba(0,0,0,0.04)',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = GREEN; e.currentTarget.style.color = GREEN; e.currentTarget.style.background = GREEN_LIGHT; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = GRAY_BORDER; e.currentTarget.style.color = GRAY_TEXT; e.currentTarget.style.background = '#fff'; }}
            >
              <ChevronLeft size={16} />
            </button>
            <div>
              <span style={{ fontSize: '12px', color: GRAY_TEXT, fontWeight: 500 }}>
                Back to {title}
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            style={{
              background: '#fff',
              border: `1px solid ${GRAY_BORDER}`,
              borderRadius: '8px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '6px',
              color: GRAY_TEXT,
              transition: 'all 0.2s ease',
              boxShadow: '0 1px 2px rgba(0,0,0,0.04)',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = '#ef4444'; e.currentTarget.style.color = '#ef4444'; e.currentTarget.style.background = '#fef2f2'; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = GRAY_BORDER; e.currentTarget.style.color = GRAY_TEXT; e.currentTarget.style.background = '#fff'; }}
          >
            <X size={16} />
          </button>
        </div>
        {/* Content */}
        <div style={{ flex: 1, overflow: 'auto', padding: '24px' }}>
          {children}
        </div>
      </div>
    </div>
  );
}
