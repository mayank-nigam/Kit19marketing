import { useState, useEffect, useCallback } from 'react';
import { toast } from 'react-toastify';
import {
  Search, Loader2, Inbox, Edit2, Trash2, Download,
  FileText, Plus, Tag, Layers, Eye
} from 'lucide-react';
import { viewTemplates, deleteDltTemplate, getDltEntityInfo } from '../services/dltTemplateService';
import AddTemplate from './AddTemplate';
import SenderIdListModal from './SenderIdListModal';

const columns = [
  { key: 'DLT_TemplateID', label: 'Template ID', width: '14%' },
  { key: 'TemplateName', label: 'Template Name', width: '14%' },
  { key: 'MessageType', label: 'Message Type', width: '11%' },
  { key: 'TemplateText', label: 'Template Text', width: '28%' },
  { key: 'Is_Stock', label: 'IsStock', width: '8%' },
  { key: '_senderIds', label: 'Sender ID', width: '10%' },
  { key: '_actions', label: 'Action', width: '10%' },
];

const iconBtn = {
  width: '32px', height: '32px', borderRadius: '9px',
  display: 'flex', alignItems: 'center', justifyContent: 'center',
  border: '1px solid #e2e8f0', cursor: 'pointer',
  transition: 'all 0.2s ease', background: '#f8fafc',
};

