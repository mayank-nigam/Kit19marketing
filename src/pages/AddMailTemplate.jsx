import { useState } from 'react';
import {
  Search, Inbox, Trash2, Edit2, Plus, FileText
} from 'lucide-react';
import { toast } from 'react-toastify';

const columns = [
  { key: 'Type', label: 'Type', width: '60px' },
  { key: 'Name', label: 'Template Name', width: '18%' },
  { key: 'MailSubject', label: 'Subject', width: '22%' },
  { key: 'DynamicValuesFrom', label: 'Dynamic Values From', width: '14%' },
  { key: 'CreatedOn', label: 'Created Date', width: '14%' },
  { key: 'CreatedBy', label: 'Created By', width: '12%' },
  { key: '_actions', label: 'Actions', width: '80px' },
];

const iconBtn = {
  width: '32px', height: '32px', borderRadius: '9px',
  display: 'flex', alignItems: 'center', justifyContent: 'center',
  border: '1px solid #e2e8f0', cursor: 'pointer',
  transition: 'all 0.2s ease', background: '#f8fafc',
};

const initialTemplates = [
  { Id: 1, Name: 'Welcome Email', MailSubject: 'Welcome to Kit19!', DynamicValuesFrom: 'Enquiry', CreatedOn: '2024-01-15', CreatedBy: 'admin', IsSMS: false },
  { Id: 2, Name: 'Follow Up', MailSubject: 'Following up on your inquiry', DynamicValuesFrom: 'Leads', CreatedOn: '2024-02-10', CreatedBy: 'admin', IsSMS: false },
  { Id: 3, Name: 'Newsletter', MailSubject: 'Monthly Newsletter - Kit19', DynamicValuesFrom: 'List', CreatedOn: '2024-02-20', CreatedBy: 'marketing', IsSMS: false },
  { Id: 4, Name: 'Promotional Offer', MailSubject: 'Special Discount Inside!', DynamicValuesFrom: 'Leads', CreatedOn: '2024-03-05', CreatedBy: 'admin', IsSMS: false },
  { Id: 5, Name: 'Thank You', MailSubject: 'Thank you for your purchase', DynamicValuesFrom: 'Enquiry', CreatedOn: '2024-03-12', CreatedBy: 'admin', IsSMS: false },
  { Id: 6, Name: 'Password Reset', MailSubject: 'Reset your password', DynamicValuesFrom: 'Enquiry', CreatedOn: '2024-03-18', CreatedBy: 'admin', IsSMS: false },
  { Id: 7, Name: 'Order Confirmation', MailSubject: 'Your order has been confirmed', DynamicValuesFrom: 'Enquiry', CreatedOn: '2024-04-01', CreatedBy: 'admin', IsSMS: false },
  { Id: 8, Name: 'Feedback Request', MailSubject: 'We value your feedback', DynamicValuesFrom: 'List', CreatedOn: '2024-04-10', CreatedBy: 'marketing', IsSMS: false },
];

