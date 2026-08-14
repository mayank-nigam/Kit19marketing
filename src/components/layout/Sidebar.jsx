import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { getSession } from '../../utils/getSession';
import './Sidebar.css';

const Icons = {
  Dashboard: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="9" /><rect x="14" y="3" width="7" height="5" /><rect x="14" y="12" width="7" height="9" /><rect x="3" y="16" width="7" height="5" /></svg>
  ),
  Sequence: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12" /></svg>
  ),
  Leads: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="8.5" cy="7" r="4" /><polyline points="20 8 20 14 23 14" /></svg>
  ),
  Enquiries: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" /><line x1="12" y1="17" x2="12.01" y2="17" /></svg>
  ),
  Campaigns: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2" /></svg>
  ),
  Promotion: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2" /><path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" /></svg>
  ),
  SMS: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>
  ),
  DLT: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /><polyline points="10 9 9 9 8 9" /></svg>
  ),
  Report: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="20" x2="18" y2="10" /><line x1="12" y1="20" x2="12" y2="4" /><line x1="6" y1="20" x2="6" y2="14" /></svg>
  ),
  SendSMS: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13" /><polygon points="22 2 15 22 11 13 2 9 22 2" /></svg>
  ),
  Schedule: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>
  ),
  Mail: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></svg>
  ),
  Template: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /><polyline points="10 9 9 9 8 9" /></svg>
  ),
  WhatsApp: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" /></svg>
  ),
  Voice: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" /><path d="M19 10v2a7 7 0 0 1-14 0v-2" /><line x1="12" y1="19" x2="12" y2="23" /><line x1="8" y1="23" x2="16" y2="23" /></svg>
  ),
  Upload: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="17 8 12 3 7 8" /><line x1="12" y1="3" x2="12" y2="15" /></svg>
  ),
  Mic: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" /><path d="M19 10v2a7 7 0 0 1-14 0v-2" /><line x1="12" y1="19" x2="12" y2="23" /><line x1="8" y1="23" x2="16" y2="23" /></svg>
  ),
  Contacts: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>
  ),
  Api: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" /></svg>
  ),
  TopUp: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="4" width="22" height="16" rx="2" ry="2" /><line x1="1" y1="10" x2="23" y2="10" /></svg>
  ),
  Reports: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="20" x2="18" y2="10" /><line x1="12" y1="20" x2="12" y2="4" /><line x1="6" y1="20" x2="6" y2="14" /></svg>
  ),
  Settings: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" /></svg>
  ),
  Logout: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" y1="12" x2="9" y2="12" /></svg>
  ),
  ChevronRight: ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6" /></svg>
  ),
};

