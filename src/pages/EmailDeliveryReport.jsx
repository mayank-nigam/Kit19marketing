import { useState, useEffect, useCallback } from 'react';
import {
  Search, Loader2, Inbox, Download, Calendar, User, Filter,
  Mail, CheckCircle, XCircle, Clock, FileText
} from 'lucide-react';
import { getEmailDeliveryReportList, exportEmailDeliveryReport } from '../services/emailReportService';
import { toast } from 'react-toastify';

const columns = [
  { key: 'SentDateTime', label: 'Sent Date & Time', width: '18%' },
  { key: 'Email_Id', label: 'Email', width: '22%' },
  { key: 'ReplyTo', label: 'Reply To', width: '18%' },
  { key: 'Email_Subject', label: 'Subject', width: '25%' },
  { key: 'Status', label: 'Status', width: '12%' },
];

const STATUS_MAP = {
  sent: { color: '#16a34a', bg: '#f0fdf4', border: '#bbf7d0', icon: CheckCircle },
  delivered: { color: '#16a34a', bg: '#f0fdf4', border: '#bbf7d0', icon: CheckCircle },
  failed: { color: '#dc2626', bg: '#fef2f2', border: '#fecaca', icon: XCircle },
  pending: { color: '#d97706', bg: '#fffbeb', border: '#fef08a', icon: Clock },
  bounced: { color: '#dc2626', bg: '#fef2f2', border: '#fecaca', icon: XCircle },
};

