import { useState } from 'react';
import {
  Plus, Download, Upload, Search, X, Users, Edit3, Trash2, Check, Filter,
  FileText, AlertCircle, ChevronLeft, ChevronRight
} from 'lucide-react';
import { toast } from 'react-toastify';

const initialGroups = [
  { id: 1, name: 'Independence Day Offer', count: 2450 },
  { id: 2, name: 'Rakhi Campaign', count: 1820 },
  { id: 3, name: 'Festival Advance Booking', count: 960 },
  { id: 4, name: 'VIP Customers', count: 340 },
  { id: 5, name: 'New Leads - August', count: 1250 },
  { id: 6, name: 'Payment Reminder', count: 580 },
  { id: 7, name: 'Webinar Attendees', count: 420 },
  { id: 8, name: 'Newsletter Subscribers', count: 3200 },
  { id: 9, name: 'Trial Users', count: 890 },
  { id: 10, name: 'Premium Members', count: 210 },
  { id: 11, name: 'Inactive Contacts', count: 1560 },
  { id: 12, name: 'Delhi NCR Region', count: 780 },
];

const PAGE_SIZE = 10;

export default function ManageGroups() {
  const [groups, setGroups] = useState(initialGroups);
  const [showFilter, setShowFilter] = useState(false);
  const [filterName, setFilterName] = useState('');
  const [filterMobile, setFilterMobile] = useState('');
  const [selectedGroups, setSelectedGroups] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [showAddPanel, setShowAddPanel] = useState(false);
  const [showImportPanel, setShowImportPanel] = useState(false);
  const [showExportPanel, setShowExportPanel] = useState(false);
  const [newGroupName, setNewGroupName] = useState('');
  const [importGroup, setImportGroup] = useState('');
  const [importFile, setImportFile] = useState(null);
  const [exportGroup, setExportGroup] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editingName, setEditingName] = useState('');

  const filteredGroups = groups.filter((g) => {
    const matchName = !filterName || g.name.toLowerCase().includes(filterName.toLowerCase());
    return matchName;
  });

  const totalPages = Math.ceil(filteredGroups.length / PAGE_SIZE);
  const pagedData = filteredGroups.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  const handleAddGroup = () => {
    if (!newGroupName.trim()) {
      toast.warning('Please enter a group name');
      return;
    }
    setGroups([...groups, { id: Date.now(), name: newGroupName, count: 0 }]);
    setNewGroupName('');
    setShowAddPanel(false);
    toast.success('Group added successfully');
  };

  const handleEdit = (group) => {
    setEditingId(group.id);
    setEditingName(group.name);
  };

  const handleSaveEdit = (id) => {
    if (!editingName.trim()) {
      toast.warning('Group name cannot be empty');
      return;
    }
    setGroups(groups.map((g) => (g.id === id ? { ...g, name: editingName } : g)));
    setEditingId(null);
    setEditingName('');
    toast.success('Group updated successfully');
  };

  const handleDelete = (id) => {
    if (window.confirm('Do you want to delete this group?')) {
      setGroups(groups.filter((g) => g.id !== id));
      toast.success('Group deleted successfully');
    }
  };

  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedGroups(pagedData.map((g) => g.id));
    } else {
      setSelectedGroups([]);
    }
  };

  const handleSelectGroup = (id) => {
    setSelectedGroups((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const handleExport = () => {
    const dataToExport = selectedGroups.length > 0
      ? groups.filter((g) => selectedGroups.includes(g.id))
      : filteredGroups;
    const headers = 'Group Name,Count';
    const rows = dataToExport.map((g) => `"${g.name}",${g.count}`).join('\n');
    const blob = new Blob([headers + '\n' + rows], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Groups.csv';
    a.click();
    URL.revokeObjectURL(url);
    toast.success('Exported successfully');
  };

  const handleImport = () => {
    if (!importGroup) {
      toast.warning('Please select a group');
      return;
    }
    if (!importFile) {
      toast.warning('Please select a file');
      return;
    }
    setShowImportPanel(false);
    toast.success('Contacts imported successfully');
  };

  const renderPageNumbers = () => {
    const pages = [];
    const start = Math.max(1, currentPage - 4);
    const end = Math.min(totalPages, start + 9);
    for (let i = start; i <= end; i++) {
      pages.push(
        <button
          key={i}
          onClick={() => setCurrentPage(i)}
          style={{
            minWidth: '32px', height: '32px', borderRadius: '6px',
            border: i === currentPage ? 'none' : '1px solid #e2e8f0',
            background: i === currentPage ? 'linear-gradient(135deg, #2a9629, #43a047)' : '#fff',
            color: i === currentPage ? '#fff' : '#374151',
            fontSize: '13px', fontWeight: 600, cursor: 'pointer',
            transition: 'all 0.2s ease',
            boxShadow: i === currentPage ? '0 2px 8px rgba(42,150,41,0.3)' : 'none',
          }}
        >
          {i}
        </button>
      );
    }
    if (totalPages > end) {
      pages.push(<span key="dots" style={{ padding: '0 4px', color: '#94a3b8', fontSize: '13px' }}>...</span>);
    }
    return pages;
  };

  const inputStyle = {
    width: '100%', padding: '10px 14px', border: '1.5px solid #e2e8f0',
    borderRadius: '10px', fontSize: '13px', outline: 'none', color: '#374151',
    background: '#f8fafc', transition: 'all 0.2s ease',
  };

  const labelStyle = {
    display: 'block', fontSize: '12px', fontWeight: 600, color: '#64748b',
    marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.3px',
  };

  const panelOverlay = {
    position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
    background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center',
    justifyContent: 'center', zIndex: 9999, backdropFilter: 'blur(4px)',
  };

  const panelContent = {
    width: '480px', maxHeight: '80vh', borderRadius: '16px',
    background: '#fff', boxShadow: '0 20px 60px rgba(0,0,0,0.2)',
    display: 'flex', flexDirection: 'column', overflow: 'hidden',
  };

  return (
    <div style={{ padding: '24px', background: 'linear-gradient(180deg, #f0fdf4 0%, #f8fafc 300px)', minHeight: 'calc(100vh - 52px)' }}>

      {/* Header */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        marginBottom: '20px', padding: '16px 20px', borderRadius: '12px',
        background: 'linear-gradient(135deg, #2a9629 0%, #43a047 50%, #1b7f4d 100%)',
        boxShadow: '0 4px 16px rgba(42,150,41,0.25)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{
            width: '40px', height: '40px', borderRadius: '10px',
            background: 'rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Users size={22} color="#fff" />
          </div>
          <h1 style={{ fontSize: '20px', fontWeight: 700, color: '#fff', margin: 0 }}>Manage Groups</h1>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <button onClick={() => setShowAddPanel(true)} title="Add Group" style={{
            width: '38px', height: '38px', borderRadius: '10px',
            border: '1.5px solid rgba(255,255,255,0.3)', background: 'rgba(255,255,255,0.15)',
            cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#fff', transition: 'all 0.2s ease',
          }}
            onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.3)'; e.currentTarget.style.transform = 'scale(1.05)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.15)'; e.currentTarget.style.transform = 'scale(1)'; }}
          >
            <Plus size={17} />
          </button>
          <button onClick={() => setShowImportPanel(true)} title="Import" style={{
            width: '38px', height: '38px', borderRadius: '10px',
            border: '1.5px solid rgba(255,255,255,0.3)', background: 'rgba(255,255,255,0.15)',
            cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#fff', transition: 'all 0.2s ease',
          }}
            onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.3)'; e.currentTarget.style.transform = 'scale(1.05)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.15)'; e.currentTarget.style.transform = 'scale(1)'; }}
          >
            <Upload size={17} />
          </button>
          <button onClick={handleExport} title="Export" style={{
            width: '38px', height: '38px', borderRadius: '10px',
            border: '1.5px solid rgba(255,255,255,0.3)', background: 'rgba(255,255,255,0.15)',
            cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#fff', transition: 'all 0.2s ease',
          }}
            onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.3)'; e.currentTarget.style.transform = 'scale(1.05)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.15)'; e.currentTarget.style.transform = 'scale(1)'; }}
          >
            <Download size={17} />
          </button>
          <button onClick={() => setShowFilter(!showFilter)} title="Filter" style={{
            width: '38px', height: '38px', borderRadius: '10px',
            border: showFilter ? '1.5px solid rgba(255,255,255,0.8)' : '1.5px solid rgba(255,255,255,0.3)',
            background: showFilter ? 'rgba(255,255,255,0.35)' : 'rgba(255,255,255,0.15)',
            cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#fff', transition: 'all 0.2s ease',
          }}
            onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.35)'; e.currentTarget.style.transform = 'scale(1.05)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = showFilter ? 'rgba(255,255,255,0.35)' : 'rgba(255,255,255,0.15)'; e.currentTarget.style.transform = 'scale(1)'; }}
          >
            <Filter size={17} />
          </button>
        </div>
      </div>

      {/* Filter Section */}
      {showFilter && (
        <div style={{
          padding: '16px 20px', marginBottom: '20px', borderRadius: '12px',
          background: '#fff', boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
          border: '1px solid #e8f5e9',
        }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', alignItems: 'end' }}>
            <div>
              <label style={labelStyle}>Name</label>
              <input
                type="text"
                value={filterName}
                onChange={(e) => setFilterName(e.target.value)}
                placeholder="Search by name"
                style={inputStyle}
                onFocus={(e) => { e.target.style.borderColor = '#2a9629'; e.target.style.boxShadow = '0 0 0 3px rgba(42,150,41,0.1)'; }}
                onBlur={(e) => { e.target.style.borderColor = '#e2e8f0'; e.target.style.boxShadow = 'none'; }}
              />
            </div>
            <div>
              <label style={labelStyle}>Mobile</label>
              <input
                type="text"
                value={filterMobile}
                onChange={(e) => setFilterMobile(e.target.value)}
                placeholder="Search by mobile"
                style={inputStyle}
                onFocus={(e) => { e.target.style.borderColor = '#2a9629'; e.target.style.boxShadow = '0 0 0 3px rgba(42,150,41,0.1)'; }}
                onBlur={(e) => { e.target.style.borderColor = '#e2e8f0'; e.target.style.boxShadow = 'none'; }}
              />
            </div>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button onClick={() => { setCurrentPage(1); toast.success('Search applied'); }} style={{
                padding: '10px 24px', borderRadius: '10px',
                background: 'linear-gradient(135deg, #2a9629, #43a047)', color: '#fff',
                border: 'none', cursor: 'pointer', fontSize: '13px', fontWeight: 600,
                display: 'flex', alignItems: 'center', gap: '6px',
              }}>
                <Search size={15} /> Search
              </button>
              <button onClick={() => { setFilterName(''); setFilterMobile(''); setCurrentPage(1); }} style={{
                padding: '10px 24px', borderRadius: '10px',
                background: '#f1f5f9', color: '#64748b', border: '1px solid #e2e8f0',
                cursor: 'pointer', fontSize: '13px', fontWeight: 600,
              }}>
                Clear
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Record Info */}
      {selectedGroups.length > 0 && (
        <div style={{
          padding: '10px 16px', marginBottom: '16px', borderRadius: '10px',
          background: '#f0fdf4', border: '1px solid #bbf7d0',
          display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: '#15803d', fontWeight: 600,
        }}>
          <Check size={16} />
          {selectedGroups.length} group(s) selected
        </div>
      )}

      {/* Main Panel */}
      <div style={{
        borderRadius: '12px', overflow: 'hidden',
        boxShadow: '0 1px 4px rgba(0,0,0,0.06)', border: '1px solid #e8f5e9',
        background: '#fff',
      }}>
        {/* Pagination */}
        <div style={{
          padding: '14px 20px', borderBottom: '1px solid #f1f5f9',
          display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap',
        }}>
          {renderPageNumbers()}
        </div>

        {/* Table */}
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '700px' }}>
            <thead>
              <tr>
                <th style={{
                  padding: '14px 16px', width: '5%', textAlign: 'center',
                  background: 'linear-gradient(180deg, #f8fafc 0%, #f1f5f9 100%)',
                  borderBottom: '2px solid #e2e8f0',
                }}>
                  <input
                    type="checkbox"
                    onChange={handleSelectAll}
                    checked={selectedGroups.length === pagedData.length && pagedData.length > 0}
                    style={{ cursor: 'pointer', accentColor: '#2a9629' }}
                  />
                </th>
                {[
                  { label: 'Group Name', width: '50%' },
                  { label: 'Count', width: '20%' },
                  { label: 'Action', width: '25%' },
                ].map((col) => (
                  <th key={col.label} style={{
                    padding: '14px 16px', textAlign: 'left', fontSize: '12px', fontWeight: 700,
                    color: '#475569', textTransform: 'uppercase', letterSpacing: '0.5px',
                    background: 'linear-gradient(180deg, #f8fafc 0%, #f1f5f9 100%)',
                    borderBottom: '2px solid #e2e8f0', width: col.width, whiteSpace: 'nowrap',
                  }}>
                    {col.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {pagedData.length === 0 ? (
                <tr>
                  <td colSpan={4} style={{ padding: '80px 60px', textAlign: 'center' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
                      <div style={{
                        width: '56px', height: '56px', borderRadius: '50%',
                        background: 'linear-gradient(135deg, #f1f5f9, #e2e8f0)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                      }}>
                        <Users size={28} color="#94a3b8" />
                      </div>
                      <span style={{ fontSize: '14px', color: '#94a3b8', fontWeight: 500 }}>No Groups Found</span>
                    </div>
                  </td>
                </tr>
              ) : (
                pagedData.map((group, idx) => (
                  <tr
                    key={group.id}
                    style={{
                      background: idx % 2 === 0 ? '#fff' : '#fafffe',
                      transition: 'background 0.15s ease',
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.background = '#f0fdf4'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.background = idx % 2 === 0 ? '#fff' : '#fafffe'; }}
                  >
                    <td style={{ padding: '14px 16px', borderBottom: '1px solid #f1f5f9', textAlign: 'center' }}>
                      <input
                        type="checkbox"
                        checked={selectedGroups.includes(group.id)}
                        onChange={() => handleSelectGroup(group.id)}
                        style={{ cursor: 'pointer', accentColor: '#2a9629' }}
                      />
                    </td>
                    <td style={{ padding: '14px 16px', borderBottom: '1px solid #f1f5f9', fontSize: '13px', color: '#374151', fontWeight: 500 }}>
                      {editingId === group.id ? (
                        <div style={{ display: 'flex', gap: '8px' }}>
                          <input
                            type="text"
                            value={editingName}
                            onChange={(e) => setEditingName(e.target.value)}
                            style={{
                              ...inputStyle, flex: 1, padding: '6px 10px',
                              border: '1.5px solid #2a9629',
                            }}
                            onKeyDown={(e) => { if (e.key === 'Enter') handleSaveEdit(group.id); if (e.key === 'Escape') setEditingId(null); }}
                            autoFocus
                          />
                          <button onClick={() => handleSaveEdit(group.id)} style={{
                            padding: '6px 12px', borderRadius: '6px', background: '#2a9629',
                            color: '#fff', border: 'none', cursor: 'pointer',
                          }}>
                            <Check size={14} />
                          </button>
                          <button onClick={() => setEditingId(null)} style={{
                            padding: '6px 12px', borderRadius: '6px', background: '#f1f5f9',
                            color: '#64748b', border: '1px solid #e2e8f0', cursor: 'pointer',
                          }}>
                            <X size={14} />
                          </button>
                        </div>
                      ) : (
                        <span style={{ cursor: 'pointer', color: '#2a9629', fontWeight: 600 }}>
                          {group.name}
                        </span>
                      )}
                    </td>
                    <td style={{ padding: '14px 16px', borderBottom: '1px solid #f1f5f9', fontSize: '13px', color: '#374151', fontVariantNumeric: 'tabular-nums' }}>
                      <span style={{
                        padding: '4px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: 600,
                        background: '#f0fdf4', color: '#15803d', border: '1px solid #bbf7d0',
                      }}>
                        {group.count.toLocaleString()}
                      </span>
                    </td>
                    <td style={{ padding: '14px 16px', borderBottom: '1px solid #f1f5f9' }}>
                      {editingId === group.id ? null : (
                        <div style={{ display: 'flex', gap: '8px' }}>
                          <button onClick={() => handleEdit(group)} title="Edit" style={{
                            padding: '6px 10px', borderRadius: '8px', background: '#eff6ff',
                            color: '#2563eb', border: '1px solid #bfdbfe', cursor: 'pointer',
                            display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px', fontWeight: 600,
                          }}>
                            <Edit3 size={13} /> Edit
                          </button>
                          <button onClick={() => handleDelete(group.id)} title="Delete" style={{
                            padding: '6px 10px', borderRadius: '8px', background: '#fef2f2',
                            color: '#dc2626', border: '1px solid #fecaca', cursor: 'pointer',
                            display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px', fontWeight: 600,
                          }}>
                            <Trash2 size={13} /> Delete
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Group Panel */}
      {showAddPanel && (
        <div style={panelOverlay} onClick={() => setShowAddPanel(false)}>
          <div style={panelContent} onClick={(e) => e.stopPropagation()}>
            <div style={{
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              padding: '18px 24px', borderBottom: '1px solid #f1f5f9',
              background: 'linear-gradient(135deg, #2a9629, #43a047)',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Plus size={20} color="#fff" />
                <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#fff', margin: 0 }}>Add Group</h3>
              </div>
              <button onClick={() => setShowAddPanel(false)} style={{
                width: '32px', height: '32px', borderRadius: '8px',
                border: '1.5px solid rgba(255,255,255,0.3)', background: 'rgba(255,255,255,0.15)',
                cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: '#fff',
              }}>
                <X size={16} />
              </button>
            </div>
            <div style={{ padding: '24px' }}>
              <label style={labelStyle}>Group Name *</label>
              <input
                type="text"
                value={newGroupName}
                onChange={(e) => setNewGroupName(e.target.value)}
                placeholder="Enter group name"
                style={{ ...inputStyle, padding: '12px 16px' }}
                onKeyDown={(e) => { if (e.key === 'Enter') handleAddGroup(); }}
                autoFocus
              />
            </div>
            <div style={{
              padding: '14px 24px', borderTop: '1px solid #f1f5f9',
              display: 'flex', justifyContent: 'flex-end', gap: '10px', background: '#f8fafc',
            }}>
              <button onClick={() => setShowAddPanel(false)} style={{
                padding: '10px 24px', borderRadius: '10px', background: '#f1f5f9',
                color: '#64748b', border: '1px solid #e2e8f0', cursor: 'pointer', fontSize: '13px', fontWeight: 600,
              }}>Cancel</button>
              <button onClick={handleAddGroup} style={{
                padding: '10px 24px', borderRadius: '10px',
                background: 'linear-gradient(135deg, #2a9629, #43a047)', color: '#fff',
                border: 'none', cursor: 'pointer', fontSize: '13px', fontWeight: 600,
                boxShadow: '0 2px 8px rgba(42,150,41,0.25)',
              }}>Add Group</button>
            </div>
          </div>
        </div>
      )}

      {/* Import Panel */}
      {showImportPanel && (
        <div style={panelOverlay} onClick={() => setShowImportPanel(false)}>
          <div style={{ ...panelContent, width: '540px' }} onClick={(e) => e.stopPropagation()}>
            <div style={{
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              padding: '18px 24px', borderBottom: '1px solid #f1f5f9',
              background: 'linear-gradient(135deg, #2a9629, #43a047)',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Upload size={20} color="#fff" />
                <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#fff', margin: 0 }}>Bulk Import</h3>
              </div>
              <button onClick={() => setShowImportPanel(false)} style={{
                width: '32px', height: '32px', borderRadius: '8px',
                border: '1.5px solid rgba(255,255,255,0.3)', background: 'rgba(255,255,255,0.15)',
                cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff',
              }}>
                <X size={16} />
              </button>
            </div>
            <div style={{ padding: '24px' }}>
              <div style={{ marginBottom: '16px' }}>
                <label style={labelStyle}>Select Group *</label>
                <select
                  value={importGroup}
                  onChange={(e) => setImportGroup(e.target.value)}
                  style={{ ...inputStyle, padding: '12px 16px' }}
                >
                  <option value="">Select Group</option>
                  {groups.map((g) => (
                    <option key={g.id} value={g.id}>{g.name}</option>
                  ))}
                </select>
              </div>
              <div style={{ marginBottom: '16px' }}>
                <label style={labelStyle}>Upload File *</label>
                <label style={{
                  display: 'flex', alignItems: 'center', gap: '10px', padding: '12px 16px',
                  border: '2px dashed #e2e8f0', borderRadius: '10px', background: '#f8fafc',
                  cursor: 'pointer', fontSize: '13px', color: '#64748b',
                }}>
                  <Upload size={18} />
                  {importFile ? importFile.name : 'Click to upload csv, xls, xlsx'}
                  <input type="file" accept=".csv,.xls,.xlsx" onChange={(e) => setImportFile(e.target.files[0])} style={{ display: 'none' }} />
                </label>
              </div>
              <div style={{
                padding: '14px 16px', borderRadius: '10px',
                background: '#fffbeb', border: '1px solid #fde68a', fontSize: '12px', color: '#92400e',
              }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                  <AlertCircle size={16} style={{ marginTop: '2px', flexShrink: 0 }} />
                  <div>
                    <strong>Instructions</strong>
                    <ul style={{ margin: '6px 0 0 0', paddingLeft: '16px', lineHeight: 1.8 }}>
                      <li>Upload in .csv, .xls, or .xlsx format only</li>
                      <li>Sequence: Mobile No., Name, Email, Birthday, Anniversary</li>
                      <li>1st row of Excel will be treated as header</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
            <div style={{
              padding: '14px 24px', borderTop: '1px solid #f1f5f9',
              display: 'flex', justifyContent: 'flex-end', gap: '10px', background: '#f8fafc',
            }}>
              <button onClick={() => setShowImportPanel(false)} style={{
                padding: '10px 24px', borderRadius: '10px', background: '#f1f5f9',
                color: '#64748b', border: '1px solid #e2e8f0', cursor: 'pointer', fontSize: '13px', fontWeight: 600,
              }}>Cancel</button>
              <button onClick={handleImport} style={{
                padding: '10px 24px', borderRadius: '10px',
                background: 'linear-gradient(135deg, #2a9629, #43a047)', color: '#fff',
                border: 'none', cursor: 'pointer', fontSize: '13px', fontWeight: 600,
                boxShadow: '0 2px 8px rgba(42,150,41,0.25)',
              }}>Upload Contacts</button>
            </div>
          </div>
        </div>
      )}

      {/* Export Panel */}
      {showExportPanel && (
        <div style={panelOverlay} onClick={() => setShowExportPanel(false)}>
          <div style={panelContent} onClick={(e) => e.stopPropagation()}>
            <div style={{
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              padding: '18px 24px', borderBottom: '1px solid #f1f5f9',
              background: 'linear-gradient(135deg, #2a9629, #43a047)',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Download size={20} color="#fff" />
                <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#fff', margin: 0 }}>Export Contacts</h3>
              </div>
              <button onClick={() => setShowExportPanel(false)} style={{
                width: '32px', height: '32px', borderRadius: '8px',
                border: '1.5px solid rgba(255,255,255,0.3)', background: 'rgba(255,255,255,0.15)',
                cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff',
              }}>
                <X size={16} />
              </button>
            </div>
            <div style={{ padding: '24px' }}>
              <label style={labelStyle}>Select Group</label>
              <select
                value={exportGroup}
                onChange={(e) => setExportGroup(e.target.value)}
                style={{ ...inputStyle, padding: '12px 16px' }}
              >
                <option value="">Select Group</option>
                {groups.map((g) => (
                  <option key={g.id} value={g.id}>{g.name}</option>
                ))}
              </select>
            </div>
            <div style={{
              padding: '14px 24px', borderTop: '1px solid #f1f5f9',
              display: 'flex', justifyContent: 'flex-end', gap: '10px', background: '#f8fafc',
            }}>
              <button onClick={() => setShowExportPanel(false)} style={{
                padding: '10px 24px', borderRadius: '10px', background: '#f1f5f9',
                color: '#64748b', border: '1px solid #e2e8f0', cursor: 'pointer', fontSize: '13px', fontWeight: 600,
              }}>Cancel</button>
              <button onClick={() => { setShowExportPanel(false); handleExport(); }} style={{
                padding: '10px 24px', borderRadius: '10px',
                background: 'linear-gradient(135deg, #2a9629, #43a047)', color: '#fff',
                border: 'none', cursor: 'pointer', fontSize: '13px', fontWeight: 600,
                boxShadow: '0 2px 8px rgba(42,150,41,0.25)',
              }}>Export</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