const menuItems = [
  { key: 'dashboard', label: 'Dashboard', icon: Icons.Dashboard, path: '/' },
  { key: 'sequence_master', label: 'Sequence Master', icon: Icons.Sequence, path: '/sequence-master' },
  { key: 'engagement_center', label: 'Engagement Center', icon: Icons.Campaigns, path: '/engagement-center' },
  {
    key: 'promotion', label: 'Promotion', icon: Icons.Promotion, children: [
      {
        key: 'sms', label: 'SMS', icon: Icons.SMS, children: [
          {
            key: 'dlt', label: 'DLT', icon: Icons.DLT, children: [
              { key: 'manage_dlt_registration', label: 'Manage DLT Registration', icon: Icons.DLT, path: '/manage-dlt' },
              { key: 'manage_dlt_header', label: 'Manage DLT Header', icon: Icons.DLT, path: '/manage-dlt-header' },
              { key: 'manage_dlt_template', label: 'Manage DLT Template', icon: Icons.DLT, path: '/manage-dlt-template' },
            ],
          },
          {
            key: 'report', label: 'Report', icon: Icons.Report, children: [
              { key: 'sms_transaction', label: 'Transactions', icon: Icons.Report, path: '/sms-transaction' },
              { key: 'sms_delivery_report', label: 'Delivery Report', icon: Icons.Report, path: '/sms-delivery-report' },
              { key: 'international_sms_report', label: 'International Delivery Report', icon: Icons.Report, path: '/international-sms-report' },
            ],
          },
          { key: 'send_sms', label: 'Send SMS', icon: Icons.SendSMS, path: '/send-sms' },
          { key: 'scheduled_sms', label: 'Scheduled SMS', icon: Icons.Schedule, path: '/scheduled-sms' },
        ],
      },
      {
        key: 'mail', label: 'Mail', icon: Icons.Mail, children: [
          { key: 'add_mails', label: 'Add Mails', icon: Icons.Mail, path: '/add-mails' },
          { key: 'add_mail_template', label: 'Add Template', icon: Icons.Template, path: '/add-mail-template' },
          {
            key: 'mail_report', label: 'Report', icon: Icons.Report, children: [
              { key: 'email_transaction', label: 'Transactions', icon: Icons.Report, path: '/email-transaction' },
              { key: 'email_delivery_report', label: 'Delivery Report', icon: Icons.Report, path: '/email-delivery-report' },
            ],
          },
          { key: 'send_mail', label: 'Send Mail', icon: Icons.SendSMS, path: '/send-mail' },
        ],
      },
      {
        key: 'voice', label: 'Voice', icon: Icons.Voice, children: [
          { key: 'create_ivr', label: 'Create IVR Flow', icon: Icons.Mic, path: '/create-ivr-flow' },
          { key: 'upload_voice', label: 'Upload Voice', icon: Icons.Upload, path: '/upload-voice' },
          {
            key: 'voice_report', label: 'Report', icon: Icons.Report, children: [
              { key: 'voice_transaction', label: 'Transactions', icon: Icons.Report, path: '/voice-transaction' },
              { key: 'voice_delivery_report', label: 'Delivery Report', icon: Icons.Report, path: '/voice-delivery-report' },
              { key: 'obd_broadcast_report', label: 'Mobile Look Like OBD Report', icon: Icons.Report, path: '/obd-broadcast-report' },
              { key: 'voice_delivery_reponly', label: 'Voice Delivery Report Only', icon: Icons.Report, path: '/voice-delivery-reponly' },
            ],
          },
          { key: 'send_voice', label: 'Send Voice', icon: Icons.SendSMS, path: '/send-voice' },
          { key: 'scheduled_voice', label: 'Scheduled Voice', icon: Icons.Schedule, path: '/scheduled-voice' },
        ],
      },
      { key: 'manage_groups', label: 'Groups', icon: Icons.Contacts, path: '/manage-groups' },
      {
        key: 'api', label: 'API', icon: Icons.Api, children: [
          { key: 'http_sms_api', label: 'HTTP SMS API', icon: Icons.SMS, path: '/http-sms-api' },
          { key: 'http_email_api', label: 'HTTP Email API', icon: Icons.Mail, path: '/http-email-api' },
          { key: 'http_voice_api', label: 'HTTP Voice API', icon: Icons.Voice, path: '/http-voice-api' },
        ],
      },
      { key: 'topup_credits', label: 'TopUp (Credits)', icon: Icons.TopUp, path: '/topup-credits' },
    ],
  },
  { key: 'settings', label: 'Settings', icon: Icons.Settings, path: '/settings' },
];