export default function EmailDeliveryReport() {
  const [dataList, setDataList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [name, setName] = useState('');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [pagination, setPagination] = useState({ start: 0, length: 15, total: 0 });
  const [sortKey, setSortKey] = useState('');
  const [sortDir, setSortDir] = useState('asc');
  const [showFilters, setShowFilters] = useState(true);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const res = await getEmailDeliveryReportList({
        fromDate,
        toDate,
        name,
        start: pagination.start,
        length: pagination.length,
      });
      if (res && res.Details && Array.isArray(res.Details) && res.Details.length > 0) {
        setDataList(res.Details);
        setPagination((prev) => ({ ...prev, total: res.TotalRecords || res.Details.length || 0 }));
      } else {
        setDataList([]);
        setPagination((prev) => ({ ...prev, total: 0 }));
      }
    } catch {
      setDataList([]);
      setPagination((prev) => ({ ...prev, total: 0 }));
    } finally {
      setLoading(false);
    }
  }, [fromDate, toDate, name, pagination.start, pagination.length]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleSearch = () => {
    setPagination((prev) => ({ ...prev, start: 0 }));
    fetchData();
  };

  const handleExport = async () => {
    setExporting(true);
    try {
      await exportEmailDeliveryReport({ fromDate, toDate, name });
      toast.success('Export completed');
    } catch {
      toast.error('Export failed');
    } finally {
      setExporting(false);
    }
  };

  const handleSort = (key) => {
    if (sortKey === key) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortDir('asc');
    }
  };

  const sortedList = [...dataList].sort((a, b) => {
    if (!sortKey) return 0;
    const aVal = a[sortKey] ?? '';
    const bVal = b[sortKey] ?? '';
    const cmp = String(aVal).localeCompare(String(bVal), undefined, { numeric: true });
    return sortDir === 'asc' ? cmp : -cmp;
  });

  const renderSortIcon = (key) => {
    if (sortKey !== key) return <span style={{ color: '#cbd5e1', marginLeft: '4px', fontSize: '11px' }}>{'↕'}</span>;
    return sortDir === 'asc'
      ? <span style={{ color: '#2a9629', marginLeft: '4px', fontSize: '11px' }}>{'↑'}</span>
      : <span style={{ color: '#2a9629', marginLeft: '4px', fontSize: '11px' }}>{'↓'}</span>;
  };

  const getStatusStyle = (status) => {
    const key = (status || '').toLowerCase();
    const found = STATUS_MAP[key] || { color: '#666', bg: '#f3f4f6', border: '#e5e7eb', icon: Mail };
    return found;
  };

  const start = pagination.total > 0 ? pagination.start + 1 : 0;
  const end = Math.min(pagination.start + pagination.length, pagination.total);

  return (
    <div style={{ padding: 0, minHeight: 'calc(100vh - 52px)' }}>

      {/* Page Header */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '14px 20px', borderBottom: '1px solid #e5e7eb', background: '#fff',
      }}>
        <h2 style={{ fontSize: '18px', fontWeight: 700, color: '#1a1a1a', margin: 0 }}>
          Email Report (Delivery)
        </h2>
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          <button
            onClick={() => setShowFilters(!showFilters)}
            style={headerBtn}
          >
            <Filter size={16} />
          </button>
          <button
            onClick={handleExport}
            disabled={exporting}
            style={headerBtn}
          >
            {exporting ? <Loader2 size={16} style={{ animation: 'spin 1s linear infinite' }} /> : <Download size={16} />}
            Export
          </button>
        </div>
      </div>

      {/* Filter Panel */}
      {showFilters && (
        <div style={{
          background: '#fff', borderBottom: '1px solid #e5e7eb',
          padding: '16px 24px', animation: 'fadeIn 0.2s ease',
        }}>
          <div style={{
            display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '14px', alignItems: 'flex-end',
          }}>
            <div>
              <label style={labelStyle}>Type</label>
              <div style={inputWrapper}>
                <Mail size={16} style={inputIcon} />
                <input
                  type="text"
                  value="Mail"
                  readOnly
                  style={{ ...inputField, background: '#f8fafc', cursor: 'not-allowed' }}
                />
              </div>
            </div>
            <div>
              <label style={labelStyle}>Name</label>
              <div style={inputWrapper}>
                <User size={16} style={inputIcon} />
                <select
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  style={{ ...inputField, cursor: 'pointer', background: 'transparent' }}
                >
                  <option value="">All</option>
                  <option value="abcd@gmail.com">abcd@gmail.com</option>
                  <option value="contactus@email19.in">contactus@email19.in</option>
                  <option value="demo@email19.in">demo@email19.in</option>
                  <option value="mail@concepttc.com">mail@concepttc.com</option>
                  <option value="sales@pelsoftlabs.in">sales@pelsoftlabs.in</option>
                </select>
              </div>
            </div>
            <div>
              <label style={labelStyle}>From Date <span style={{ color: '#dc2626' }}>*</span></label>
              <div style={inputWrapper}>
                <Calendar size={16} style={inputIcon} />
                <input
                  type="date"
                  value={fromDate}
                  onChange={(e) => setFromDate(e.target.value)}
                  style={inputField}
                />
              </div>
            </div>
            <div>
              <label style={labelStyle}>To Date <span style={{ color: '#dc2626' }}>*</span></label>
              <div style={inputWrapper}>
                <Calendar size={16} style={inputIcon} />
                <input
                  type="date"
                  value={toDate}
                  onChange={(e) => setToDate(e.target.value)}
                  style={inputField}
                />
              </div>
            </div>
            <div>
              <button onClick={handleSearch} style={searchBtn}>
                <Search size={14} />
                Search
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div style={{ padding: '20px 24px', background: '#fff', minHeight: 'calc(100vh - 105px)' }}>

        {/* Records Count */}
        <div style={{
          display: 'flex', justifyContent: 'flex-end', marginBottom: '10px',
        }}>
          <span style={{
            padding: '5px 14px', borderRadius: '4px', fontSize: '13px', fontWeight: 600,
            background: '#0891b2', color: '#fff',
          }}>
            {pagination.total > 0 ? `${start} to ${end} of ${pagination.total} records` : 'No records'}
          </span>
        </div>

        {/* Table */}
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '800px' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid #e5e7eb' }}>
                {columns.map((col) => (
                  <th key={col.key} onClick={() => handleSort(col.key)} style={{
                    padding: '12px 16px', textAlign: 'left', fontSize: '12px', fontWeight: 700,
                    color: '#555', whiteSpace: 'nowrap', width: col.width,
                    cursor: 'pointer', userSelect: 'none',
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
                  <td colSpan={columns.length} style={{ padding: '60px', textAlign: 'center', color: '#999' }}>
                    <Loader2 size={24} style={{ animation: 'spin 1s linear infinite', marginRight: '8px', verticalAlign: 'middle', color: '#2a9629' }} />
                    Loading report...
                  </td>
                </tr>
              ) : sortedList.length === 0 ? (
                <tr>
                  <td colSpan={columns.length} style={{ padding: '60px', textAlign: 'center', color: '#999' }}>
                    <Inbox size={36} style={{ color: '#ccc', marginBottom: '10px' }} />
                    <div style={{ fontSize: '14px', fontWeight: 500 }}>No Data Available</div>
                  </td>
                </tr>
              ) : (
                sortedList.map((row, idx) => {
                  const statusStyle = getStatusStyle(row.Status);
                  const StatusIcon = statusStyle.icon;
                  return (
                    <tr key={idx} style={{
                      background: idx % 2 === 0 ? '#fff' : '#f9f9f9',
                      borderBottom: '1px solid #eee',
                    }}>
                      <td style={tdStyle}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <Calendar size={13} color="#999" />
                          {row.SentDateTime || '-'}
                        </span>
                      </td>
                      <td style={tdStyle}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <Mail size={13} color="#999" />
                          {row.Email_Id || '-'}
                        </span>
                      </td>
                      <td style={tdStyle}>{row.ReplyTo || '-'}</td>
                      <td style={tdStyle}>
                        <span style={{ fontWeight: 500 }}>{row.Email_Subject || '-'}</span>
                      </td>
                      <td style={tdStyle}>
                        <span style={{
                          display: 'inline-flex', alignItems: 'center', gap: '4px',
                          padding: '4px 10px', borderRadius: '6px',
                          background: statusStyle.bg, color: statusStyle.color,
                          fontSize: '12px', fontWeight: 600,
                          border: `1px solid ${statusStyle.border}`,
                        }}>
                          <StatusIcon size={12} />
                          {row.Status || '-'}
                        </span>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {!loading && sortedList.length > 0 && (
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            flexWrap: 'wrap', gap: '12px', padding: '14px 0',
            borderTop: '1px solid #e5e7eb', marginTop: '10px',
          }}>
            <span style={{ fontSize: '13px', color: '#999' }}>
              Showing <b style={{ color: '#555' }}>{start}–{end}</b> of{' '}
              <b style={{ color: '#555' }}>{pagination.total}</b> records
            </span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <button
                onClick={() => setPagination((prev) => ({ ...prev, start: Math.max(0, prev.start - prev.length) }))}
                disabled={pagination.start === 0}
                style={{
                  ...pageBtn,
                  opacity: pagination.start === 0 ? 0.5 : 1,
                  cursor: pagination.start === 0 ? 'not-allowed' : 'pointer',
                }}
              >
                ← Previous
              </button>
              <span style={pageIndicator}>
                {Math.floor(pagination.start / pagination.length) + 1}
              </span>
              <button
                onClick={() => setPagination((prev) => ({ ...prev, start: prev.start + prev.length }))}
                disabled={end >= pagination.total}
                style={{
                  ...pageBtn,
                  opacity: end >= pagination.total ? 0.5 : 1,
                  cursor: end >= pagination.total ? 'not-allowed' : 'pointer',
                }}
              >
                Next →
              </button>
            </div>
          </div>
        )}
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-4px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}

const headerBtn = {
  display: 'flex', alignItems: 'center', gap: '6px',
  padding: '7px 14px', borderRadius: '6px', fontSize: '13px', fontWeight: 500,
  border: '1px solid #d1d5db', background: '#fff', color: '#555',
  cursor: 'pointer', transition: 'all 0.15s',
};

const labelStyle = {
  fontSize: '12px', fontWeight: 600, color: '#555', display: 'block', marginBottom: '4px',
};

const inputWrapper = {
  display: 'flex', alignItems: 'center',
  border: '1px solid #d1d5db', borderRadius: '6px',
  background: '#fff', overflow: 'hidden',
};

const inputIcon = {
  marginLeft: '10px', color: '#999', flexShrink: 0,
};

const inputField = {
  flex: 1, padding: '8px 10px', border: 'none', outline: 'none',
  fontSize: '13px', color: '#333', background: 'transparent',
};

const searchBtn = {
  display: 'flex', alignItems: 'center', gap: '6px',
  padding: '8px 20px', borderRadius: '6px', fontSize: '13px', fontWeight: 600,
  border: 'none', background: '#2a9629', color: '#fff',
  cursor: 'pointer', transition: 'all 0.15s',
};

const tdStyle = {
  padding: '12px 16px', fontSize: '13px', color: '#333',
};

const pageBtn = {
  padding: '6px 14px', borderRadius: '6px', fontSize: '13px', fontWeight: 500,
  border: '1px solid #d1d5db', background: '#fff', color: '#555', cursor: 'pointer',
};

const pageIndicator = {
  minWidth: '32px', height: '32px', borderRadius: '6px',
  display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
  background: '#2a9629', color: '#fff', fontSize: '13px', fontWeight: 700,
};
