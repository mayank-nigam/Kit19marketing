import { useMemo } from 'react';
import { LogOut, Menu, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { getSession, clearSession } from '../../utils/getSession';

export default function Header({ isSidebarCollapsed, setIsSidebarCollapsed, isMobileMenuOpen, setIsMobileMenuOpen }) {
  const navigate = useNavigate();
  const session = getSession();

  const localData = useMemo(() => ({
    companyName: localStorage.getItem('CompanyName') || localStorage.getItem('DisplayName') || 'Kit19 Marketing',
    partnerLogo: localStorage.getItem('Logo') || '',
  }), []);

  const handleMenuClick = () => {
    if (window.innerWidth <= 768) {
      setIsMobileMenuOpen(!isMobileMenuOpen);
    } else {
      setIsSidebarCollapsed(!isSidebarCollapsed);
    }
  };

  const handleLogout = () => {
    clearSession();
    navigate('/login');
  };

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 20px',
        height: '52px',
        background: '#fff',
        color: '#333',
        boxShadow: '0 2px 4px rgba(0,0,0,0.08)',
        borderBottom: '2px solid #2a9629',
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <button
          onClick={handleMenuClick}
          style={{
            background: 'transparent',
            border: 'none',
            color: '#2a9629',
            borderRadius: '6px',
            padding: '6px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'background 0.2s',
          }}
          onMouseEnter={(e) => { e.currentTarget.style.background = '#f0fdf4'; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; }}
        >
          <Menu size={20} />
        </button>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          {localData.partnerLogo && (
            <img
              src={localData.partnerLogo}
              alt={localData.companyName}
              style={{ height: '28px', objectFit: 'contain' }}
              onError={(e) => { e.target.style.display = 'none'; }}
            />
          )}
          <span style={{ fontSize: '16px', fontWeight: 700, color: '#2a9629', letterSpacing: '-0.5px' }}>Kit19</span>
          <span style={{ fontSize: '11px', color: '#666', fontWeight: 400 }}>Marketing</span>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: '#333' }}>
          <User size={16} style={{ color: '#666' }} />
          <span>{session?.FName || session?.LoginName || 'User'}</span>
        </div>
        <button
          onClick={handleLogout}
          style={{
            background: '#2a9629',
            border: 'none',
            color: '#fff',
            borderRadius: '4px',
            padding: '5px 12px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '5px',
            fontSize: '12px',
            transition: 'background 0.2s',
          }}
          onMouseEnter={(e) => { e.currentTarget.style.background = '#238a23'; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = '#2a9629'; }}
        >
          <LogOut size={14} />
          Logout
        </button>
      </div>
    </div>
  );
}