export default function ManageDLTTemplate() {
  const [templates, setTemplates] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingTemplate, setEditingTemplate] = useState(null);
  const [showSenderModal, setShowSenderModal] = useState(false);
  const [selectedTemplateId, setSelectedTemplateId] = useState(null);
  const [entityInfo, setEntityInfo] = useState({ EntityName: '', PEId: '', IsActive: false });
  const [entityActive, setEntityActive] = useState(false);
  const [sortKey, setSortKey] = useState('');
  const [sortDir, setSortDir] = useState('asc');

  const fetchEntityInfo = useCallback(async () => {
    try {
      const res = await getDltEntityInfo();
      if (res && res.d) {
        const info = res.d;
        setEntityInfo({
          EntityName: info.EntityName || '',
          PEId: info.PEId || '',
          IsActive: info.IsActive || false,
        });
        setEntityActive(info.IsActive || false);
      }
    } catch { /* ignore */ }
  }, []);

  const fetchTemplates = useCallback(async () => {
    setLoading(true);
    try {
      const res = await viewTemplates(searchText);
      if (res && res.d && Array.isArray(res.d) && res.d.length > 0) {
        setTemplates(res.d);
      } else {
        setTemplates([]);
      }
    } catch {
      setTemplates([]);
    } finally {
      setLoading(false);
    }
  }, [searchText]);

  useEffect(() => { fetchEntityInfo(); }, [fetchEntityInfo]);
  useEffect(() => { fetchTemplates(); }, [fetchTemplates]);

  const handleSearch = (e) => setSearchText(e.target.value);
  const handleSearchSubmit = () => fetchTemplates();

  const handleSort = (key) => {
    if (key === '_actions' || key === '_senderIds') return;
    if (sortKey === key) setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    else { setSortKey(key); setSortDir('asc'); }
  };

  const sortedTemplates = [...templates].sort((a, b) => {
    if (!sortKey) return 0;
    const aVal = a[sortKey] ?? '';
    const bVal = b[sortKey] ?? '';
    const cmp = String(aVal).localeCompare(String(bVal), undefined, { numeric: true });
    return sortDir === 'asc' ? cmp : -cmp;
  });

  const renderSortIcon = (key) => {
    if (key === '_actions' || key === '_senderIds') return null;
    if (sortKey !== key) return <span style={{ color: '#cbd5e1', marginLeft: '4px', fontSize: '11px' }}>{'↕'}</span>;
    return sortDir === 'asc'
      ? <span style={{ color: '#2a9629', marginLeft: '4px', fontSize: '11px' }}>{'↑'}</span>
      : <span style={{ color: '#2a9629', marginLeft: '4px', fontSize: '11px' }}>{'↓'}</span>;
  };

  const handleAddNew = () => { setEditingTemplate(null); setShowAddModal(true); };
  const handleEdit = (template) => { setEditingTemplate(template); setShowAddModal(true); };
  const handleModalClose = () => { setShowAddModal(false); setEditingTemplate(null); };
  const handleSave = () => { handleModalClose(); fetchTemplates(); };

  const handleDelete = async (templateId) => {
    if (!window.confirm('Are you sure to delete template?')) return;
    try {
      const res = await deleteDltTemplate(templateId);
      if (res && res.d && res.d.toString().trim().toLowerCase() === 'Template Deleted'.trim().toLowerCase()) {
        toast.success('Template deleted successfully');
        fetchTemplates();
      } else {
        toast.error(res?.d || 'Failed to delete template');
      }
    } catch {
      toast.error('Failed to delete template');
    }
  };

  const handleViewSenderIds = (templateId) => {
    setSelectedTemplateId(templateId);
    setShowSenderModal(true);
  };

  const handleExport = () => {
    if (templates.length === 0) { toast.warning('No data to export'); return; }
    const headers = ['Template ID', 'Template Name', 'Message Type', 'Template Text', 'IsStock', 'Sender IDs'];
    const rows = templates.map((t) => [
      t.DLT_TemplateID, t.TemplateName, t.MessageType,
      `"${(t.TemplateText || '').replace(/"/g, '""')}"`,
      t.Is_Stock, t.SenderIDs || '',
    ]);
    const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'DLT_Templates.csv';
    a.click();
    URL.revokeObjectURL(url);
    toast.success('Exported to CSV');
  };

  const stockCount = templates.filter((t) => t.Is_Stock === true || t.Is_Stock === 'True' || t.Is_Stock === 'true').length;

  const stats = [
    { icon: FileText, label: 'Total Templates', value: templates.length, color: '#2a9629', bg: 'rgba(42,150,41,0.1)' },
    { icon: Tag, label: 'Stock Templates', value: stockCount, color: '#d97706', bg: 'rgba(217,119,6,0.1)' },
    { icon: Layers, label: 'On This Page', value: templates.length, color: '#7c3aed', bg: 'rgba(124,58,237,0.1)' },
  ];

  const msgTypeBadge = (type) => {
    const map = {
      Promotional: { bg: '#fef3c7', color: '#b45309' },
      Transactional: { bg: '#dbeafe', color: '#1d4ed8' },
      'Service Implicit': { bg: '#dcfce7', color: '#15803d' },
      'Service Explicit': { bg: '#fae8ff', color: '#a21caf' },
    };
    const c = map[type] || { bg: '#f1f5f9', color: '#475569' };
    return (
      <span style={{
        display: 'inline-flex', padding: '4px 11px', borderRadius: '8px',
        fontSize: '11.5px', fontWeight: 700, background: c.bg, color: c.color,
      }}>
        {type || '-'}
      </span>
    );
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
        flexWrap: 'wrap', gap: '16px', marginBottom: '22px', animation: 'fadeInUp 0.4s ease',
      }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{
              width: '44px', height: '44px', borderRadius: '13px',
              background: 'linear-gradient(135deg, #7c3aed, #a855f7)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 6px 16px rgba(124,58,237,0.3)',
            }}>
              <FileText size={22} color="#fff" />
            </div>
            <div>
              <h1 style={{ fontSize: '24px', fontWeight: 800, color: '#0f172a', margin: 0, letterSpacing: '-0.4px' }}>
                DLT Template
              </h1>
              <p style={{ fontSize: '13px', color: '#64748b', margin: '2px 0 0' }}>
                Manage TRAI-approved SMS templates and link them to sender IDs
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
            boxShadow: '0 4px 12px rgba(42,150,41,0.3)', transition: 'all 0.25s ease',
          }}
          onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 20px rgba(42,150,41,0.4)'; }}
          onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 12px rgba(42,150,41,0.3)'; }}
        >
          <Plus size={18} />
          Add Template
        </button>
      </div>

      {/* Info Banner */}
      <div style={{
        background: 'linear-gradient(120deg, #f0f9ff 0%, #e0f2fe 100%)',
        border: '1px solid #bae6fd', borderLeft: '5px solid #0ea5e9',
        borderRadius: '14px', padding: '16px 20px', marginBottom: '20px',
        display: 'flex', gap: '14px', alignItems: 'flex-start', animation: 'fadeInUp 0.45s ease',
      }}>
        <div style={{
          width: '34px', height: '34px', borderRadius: '10px', flexShrink: 0,
          background: 'rgba(14,165,233,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <FileText size={18} color="#0369a1" />
        </div>
        <p style={{ fontSize: '13px', color: '#0c4a6e', lineHeight: '1.7', margin: 0 }}>
          <b>As per TRAI regulations</b>, you must get the content of the SMS approved to get a template ID
          that you'll specify while sending SMS.{' '}
          <a
            href="https://www.trai.gov.in/sites/default/files/Recommendation%20on%20Registration%20of%20Telemarketers%20and%20their%20DLT%20platform%20%2816-07-2018%29.pdf"
            target="_blank" rel="noopener noreferrer"
            style={{ color: '#0284c7', fontWeight: 600, textDecoration: 'underline' }}
          >
            Click here to know more →
          </a>
        </p>
      </div>

      {/* Stats Cards */}
      <div style={{
        display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '16px', marginBottom: '20px',
      }}>
        {stats.map((s, i) => {
          const Icon = s.icon;
          return (
            <div
              key={s.label}
              style={{
                background: '#fff', borderRadius: '14px', padding: '16px 18px',
                display: 'flex', alignItems: 'center', gap: '14px',
                boxShadow: '0 1px 3px rgba(0,0,0,0.06), 0 8px 24px rgba(0,0,0,0.04)',
                border: '1px solid rgba(226,232,240,0.8)',
                animation: `fadeInUp 0.5s ease ${i * 0.08}s both`, transition: 'all 0.25s ease',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 12px 28px rgba(0,0,0,0.08)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.06), 0 8px 24px rgba(0,0,0,0.04)'; }}
            >
              <div style={{
                width: '44px', height: '44px', borderRadius: '12px',
                background: s.bg, display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <Icon size={21} color={s.color} />
              </div>
              <div>
                <div style={{ fontSize: '22px', fontWeight: 800, color: '#0f172a', lineHeight: 1.1, fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  {s.value}
                </div>
                <div style={{ fontSize: '12px', color: '#64748b', fontWeight: 500 }}>{s.label}</div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Main Card */}
      <div className="kit-card" style={{ overflow: 'hidden', animation: 'fadeInUp 0.5s ease' }}>
        {/* Toolbar */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          flexWrap: 'wrap', gap: '14px', padding: '16px 20px', borderBottom: '1px solid #f1f5f9',
        }}>
          <div style={{ position: 'relative' }}>
            <Search size={15} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
            <input
              type="text" placeholder="Search within template text..." value={searchText} onChange={handleSearch}
              onKeyDown={(e) => e.key === 'Enter' && handleSearchSubmit()}
              style={{
                padding: '9px 14px 9px 36px', border: '1.5px solid #e2e8f0', borderRadius: '10px',
                fontSize: '13px', width: '340px', outline: 'none', background: '#f8fafc',
                transition: 'all 0.2s ease', color: '#1e293b',
              }}
              onFocus={(e) => { e.target.style.borderColor = '#2a9629'; e.target.style.background = '#fff'; e.target.style.boxShadow = '0 0 0 3px rgba(42,150,41,0.12)'; }}
              onBlur={(e) => { e.target.style.borderColor = '#e2e8f0'; e.target.style.background = '#f8fafc'; e.target.style.boxShadow = 'none'; }}
            />
            <button onClick={handleSearchSubmit} style={{
              position: 'absolute', right: '0', top: '0', bottom: '0', width: '34px',
              background: 'transparent', border: 'none', borderLeft: '1px solid #e2e8f0',
              borderRadius: '0 10px 10px 0', cursor: 'pointer', display: 'flex',
              alignItems: 'center', justifyContent: 'center',
            }}>
              <Search size={14} style={{ color: '#64748b' }} />
            </button>
          </div>
          <button
            onClick={handleExport}
            style={{
              display: 'flex', alignItems: 'center', gap: '7px',
              padding: '9px 16px', borderRadius: '10px', cursor: 'pointer',
              fontSize: '13px', fontWeight: 600,
              background: 'linear-gradient(135deg, #0ea5e9, #0284c7)', color: '#fff', border: 'none',
              boxShadow: '0 3px 10px rgba(14,165,233,0.25)', transition: 'all 0.25s ease',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 6px 16px rgba(14,165,233,0.35)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 3px 10px rgba(14,165,233,0.25)'; }}
          >
            <Download size={14} />
            Export
          </button>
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
                    cursor: col.key === '_actions' || col.key === '_senderIds' ? 'default' : 'pointer', userSelect: 'none',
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
                    <Loader2 size={26} style={{ animation: 'spin 1s linear infinite', marginRight: '10px', verticalAlign: 'middle', color: '#7c3aed' }} />
                    <span style={{ fontSize: '14px', fontWeight: 500 }}>Loading templates...</span>
                  </td>
                </tr>
              ) : sortedTemplates.length === 0 ? (
                <tr>
                  <td colSpan={columns.length} style={{ padding: '70px', textAlign: 'center' }}>
                    <div style={{
                      width: '72px', height: '72px', borderRadius: '20px', margin: '0 auto 16px',
                      background: '#f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                      <Inbox size={34} style={{ color: '#cbd5e1' }} />
                    </div>
                    <div style={{ color: '#64748b', fontSize: '15px', fontWeight: 600 }}>No record(s) found</div>
                  </td>
                </tr>
              ) : (
                sortedTemplates.map((tpl, idx) => (
                  <tr key={tpl.DLT_TemplateID} style={{
                    background: '#fff', transition: 'background 0.15s ease',
                    animation: `fadeIn 0.3s ease ${idx * 0.03}s both`,
                  }}
                    onMouseEnter={(e) => { e.currentTarget.style.background = '#f6fef6'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.background = '#fff'; }}
                  >
                    <td style={{ padding: '15px 20px', borderBottom: '1px solid #f1f5f9' }}>
                      <span style={{
                        display: 'inline-block', padding: '5px 12px', borderRadius: '8px',
                        background: '#f5f3ff', color: '#6d28d9', fontSize: '12.5px', fontWeight: 700,
                        border: '1px solid #ede9fe',
                      }}>
                        {tpl.DLT_TemplateID || '-'}
                      </span>
                    </td>
                    <td style={{ padding: '15px 20px', borderBottom: '1px solid #f1f5f9', fontSize: '14px', fontWeight: 700, color: '#0f172a' }}>
                      {tpl.TemplateName || '-'}
                    </td>
                    <td style={{ padding: '15px 20px', borderBottom: '1px solid #f1f5f9' }}>
                      {msgTypeBadge(tpl.MessageType)}
                    </td>
                    <td style={{
                      padding: '15px 20px', borderBottom: '1px solid #f1f5f9',
                      maxWidth: '300px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                      fontSize: '13px', color: '#64748b',
                    }} title={tpl.TemplateText}>
                      {tpl.TemplateText || '-'}
                    </td>
                    <td style={{ padding: '15px 20px', borderBottom: '1px solid #f1f5f9' }}>
                      <span style={{
                        display: 'inline-flex', padding: '4px 11px', borderRadius: '8px',
                        fontSize: '11.5px', fontWeight: 700,
                        background: (tpl.Is_Stock === true || tpl.Is_Stock === 'True' || tpl.Is_Stock === 'true') ? '#dcfce7' : '#f1f5f9',
                        color: (tpl.Is_Stock === true || tpl.Is_Stock === 'True' || tpl.Is_Stock === 'true') ? '#15803d' : '#64748b',
                      }}>
                        {tpl.Is_Stock === true || tpl.Is_Stock === 'True' || tpl.Is_Stock === 'true' ? 'True' : 'False'}
                      </span>
                    </td>
                    <td style={{ padding: '15px 20px', borderBottom: '1px solid #f1f5f9' }}>
                      <button
                        onClick={() => handleViewSenderIds(tpl.DLT_TemplateID)}
                        style={{
                          display: 'inline-flex', alignItems: 'center', gap: '6px',
                          background: 'rgba(14,165,233,0.1)', color: '#0284c7', border: '1px solid #bae6fd',
                          borderRadius: '9px', cursor: 'pointer', padding: '6px 12px',
                          fontSize: '12.5px', fontWeight: 700, transition: 'all 0.2s ease',
                        }}
                        onMouseEnter={(e) => { e.currentTarget.style.background = '#0ea5e9'; e.currentTarget.style.color = '#fff'; e.currentTarget.style.borderColor = '#0ea5e9'; }}
                        onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(14,165,233,0.1)'; e.currentTarget.style.color = '#0284c7'; e.currentTarget.style.borderColor = '#bae6fd'; }}
                      >
                        <Eye size={13} />
                        Click to View
                      </button>
                    </td>
                    <td style={{ padding: '15px 20px', borderBottom: '1px solid #f1f5f9' }}>
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <button
                          onClick={() => handleEdit(tpl)}
                          title="Edit"
                          style={{ ...iconBtn, color: '#0891b2' }}
                          onMouseEnter={(e) => { e.currentTarget.style.background = '#ecfeff'; e.currentTarget.style.borderColor = '#67e8f9'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
                          onMouseLeave={(e) => { e.currentTarget.style.background = '#f8fafc'; e.currentTarget.style.borderColor = '#e2e8f0'; e.currentTarget.style.transform = 'translateY(0)'; }}
                        >
                          <Edit2 size={14} />
                        </button>
                        <button
                          onClick={() => handleDelete(tpl.DLT_TemplateID)}
                          title="Delete"
                          style={{ ...iconBtn, color: '#ef4444' }}
                          onMouseEnter={(e) => { e.currentTarget.style.background = '#fef2f2'; e.currentTarget.style.borderColor = '#fecaca'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
                          onMouseLeave={(e) => { e.currentTarget.style.background = '#f8fafc'; e.currentTarget.style.borderColor = '#e2e8f0'; e.currentTarget.style.transform = 'translateY(0)'; }}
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

      {showAddModal && (
        <AddTemplate isOpen={showAddModal} onClose={handleModalClose} template={editingTemplate} onSave={handleSave} />
      )}
      {showSenderModal && (
        <SenderIdListModal isOpen={showSenderModal} onClose={() => { setShowSenderModal(false); setSelectedTemplateId(null); }} templateId={selectedTemplateId} />
      )}
    </div>
  );
}
