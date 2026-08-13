import { useState, useEffect, useCallback } from 'react';
import {
  Search, Loader2, Inbox, Trash2, Edit2, Plus,
  Building2, ShieldCheck, CalendarDays, FileText
} from 'lucide-react';
import {
  getDltRegistrationList, deleteDltRegistration
} from '../services/dltService';
import AddDLT from './AddDLT';
import { toast } from 'react-toastify';

const columns = [
  { key: 'EntityName', label: 'DLT Entity Name', width: '30%' },
  { key: 'PEId', label: 'DLT PE ID', width: '25%' },
  { key: 'CreatedDate', label: 'Created Date', width: '20%' },
  { key: '_actions', label: 'Actions', width: '15%' },
];

const iconBtn = {
  width: '32px', height: '32px', borderRadius: '9px',
  display: 'flex', alignItems: 'center', justifyContent: 'center',
  border: '1px solid #e2e8f0', cursor: 'pointer',
  transition: 'all 0.2s ease', background: '#f8fafc',
};

export default function ManageDLT() {
  const [dltList, setDltList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [pagination, setPagination] = useState({ start: 0, length: 20, total: 0 });
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingDlt, setEditingDlt] = useState(null);
  const [sortKey, setSortKey] = useState('');
  const [sortDir, setSortDir] = useState('asc');

  const fetchDltList = useCallback(async () => {
    setLoading(true);
    try {
      const res = await getDltRegistrationList({
        searchText,
        start: pagination.start,
        length: pagination.length,
      });
      if (res && res.Details && Array.isArray(res.Details) && res.Details.length > 0) {
        setDltList(res.Details);
        setPagination((prev) => ({ ...prev, total: res.TotalRecords || res.Details.length || 0 }));
      } else {
        setDltList([]);
        setPagination((prev) => ({ ...prev, total: 0 }));
      }
    } catch {
      setDltList([]);
      setPagination((prev) => ({ ...prev, total: 0 }));
    } finally {
      setLoading(false);
    }
  }, [searchText, pagination.start, pagination.length]);

  useEffect(() => {
    fetchDltList();
  }, [fetchDltList]);

  const handleSearch = (e) => {
    setSearchText(e.target.value);
    setPagination((prev) => ({ ...prev, start: 0 }));
  };

  const handleSearchSubmit = () => fetchDltList();

  const handleSort = (key) => {
    if (key === '_actions') return;
    if (sortKey === key) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortDir('asc');
    }
  };

  const sortedDltList = [...dltList].sort((a, b) => {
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

  const handleAddNew = () => { setEditingDlt(null); setShowAddModal(true); };
  const handleEdit = (dlt) => { setEditingDlt(dlt); setShowAddModal(true); };
  const handleModalClose = () => { setShowAddModal(false); setEditingDlt(null); };
  const handleSave = () => { handleModalClose(); fetchDltList(); };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this DLT registration?')) return;
    try {
      await deleteDltRegistration(id);
      toast.success('DLT registration deleted');
      fetchDltList();
    } catch {
      toast.error('Failed to delete DLT registration');
    }
  };

  const start = pagination.total > 0 ? pagination.start + 1 : 0;
  const end = Math.min(pagination.start + pagination.length, pagination.total);

  const stats = [
    { icon: Building2, label: 'Total Entities', value: pagination.total, color: '#2a9629', bg: 'rgba(42,150,41,0.1)' },
    { icon: ShieldCheck, label: 'Active Entities', value: dltList.filter((d) => d.IsActive !== false).length, color: '#0891b2', bg: 'rgba(8,145,178,0.1)' },
    { icon: FileText, label: 'On This Page', value: dltList.length, color: '#7c3aed', bg: 'rgba(124,58,237,0.1)' },
  ];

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
              <ShieldCheck size={22} color="#fff" />
            </div>
            <div>
              <h1 style={{ fontSize: '24px', fontWeight: 800, color: '#0f172a', margin: 0, letterSpacing: '-0.4px' }}>
                Manage DLT
              </h1>
              <p style={{ fontSize: '13px', color: '#64748b', margin: '2px 0 0' }}>
                Register and manage your DLT entities for TRAI-compliant SMS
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
          Add DLT
        </button>
      </div>

      {/* Info Banner */}
      <div style={{
        background: 'linear-gradient(120deg, #f0f9ff 0%, #e0f2fe 100%)',
        border: '1px solid #bae6fd',
        borderLeft: '5px solid #0ea5e9',
        borderRadius: '14px', padding: '16px 20px', marginBottom: '20px',
        display: 'flex', gap: '14px', alignItems: 'flex-start',
        animation: 'fadeInUp 0.45s ease',
      }}>
        <div style={{
          width: '34px', height: '34px', borderRadius: '10px', flexShrink: 0,
          background: 'rgba(14,165,233,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <ShieldCheck size={18} color="#0369a1" />
        </div>
        <div>
          <p style={{ fontSize: '13px', color: '#0c4a6e', lineHeight: '1.7', margin: 0 }}>
            <b>As per TRAI regulations</b>, DLT registration is a must to send out SMS from web applications. Once you get an entity ID for your organisation, you must get SenderId(s) or Header(s) approved, and for each approved content you'll get a template ID to specify while sending SMS.{' '}
            <a
              href="https://www.trai.gov.in/sites/default/files/Recommendation%20on%20Registration%20of%20Telemarketers%20and%20their%20DLT%20platform%20%2816-07-2018%29.pdf"
              target="_blank" rel="noopener noreferrer"
              style={{ color: '#0284c7', fontWeight: 600, textDecoration: 'underline' }}
            >
              Click here to know more →
            </a>
          </p>
        </div>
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
                animation: `fadeInUp 0.5s ease ${i * 0.08}s both`,
                transition: 'all 0.25s ease',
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
                placeholder="Search by Entity Name or PE ID..."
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
          <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '700px' }}>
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
                    <span style={{ fontSize: '14px', fontWeight: 500 }}>Loading registrations...</span>
                  </td>
                </tr>
              ) : sortedDltList.length === 0 ? (
                <tr>
                  <td colSpan={columns.length} style={{ padding: '70px', textAlign: 'center' }}>
                    <div style={{
                      width: '72px', height: '72px', borderRadius: '20px', margin: '0 auto 16px',
                      background: '#f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                      <Inbox size={34} style={{ color: '#cbd5e1' }} />
                    </div>
                    <div style={{ color: '#64748b', fontSize: '15px', fontWeight: 600 }}>No DLT registrations found</div>
                    <div style={{ color: '#94a3b8', fontSize: '13px', marginTop: '6px' }}>Click "Add DLT" to create your first registration</div>
                  </td>
                </tr>
              ) : (
                sortedDltList.map((dlt, idx) => (
                  <tr key={dlt.Id} style={{
                    background: '#fff',
                    transition: 'background 0.15s ease',
                    animation: `fadeIn 0.3s ease ${idx * 0.03}s both`,
                  }}
                    onMouseEnter={(e) => { e.currentTarget.style.background = '#f6fef6'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.background = '#fff'; }}
                  >
                    <td style={{ padding: '15px 20px', borderBottom: '1px solid #f1f5f9' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <div style={{
                          width: '34px', height: '34px', borderRadius: '10px', flexShrink: 0,
                          background: 'linear-gradient(135deg, #e8f5e9, #c8e6c9)',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                        }}>
                          <Building2 size={16} color="#2a9629" />
                        </div>
                        <span style={{ fontSize: '14px', fontWeight: 700, color: '#0f172a' }}>
                          {dlt.EntityName || '-'}
                        </span>
                      </div>
                    </td>
                    <td style={{ padding: '15px 20px', borderBottom: '1px solid #f1f5f9' }}>
                      <span style={{
                        display: 'inline-block', padding: '5px 12px', borderRadius: '8px',
                        background: '#f0fdf4', color: '#166534', fontSize: '12.5px', fontWeight: 600,
                        border: '1px solid #bbf7d0',
                      }}>
                        {dlt.PEId || '-'}
                      </span>
                    </td>
                    <td style={{ padding: '15px 20px', borderBottom: '1px solid #f1f5f9' }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '7px', color: '#64748b', fontSize: '13px' }}>
                        <CalendarDays size={14} color="#94a3b8" />
                        {dlt.CreatedDate || '-'}
                      </span>
                    </td>
                    <td style={{ padding: '15px 20px', borderBottom: '1px solid #f1f5f9' }}>
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <button
                          onClick={() => handleEdit(dlt)}
                          title="Edit"
                          style={{ ...iconBtn, color: '#0891b2' }}
                          onMouseEnter={(e) => { e.currentTarget.style.background = '#ecfeff'; e.currentTarget.style.borderColor = '#67e8f9'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
                          onMouseLeave={(e) => { e.currentTarget.style.background = '#f8fafc'; e.currentTarget.style.borderColor = '#e2e8f0'; e.currentTarget.style.transform = 'translateY(0)'; }}
                        >
                          <Edit2 size={14} />
                        </button>
                        <button
                          onClick={() => handleDelete(dlt.Id)}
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

        {/* Pagination */}
        {!loading && sortedDltList.length > 0 && (
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            flexWrap: 'wrap', gap: '12px', padding: '14px 20px',
            borderTop: '1px solid #f1f5f9', background: '#fafbfc',
          }}>
            <span style={{ fontSize: '13px', color: '#94a3b8' }}>
              Showing <b style={{ color: '#475569' }}>{start}–{end}</b> of{' '}
              <b style={{ color: '#475569' }}>{pagination.total}</b> entities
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

      {showAddModal && (
        <AddDLT isOpen={showAddModal} onClose={handleModalClose} dlt={editingDlt} onSave={handleSave} />
      )}
    </div>
  );
}
