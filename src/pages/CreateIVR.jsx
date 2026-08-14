import { useState } from 'react';
import {
  Search, Plus, Phone, Copy, Trash2, CheckCircle, Ban, Mic, Edit3,
  X, PhoneCall, Router
} from 'lucide-react';
import { toast } from 'react-toastify';

const initialIVRList = [
  { AppId: 1, AppName: 'Customer Support IVR', PhoneNo: '08047123456', ParallelRinging: true, Active: 1, CreatedDate: '2024-01-15 10:30:00' },
  { AppId: 2, AppName: 'Sales Enquiry Line', PhoneNo: '08047123457', ParallelRinging: false, Active: 1, CreatedDate: '2024-02-10 14:20:00' },
  { AppId: 3, AppName: 'Payment Confirmation', PhoneNo: '', ParallelRinging: false, Active: 0, CreatedDate: '2024-03-05 09:45:00' },
  { AppId: 4, AppName: 'Feedback Collection', PhoneNo: '08047123458', ParallelRinging: true, Active: 1, CreatedDate: '2024-03-20 16:00:00' },
  { AppId: 5, AppName: 'Order Status Tracker', PhoneNo: '08047123459', ParallelRinging: false, Active: 1, CreatedDate: '2024-04-12 11:15:00' },
  { AppId: 6, AppName: 'HR Helpdesk', PhoneNo: '', ParallelRinging: true, Active: 0, CreatedDate: '2024-05-01 08:30:00' },
  { AppId: 7, AppName: 'Marketing Campaign IVR', PhoneNo: '08047123460', ParallelRinging: false, Active: 1, CreatedDate: '2024-05-20 13:40:00' },
  { AppId: 8, AppName: 'Appointment Booking', PhoneNo: '08047123461', ParallelRinging: true, Active: 1, CreatedDate: '2024-06-10 10:00:00' },
];

const panelOverlay = {
  position: 'fixed', inset: 0, zIndex: 100,
  display: 'flex', justifyContent: 'flex-end',
  background: 'rgba(0,0,0,0.35)',
};

const panelContainer = {
  width: '55%', maxWidth: '750px', minWidth: '480px', height: '100%',
  background: '#fff', boxShadow: '-4px 0 20px rgba(0,0,0,0.15)',
  display: 'flex', flexDirection: 'column',
  animation: 'slideInRight 0.3s ease',
};

const inputStyle = {
  width: '100%', padding: '10px 14px', border: '1.5px solid #e2e8f0',
  borderRadius: '10px', fontSize: '14px', outline: 'none', boxSizing: 'border-box',
  transition: 'all 0.2s ease',
};

const labelStyle = {
  fontSize: '13px', fontWeight: 600, color: '#374151',
  display: 'block', marginBottom: '8px',
};

const iconBtn = {
  width: '32px', height: '32px', borderRadius: '9px',
  display: 'flex', alignItems: 'center', justifyContent: 'center',
  border: '1px solid #e2e8f0', cursor: 'pointer',
  transition: 'all 0.2s ease', background: '#f8fafc',
};

