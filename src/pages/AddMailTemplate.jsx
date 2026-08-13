import { useState, useEffect, useCallback } from 'react';
import {
  Search, Loader2, Inbox, Trash2, Edit2, Plus, FileText, Mail, ChevronDown
} from 'lucide-react';
import { getMailTemplateList, addMailTemplate, deleteMailTemplate } from '../services/mailService';
import { toast } from 'react-toastify';

const columns = [
  { key: 'Type', label: 'Type', width: '60px' },
  { key: 'Name', label: 'Template Name', width: '18%' },
  { key: 'MailSubject', label: 'Subject', width: '22%' },
  { key: 'DynamicValuesFrom', label: 'Dynamic Values From', width: '14%' },
  { key: 'CreatedOn', label: 'Created Date', width: '14%' },
  { key: 'User_Login', label: 'Created By', width: '12%' },
  { key: '_actions', label: 'Actions', width: '80px' },
];

const iconBtn = {
  width: '32px', height: '32px', borderRadius: '9px',
  display: 'flex', alignItems: 'center', justifyContent: 'center',
  border: '1px solid #e2e8f0', cursor: 'pointer',
  transition: 'all 0.2s ease', background: '#f8fafc',
};

export default function AddMailTemplate() {
  const [templateList, setTemplateList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [pagination, setPagination] = useState({ start: 0, length: 20, total: 0 });
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingTemplate, setEditingTemplate] = useState(null);
  const [formData, setFormData] = useState({ name: '', subject: '', body: '', dynamicValuesFrom: 'Enquiry' });
  const [saving, setSaving] = useState(false);
  const [sortKey, setSortKey] = useState('');
  const [sortDir, setSortDir] = useState('asc');
  const [dropdownOpen, setDropdownOpen] = useState(null);

  const fetchTemplateList = useCallback(async () => {
    setLoading(true);
    try {
      const res = await getMailTemplateList({
        searchText,
        start: pagination.start,
        length: pagination.length,
      });
      if (res && res.Details && Array.isArray(res.Details) && res.Details.length > 0) {
        setTemplateList(res.Details);
        setPagination((prev) => ({ ...prev, total: res.TotalRecords || res.Details.length || 0 }));
      } else {
        setTemplateList([]);
        setPagination((prev) => ({ ...prev, total: 0 }));
      }
    } catch {
      setTemplateList([]);
      setPagination((prev) => ({ ...prev, total: 0 }));
    } finally {
      setLoading(false);
    }
  }, [searchText, pagination.start, pagination.length]);

  useEffect(() => {
    fetchTemplateList();
  }, [fetchTemplateList]);

  useEffect(() => {
    const handleClickOutside = () => setDropdownOpen(null);
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  const handleSearch = (e) => {
    setSearchText(e.target.value);
    setPagination((prev) => ({ ...prev, start: 0 }));
  };

  const handleSearchSubmit = () => fetchTemplateList();

  const handleSort = (key) => {
    if (key === '_actions') return;
    if (sortKey === key) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortDir('asc');
    }
  };

  const sortedTemplateList = [...templateList].sort((a, b) => {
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
      body: template.MailContent || template.Body || '',
      dynamicValuesFrom: template.DynamicValuesFrom || 'Enquiry',
    });
    setShowAddModal(true);
    setDropdownOpen(null);
  };

  const handleDelete = async (templateId) => {
    if (!window.confirm('Deleting a template will rearrange all the subsequent templates with higher sequences. Do you want to continue?')) return;
    try {
      await deleteMailTemplate({ templateId });
      toast.success('Template deleted successfully');
      fetchTemplateList();
    } catch {
      toast.error('Failed to delete template');
    }
    setDropdownOpen(null);
  };

  const handleSave = async () => {
    if (!formData.name.trim()) {
      toast.error('Please enter a template name');
      return;
    }
    if (formData.name.length > 50) {
      toast.error('Template name must be up to 50 characters');
      return;
    }
    setSaving(true);
    try {
      await addMailTemplate(formData);
      toast.success(editingTemplate ? 'Template updated' : 'Template added successfully');
      setShowAddModal(false);
      fetchTemplateList();
    } catch {
      toast.error('Failed to save template');
    } finally {
      setSaving(false);
    }
  };

  const start = pagination.total > 0 ? pagination.start + 1 : 0;
  const end = Math.min(pagination.start + pagination.length, pagination.total);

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
            fontSize: '14px', fontWeight: 600, fontFamily: "'Plus Jakarta Sans', sans-serif",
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
                onKeyDown={(e) => e.key === 'Enter' && handleSearchSubmit()}
                style={{
                  padding: '9px 14px 9px 36px', border: '1.5px solid #e2e8f0', borderRadius: '10px',
                  fontSize: '13px', width: '320px', outline: 'none', background: '#f8fafc',
                  transition: 'all 0.2s ease', color: '#1e293b',
                }}
                onFocus={(e) => { e.target.style.borderColor = '#2a9629'; e.target.style.background = '#fff'; e.target.style.boxShadow = '0 0 0 3px rgba(42,150,41,0.12)'; }}
                onBlur={(e) => { e.target.style.borderColor = '#e2e8f0'; e.target.style.background = '#f8fafc'; e.target.style.boxShadow = 'none'; }}
              />
            </div>
            <button
              onClick={handleSearchSubmit}
              style={{
                padding: '9px 16px', borderRadius: '10px', background: '#f1f5f9',
                color: '#475569', border: '1.5px solid #e2e8f0', cursor: 'pointer',
                fontSize: '13px', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '6px',
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.background = '#2a9629'; e.currentTarget.style.color = '#fff'; e.currentTarget.style.borderColor = '#2a9629'; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = '#f1f5f9'; e.currentTarget.style.color = '#475569'; e.currentTarget.style.borderColor = '#e2e8f0'; }}
            >
              <Search size={14} />
              Search
            </button>
          </div>
          <span style={{
            padding: '6px 14px', borderRadius: '99px', fontSize: '12px', fontWeight: 600,
            background: 'linear-gradient(135deg, #2a9629, #43a047)', color: '#fff',
            boxShadow: '0 2px 8px rgba(42,150,41,0.25)',
          }}>
            {pagination.total > 0 ? `${start}–${end} of ${pagination.total}` : '0 entries'}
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
              {loading ? (
                <tr>
                  <td colSpan={columns.length} style={{ padding: '70px', textAlign: 'center', color: '#94a3b8' }}>
                    <Loader2 size={26} style={{ animation: 'spin 1s linear infinite', marginRight: '10px', verticalAlign: 'middle', color: '#2a9629' }} />
                    <span style={{ fontSize: '14px', fontWeight: 500 }}>Loading templates...</span>
                  </td>
                </tr>
              ) : sortedTemplateList.length === 0 ? (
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
                  <tr key={tpl.Id || idx} style={{
                    background: '#fff',
                    transition: 'background 0.15s ease',
                    animation: `fadeIn 0.3s ease ${idx * 0.03}s both`,
                  }}
                    onMouseEnter={(e) => { e.currentTarget.style.background = '#f6fef6'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.background = '#fff'; }}
                  >
                    <td style={{ padding: '15px 20px', borderBottom: '1px solid #f1f5f9' }}>
                      {tpl.IsSMS === 'True' || tpl.IsSMS === true ? (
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
                          {tpl.Name || '-'}
                        </span>
                      </div>
                    </td>
                    <td style={{ padding: '15px 20px', borderBottom: '1px solid #f1f5f9' }}>
                      <span style={{ fontSize: '13px', color: '#64748b' }}>
                        {tpl.MailSubject || '-'}
                      </span>
                    </td>
                    <td style={{ padding: '15px 20px', borderBottom: '1px solid #f1f5f9' }}>
                      <span style={{
                        display: 'inline-block', padding: '5px 12px', borderRadius: '8px',
                        background: '#f0fdf4', color: '#166534', fontSize: '12.5px', fontWeight: 600,
                        border: '1px solid #bbf7d0',
                      }}>
                        {tpl.DynamicValuesFrom || '-'}
                      </span>
                    </td>
                    <td style={{ padding: '15px 20px', borderBottom: '1px solid #f1f5f9' }}>
                      <span style={{ fontSize: '13px', color: '#64748b' }}>
                        {tpl.CreatedOn || '-'}
                      </span>
                    </td>
                    <td style={{ padding: '15px 20px', borderBottom: '1px solid #f1f5f9' }}>
                      <span style={{ fontSize: '13px', color: '#64748b' }}>
                        {tpl.User_Login || tpl.CreatedBy || '-'}
                      </span>
                    </td>
                    <td style={{ padding: '15px 20px', borderBottom: '1px solid #f1f5f9', position: 'relative' }}>
                      <div style={{ position: 'relative', display: 'inline-block' }}>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setDropdownOpen(dropdownOpen === (tpl.Id || idx) ? null : (tpl.Id || idx));
                          }}
                          style={{
                            ...iconBtn, color: '#64748b', width: '32px', height: '32px',
                          }}
                          onMouseEnter={(e) => { e.currentTarget.style.background = '#f1f5f9'; e.currentTarget.style.borderColor = '#cbd5e1'; }}
                          onMouseLeave={(e) => { e.currentTarget.style.background = '#f8fafc'; e.currentTarget.style.borderColor = '#e2e8f0'; }}
                        >
                          <ChevronDown size={14} />
                        </button>
                        {dropdownOpen === (tpl.Id || idx) && (
                          <div style={{
                            position: 'absolute', right: 0, top: '100%', zIndex: 20,
                            background: '#fff', borderRadius: '12px',
                            boxShadow: '0 10px 40px rgba(0,0,0,0.12)',
                            border: '1px solid #f1f5f9', minWidth: '160px',
                            overflow: 'hidden',
                          }} onClick={(e) => e.stopPropagation()}>
                            <button
                              onClick={() => handleEdit(tpl)}
                              style={{
                                width: '100%', padding: '10px 16px', display: 'flex',
                                alignItems: 'center', gap: '8px', border: 'none', background: 'none',
                                cursor: 'pointer', fontSize: '13px', color: '#374151',
                                transition: 'background 0.15s ease',
                              }}
                              onMouseEnter={(e) => { e.currentTarget.style.background = '#f0fdf4'; }}
                              onMouseLeave={(e) => { e.currentTarget.style.background = 'none'; }}
                            >
                              <Edit2 size={14} color="#0891b2" />
                              Edit
                            </button>
                            <button
                              onClick={() => handleDelete(tpl.Id)}
                              style={{
                                width: '100%', padding: '10px 16px', display: 'flex',
                                alignItems: 'center', gap: '8px', border: 'none', background: 'none',
                                cursor: 'pointer', fontSize: '13px', color: '#dc2626',
                                transition: 'background 0.15s ease',
                              }}
                              onMouseEnter={(e) => { e.currentTarget.style.background = '#fef2f2'; }}
                              onMouseLeave={(e) => { e.currentTarget.style.background = 'none'; }}
                            >
                              <Trash2 size={14} />
                              Delete
                            </button>
                          </div>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {!loading && sortedTemplateList.length > 0 && (
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            flexWrap: 'wrap', gap: '12px', padding: '14px 20px',
            borderTop: '1px solid #f1f5f9', background: '#fafbfc',
          }}>
            <span style={{ fontSize: '13px', color: '#94a3b8' }}>
              Showing <b style={{ color: '#475569' }}>{start}–{end}</b> of{' '}
              <b style={{ color: '#475569' }}>{pagination.total}</b> templates
            </span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <button
                onClick={() => setPagination((prev) => ({ ...prev, start: Math.max(0, prev.start - prev.length) }))}
                disabled={pagination.start === 0}
                style={{
                  padding: '7px 16px', borderRadius: '9px', cursor: pagination.start === 0 ? 'not-allowed' : 'pointer',
                  background: pagination.start === 0 ? '#f8fafc' : '#fff', color: pagination.start === 0 ? '#cbd5e1' : '#475569',
                  border: '1.5px solid #e2e8f0', fontSize: '13px', fontWeight: 600,
                  transition: 'all 0.2s ease',
                }}
                onMouseEnter={(e) => { if (!e.currentTarget.disabled) { e.currentTarget.style.background = '#2a9629'; e.currentTarget.style.color = '#fff'; e.currentTarget.style.borderColor = '#2a9629'; } }}
                onMouseLeave={(e) => { e.currentTarget.style.background = pagination.start === 0 ? '#f8fafc' : '#fff'; e.currentTarget.style.color = pagination.start === 0 ? '#cbd5e1' : '#475569'; e.currentTarget.style.borderColor = '#e2e8f0'; }}
              >
                ← Previous
              </button>
              <span style={{
                minWidth: '36px', height: '36px', borderRadius: '9px',
                display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                background: 'linear-gradient(135deg, #2a9629, #43a047)', color: '#fff',
                fontSize: '13px', fontWeight: 700,
                boxShadow: '0 2px 8px rgba(42,150,41,0.3)',
              }}>
                {Math.floor(pagination.start / pagination.length) + 1}
              </span>
              <button
                onClick={() => setPagination((prev) => ({ ...prev, start: prev.start + prev.length }))}
                disabled={end >= pagination.total}
                style={{
                  padding: '7px 16px', borderRadius: '9px', cursor: end >= pagination.total ? 'not-allowed' : 'pointer',
                  background: end >= pagination.total ? '#f8fafc' : '#fff', color: end >= pagination.total ? '#cbd5e1' : '#475569',
                  border: '1.5px solid #e2e8f0', fontSize: '13px', fontWeight: 600,
                  transition: 'all 0.2s ease',
                }}
                onMouseEnter={(e) => { if (!e.currentTarget.disabled) { e.currentTarget.style.background = '#2a9629'; e.currentTarget.style.color = '#fff'; e.currentTarget.style.borderColor = '#2a9629'; } }}
                onMouseLeave={(e) => { e.currentTarget.style.background = end >= pagination.total ? '#f8fafc' : '#fff'; e.currentTarget.style.color = end >= pagination.total ? '#cbd5e1' : '#475569'; e.currentTarget.style.borderColor = '#e2e8f0'; }}
              >
                Next →
              </button>
            </div>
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
                disabled={saving}
                style={{
                  padding: '10px 20px', borderRadius: '10px',
                  background: saving ? '#94a3b8' : 'linear-gradient(135deg, #2a9629, #43a047)',
                  color: '#fff', border: 'none', cursor: saving ? 'not-allowed' : 'pointer',
                  fontSize: '14px', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '6px',
                }}
              >
                {saving && <Loader2 size={14} style={{ animation: 'spin 1s linear infinite' }} />}
                {editingTemplate ? 'Update Template' : 'Save Template'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