export default function AddMailTemplate() {
  const [templateList, setTemplateList] = useState(initialTemplates);
  const [searchText, setSearchText] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingTemplate, setEditingTemplate] = useState(null);
  const [formData, setFormData] = useState({ name: '', subject: '', body: '', dynamicValuesFrom: 'Enquiry' });
  const [sortKey, setSortKey] = useState('');
  const [sortDir, setSortDir] = useState('asc');

  const handleSearch = (e) => {
    setSearchText(e.target.value);
  };

  const handleSort = (key) => {
    if (key === '_actions') return;
    if (sortKey === key) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortDir('asc');
    }
  };

  const filteredList = searchText
    ? templateList.filter((tpl) =>
        tpl.Name.toLowerCase().includes(searchText.toLowerCase()) ||
        tpl.MailSubject.toLowerCase().includes(searchText.toLowerCase())
      )
    : templateList;

  const sortedTemplateList = [...filteredList].sort((a, b) => {
    if (!sortKey) return 0;
    const aVal = a[sortKey] ?? '';
    const bVal = b[sortKey] ?? '';
    const cmp = String(aVal).localeCompare(String(bVal), undefined, { numeric: true });
    return sortDir === 'asc' ? cmp : -cmp;
  });

  const renderSortIcon = (key) => {
    if (key === '_actions') return null;
    if (sortKey !== key) return <span style={{ color: '#cbd5e1', marginLeft: '4px', fontSize: '11px' }}>{'↕'}</span>;
    return sortDir === 'asc'
      ? <span style={{ color: '#2a9629', marginLeft: '4px', fontSize: '11px' }}>{'↑'}</span>
      : <span style={{ color: '#2a9629', marginLeft: '4px', fontSize: '11px' }}>{'↓'}</span>;
  };

  const handleAddNew = () => {
    setEditingTemplate(null);
    setFormData({ name: '', subject: '', body: '', dynamicValuesFrom: 'Enquiry' });
    setShowAddModal(true);
  };

  const handleEdit = (template) => {
    setEditingTemplate(template);
    setFormData({
      name: template.Name || '',
      subject: template.MailSubject || '',
      body: template.Body || '',
      dynamicValuesFrom: template.DynamicValuesFrom || 'Enquiry',
    });
    setShowAddModal(true);
    setDropdownOpen(null);
  };

  const handleDelete = (templateId) => {
    if (!window.confirm('Deleting a template will rearrange all the subsequent templates with higher sequences. Do you want to continue?')) return;
    setTemplateList(templateList.filter((t) => t.Id !== templateId));
    toast.success('Template deleted successfully');
    setDropdownOpen(null);
  };

  const handleSave = () => {
    if (!formData.name.trim()) {
      toast.error('Please enter a template name');
      return;
    }
    if (formData.name.length > 50) {
      toast.error('Template name must be up to 50 characters');
      return;
    }
    if (editingTemplate) {
      setTemplateList(templateList.map((t) =>
        t.Id === editingTemplate.Id
          ? { ...t, Name: formData.name, MailSubject: formData.subject, DynamicValuesFrom: formData.dynamicValuesFrom }
          : t
      ));
      toast.success('Template updated');
    } else {
      const newTemplate = {
        Id: templateList.length + 1,
        Name: formData.name,
        MailSubject: formData.subject,
        DynamicValuesFrom: formData.dynamicValuesFrom,
        CreatedOn: new Date().toISOString().split('T')[0],
        CreatedBy: 'admin',
        IsSMS: false,
      };
      setTemplateList([...templateList, newTemplate]);
      toast.success('Template added successfully');
    }
    setShowAddModal(false);
  };

  const start = sortedTemplateList.length > 0 ? 1 : 0;
  const end = sortedTemplateList.length;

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
              background: 'linear-gradient(135deg, #2a9629, #43a047)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 6px 16px rgba(42,150,41,0.3)',
            }}>
              <FileText size={22} color="#fff" />
            </div>
            <div>
              <h1 style={{ fontSize: '24px', fontWeight: 800, color: '#0f172a', margin: 0, letterSpacing: '-0.4px' }}>
                Mail Templates
              </h1>
              <p style={{ fontSize: '13px', color: '#64748b', margin: '2px 0 0' }}>
                Store and manage your email templates
              </p>
            </div>
          </div>
        </div>
        <button
          onClick={handleAddNew}
          style={{
            display: 'flex', alignItems: 'center', gap: '8px',
            padding: '10px 20px', borderRadius: '10px',
            background: 'linear-gradient(135deg, #2a9629, #43a047)',
            color: '#fff', border: 'none', cursor: 'pointer',
            fontSize: '14px', fontWeight: 600,
            boxShadow: '0 4px 12px rgba(42,150,41,0.3)',
            transition: 'all 0.25s ease',
          }}
          onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 20px rgba(42,150,41,0.4)'; }}
          onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 12px rgba(42,150,41,0.3)'; }}
        >
          <Plus size={18} />
          Create Template
        </button>
      </div>

      {/* Main Card */}
      <div className="kit-card" style={{
        overflow: 'hidden', animation: 'fadeInUp 0.5s ease',
      }}>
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
                placeholder="Search by Template Name or Subject..."
                value={searchText}
                onChange={handleSearch}
                style={{
                  padding: '9px 14px 9px 36px', border: '1.5px solid #e2e8f0', borderRadius: '10px',
                  fontSize: '13px', width: '320px', outline: 'none', background: '#f8fafc',
                  transition: 'all 0.2s ease', color: '#1e293b',
                }}
                onFocus={(e) => { e.target.style.borderColor = '#2a9629'; e.target.style.background = '#fff'; e.target.style.boxShadow = '0 0 0 3px rgba(42,150,41,0.12)'; }}
                onBlur={(e) => { e.target.style.borderColor = '#e2e8f0'; e.target.style.background = '#f8fafc'; e.target.style.boxShadow = 'none'; }}
              />
            </div>
          </div>
          <span style={{
            padding: '6px 14px', borderRadius: '99px', fontSize: '12px', fontWeight: 600,
            background: 'linear-gradient(135deg, #2a9629, #43a047)', color: '#fff',
            boxShadow: '0 2px 8px rgba(42,150,41,0.25)',
          }}>
            {sortedTemplateList.length > 0 ? `${start}–${end} of ${sortedTemplateList.length}` : '0 entries'}
          </span>
        </div>

        {/* Table */}
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '900px' }}>
            <thead>
              <tr>
                {columns.map((col) => (
                  <th key={col.key} onClick={() => handleSort(col.key)} style={{
                    padding: '14px 20px', textAlign: 'left', fontSize: '11px', fontWeight: 700,
                    color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.8px',
                    background: '#f8fafc', borderBottom: '2px solid #eef2f7',
                    whiteSpace: 'nowrap', width: col.width,
                    cursor: col.key === '_actions' ? 'default' : 'pointer', userSelect: 'none',
                  }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      {col.label}{renderSortIcon(col.key)}
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {sortedTemplateList.length === 0 ? (
                <tr>
                  <td colSpan={columns.length} style={{ padding: '70px', textAlign: 'center' }}>
                    <div style={{
                      width: '72px', height: '72px', borderRadius: '20px', margin: '0 auto 16px',
                      background: '#f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                      <Inbox size={34} style={{ color: '#cbd5e1' }} />
                    </div>
                    <div style={{ color: '#64748b', fontSize: '15px', fontWeight: 600 }}>No templates found</div>
                    <div style={{ color: '#94a3b8', fontSize: '13px', marginTop: '6px' }}>Click "Create Template" to add your first template</div>
                  </td>
                </tr>
              ) : (
                sortedTemplateList.map((tpl, idx) => (
                  <tr key={tpl.Id} style={{
                    background: '#fff',
                    transition: 'background 0.15s ease',
                    animation: `fadeIn 0.3s ease ${idx * 0.03}s both`,
                  }}
                    onMouseEnter={(e) => { e.currentTarget.style.background = '#f6fef6'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.background = '#fff'; }}
                  >
                    <td style={{ padding: '15px 20px', borderBottom: '1px solid #f1f5f9' }}>
                      {tpl.IsSMS ? (
                        <span style={{
                          display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                          width: '28px', height: '28px', borderRadius: '8px',
                          background: '#ecfeff', color: '#0891b2', fontSize: '12px',
                        }}>
                          S
                        </span>
                      ) : (
                        <span style={{
                          display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                          width: '28px', height: '28px', borderRadius: '8px',
                          background: '#f0fdf4', color: '#2a9629', fontSize: '12px',
                        }}>
                          M
                        </span>
                      )}
                    </td>
                    <td style={{ padding: '15px 20px', borderBottom: '1px solid #f1f5f9' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <div style={{
                          width: '34px', height: '34px', borderRadius: '10px', flexShrink: 0,
                          background: 'linear-gradient(135deg, #e8f5e9, #c8e6c9)',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                        }}>
                          <FileText size={16} color="#2a9629" />
                        </div>
                        <span style={{ fontSize: '14px', fontWeight: 700, color: '#0f172a' }}>
                          {tpl.Name}
                        </span>
                      </div>
                    </td>
                    <td style={{ padding: '15px 20px', borderBottom: '1px solid #f1f5f9' }}>
                      <span style={{ fontSize: '13px', color: '#64748b' }}>
                        {tpl.MailSubject}
                      </span>
                    </td>
                    <td style={{ padding: '15px 20px', borderBottom: '1px solid #f1f5f9' }}>
                      <span style={{
                        display: 'inline-block', padding: '5px 12px', borderRadius: '8px',
                        background: '#f0fdf4', color: '#166534', fontSize: '12.5px', fontWeight: 600,
                        border: '1px solid #bbf7d0',
                      }}>
                        {tpl.DynamicValuesFrom}
                      </span>
                    </td>
                    <td style={{ padding: '15px 20px', borderBottom: '1px solid #f1f5f9' }}>
                      <span style={{ fontSize: '13px', color: '#64748b' }}>
                        {tpl.CreatedOn}
                      </span>
                    </td>
                    <td style={{ padding: '15px 20px', borderBottom: '1px solid #f1f5f9' }}>
                      <span style={{ fontSize: '13px', color: '#64748b' }}>
                        {tpl.CreatedBy}
                      </span>
                    </td>
                    <td style={{ padding: '15px 20px', borderBottom: '1px solid #f1f5f9' }}>
                      <div style={{ display: 'flex', justifyContent: 'center', gap: '6px', alignItems: 'center' }}>
                        <button
                          onClick={() => handleEdit(tpl)}
                          title="Edit"
                          style={{
                            ...iconBtn, color: '#0891b2', width: '30px', height: '30px',
                          }}
                          onMouseEnter={(e) => { e.currentTarget.style.background = '#f0fdf4'; e.currentTarget.style.borderColor = '#0891b2'; }}
                          onMouseLeave={(e) => { e.currentTarget.style.background = '#f8fafc'; e.currentTarget.style.borderColor = '#e2e8f0'; }}
                        >
                          <Edit2 size={14} />
                        </button>
                        <button
                          onClick={() => handleDelete(tpl.Id)}
                          title="Delete"
                          style={{
                            ...iconBtn, color: '#dc2626', width: '30px', height: '30px',
                          }}
                          onMouseEnter={(e) => { e.currentTarget.style.background = '#fef2f2'; e.currentTarget.style.borderColor = '#dc2626'; }}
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

        {/* Pagination */}
        {sortedTemplateList.length > 0 && (
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            flexWrap: 'wrap', gap: '12px', padding: '14px 20px',
            borderTop: '1px solid #f1f5f9', background: '#fafbfc',
          }}>
            <span style={{ fontSize: '13px', color: '#94a3b8' }}>
              Showing <b style={{ color: '#475569' }}>{start}–{end}</b> of{' '}
              <b style={{ color: '#475569' }}>{sortedTemplateList.length}</b> templates
            </span>
          </div>
        )}
      </div>

      {/* Add/Edit Template Modal */}
      {showAddModal && (
        <div style={{
          position: 'fixed', inset: 0, zIndex: 50, display: 'flex', alignItems: 'center', justifyContent: 'center',
          background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(4px)',
          animation: 'fadeIn 0.2s ease',
        }} onClick={() => setShowAddModal(false)}>
          <div
            style={{
              background: '#fff', borderRadius: '16px', width: '100%', maxWidth: '600px',
              boxShadow: '0 20px 60px rgba(0,0,0,0.2)',
              animation: 'slideUp 0.3s ease',
              maxHeight: '85vh', overflow: 'auto',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              padding: '20px 24px', borderBottom: '1px solid #f1f5f9',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{
                  width: '36px', height: '36px', borderRadius: '10px',
                  background: 'linear-gradient(135deg, #e8f5e9, #c8e6c9)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  {editingTemplate ? <Edit2 size={18} color="#2a9629" /> : <Plus size={18} color="#2a9629" />}
                </div>
                <h3 style={{ fontSize: '18px', fontWeight: 700, color: '#0f172a', margin: 0 }}>
                  {editingTemplate ? 'Edit Template' : 'Add Template'}
                </h3>
              </div>
              <button
                onClick={() => setShowAddModal(false)}
                style={{
                  width: '32px', height: '32px', borderRadius: '8px', display: 'flex',
                  alignItems: 'center', justifyContent: 'center', border: 'none',
                  background: '#f1f5f9', cursor: 'pointer', color: '#64748b', fontSize: '18px',
                }}
              >
                &times;
              </button>
            </div>
            <div style={{ padding: '24px' }}>
              <div style={{ marginBottom: '18px' }}>
                <label style={{ fontSize: '13px', fontWeight: 600, color: '#374151', display: 'block', marginBottom: '8px' }}>
                  Template Name <span style={{ color: '#dc2626' }}>*</span>
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Enter template name (max 50 characters)"
                  maxLength={50}
                  style={{
                    width: '100%', padding: '10px 14px', border: '1.5px solid #e2e8f0',
                    borderRadius: '10px', fontSize: '14px', outline: 'none', boxSizing: 'border-box',
                    transition: 'all 0.2s ease',
                  }}
                  onFocus={(e) => { e.target.style.borderColor = '#2a9629'; e.target.style.boxShadow = '0 0 0 3px rgba(42,150,41,0.12)'; }}
                  onBlur={(e) => { e.target.style.borderColor = '#e2e8f0'; e.target.style.boxShadow = 'none'; }}
                />
              </div>

              <div style={{ marginBottom: '18px' }}>
                <label style={{ fontSize: '13px', fontWeight: 600, color: '#374151', display: 'block', marginBottom: '8px' }}>
                  Subject
                </label>
                <input
                  type="text"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="Enter email subject"
                  style={{
                    width: '100%', padding: '10px 14px', border: '1.5px solid #e2e8f0',
                    borderRadius: '10px', fontSize: '14px', outline: 'none', boxSizing: 'border-box',
                    transition: 'all 0.2s ease',
                  }}
                  onFocus={(e) => { e.target.style.borderColor = '#2a9629'; e.target.style.boxShadow = '0 0 0 3px rgba(42,150,41,0.12)'; }}
                  onBlur={(e) => { e.target.style.borderColor = '#e2e8f0'; e.target.style.boxShadow = 'none'; }}
                />
              </div>

              <div style={{ marginBottom: '18px' }}>
                <label style={{ fontSize: '13px', fontWeight: 600, color: '#374151', display: 'block', marginBottom: '8px' }}>
                  Dynamic Values From
                </label>
                <select
                  value={formData.dynamicValuesFrom}
                  onChange={(e) => setFormData({ ...formData, dynamicValuesFrom: e.target.value })}
                  style={{
                    width: '100%', padding: '10px 14px', border: '1.5px solid #e2e8f0',
                    borderRadius: '10px', fontSize: '14px', outline: 'none', boxSizing: 'border-box',
                    background: '#f8fafc', cursor: 'pointer', transition: 'all 0.2s ease',
                  }}
                  onFocus={(e) => { e.target.style.borderColor = '#2a9629'; e.target.style.boxShadow = '0 0 0 3px rgba(42,150,41,0.12)'; }}
                  onBlur={(e) => { e.target.style.borderColor = '#e2e8f0'; e.target.style.boxShadow = 'none'; }}
                >
                  <option value="Enquiry">Enquiry</option>
                  <option value="Leads">Leads & Conversions</option>
                  <option value="List">List</option>
                </select>
              </div>

              <div style={{ marginBottom: '18px' }}>
                <label style={{ fontSize: '13px', fontWeight: 600, color: '#374151', display: 'block', marginBottom: '8px' }}>
                  Body Content
                </label>
                <textarea
                  value={formData.body}
                  onChange={(e) => setFormData({ ...formData, body: e.target.value })}
                  placeholder="Enter email body content..."
                  rows={6}
                  style={{
                    width: '100%', padding: '10px 14px', border: '1.5px solid #e2e8f0',
                    borderRadius: '10px', fontSize: '14px', outline: 'none', boxSizing: 'border-box',
                    transition: 'all 0.2s ease', resize: 'vertical', fontFamily: 'inherit',
                  }}
                  onFocus={(e) => { e.target.style.borderColor = '#2a9629'; e.target.style.boxShadow = '0 0 0 3px rgba(42,150,41,0.12)'; }}
                  onBlur={(e) => { e.target.style.borderColor = '#e2e8f0'; e.target.style.boxShadow = 'none'; }}
                />
              </div>
            </div>
            <div style={{
              display: 'flex', justifyContent: 'flex-end', gap: '10px',
              padding: '16px 24px', borderTop: '1px solid #f1f5f9',
            }}>
              <button
                onClick={() => setShowAddModal(false)}
                style={{
                  padding: '10px 20px', borderRadius: '10px', background: '#f1f5f9',
                  color: '#475569', border: '1.5px solid #e2e8f0', cursor: 'pointer',
                  fontSize: '14px', fontWeight: 600,
                }}
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                style={{
                  padding: '10px 20px', borderRadius: '10px',
                  background: 'linear-gradient(135deg, #2a9629, #43a047)',
                  color: '#fff', border: 'none', cursor: 'pointer',
                  fontSize: '14px', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '6px',
                }}
              >
                {editingTemplate ? 'Update Template' : 'Save Template'}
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
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