export default function CreateIVR() {
  const [ivrList, setIvrList] = useState(initialIVRList);
  const [searchText, setSearchText] = useState('');
  const [showAddPanel, setShowAddPanel] = useState(false);
  const [showCopyPanel, setShowCopyPanel] = useState(false);
  const [editingIVR, setEditingIVR] = useState(null);
  const [copyFromIVR, setCopyFromIVR] = useState(null);
  const [formData, setFormData] = useState({ ivrName: '', phoneNumber: '' });
  const [copyToName, setCopyToName] = useState('');

  const filteredList = searchText
    ? ivrList.filter((ivr) => ivr.AppName.toLowerCase().includes(searchText.toLowerCase()))
    : ivrList;

  const handleAddIVR = () => {
    if (!formData.ivrName.trim()) {
      toast.error('Please enter an IVR name');
      return;
    }
    if (editingIVR) {
      setIvrList(ivrList.map((ivr) =>
        ivr.AppId === editingIVR.AppId
          ? { ...ivr, AppName: formData.ivrName, PhoneNo: formData.phoneNumber }
          : ivr
      ));
      toast.success('IVR Flow updated successfully');
    } else {
      const newIVR = {
        AppId: ivrList.length + 1,
        AppName: formData.ivrName,
        PhoneNo: formData.phoneNumber,
        ParallelRinging: false,
        Active: 0,
        CreatedDate: new Date().toISOString().slice(0, 19).replace('T', ' '),
      };
      setIvrList([newIVR, ...ivrList]);
      toast.success('IVR Flow added successfully');
    }
    setShowAddPanel(false);
    setFormData({ ivrName: '', phoneNumber: '' });
    setEditingIVR(null);
  };

  const handleCopyIVR = () => {
    if (!copyToName.trim()) {
      toast.error('Please enter the new IVR name');
      return;
    }
    const source = ivrList.find((ivr) => ivr.AppId === copyFromIVR);
    const newIVR = {
      AppId: ivrList.length + 1,
      AppName: copyToName,
      PhoneNo: source ? source.PhoneNo : '',
      ParallelRinging: source ? source.ParallelRinging : false,
      Active: 0,
      CreatedDate: new Date().toISOString().slice(0, 19).replace('T', ' '),
    };
    setIvrList([newIVR, ...ivrList]);
    toast.success('IVR Flow copied successfully');
    setShowCopyPanel(false);
    setCopyToName('');
    setCopyFromIVR(null);
  };

  const handleDelete = (ivr) => {
    if (ivr.PhoneNo) {
      toast.error('Cannot delete. This IVR is assigned to a phone number.');
      return;
    }
    if (!window.confirm('Are you sure to delete this IVR Flow?')) return;
    setIvrList(ivrList.filter((item) => item.AppId !== ivr.AppId));
    toast.success('IVR Flow deleted successfully');
  };

  const toggleParallelRinging = (ivr) => {
    setIvrList(ivrList.map((item) =>
      item.AppId === ivr.AppId
        ? { ...item, ParallelRinging: !item.ParallelRinging }
        : item
    ));
    toast.success(`Parallel Ringing ${ivr.ParallelRinging ? 'deactivated' : 'activated'} for ${ivr.AppName}`);
  };

  const handleEdit = (ivr) => {
    setEditingIVR(ivr);
    setFormData({ ivrName: ivr.AppName, phoneNumber: ivr.PhoneNo });
    setShowAddPanel(true);
  };

  const openAddPanel = () => {
    setEditingIVR(null);
    setFormData({ ivrName: '', phoneNumber: '' });
    setShowAddPanel(true);
  };

  const openCopyPanel = (ivr) => {
    setCopyFromIVR(ivr.AppId);
    setCopyToName('');
    setShowCopyPanel(true);
  };

  return (
    <div style={{
      padding: '24px 28px',
      background: 'linear-gradient(180deg, #eef6ef 0%, #f7f8fa 220px)',
      minHeight: 'calc(100vh - 52px)',
    }}>

      {/* Hero Header */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        flexWrap: 'wrap', gap: '16px', marginBottom: '22px',
        animation: 'fadeInUp 0.4s ease',
      }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{
              width: '44px', height: '44px', borderRadius: '13px',
              background: 'linear-gradient(135deg, #2563eb, #3b82f6)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 6px 16px rgba(37,99,235,0.3)',
            }}>
              <Mic size={22} color="#fff" />
            </div>
            <div>
              <h1 style={{ fontSize: '24px', fontWeight: 800, color: '#0f172a', margin: 0, letterSpacing: '-0.4px' }}>
                IVR Flow
              </h1>
              <p style={{ fontSize: '13px', color: '#64748b', margin: '2px 0 0' }}>
                Design custom call paths that guide callers and automate support
              </p>
            </div>
          </div>
        </div>
        <button
          onClick={openAddPanel}
          style={{
            display: 'flex', alignItems: 'center', gap: '8px',
            padding: '10px 20px', borderRadius: '10px',
            background: 'linear-gradient(135deg, #2563eb, #3b82f6)',
            color: '#fff', border: 'none', cursor: 'pointer',
            fontSize: '14px', fontWeight: 600,
            boxShadow: '0 4px 12px rgba(37,99,235,0.3)',
            transition: 'all 0.25s ease',
          }}
          onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 20px rgba(37,99,235,0.4)'; }}
          onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 12px rgba(37,99,235,0.3)'; }}
        >
          <Plus size={18} />
          Add IVR Flow
        </button>
      </div>

      {/* Main Card */}
      <div className="kit-card" style={{ overflow: 'hidden', animation: 'fadeInUp 0.5s ease' }}>
        {/* Toolbar */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          flexWrap: 'wrap', gap: '14px', padding: '16px 20px',
          borderBottom: '1px solid #f1f5f9',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ position: 'relative' }}>
              <Search size={15} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
              <input
                type="text"
                placeholder="Type IVR Name to search..."
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                style={{
                  padding: '9px 14px 9px 36px', border: '1.5px solid #e2e8f0', borderRadius: '10px',
                  fontSize: '13px', width: '320px', outline: 'none', background: '#f8fafc',
                  transition: 'all 0.2s ease', color: '#1e293b',
                }}
                onFocus={(e) => { e.target.style.borderColor = '#2563eb'; e.target.style.background = '#fff'; e.target.style.boxShadow = '0 0 0 3px rgba(37,99,235,0.12)'; }}
                onBlur={(e) => { e.target.style.borderColor = '#e2e8f0'; e.target.style.background = '#f8fafc'; e.target.style.boxShadow = 'none'; }}
              />
            </div>
          </div>
          <span style={{
            padding: '6px 14px', borderRadius: '99px', fontSize: '12px', fontWeight: 600,
            background: 'linear-gradient(135deg, #2563eb, #3b82f6)', color: '#fff',
            boxShadow: '0 2px 8px rgba(37,99,235,0.25)',
          }}>
            {filteredList.length} IVR Flows
          </span>
        </div>

        {/* Table */}
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '900px' }}>
            <thead>
              <tr>
                {['IVR Name', 'DID Number', 'Parallel Ringing', 'Status', 'Created Date', 'Actions'].map((col, i) => (
                  <th key={col} style={{
                    padding: '14px 20px', textAlign: 'left', fontSize: '11px', fontWeight: 700,
                    color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.8px',
                    background: '#f8fafc', borderBottom: '2px solid #eef2f7',
                    whiteSpace: 'nowrap',
                  }}>
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filteredList.length === 0 ? (
                <tr>
                  <td colSpan={6} style={{ padding: '70px', textAlign: 'center' }}>
                    <div style={{
                      width: '72px', height: '72px', borderRadius: '20px', margin: '0 auto 16px',
                      background: '#f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                      <Router size={34} style={{ color: '#cbd5e1' }} />
                    </div>
                    <div style={{ color: '#64748b', fontSize: '15px', fontWeight: 600 }}>No IVR Flows found</div>
                    <div style={{ color: '#94a3b8', fontSize: '13px', marginTop: '6px' }}>Click "Add IVR Flow" to create your first flow</div>
                  </td>
                </tr>
              ) : (
                filteredList.map((ivr, idx) => (
                  <tr key={ivr.AppId} style={{
                    background: '#fff',
                    transition: 'background 0.15s ease',
                  }}
                    onMouseEnter={(e) => { e.currentTarget.style.background = '#f6f9fe'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.background = '#fff'; }}
                  >
                    <td style={{ padding: '15px 20px', borderBottom: '1px solid #f1f5f9' }}>
                      <button
                        onClick={() => handleEdit(ivr)}
                        style={{
                          background: 'none', border: 'none', cursor: 'pointer', padding: 0,
                          display: 'flex', alignItems: 'center', gap: '10px',
                          fontSize: '14px', fontWeight: 600, color: '#2563eb',
                          fontFamily: 'inherit',
                        }}
                        title="Edit App Flow"
                      >
                        <span style={{
                          width: '34px', height: '34px', borderRadius: '10px', flexShrink: 0,
                          background: 'linear-gradient(135deg, #dbeafe, #bfdbfe)',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                        }}>
                          <PhoneCall size={16} color="#2563eb" />
                        </span>
                        {ivr.AppName}
                      </button>
                    </td>
                    <td style={{ padding: '15px 20px', borderBottom: '1px solid #f1f5f9' }}>
                      <span style={{
                        display: 'inline-flex', alignItems: 'center', gap: '6px',
                        fontSize: '13px', color: ivr.PhoneNo ? '#0f172a' : '#94a3b8', fontWeight: 500,
                      }}>
                        <Phone size={13} color="#94a3b8" />
                        {ivr.PhoneNo || 'Not Assigned'}
                      </span>
                    </td>
                    <td style={{ padding: '15px 20px', borderBottom: '1px solid #f1f5f9' }}>
                      <span style={{
                        display: 'inline-flex', alignItems: 'center', gap: '6px',
                        padding: '4px 12px', borderRadius: '99px', fontSize: '12px', fontWeight: 600,
                        background: ivr.ParallelRinging ? '#f0fdf4' : '#f1f5f9',
                        color: ivr.ParallelRinging ? '#166534' : '#64748b',
                        border: `1px solid ${ivr.ParallelRinging ? '#bbf7d0' : '#e2e8f0'}`,
                      }}>
                        <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: ivr.ParallelRinging ? '#22c55e' : '#94a3b8' }} />
                        {ivr.ParallelRinging ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td style={{ padding: '15px 20px', borderBottom: '1px solid #f1f5f9' }}>
                      <span style={{
                        display: 'inline-block', padding: '4px 12px', borderRadius: '99px',
                        fontSize: '12px', fontWeight: 600,
                        background: ivr.Active === 1 ? '#f0fdf4' : '#fef2f2',
                        color: ivr.Active === 1 ? '#166534' : '#dc2626',
                        border: `1px solid ${ivr.Active === 1 ? '#bbf7d0' : '#fecaca'}`,
                      }}>
                        {ivr.Active === 1 ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td style={{ padding: '15px 20px', borderBottom: '1px solid #f1f5f9' }}>
                      <span style={{ fontSize: '13px', color: '#64748b' }}>
                        {ivr.CreatedDate}
                      </span>
                    </td>
                    <td style={{ padding: '15px 20px', borderBottom: '1px solid #f1f5f9' }}>
                      <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                        <button
                          onClick={() => handleEdit(ivr)}
                          title="Edit Flow"
                          style={{ ...iconBtn, color: '#2563eb' }}
                          onMouseEnter={(e) => { e.currentTarget.style.background = '#eff6ff'; e.currentTarget.style.borderColor = '#93c5fd'; }}
                          onMouseLeave={(e) => { e.currentTarget.style.background = '#f8fafc'; e.currentTarget.style.borderColor = '#e2e8f0'; }}
                        >
                          <Edit3 size={14} />
                        </button>
                        <button
                          onClick={() => openCopyPanel(ivr)}
                          title="Copy IVR"
                          style={{ ...iconBtn, color: '#d97706' }}
                          onMouseEnter={(e) => { e.currentTarget.style.background = '#fffbeb'; e.currentTarget.style.borderColor = '#fcd34d'; }}
                          onMouseLeave={(e) => { e.currentTarget.style.background = '#f8fafc'; e.currentTarget.style.borderColor = '#e2e8f0'; }}
                        >
                          <Copy size={14} />
                        </button>
                        <button
                          onClick={() => toggleParallelRinging(ivr)}
                          title={ivr.ParallelRinging ? 'Deactivate Parallel Ringing' : 'Activate Parallel Ringing'}
                          style={{ ...iconBtn, color: ivr.ParallelRinging ? '#dc2626' : '#16a34a' }}
                          onMouseEnter={(e) => { e.currentTarget.style.background = ivr.ParallelRinging ? '#fef2f2' : '#f0fdf4'; e.currentTarget.style.borderColor = ivr.ParallelRinging ? '#fca5a5' : '#86efac'; }}
                          onMouseLeave={(e) => { e.currentTarget.style.background = '#f8fafc'; e.currentTarget.style.borderColor = '#e2e8f0'; }}
                        >
                          {ivr.ParallelRinging ? <Ban size={14} /> : <CheckCircle size={14} />}
                        </button>
                        <button
                          onClick={() => handleDelete(ivr)}
                          title="Delete"
                          disabled={!!ivr.PhoneNo}
                          style={{ ...iconBtn, color: ivr.PhoneNo ? '#cbd5e1' : '#dc2626', cursor: ivr.PhoneNo ? 'not-allowed' : 'pointer' }}
                          onMouseEnter={(e) => { if (!ivr.PhoneNo) { e.currentTarget.style.background = '#fef2f2'; e.currentTarget.style.borderColor = '#fca5a5'; } }}
                          onMouseLeave={(e) => { e.currentTarget.style.background = '#f8fafc'; e.currentTarget.style.borderColor = '#e2e8f0'; }}
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* ========== ADD / EDIT IVR PANEL ========== */}
      {showAddPanel && (
        <div style={panelOverlay} onClick={() => setShowAddPanel(false)}>
          <div style={panelContainer} onClick={(e) => e.stopPropagation()}>
            <div style={{
              padding: '16px 24px', borderBottom: '1px solid #e5e7eb',
              display: 'flex', alignItems: 'center', gap: '10px',
            }}>
              <button
                onClick={() => setShowAddPanel(false)}
                style={{
                  background: 'none', border: 'none', cursor: 'pointer',
                  color: '#2563eb', fontSize: '20px', fontWeight: 700, padding: 0, lineHeight: 1,
                }}
              >
                &times;
              </button>
              <span style={{ fontSize: '16px', fontWeight: 600, color: '#2563eb' }}>
                {editingIVR ? 'Edit IVR Flow' : 'Add IVR Flow'}
              </span>
            </div>

            <div style={{ flex: 1, padding: '24px', overflowY: 'auto' }}>
              <div style={{ border: '1px solid #e5e7eb', borderRadius: '4px', overflow: 'hidden' }}>
                <div style={{
                  padding: '12px 16px', background: '#f9fafb',
                  borderBottom: '1px solid #e5e7eb', fontSize: '14px', fontWeight: 600, color: '#333',
                }}>
                  {editingIVR ? 'Edit IVR Flow Details' : 'Create New IVR Flow'}
                </div>

                <div style={{ padding: '20px 16px' }}>
                  <div style={{ marginBottom: '16px' }}>
                    <label style={labelStyle}>
                      IVR Name <span style={{ color: '#dc2626' }}>*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.ivrName}
                      onChange={(e) => setFormData({ ...formData, ivrName: e.target.value })}
                      placeholder="Enter IVR name"
                      style={inputStyle}
                      onFocus={(e) => { e.target.style.borderColor = '#2563eb'; e.target.style.boxShadow = '0 0 0 3px rgba(37,99,235,0.12)'; }}
                      onBlur={(e) => { e.target.style.borderColor = '#e2e8f0'; e.target.style.boxShadow = 'none'; }}
                    />
                  </div>

                  <div style={{ marginBottom: '16px' }}>
                    <label style={labelStyle}>Phone Number</label>
                    <input
                      type="text"
                      value={formData.phoneNumber}
                      onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                      placeholder="Enter phone number"
                      style={inputStyle}
                      onFocus={(e) => { e.target.style.borderColor = '#2563eb'; e.target.style.boxShadow = '0 0 0 3px rgba(37,99,235,0.12)'; }}
                      onBlur={(e) => { e.target.style.borderColor = '#e2e8f0'; e.target.style.boxShadow = 'none'; }}
                    />
                  </div>

                  <div style={{
                    background: '#eff6ff', border: '1px solid #bfdbfe',
                    borderLeft: '4px solid #3b82f6', borderRadius: '10px',
                    padding: '12px 16px', display: 'flex', alignItems: 'flex-start', gap: '10px',
                  }}>
                    <Mic size={18} color="#2563eb" style={{ flexShrink: 0, marginTop: '2px' }} />
                    <span style={{ fontSize: '12.5px', color: '#1e40af', lineHeight: 1.6 }}>
                      <b>Note!</b> After creating the IVR flow, you can design call paths, assign DID numbers, and manage parallel ringing settings.
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div style={{
              padding: '14px 24px', borderTop: '1px solid #e5e7eb',
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              background: '#f9fafb',
            }}>
              <button
                onClick={() => setShowAddPanel(false)}
                style={{
                  padding: '8px 20px', borderRadius: '4px', fontSize: '14px', fontWeight: 500,
                  border: '1px solid #d1d5db', background: '#fff', color: '#555',
                  cursor: 'pointer',
                }}
              >
                Cancel
              </button>
              <button
                onClick={handleAddIVR}
                style={{
                  padding: '8px 22px', borderRadius: '4px', fontSize: '14px', fontWeight: 600,
                  border: 'none', cursor: 'pointer',
                  background: '#2563eb', color: '#fff',
                  display: 'flex', alignItems: 'center', gap: '6px',
                }}
              >
                {editingIVR ? 'Update' : 'Save'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========== COPY IVR PANEL ========== */}
      {showCopyPanel && (
        <div style={panelOverlay} onClick={() => setShowCopyPanel(false)}>
          <div style={panelContainer} onClick={(e) => e.stopPropagation()}>
            <div style={{
              padding: '16px 24px', borderBottom: '1px solid #e5e7eb',
              display: 'flex', alignItems: 'center', gap: '10px',
            }}>
              <button
                onClick={() => setShowCopyPanel(false)}
                style={{
                  background: 'none', border: 'none', cursor: 'pointer',
                  color: '#2563eb', fontSize: '20px', fontWeight: 700, padding: 0, lineHeight: 1,
                }}
              >
                &times;
              </button>
              <span style={{ fontSize: '16px', fontWeight: 600, color: '#2563eb' }}>
                Copy IVR Flow
              </span>
            </div>

            <div style={{ flex: 1, padding: '24px', overflowY: 'auto' }}>
              <div style={{ border: '1px solid #e5e7eb', borderRadius: '4px', overflow: 'hidden' }}>
                <div style={{
                  padding: '12px 16px', background: '#f9fafb',
                  borderBottom: '1px solid #e5e7eb', fontSize: '14px', fontWeight: 600, color: '#333',
                }}>
                  Duplicate IVR Flow
                </div>

                <div style={{ padding: '20px 16px' }}>
                  <div style={{ marginBottom: '16px' }}>
                    <label style={labelStyle}>Source IVR Name</label>
                    <div style={{
                      padding: '10px 14px', border: '1.5px solid #e2e8f0',
                      borderRadius: '10px', background: '#f8fafc', fontSize: '14px', fontWeight: 600, color: '#2563eb',
                    }}>
                      {ivrList.find((ivr) => ivr.AppId === copyFromIVR)?.AppName || ''}
                    </div>
                  </div>

                  <div style={{ marginBottom: '16px' }}>
                    <label style={labelStyle}>
                      Copy To IVR Name <span style={{ color: '#dc2626' }}>*</span>
                    </label>
                    <input
                      type="text"
                      value={copyToName}
                      onChange={(e) => setCopyToName(e.target.value)}
                      placeholder="Enter new IVR name"
                      style={inputStyle}
                      onFocus={(e) => { e.target.style.borderColor = '#2563eb'; e.target.style.boxShadow = '0 0 0 3px rgba(37,99,235,0.12)'; }}
                      onBlur={(e) => { e.target.style.borderColor = '#e2e8f0'; e.target.style.boxShadow = 'none'; }}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div style={{
              padding: '14px 24px', borderTop: '1px solid #e5e7eb',
              display: 'flex', justifyContent: 'flex-end', alignItems: 'center',
              background: '#f9fafb',
            }}>
              <button
                onClick={handleCopyIVR}
                style={{
                  padding: '8px 22px', borderRadius: '4px', fontSize: '14px', fontWeight: 600,
                  border: 'none', cursor: 'pointer',
                  background: '#2563eb', color: '#fff',
                  display: 'flex', alignItems: 'center', gap: '6px',
                }}
              >
                <Copy size={14} />
                Copy IVR
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideInRight {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
      `}</style>
    </div>
  );
}
