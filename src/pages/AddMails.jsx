import { useState, useEffect, useCallback } from 'react';
import {
  Search, Loader2, Inbox, Trash2, Plus, User, AlertTriangle
} from 'lucide-react';
import { getMailIDList, addMailId, deleteMailId, setDefaultMailId } from '../services/mailService';
import { toast } from 'react-toastify';

const STATUS_TABS = [
  { key: 'All', label: 'All' },
  { key: 'Approved', label: 'Approved' },
  { key: 'Pending', label: 'Pending' },
  { key: 'Rejected', label: 'Rejected' },
  { key: 'SentForApproval', label: 'SentForApproval' },
];

const emailRegex = /^\w+([-+.']\w+)*@\w+([-.]\w+)*\.\w+([-.]\w+)*$/;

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

export default function AddMails() {
  const [mailList, setMailList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [pagination, setPagination] = useState({ start: 0, length: 20, total: 0 });
  const [activeStatus, setActiveStatus] = useState('All');
  const [selectedMailIds, setSelectedMailIds] = useState([]);
  const [showAddPanel, setShowAddPanel] = useState(false);
  const [showDefaultPanel, setShowDefaultPanel] = useState(false);
  const [newMailId, setNewMailId] = useState('');
  const [defaultMailId, setDefaultMailId] = useState('');
  const [addingMail, setAddingMail] = useState(false);
  const [settingDefault, setSettingDefault] = useState(false);

  const fetchMailList = useCallback(async () => {
    setLoading(true);
    try {
      const res = await getMailIDList({
        searchText,
        start: pagination.start,
        length: pagination.length,
      });
      if (res && res.Details && Array.isArray(res.Details) && res.Details.length > 0) {
        setMailList(res.Details);
        setPagination((prev) => ({ ...prev, total: res.TotalRecords || res.Details.length || 0 }));
      } else {
        setMailList([]);
        setPagination((prev) => ({ ...prev, total: 0 }));
      }
    } catch {
      setMailList([]);
      setPagination((prev) => ({ ...prev, total: 0 }));
    } finally {
      setLoading(false);
    }
  }, [searchText, pagination.start, pagination.length]);

  useEffect(() => {
    fetchMailList();
  }, [fetchMailList]);

  const filteredList = activeStatus === 'All'
    ? mailList
    : mailList.filter((m) => m.CurrentStatus === activeStatus);

  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedMailIds(filteredList.map((m) => m.MailId || m.Mail_ID));
    } else {
      setSelectedMailIds([]);
    }
  };

  const handleSelectOne = (mailId) => {
    setSelectedMailIds((prev) =>
      prev.includes(mailId) ? prev.filter((id) => id !== mailId) : [...prev, mailId]
    );
  };

  const handleAddMail = async () => {
    if (!newMailId.trim()) {
      toast.error('Please enter a mail ID');
      return;
    }
    if (!emailRegex.test(newMailId.trim())) {
      toast.error('Please enter a valid email address');
      return;
    }
    setAddingMail(true);
    try {
      await addMailId({ mailId: newMailId.trim() });
      toast.success('Mail ID added successfully');
      setNewMailId('');
      setShowAddPanel(false);
      fetchMailList();
    } catch {
      toast.error('Failed to add mail ID');
    } finally {
      setAddingMail(false);
    }
  };

  const handleDeleteSelected = async () => {
    if (selectedMailIds.length === 0) {
      toast.error('Please select at least one mail ID to delete');
      return;
    }
    if (!window.confirm(`Are you sure you want to delete ${selectedMailIds.length} mail ID(s)?`)) return;
    try {
      await deleteMailId({ mailIds: selectedMailIds.join(',') });
      toast.success('Mail ID(s) deleted');
      setSelectedMailIds([]);
      fetchMailList();
    } catch {
      toast.error('Failed to delete mail ID(s)');
    }
  };

  const handleSetDefault = async () => {
    if (!defaultMailId) {
      toast.error('Please select a default mail ID');
      return;
    }
    setSettingDefault(true);
    try {
      await setDefaultMailId({ mailId: defaultMailId });
      toast.success('Default mail ID set successfully');
      setShowDefaultPanel(false);
      setDefaultMailId('');
      fetchMailList();
    } catch {
      toast.error('Failed to set default mail ID');
    } finally {
      setSettingDefault(false);
    }
  };

  return (
    <div style={{ padding: 0, minHeight: 'calc(100vh - 52px)' }}>
      {/* Page Header */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '14px 20px', borderBottom: '1px solid #e5e7eb',
        background: '#fff',
      }}>
        <h2 style={{ fontSize: '18px', fontWeight: 700, color: '#1a1a1a', margin: 0 }}>
          Manage From Mail ID
        </h2>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button
            onClick={() => { setNewMailId(''); setShowAddPanel(true); }}
            title="Add Mail ID"
            style={{
              width: '34px', height: '34px', borderRadius: '4px',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              border: '1px solid #d1d5db', cursor: 'pointer',
              background: '#fff', color: '#555', transition: 'all 0.15s',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = '#2a9629'; e.currentTarget.style.color = '#2a9629'; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = '#d1d5db'; e.currentTarget.style.color = '#555'; }}
          >
            <Plus size={18} />
          </button>
          <button
            onClick={() => { setDefaultMailId(''); setShowDefaultPanel(true); }}
            style={{
              padding: '6px 14px', borderRadius: '4px',
              border: '1px solid #d1d5db', cursor: 'pointer',
              background: '#fff', color: '#555', fontSize: '13px', fontWeight: 500,
              transition: 'all 0.15s',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = '#2a9629'; e.currentTarget.style.color = '#2a9629'; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = '#d1d5db'; e.currentTarget.style.color = '#555'; }}
          >
            Set Default
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ padding: '20px 24px', background: '#fff', minHeight: 'calc(100vh - 105px)' }}>
        {/* Search */}
        <div style={{ marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <input
            type="text"
            placeholder="Email Id"
            value={searchText}
            onChange={(e) => { setSearchText(e.target.value); setPagination((p) => ({ ...p, start: 0 })); }}
            onKeyDown={(e) => e.key === 'Enter' && fetchMailList()}
            style={{
              padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '4px',
              fontSize: '13px', width: '220px', outline: 'none', color: '#333',
            }}
            onFocus={(e) => { e.target.style.borderColor = '#2a9629'; }}
            onBlur={(e) => { e.target.style.borderColor = '#d1d5db'; }}
          />
          <button
            onClick={fetchMailList}
            style={{
              width: '36px', height: '34px', borderRadius: '4px',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              border: '1px solid #d1d5db', cursor: 'pointer',
              background: '#fff', color: '#888',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = '#2a9629'; e.currentTarget.style.color = '#2a9629'; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = '#d1d5db'; e.currentTarget.style.color = '#888'; }}
          >
            <Search size={16} />
          </button>
        </div>

        {/* Status Tabs + Count */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          marginBottom: '0', borderBottom: '1px solid #e5e7eb',
        }}>
          <div style={{ display: 'flex', gap: '0' }}>
            {STATUS_TABS.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveStatus(tab.key)}
                style={{
                  padding: '10px 24px', fontSize: '13px', fontWeight: 600,
                  border: 'none', cursor: 'pointer', transition: 'all 0.15s',
                  borderBottom: activeStatus === tab.key ? '3px solid #2a9629' : '3px solid transparent',
                  background: activeStatus === tab.key ? '#2a9629' : '#f3f4f6',
                  color: activeStatus === tab.key ? '#fff' : '#666',
                  borderRadius: activeStatus === tab.key ? '4px 4px 0 0' : '4px 4px 0 0',
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>
          <span style={{
            padding: '5px 14px', borderRadius: '4px', fontSize: '13px', fontWeight: 600,
            background: '#2a9629', color: '#fff',
          }}>
            {pagination.total} entities
          </span>
        </div>

        {/* Table */}
        {selectedMailIds.length > 0 && (
          <div style={{ padding: '8px 0', display: 'flex', gap: '8px' }}>
            <button
              onClick={handleDeleteSelected}
              style={{
                padding: '6px 14px', borderRadius: '4px', fontSize: '13px', fontWeight: 500,
                border: '1px solid #fca5a5', background: '#fef2f2', color: '#dc2626',
                cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px',
              }}
            >
              <Trash2 size={14} />
              Delete ({selectedMailIds.length})
            </button>
          </div>
        )}

        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '700px' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid #e5e7eb' }}>
                <th style={{ padding: '12px 16px', textAlign: 'left', width: '40px' }}>
                  <input
                    type="checkbox"
                    checked={selectedMailIds.length === filteredList.length && filteredList.length > 0}
                    onChange={handleSelectAll}
                    style={{ cursor: 'pointer', accentColor: '#2a9629', width: '15px', height: '15px' }}
                  />
                </th>
                <th style={{
                  padding: '12px 16px', textAlign: 'left', fontSize: '12px', fontWeight: 700,
                  color: '#555', textTransform: 'uppercase', letterSpacing: '0.5px',
                }}>
                  MAIL ID
                </th>
                <th style={{
                  padding: '12px 16px', textAlign: 'left', fontSize: '12px', fontWeight: 700,
                  color: '#555', textTransform: 'uppercase', letterSpacing: '0.5px',
                }}>
                  PROCESSED
                </th>
                <th style={{
                  padding: '12px 16px', textAlign: 'left', fontSize: '12px', fontWeight: 700,
                  color: '#555', textTransform: 'uppercase', letterSpacing: '0.5px',
                }}>
                  KEY
                </th>
                <th style={{
                  padding: '12px 16px', textAlign: 'left', fontSize: '12px', fontWeight: 700,
                  color: '#555', textTransform: 'uppercase', letterSpacing: '0.5px',
                }}>
                  STATUS
                </th>
                <th style={{
                  padding: '12px 16px', textAlign: 'left', fontSize: '12px', fontWeight: 700,
                  color: '#555', textTransform: 'uppercase', letterSpacing: '0.5px',
                  width: '80px',
                }}>
                  ACTIONS
                </th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={6} style={{ padding: '60px', textAlign: 'center', color: '#999' }}>
                    <Loader2 size={24} style={{ animation: 'spin 1s linear infinite', marginRight: '8px', verticalAlign: 'middle', color: '#2a9629' }} />
                    Loading mail IDs...
                  </td>
                </tr>
              ) : filteredList.length === 0 ? (
                <tr>
                  <td colSpan={6} style={{ padding: '60px', textAlign: 'center', color: '#999' }}>
                    <Inbox size={36} style={{ color: '#ccc', marginBottom: '10px' }} />
                    <div style={{ fontSize: '14px', fontWeight: 500 }}>No mail IDs found</div>
                  </td>
                </tr>
              ) : (
                filteredList.map((mail, idx) => {
                  const mailId = mail.MailId || mail.Mail_ID;
                  return (
                    <tr key={mail.Id || idx} style={{
                      background: idx % 2 === 0 ? '#fff' : '#f9f9f9',
                      borderBottom: '1px solid #eee',
                    }}>
                      <td style={{ padding: '14px 16px' }}>
                        <input
                          type="checkbox"
                          checked={selectedMailIds.includes(mailId)}
                          onChange={() => handleSelectOne(mailId)}
                          style={{ cursor: 'pointer', accentColor: '#2a9629', width: '15px', height: '15px' }}
                        />
                      </td>
                      <td style={{ padding: '14px 16px', fontSize: '14px', color: '#333' }}>
                        {mailId || '-'}
                      </td>
                      <td style={{ padding: '14px 16px', fontSize: '14px', color: '#333' }}>
                        {mail.Processed || '-'}
                      </td>
                      <td style={{ padding: '14px 16px', fontSize: '14px', color: '#333' }}>
                        {mail.Key || '-'}
                      </td>
                      <td style={{ padding: '14px 16px', fontSize: '14px', color: '#333' }}>
                        {mail.CurrentStatus || '-'}
                      </td>
                      <td style={{ padding: '14px 16px', textAlign: 'center' }}>
                        <button
                          onClick={() => {
                            if (!window.confirm('Are you sure you want to delete this mail ID?')) return;
                            deleteMailId({ mailIds: mailId }).then(() => {
                              toast.success('Mail ID deleted');
                              fetchMailList();
                            }).catch(() => toast.error('Failed to delete'));
                          }}
                          title="Delete"
                          style={{
                            background: 'none', border: 'none', cursor: 'pointer',
                            color: '#999', padding: '4px',
                          }}
                          onMouseEnter={(e) => { e.currentTarget.style.color = '#dc2626'; }}
                          onMouseLeave={(e) => { e.currentTarget.style.color = '#999'; }}
                        >
                          <Trash2 size={18} />
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* ========== ADD MAIL ID SLIDE PANEL ========== */}
      {showAddPanel && (
        <div style={panelOverlay} onClick={() => setShowAddPanel(false)}>
          <div style={panelContainer} onClick={(e) => e.stopPropagation()}>
            {/* Panel Header */}
            <div style={{
              padding: '16px 24px', borderBottom: '1px solid #e5e7eb',
              display: 'flex', alignItems: 'center', gap: '10px',
            }}>
              <button
                onClick={() => setShowAddPanel(false)}
                style={{
                  background: 'none', border: 'none', cursor: 'pointer',
                  color: '#2a9629', fontSize: '20px', fontWeight: 700, padding: 0, lineHeight: 1,
                }}
              >
                &times;
              </button>
              <span style={{ fontSize: '16px', fontWeight: 600, color: '#2a9629' }}>
                Back to Manage From Email Id
              </span>
            </div>

            {/* Panel Body */}
            <div style={{ flex: 1, padding: '24px', overflowY: 'auto' }}>
              <div style={{
                border: '1px solid #e5e7eb', borderRadius: '4px',
                overflow: 'hidden',
              }}>
                {/* Section Header */}
                <div style={{
                  padding: '12px 16px', background: '#f9fafb',
                  borderBottom: '1px solid #e5e7eb', fontSize: '14px', fontWeight: 600, color: '#333',
                }}>
                  Add Email Id
                </div>

                {/* Section Body */}
                <div style={{ padding: '20px 16px' }}>
                  <div style={{ marginBottom: '16px' }}>
                    <label style={{
                      fontSize: '13px', fontWeight: 600, color: '#333',
                      display: 'block', marginBottom: '8px',
                    }}>
                      Add Email Id<span style={{ color: '#dc2626' }}>*</span>
                    </label>
                    <div style={{
                      display: 'flex', alignItems: 'center',
                      border: '1px solid #d1d5db', borderRadius: '4px',
                      overflow: 'hidden', transition: 'border-color 0.15s',
                    }}>
                      <div style={{
                        padding: '10px 12px', background: '#f9fafb',
                        borderRight: '1px solid #d1d5db', display: 'flex', alignItems: 'center',
                        color: '#999',
                      }}>
                        <User size={16} />
                      </div>
                      <input
                        type="email"
                        value={newMailId}
                        onChange={(e) => setNewMailId(e.target.value)}
                        placeholder="Add Mail ID"
                        style={{
                          flex: 1, padding: '10px 12px', border: 'none', outline: 'none',
                          fontSize: '14px', color: '#333',
                        }}
                        onFocus={(e) => { e.target.parentElement.style.borderColor = '#2a9629'; }}
                        onBlur={(e) => { e.target.parentElement.style.borderColor = '#d1d5db'; }}
                        onKeyDown={(e) => e.key === 'Enter' && handleAddMail()}
                      />
                    </div>
                  </div>

                  {/* Note */}
                  <div style={{
                    border: '1.5px dashed #b0c4de', borderRadius: '4px',
                    padding: '14px 16px', display: 'flex', gap: '10px', alignItems: 'flex-start',
                    background: '#f8fbff',
                  }}>
                    <AlertTriangle size={18} color="#c8a000" style={{ marginTop: '1px', flexShrink: 0 }} />
                    <span style={{ fontSize: '13px', color: '#444', lineHeight: '1.6' }}>
                      <strong>Note!</strong> After you add your mail, it will be subjected to approval. You can check it's status below.
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Panel Footer */}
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
                onClick={handleAddMail}
                disabled={addingMail}
                style={{
                  padding: '8px 22px', borderRadius: '4px', fontSize: '14px', fontWeight: 600,
                  border: 'none', cursor: addingMail ? 'not-allowed' : 'pointer',
                  background: addingMail ? '#94a3b8' : '#2a9629', color: '#fff',
                  display: 'flex', alignItems: 'center', gap: '6px',
                }}
              >
                {addingMail && <Loader2 size={14} style={{ animation: 'spin 1s linear infinite' }} />}
                Add Mail ID
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========== SET DEFAULT SLIDE PANEL ========== */}
      {showDefaultPanel && (
        <div style={panelOverlay} onClick={() => setShowDefaultPanel(false)}>
          <div style={panelContainer} onClick={(e) => e.stopPropagation()}>
            {/* Panel Header */}
            <div style={{
              padding: '16px 24px', borderBottom: '1px solid #e5e7eb',
              display: 'flex', alignItems: 'center', gap: '10px',
            }}>
              <button
                onClick={() => setShowDefaultPanel(false)}
                style={{
                  background: 'none', border: 'none', cursor: 'pointer',
                  color: '#2a9629', fontSize: '20px', fontWeight: 700, padding: 0, lineHeight: 1,
                }}
              >
                &times;
              </button>
              <span style={{ fontSize: '16px', fontWeight: 600, color: '#2a9629' }}>
                Back to Manage Email Id
              </span>
            </div>

            {/* Panel Body */}
            <div style={{ flex: 1, padding: '24px', overflowY: 'auto' }}>
              <div style={{
                border: '1px solid #e5e7eb', borderRadius: '4px',
                overflow: 'hidden',
              }}>
                {/* Section Header */}
                <div style={{
                  padding: '12px 16px', background: '#f9fafb',
                  borderBottom: '1px solid #e5e7eb', fontSize: '14px', fontWeight: 600, color: '#333',
                }}>
                  Set Default Email Id
                </div>

                {/* Section Body */}
                <div style={{ padding: '20px 16px' }}>
                  <label style={{
                    fontSize: '13px', fontWeight: 600, color: '#333',
                    display: 'block', marginBottom: '8px',
                  }}>
                    Default Email Id<span style={{ color: '#dc2626' }}>*</span>
                  </label>
                  <div style={{
                    display: 'flex', alignItems: 'center',
                    border: '1px solid #d1d5db', borderRadius: '4px',
                    overflow: 'hidden', transition: 'border-color 0.15s',
                  }}>
                    <div style={{
                      padding: '10px 12px', background: '#f9fafb',
                      borderRight: '1px solid #d1d5db', display: 'flex', alignItems: 'center',
                      color: '#999',
                    }}>
                      <User size={16} />
                    </div>
                    <select
                      value={defaultMailId}
                      onChange={(e) => setDefaultMailId(e.target.value)}
                      style={{
                        flex: 1, padding: '10px 12px', border: 'none', outline: 'none',
                        fontSize: '14px', color: '#333', background: '#fff', cursor: 'pointer',
                      }}
                      onFocus={(e) => { e.target.parentElement.style.borderColor = '#2a9629'; }}
                      onBlur={(e) => { e.target.parentElement.style.borderColor = '#d1d5db'; }}
                    >
                      <option value="">Select Mail ID</option>
                      {mailList.map((mail) => {
                        const id = mail.MailId || mail.Mail_ID;
                        return (
                          <option key={id} value={id}>{id}</option>
                        );
                      })}
                    </select>
                  </div>
                </div>
              </div>
            </div>

            {/* Panel Footer */}
            <div style={{
              padding: '14px 24px', borderTop: '1px solid #e5e7eb',
              display: 'flex', alignItems: 'center',
              background: '#f9fafb',
            }}>
              <button
                onClick={handleSetDefault}
                disabled={settingDefault}
                style={{
                  padding: '8px 22px', borderRadius: '4px', fontSize: '14px', fontWeight: 600,
                  border: 'none', cursor: settingDefault ? 'not-allowed' : 'pointer',
                  background: settingDefault ? '#94a3b8' : '#2a9629', color: '#fff',
                  display: 'flex', alignItems: 'center', gap: '6px',
                }}
              >
                {settingDefault && <Loader2 size={14} style={{ animation: 'spin 1s linear infinite' }} />}
                Set Default
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Keyframes */}
      <style>{`
        @keyframes slideInRight {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