function MenuItem({ item, activeMenu, onNavigate, level = 0, expandedKeys, toggleExpand }) {
  const hasChildren = item.children && item.children.length > 0;
  const isActive = activeMenu === item.key;
  const isExpanded = expandedKeys.includes(item.key);

  const handleClick = (e) => {
    e.stopPropagation();
    if (hasChildren) {
      toggleExpand(item.key);
    } else if (item.path) {
      onNavigate(item.path);
    }
  };

  return (
    <div>
      <div
        className={`menu-item ${isActive && !hasChildren ? 'active' : ''}`}
        onClick={handleClick}
        style={{ paddingLeft: `${14 + level * 20}px` }}
      >
        <div className="menu-item-left">
          <item.icon />
          <span>{item.label}</span>
        </div>
        {hasChildren && (
          <Icons.ChevronRight className={`menu-chevron ${isExpanded ? 'open' : ''}`} />
        )}
      </div>
      {hasChildren && (
        <div className={`submenu ${isExpanded ? 'open' : ''}`}>
          {item.children.map((child) => (
            <MenuItem
              key={child.key}
              item={child}
              activeMenu={activeMenu}
              onNavigate={onNavigate}
              level={level + 1}
              expandedKeys={expandedKeys}
              toggleExpand={toggleExpand}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default function Sidebar({ isSidebarCollapsed, isMobileMenuOpen, setIsMobileMenuOpen, onLogout }) {
  const location = useLocation();
  const navigate = useNavigate();
  const session = getSession();

  const displayName = session?.DisplayName || (session?.FName + ' ' + session?.LName).trim() || 'User';
  const initials = displayName.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2) || 'U';

  const getActiveKey = () => {
    const path = location.pathname;
    const findKey = (items) => {
      for (const item of items) {
        if (item.path === path) return item.key;
        if (item.children) {
          const childKey = findKey(item.children);
          if (childKey) return childKey;
        }
      }
      return null;
    };
    return findKey(menuItems) || 'dashboard';
  };

  const activeMenu = getActiveKey();

  // Find parent keys for active menu item
  const getParentKeys = (items, targetKey, parents = []) => {
    for (const item of items) {
      if (item.key === targetKey) return parents;
      if (item.children) {
        const result = getParentKeys(item.children, targetKey, [...parents, item.key]);
        if (result) return result;
      }
    }
    return null;
  };

  const activeParentKeys = getParentKeys(menuItems, activeMenu) || [];
  const [expandedKeys, setExpandedKeys] = useState(activeParentKeys);

  // Auto-expand parent menus when active menu changes
  useEffect(() => {
    if (activeParentKeys.length > 0) {
      setExpandedKeys((prev) => [...new Set([...prev, ...activeParentKeys])]);
    }
  }, [activeMenu]);

  const toggleExpand = (key) => {
    setExpandedKeys((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );
  };

  const handleMenuClick = (path) => {
    navigate(path);
    if (setIsMobileMenuOpen) setIsMobileMenuOpen(false);
  };

  return (
    <aside className={`marketing-sidebar ${isMobileMenuOpen ? 'open' : ''} ${isSidebarCollapsed ? 'collapsed' : ''}`} style={{ width: isSidebarCollapsed ? '80px' : '260px' }}>
      <div className="sidebar-menu-wrapper">
        {menuItems.map((item) => (
          <MenuItem
            key={item.key}
            item={item}
            activeMenu={activeMenu}
            onNavigate={handleMenuClick}
            expandedKeys={expandedKeys}
            toggleExpand={toggleExpand}
          />
        ))}
      </div>

      <div className="sidebar-user" style={{ display: 'flex', flexDirection: 'column', gap: '10px', alignItems: 'stretch' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div className="user-avatar" style={{ background: 'linear-gradient(135deg, #2a9629, #43a047)' }}>{initials}</div>
          {!isSidebarCollapsed && (
            <div className="user-info">
              <div className="user-name">{displayName}</div>
              <div className="user-role">CRM User</div>
            </div>
          )}
        </div>
        {!isSidebarCollapsed && (
          <button
            onClick={onLogout}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              width: '100%',
              padding: '8px 12px',
              borderRadius: '6px',
              border: '1px solid #e2e8f0',
              backgroundColor: 'transparent',
              color: '#64748b',
              fontSize: '0.8rem',
              fontWeight: 600,
              cursor: 'pointer',
              transition: 'all 0.2s ease',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#fee2e2'; e.currentTarget.style.borderColor = '#fecaca'; e.currentTarget.style.color = '#dc2626'; }}
            onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.borderColor = '#e2e8f0'; e.currentTarget.style.color = '#64748b'; }}
          >
            <Icons.Logout />
            Sign Out
          </button>
        )}
      </div>
    </aside>
  );
}
