import { useState, useEffect, useCallback } from 'react';
import { Plus, Search, Pencil, Trash2, ChevronDown, ChevronUp, ChevronLeft, ChevronRight, Download, ArrowUpDown, ArrowUp, ArrowDown, Loader2, Inbox, Filter } from 'lucide-react';
import { getSequenceList, getSequenceById, deleteSequence, updateSequenceStatus } from '../services/sequenceService';
import { wcfInstance } from '../services/instance';
import { ENDPOINTS } from '../config/api';
import { getSession } from '../utils/getSession';
import Toggle from '../components/common/Toggle';
import AddSequence from './AddSequence';

const GREEN = '#2a9629';
const GREEN_LIGHT = '#f0fdf4';

const typeIcons = {
  Whatsapp: '💬',
  General: '📋',
  'Other Activity': '⚡',
  'Mass Lead': '👥',
  'Mass Enquiry': '📩',
};

const columns = [
  { key: 'SequenceName', label: 'NAME', width: '20%' },
  { key: 'TotalAction', label: 'ACTIONS', width: '85px' },
  { key: 'SequenceType', label: 'TYPE', width: '110px' },
  { key: 'TriggerCount', label: 'TRIGGERS', width: '95px' },
  { key: 'LastStatus', label: 'STATUS', width: '100px' },
  { key: 'ModifiedOn', label: 'MODIFIED', width: '120px' },
  { key: 'ModifiedByName', label: 'BY', width: '110px' },
  { key: 'IsActive', label: 'ACTIVE', width: '75px' },
  { key: '_actions', label: '', width: '80px' },
];

export default function SequenceMaster() {
  const [sequences, setSequences] = useState([]);
  const [loading, setLoading] = useState(false);
  const [statusFilter, setStatusFilter] = useState('active');
  const [searchText, setSearchText] = useState('');
  const [pagination, setPagination] = useState({ start: 0, length: 20, total: 0 });
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingSequence, setEditingSequence] = useState(null);
  const [expandedRows, setExpandedRows] = useState({});
  const [expandedData, setExpandedData] = useState({});
  const [expandedLoading, setExpandedLoading] = useState({});
  const [sortKey, setSortKey] = useState('');
  const [sortDir, setSortDir] = useState('asc');
  const [goToPage, setGoToPage] = useState('');
  const [showAll, setShowAll] = useState(false);
  const [activeCardFilter, setActiveCardFilter] = useState(null);
  const [hoveredCard, setHoveredCard] = useState(null);
  const [hideStats, setHideStats] = useState(false);
  const [hoverStatsToggle, setHoverStatsToggle] = useState(false);
  const [showFilter, setShowFilter] = useState(false);
  const [hoverFilterBtn, setHoverFilterBtn] = useState(false);

  const fetchSequences = useCallback(async () => {
    setLoading(true);
    try {
      const res = await getSequenceList({
        searchText,
        status: statusFilter,
        start: showAll ? 0 : pagination.start,
        length: showAll ? 9999 : pagination.length,
      });
      if (res && res.Details) {
        let data = Array.isArray(res.Details) ? res.Details : [];
        if (activeCardFilter) {
          if (activeCardFilter === 'dueToday') data = data.filter(s => s.IsDueToday);
          else if (activeCardFilter === 'overdue') data = data.filter(s => s.IsOverdue);
          else if (activeCardFilter === 'scheduled') data = data.filter(s => s.IsScheduled);
          else if (activeCardFilter === 'noFollowup') data = data.filter(s => !s.HasFollowup);
        }
        setSequences(data);
        setPagination((prev) => ({ ...prev, total: res.TotalRecords || data.length || 0 }));
      } else {
        setSequences([]);
      }
    } catch {
      setSequences([]);
    } finally {
      setLoading(false);
    }
  }, [searchText, statusFilter, pagination.start, pagination.length, showAll, activeCardFilter]);

  useEffect(() => {
    fetchSequences();
  }, [fetchSequences]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (showFilter && !e.target.closest('[data-filter-dropdown]') && !e.target.closest('[data-filter-btn]')) {
        setShowFilter(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [showFilter]);

  const handleSearch = (e) => {
    setSearchText(e.target.value);
    setPagination((prev) => ({ ...prev, start: 0 }));
  };

  const handleStatusFilter = (val) => {
    setStatusFilter(val);
    setPagination((prev) => ({ ...prev, start: 0 }));
  };

  const handleSort = (key) => {
    if (key === '_actions') return;
    if (sortKey === key) {
      setSortDir((d) => d === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortDir('asc');
    }
  };

  const sortedSequences = [...sequences].sort((a, b) => {
    if (!sortKey) return 0;
    const aVal = a[sortKey] ?? '';
    const bVal = b[sortKey] ?? '';
    const cmp = String(aVal).localeCompare(String(bVal), undefined, { numeric: true });
    return sortDir === 'asc' ? cmp : -cmp;
  });

  const renderSortIcon = (key) => {
    if (key === '_actions') return null;
    if (sortKey !== key) return <ArrowUpDown size={11} style={{ color: '#bbb', marginLeft: '3px' }} />;
    return sortDir === 'asc'
      ? <ArrowUp size={11} style={{ color: GREEN, marginLeft: '3px' }} />
      : <ArrowDown size={11} style={{ color: GREEN, marginLeft: '3px' }} />;
  };

  const toggleExpand = async (id) => {
    setExpandedRows((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      if (next[id] && !expandedData[id]) {
        loadExpandedData(id);
      }
      return next;
    });
  };

  const loadExpandedData = async (id) => {
    setExpandedLoading((prev) => ({ ...prev, [id]: true }));
    try {
      const res = await getSequenceById(id);
      if (res && res.Details) {
        setExpandedData((prev) => ({ ...prev, [id]: res.Details }));
      }
    } catch { /* ignore */ } finally {
      setExpandedLoading((prev) => ({ ...prev, [id]: false }));
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this sequence?')) return;
    try {
      await deleteSequence(id);
      fetchSequences();
    } catch { /* ignore */ }
  };

  const handleStatusToggle = async (seq) => {
    const currentStatus = seq.IsActive ? 'checked' : 'unchecked';
    try {
      await updateSequenceStatus('Sequence', seq.Id, currentStatus);
      fetchSequences();
    } catch { /* ignore */ }
  };

  const handleExport = async () => {
    try {
      const session = getSession();
      const response = await wcfInstance.post(
        ENDPOINTS.EXPORT_SEQUENCE,
        { UserId: session.userId, ParentId: session.parentId, SearchText: searchText, Status: statusFilter, Start: 0, Length: 9999 },
        { responseType: 'blob' }
      );
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'SequenceMaster.xlsx');
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch { /* ignore */ }
  };

  const handleEdit = (seq) => { setEditingSequence(seq); setShowAddModal(true); };
  const handleAddNew = () => { setEditingSequence(null); setShowAddModal(true); };
  const handleModalClose = () => { setShowAddModal(false); setEditingSequence(null); };
  const handleSave = () => { handleModalClose(); fetchSequences(); };

  const handleGoToPage = () => {
    const page = parseInt(goToPage, 10);
    if (isNaN(page) || page < 1) return;
    const maxPage = Math.ceil(pagination.total / pagination.length);
    if (page > maxPage) return;
    setPagination((prev) => ({ ...prev, start: (page - 1) * prev.length }));
    setGoToPage('');
  };

  const start = pagination.total > 0 ? pagination.start + 1 : 0;
  const end = Math.min(pagination.start + pagination.length, pagination.total);

  return (
    <div style={{ padding: '0', background: '#f7f8fa', minHeight: 'calc(100vh - 52px)' }}>

      {/* Header */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '20px 28px', background: '#fff',
        borderBottom: '1px solid #e8e8e8',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <div style={{
            width: '38px', height: '38px', borderRadius: '10px',
            background: 'linear-gradient(135deg, #2a9629 0%, #43a047 100%)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 4px 12px rgba(42,150,41,0.3)',
          }}>
            <span style={{ color: '#fff', fontSize: '16px', fontWeight: 700 }}>S</span>
          </div>
          <div>
            <h1 style={{ fontSize: '18px', fontWeight: 700, color: '#1a1a1a', margin: 0, letterSpacing: '-0.3px' }}>Sequences</h1>
            <p style={{ fontSize: '11px', color: '#8c8c8c', margin: 0, marginTop: '2px' }}>Manage your follow-up workflows</p>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          {/* Filter Button */}
          <div style={{ position: 'relative' }}>
            <button
              data-filter-btn
              onClick={() => setShowFilter(!showFilter)}
              onMouseEnter={() => setHoverFilterBtn(true)}
              onMouseLeave={() => setHoverFilterBtn(false)}
              style={{
                padding: '8px 14px', background: showFilter || statusFilter !== 'active' ? '#f6ffed' : '#fff',
                border: `1px solid ${showFilter || statusFilter !== 'active' ? '#b7eb8f' : '#e0e0e0'}`,
                borderRadius: '8px', cursor: 'pointer', fontSize: '12px', fontWeight: 500,
                display: 'flex', alignItems: 'center', gap: '6px', color: '#595959',
                transition: 'all 0.2s ease',
                boxShadow: hoverFilterBtn ? '0 2px 6px rgba(0,0,0,0.06)' : 'none',
              }}
            >
              <Filter size={13} style={{ color: statusFilter !== 'active' ? GREEN : '#8c8c8c' }} />
              <span>{statusFilter === 'active' ? 'Active' : statusFilter === 'inactive' ? 'Inactive' : 'All'}</span>
              {statusFilter !== 'active' && (
                <span onClick={(e) => { e.stopPropagation(); handleStatusFilter('active'); }} style={{
                  background: GREEN, color: '#fff', borderRadius: '50%', width: '16px', height: '16px',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px', fontWeight: 700,
                  marginLeft: '2px',
                }}>×</span>
              )}
              <ChevronDown size={12} style={{ color: '#8c8c8c', transform: showFilter ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s ease' }} />
            </button>

            {showFilter && (
              <div data-filter-dropdown style={{
                position: 'absolute', top: 'calc(100% + 6px)', right: 0, zIndex: 100,
                background: '#fff', border: '1px solid #e8e8e8', borderRadius: '8px',
                boxShadow: '0 6px 20px rgba(0,0,0,0.12)', padding: '6px', minWidth: '140px',
              }}>
                {['active', 'inactive', 'all'].map((val) => (
                  <div
                    key={val}
                    onClick={() => { handleStatusFilter(val); setShowFilter(false); }}
                    style={{
                      padding: '8px 12px', borderRadius: '6px', cursor: 'pointer', fontSize: '13px',
                      background: statusFilter === val ? '#f6ffed' : 'transparent',
                      color: statusFilter === val ? GREEN : '#595959',
                      fontWeight: statusFilter === val ? 600 : 400,
                      display: 'flex', alignItems: 'center', gap: '8px',
                      transition: 'all 0.15s ease',
                    }}
                    onMouseEnter={(e) => { if (statusFilter !== val) e.currentTarget.style.background = '#f5f5f5'; }}
                    onMouseLeave={(e) => { if (statusFilter !== val) e.currentTarget.style.background = 'transparent'; }}
                  >
                    <div style={{
                      width: '14px', height: '14px', borderRadius: '50%', border: `2px solid ${statusFilter === val ? GREEN : '#d9d9d9'}`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                      {statusFilter === val && <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: GREEN }} />}
                    </div>
                    {val === 'all' ? 'All' : val.charAt(0).toUpperCase() + val.slice(1)}
                  </div>
                ))}
              </div>
            )}
          </div>

          <div style={{ position: 'relative' }}>
            <Search size={15} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#999' }} />
            <input
              type="text" placeholder="Search sequences..." value={searchText} onChange={handleSearch}
              style={{
                padding: '8px 14px 8px 36px', border: '1px solid #e0e0e0', borderRadius: '8px',
                fontSize: '13px', width: '200px', outline: 'none', background: '#fafafa',
                transition: 'all 0.2s ease',
              }}
              onFocus={(e) => { e.target.style.borderColor = GREEN; e.target.style.background = '#fff'; e.target.style.boxShadow = '0 0 0 3px rgba(42,150,41,0.1)'; }}
              onBlur={(e) => { e.target.style.borderColor = '#e0e0e0'; e.target.style.background = '#fafafa'; e.target.style.boxShadow = 'none'; }}
            />
          </div>

          <button onClick={handleExport} style={{
            padding: '8px 16px', background: '#fff', color: GREEN, border: `1px solid ${GREEN}`,
            borderRadius: '8px', cursor: 'pointer', fontSize: '12px', fontWeight: 600,
            display: 'flex', alignItems: 'center', gap: '6px', transition: 'all 0.2s ease',
          }}
            onMouseEnter={(e) => { e.currentTarget.style.background = '#f6ffed'; e.currentTarget.style.boxShadow = '0 2px 8px rgba(42,150,41,0.15)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = '#fff'; e.currentTarget.style.boxShadow = 'none'; }}
          >
            <Download size={14} />Export
          </button>
          <button onClick={handleAddNew} style={{
            padding: '8px 16px', background: 'linear-gradient(135deg, #2a9629 0%, #43a047 100%)', color: '#fff', border: 'none',
            borderRadius: '8px', cursor: 'pointer', fontSize: '12px', fontWeight: 600,
            display: 'flex', alignItems: 'center', gap: '6px',
            boxShadow: '0 4px 12px rgba(42,150,41,0.3)', transition: 'all 0.2s ease',
          }}
            onMouseEnter={(e) => { e.currentTarget.style.boxShadow = '0 6px 16px rgba(42,150,41,0.4)'; e.currentTarget.style.transform = 'translateY(-1px)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.boxShadow = '0 4px 12px rgba(42,150,41,0.3)'; e.currentTarget.style.transform = 'none'; }}
          >
            <Plus size={14} />Add Sequence
          </button>
        </div>
      </div>

      {/* Stats + Show All */}
      {!hideStats && (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '20px 28px', transition: 'all 0.3s ease' }}>
          <div style={{ display: 'flex', gap: '14px', flex: 1 }}>
            {[
              { key: 'total', label: 'Total Follow Ups', value: pagination.total, icon: '☰', color: '#1890ff', bg: 'linear-gradient(135deg, #e6f7ff 0%, #bae7ff 100%)', iconBg: '#bae7ff', hoverBg: '#e6f7ff', hoverBorder: '#91d5ff' },
              { key: 'dueToday', label: 'Due Today', value: sequences.filter(s => s.IsDueToday).length || 0, icon: '☑', color: GREEN, bg: 'linear-gradient(135deg, #f6ffed 0%, #b7eb8f 100%)', iconBg: '#b7eb8f', hoverBg: '#f6ffed', hoverBorder: '#95de64' },
              { key: 'overdue', label: 'Overdue', value: sequences.filter(s => s.IsOverdue).length || 0, icon: '⛔', color: '#ff4d4f', bg: 'linear-gradient(135deg, #fff2f0 0%, #ffccc7 100%)', iconBg: '#ffccc7', hoverBg: '#fff2f0', hoverBorder: '#ff7875' },
              { key: 'scheduled', label: 'Scheduled', value: sequences.filter(s => s.IsScheduled).length || 0, icon: '⏱', color: '#faad14', bg: 'linear-gradient(135deg, #fffbe6 0%, #ffe58f 100%)', iconBg: '#ffe58f', hoverBg: '#fffbe6', hoverBorder: '#ffd591' },
              { key: 'noFollowup', label: 'No Followup', value: sequences.filter(s => !s.HasFollowup).length || 0, icon: '📅', color: '#8c8c8c', bg: 'linear-gradient(135deg, #f5f5f5 0%, #d9d9d9 100%)', iconBg: '#d9d9d9', hoverBg: '#f5f5f5', hoverBorder: '#bfbfbf' },
            ].map((card) => {
              const isActive = activeCardFilter === card.key;
              const isHovered = hoveredCard === card.key;
              return (
                <div
                  key={card.key}
                  onClick={() => setActiveCardFilter(isActive ? null : card.key)}
                  onMouseEnter={() => setHoveredCard(card.key)}
                  onMouseLeave={() => setHoveredCard(null)}
                  style={{
                    flex: 1, padding: '16px 18px', borderRadius: '12px',
                    display: 'flex', alignItems: 'center', gap: '14px',
                    cursor: 'pointer', position: 'relative',
                    background: isActive ? card.bg : isHovered ? '#fafafa' : 'transparent',
                    border: 'none', boxShadow: 'none',
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                    transform: isActive ? 'translateY(-2px)' : isHovered ? 'translateY(-1px)' : 'none',
                  }}
                >
                  <div style={{
                    width: '44px', height: '44px', borderRadius: '12px',
                    background: isActive || isHovered ? card.color : card.bg,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    boxShadow: isActive || isHovered ? `0 4px 12px ${card.color}30` : 'none',
                    transition: 'all 0.3s ease',
                  }}>
                    <span style={{ fontSize: '18px', color: isActive || isHovered ? '#fff' : card.color }}>{card.icon}</span>
                  </div>
                  <div>
                    <div style={{ fontSize: '24px', fontWeight: 700, color: '#1a1a1a', lineHeight: 1.2, letterSpacing: '-0.5px' }}>{card.value}</div>
                    <div style={{ fontSize: '12px', color: '#8c8c8c', fontWeight: 500, marginTop: '4px', textDecoration: isActive ? 'underline' : 'none' }}>{card.label}</div>
                  </div>
                  {isHovered && !isActive && (
                    <div style={{
                      position: 'absolute', bottom: '-36px', left: '50%', transform: 'translateX(-50%)',
                      background: 'linear-gradient(135deg, #333 0%, #1a1a1a 100%)', color: '#fff', padding: '6px 12px', borderRadius: '6px',
                      fontSize: '11px', whiteSpace: 'nowrap', zIndex: 10,
                      boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
                    }}>
                      Add filter: {card.label}
                      <div style={{
                        position: 'absolute', top: '-4px', left: '50%', transform: 'translateX(-50%)',
                        width: 0, height: 0, borderLeft: '5px solid transparent',
                        borderRight: '5px solid transparent', borderBottom: '5px solid #333',
                      }} />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
          <button onClick={() => { setShowAll(!showAll); setPagination(prev => ({ ...prev, start: 0 })); }} style={{
            padding: '10px 18px', background: '#fff', color: '#666', border: '1px solid #e0e0e0',
            borderRadius: '8px', cursor: 'pointer', fontSize: '12px', fontWeight: 600,
            display: 'flex', alignItems: 'center', gap: '6px', marginLeft: '14px', whiteSpace: 'nowrap',
            boxShadow: '0 2px 6px rgba(0,0,0,0.04)', transition: 'all 0.2s ease',
          }}
            onMouseEnter={(e) => { e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.08)'; e.currentTarget.style.borderColor = '#d9d9d9'; }}
            onMouseLeave={(e) => { e.currentTarget.style.boxShadow = '0 2px 6px rgba(0,0,0,0.04)'; e.currentTarget.style.borderColor = '#e0e0e0'; }}
          >
            <Filter size={14} />
            {showAll ? 'SHOW PAGINATED' : 'SHOW ALL'}
          </button>
        </div>
      )}

      {/* Table */}
      <div style={{
        margin: '16px 28px 20px', background: '#fff', borderRadius: '12px',
        border: 'none', overflow: 'visible',
        boxShadow: 'none', position: 'relative',
      }}>
        {/* Hide/Show Stats Toggle - on table top border */}
        <div style={{
          position: 'absolute', top: '-12px', left: '50%', transform: 'translateX(-50%)',
          zIndex: 10,
        }}>
          <div
            onClick={() => setHideStats(!hideStats)}
            onMouseEnter={() => setHoverStatsToggle(true)}
            onMouseLeave={() => setHoverStatsToggle(false)}
            style={{
              cursor: 'pointer', padding: '2px 6px',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              transition: 'all 0.2s ease',
              color: hoverStatsToggle ? '#595959' : '#bfbfbf',
            }}
            title={hideStats ? 'Show Statistics' : 'Hide Statistics'}
          >
            {hideStats ? <ChevronDown size={16} /> : <ChevronUp size={16} />}
          </div>
        </div>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              {columns.map((col) => (
                <th key={col.key} onClick={() => handleSort(col.key)} style={{
                  padding: '14px 16px', textAlign: 'left', fontSize: '11px', fontWeight: 700,
                  color: '#8c8c8c', textTransform: 'uppercase', background: 'linear-gradient(180deg, #fafbfc 0%, #f5f7fa 100%)',
                  borderBottom: '2px solid #f0f0f0', whiteSpace: 'nowrap', width: col.width,
                  cursor: col.key === '_actions' ? 'default' : 'pointer', userSelect: 'none',
                  letterSpacing: '0.5px',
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
                <td colSpan={columns.length} style={{ padding: '80px', textAlign: 'center', color: '#999' }}>
                  <Loader2 size={28} style={{ animation: 'spin 1s linear infinite', marginRight: '10px', verticalAlign: 'middle', color: GREEN }} />
                  <span style={{ fontSize: '14px', fontWeight: 500 }}>Loading sequences...</span>
                </td>
              </tr>
            ) : sortedSequences.length === 0 ? (
              <tr>
                <td colSpan={columns.length} style={{ padding: '80px', textAlign: 'center' }}>
                  <div style={{
                    width: '64px', height: '64px', borderRadius: '50%', background: '#f5f5f5',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px',
                  }}>
                    <Inbox size={32} style={{ color: '#d9d9d9' }} />
                  </div>
                  <div style={{ color: '#595959', fontSize: '15px', fontWeight: 600 }}>No sequences found</div>
                  <div style={{ color: '#bfbfbf', fontSize: '13px', marginTop: '6px' }}>Try adjusting filters or create a new sequence</div>
                </td>
              </tr>
            ) : (
              sortedSequences.map((seq, idx) => (
                <tr key={seq.Id} style={{
                  background: expandedRows[seq.Id] ? 'linear-gradient(135deg, #f6ffed 0%, #d9f7be 100%)' : idx % 2 === 0 ? '#fff' : '#fafbfc',
                  transition: 'all 0.2s ease',
                }}
                  onMouseEnter={(e) => { if (!expandedRows[seq.Id]) e.currentTarget.style.background = 'linear-gradient(135deg, #f6ffed 0%, #e6f7ff 100%)'; }}
                  onMouseLeave={(e) => { if (!expandedRows[seq.Id]) e.currentTarget.style.background = idx % 2 === 0 ? '#fff' : '#fafbfc'; }}
                >
                  <td style={{ padding: '14px 16px', fontSize: '13px', borderBottom: '1px solid #f5f5f5' }}>
                    <button onClick={() => toggleExpand(seq.Id)} style={{
                      background: expandedRows[seq.Id] ? 'linear-gradient(135deg, #2a9629 0%, #43a047 100%)' : '#fff',
                      border: `1px solid ${expandedRows[seq.Id] ? GREEN : '#d9d9d9'}`,
                      borderRadius: '6px', cursor: 'pointer', display: 'inline-flex',
                      alignItems: 'center', justifyContent: 'center',
                      width: '24px', height: '24px', padding: 0, marginRight: '10px',
                      verticalAlign: 'middle', transition: 'all 0.2s ease',
                      boxShadow: expandedRows[seq.Id] ? '0 2px 6px rgba(42,150,41,0.2)' : 'none',
                    }}>
                      {expandedRows[seq.Id]
                        ? <ChevronUp size={12} style={{ color: '#fff' }} />
                        : <ChevronDown size={12} style={{ color: '#999' }} />
                      }
                    </button>
                    <span style={{ fontWeight: 600, color: '#1a1a1a', fontSize: '13px' }}>{seq.SequenceName || '-'}</span>
                  </td>
                  <td style={{ padding: '14px 16px', fontSize: '13px', color: '#595959', borderBottom: '1px solid #f5f5f5', fontWeight: 500 }}>{seq.TotalAction || 0}</td>
                  <td style={{ padding: '14px 16px', fontSize: '13px', borderBottom: '1px solid #f5f5f5' }}>
                    <span style={{
                      background: 'linear-gradient(135deg, #f5f5f5 0%, #e8e8e8 100%)', padding: '4px 10px', borderRadius: '6px', fontSize: '12px',
                      fontWeight: 500, display: 'inline-flex', alignItems: 'center', gap: '4px',
                    }}>
                      {typeIcons[seq.SequenceType] || '📋'} {seq.SequenceType || '-'}
                    </span>
                  </td>
                  <td style={{ padding: '14px 16px', fontSize: '13px', color: '#595959', borderBottom: '1px solid #f5f5f5', fontWeight: 500 }}>{seq.TriggerCount || 0}</td>
                  <td style={{ padding: '14px 16px', fontSize: '13px', borderBottom: '1px solid #f5f5f5' }}>
                    <span style={{
                      padding: '4px 10px', borderRadius: '6px', fontSize: '11px', fontWeight: 600,
                      background: seq.LastStatus === 'Active' ? 'linear-gradient(135deg, #f6ffed 0%, #d9f7be 100%)' : seq.LastStatus === 'Inactive' ? 'linear-gradient(135deg, #fff2f0 0%, #ffccc7 100%)' : '#f5f5f5',
                      color: seq.LastStatus === 'Active' ? GREEN : seq.LastStatus === 'Inactive' ? '#ff4d4f' : '#999',
                    }}>{seq.LastStatus || '-'}</span>
                  </td>
                  <td style={{ padding: '14px 16px', fontSize: '12px', color: '#8c8c8c', borderBottom: '1px solid #f5f5f5' }}>{seq.ModifiedOn || '-'}</td>
                  <td style={{ padding: '14px 16px', fontSize: '13px', color: '#595959', borderBottom: '1px solid #f5f5f5', fontWeight: 500 }}>{seq.ModifiedByName || '-'}</td>
                  <td style={{ padding: '14px 16px', fontSize: '13px', borderBottom: '1px solid #f5f5f5' }}>
                    <Toggle checked={!!seq.IsActive} onChange={() => handleStatusToggle(seq)} />
                  </td>
                  <td style={{ padding: '14px 16px', fontSize: '13px', borderBottom: '1px solid #f5f5f5' }}>
                    <button onClick={() => handleEdit(seq)} style={{
                      background: 'none', border: '1px solid transparent', cursor: 'pointer', padding: '6px',
                      color: GREEN, borderRadius: '6px', transition: 'all 0.2s ease',
                    }}
                      onMouseEnter={(e) => { e.currentTarget.style.background = '#f6ffed'; e.currentTarget.style.borderColor = '#b7eb8f'; }}
                      onMouseLeave={(e) => { e.currentTarget.style.background = 'none'; e.currentTarget.style.borderColor = 'transparent'; }}
                      title="Edit"><Pencil size={14} /></button>
                    <button onClick={() => handleDelete(seq.Id)} style={{
                      background: 'none', border: '1px solid transparent', cursor: 'pointer', padding: '6px',
                      color: '#ff4d4f', borderRadius: '6px', marginLeft: '4px', transition: 'all 0.2s ease',
                    }}
                      onMouseEnter={(e) => { e.currentTarget.style.background = '#fff2f0'; e.currentTarget.style.borderColor = '#ffccc7'; }}
                      onMouseLeave={(e) => { e.currentTarget.style.background = 'none'; e.currentTarget.style.borderColor = 'transparent'; }}
                      title="Delete"><Trash2 size={14} /></button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>

        {/* Pagination */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '14px 20px', borderTop: '1px solid #f0f0f0', fontSize: '12px', color: '#8c8c8c',
          background: 'linear-gradient(180deg, #fafbfc 0%, #fff 100%)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontWeight: 500 }}>Go to</span>
            <input type="text" value={goToPage} onChange={(e) => setGoToPage(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleGoToPage()}
              style={{
                width: '40px', padding: '4px 6px', border: '1px solid #e0e0e0', borderRadius: '6px',
                textAlign: 'center', fontSize: '12px', outline: 'none', background: '#fafafa',
                transition: 'all 0.2s ease',
              }}
              onFocus={(e) => { e.target.style.borderColor = GREEN; e.target.style.background = '#fff'; }}
              onBlur={(e) => { e.target.style.borderColor = '#e0e0e0'; e.target.style.background = '#fafafa'; }}
            />
            <button onClick={handleGoToPage} style={{
              padding: '4px 10px', background: 'linear-gradient(135deg, #2a9629 0%, #43a047 100%)', color: '#fff', border: 'none',
              borderRadius: '6px', cursor: 'pointer', fontSize: '12px', fontWeight: 600,
              boxShadow: '0 2px 6px rgba(42,150,41,0.2)', transition: 'all 0.2s ease',
            }}>Go</button>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{ fontWeight: 500 }}>{start}-{end} of {pagination.total}</span>
            <button onClick={() => setPagination((prev) => ({ ...prev, start: Math.max(0, prev.start - prev.length) }))}
              disabled={pagination.start === 0}
              style={{
                background: '#fff', border: '1px solid #e0e0e0', borderRadius: '6px', padding: '4px 8px',
                cursor: pagination.start === 0 ? 'not-allowed' : 'pointer',
                color: pagination.start === 0 ? '#d9d9d9' : '#595959',
                transition: 'all 0.2s ease',
              }}
            ><ChevronLeft size={14} /></button>
            <button onClick={() => setPagination((prev) => ({ ...prev, start: prev.start + prev.length }))}
              disabled={end >= pagination.total}
              style={{
                background: '#fff', border: '1px solid #e0e0e0', borderRadius: '6px', padding: '4px 8px',
                cursor: end >= pagination.total ? 'not-allowed' : 'pointer',
                color: end >= pagination.total ? '#d9d9d9' : '#595959',
                transition: 'all 0.2s ease',
              }}
            ><ChevronRight size={14} /></button>
          </div>
        </div>
      </div>

      {showAddModal && (
        <AddSequence isOpen={showAddModal} onClose={handleModalClose} sequenceId={editingSequence?.Id || null} onSave={handleSave} />
      )}
    </div>
  );
}
