import { useState, useCallback, useEffect, useRef } from 'react';
import {
  Search, Loader2, Inbox, Download, CalendarDays,
  CreditCard, TrendingUp, TrendingDown, Wallet
} from 'lucide-react';
import { toast } from 'react-toastify';

const staticTransactions = [
  { Fromdate: '12-Aug-2026', Debits: '0', Credits: '5000', Balance: '50000', User_Login: 'admin@kit19.com', Cr_Type: 'CR', Remarks: 'SMS pack purchase - 50,000 credits' },
  { Fromdate: '12-Aug-2026', Debits: '120', Credits: '0', Balance: '48880', User_Login: 'admin@kit19.com', Cr_Type: 'DR', Remarks: 'Promotional SMS campaign - Rakhi Offer' },
  { Fromdate: '11-Aug-2026', Debits: '0', Credits: '2500', Balance: '52500', User_Login: 'sales@kit19.com', Cr_Type: 'CR', Remarks: 'Credit allocation from admin' },
  { Fromdate: '11-Aug-2026', Debits: '75', Credits: '0', Balance: '48755', User_Login: 'marketing@kit19.com', Cr_Type: 'DR', Remarks: 'Transactional SMS - OTP delivery' },
  { Fromdate: '10-Aug-2026', Debits: '0', Credits: '10000', Balance: '62500', User_Login: 'admin@kit19.com', Cr_Type: 'CR', Remarks: 'Renewal pack - 100,000 credits' },
  { Fromdate: '10-Aug-2026', Debits: '240', Credits: '0', Balance: '48360', User_Login: 'sales@kit19.com', Cr_Type: 'DR', Remarks: 'Festival campaign - Independence Day' },
  { Fromdate: '09-Aug-2026', Debits: '60', Credits: '0', Balance: '48240', User_Login: 'admin@kit19.com', Cr_Type: 'DR', Remarks: 'Trial credits used by user demo@kit19.com' },
  { Fromdate: '09-Aug-2026', Debits: '0', Credits: '1000', Balance: '64000', User_Login: 'marketing@kit19.com', Cr_Type: 'CR', Remarks: 'Bonus credits - referral program' },
  { Fromdate: '08-Aug-2026', Debits: '180', Credits: '0', Balance: '47860', User_Login: 'admin@kit19.com', Cr_Type: 'DR', Remarks: 'Weekend promotional blast' },
  { Fromdate: '08-Aug-2026', Debits: '45', Credits: '0', Balance: '47815', User_Login: 'sales@kit19.com', Cr_Type: 'DR', Remarks: 'Transactional SMS - order status update' },
  { Fromdate: '07-Aug-2026', Debits: '0', Credits: '5000', Balance: '69000', User_Login: 'admin@kit19.com', Cr_Type: 'CR', Remarks: 'Monthly plan top-up' },
  { Fromdate: '07-Aug-2026', Debits: '90', Credits: '0', Balance: '47725', User_Login: 'marketing@kit19.com', Cr_Type: 'DR', Remarks: 'App push campaign SMS notifications' },
  { Fromdate: '06-Aug-2026', Debits: '30', Credits: '0', Balance: '47695', User_Login: 'demo@kit19.com', Cr_Type: 'DR', Remarks: 'OTP verification SMS' },
  { Fromdate: '06-Aug-2026', Debits: '0', Credits: '1500', Balance: '70500', User_Login: 'sales@kit19.com', Cr_Type: 'CR', Remarks: 'Credit adjustment by support team' },
  { Fromdate: '05-Aug-2026', Debits: '200', Credits: '0', Balance: '47495', User_Login: 'admin@kit19.com', Cr_Type: 'DR', Remarks: 'Diwali advance campaign' },
  { Fromdate: '05-Aug-2026', Debits: '55', Credits: '0', Balance: '47440', User_Login: 'sales@kit19.com', Cr_Type: 'DR', Remarks: 'Transactional SMS - payment confirmation' },
];

const columns = [
  { key: 'Fromdate', label: 'Date', width: '18%' },
  { key: 'Debits', label: 'Debits', width: '12%' },
  { key: 'Credits', label: 'Credits', width: '12%' },
  { key: 'Balance', label: 'Balance', width: '12%' },
  { key: 'User_Login', label: 'User Login', width: '16%' },
  { key: 'Cr_Type', label: 'Trans Type', width: '12%' },
  { key: 'Remarks', label: 'Remarks', width: '18%' },
];

const inputStyle = {
  padding: '9px 14px', border: '1.5px solid #e2e8f0', borderRadius: '10px',
  fontSize: '13px', outline: 'none', background: '#f8fafc',
  transition: 'all 0.2s ease', color: '#1e293b', width: '100%',
};

const labelStyle = {
  fontSize: '13px', fontWeight: 600, color: '#374151', marginBottom: '6px', display: 'block',
};

export default function SMSTransaction() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fromDate, setFromDate] = useState('2026-08-05');
  const [toDate, setToDate] = useState('2026-08-12');
  const [userLogin, setUserLogin] = useState('');
  const [searched, setSearched] = useState(false);
  const [sortKey, setSortKey] = useState('');
  const [sortDir, setSortDir] = useState('asc');
  const [pagination, setPagination] = useState({ start: 0, length: 25, total: 0 });

  const fetchData = useCallback(() => {
    setLoading(true);
    setTimeout(() => {
      try {
        const lowerLogin = (userLogin || '').trim().toLowerCase();
        const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        const arr = staticTransactions.filter((t) => {
          const matchesLogin = !lowerLogin || (t.User_Login || '').toLowerCase().includes(lowerLogin);
          const [d, m, y] = (t.Fromdate || '').split('-');
          const iso = months.indexOf(m) >= 0 ? `${y}-${String(months.indexOf(m) + 1).padStart(2, '0')}-${d}` : '';
          const matchesDate = (!fromDate || iso >= fromDate) && (!toDate || iso <= toDate);
          return matchesLogin && matchesDate;
        });
        setData(arr);
        setPagination((prev) => ({ ...prev, total: arr.length, start: 0 }));
        setSearched(true);
      } finally {
        setLoading(false);
      }
    }, 400);
  }, [userLogin, fromDate, toDate]);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchData();
  };

  const didMount = useRef(false);
  useEffect(() => {
    if (!didMount.current) {
      didMount.current = true;
      fetchData();
    }
  }, [fetchData]);

  const handleSort = (key) => {
    if (sortKey === key) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortDir('asc');
    }
  };

  const sortedData = [...data].sort((a, b) => {
    if (!sortKey) return 0;
    const aVal = a[sortKey] ?? '';
    const bVal = b[sortKey] ?? '';
    const cmp = String(aVal).localeCompare(String(bVal), undefined, { numeric: true });
    return sortDir === 'asc' ? cmp : -cmp;
  });

  const pagedData = sortedData.slice(pagination.start, pagination.start + pagination.length);
  const start = pagination.total > 0 ? pagination.start + 1 : 0;
  const end = Math.min(pagination.start + pagination.length, pagination.total);

  const renderSortIcon = (key) => {
    if (sortKey !== key) return <span style={{ color: '#cbd5e1', marginLeft: '4px', fontSize: '11px' }}>{'↕'}</span>;
    return sortDir === 'asc'
      ? <span style={{ color: '#2a9629', marginLeft: '4px', fontSize: '11px' }}>{'↑'}</span>
      : <span style={{ color: '#2a9629', marginLeft: '4px', fontSize: '11px' }}>{'↓'}</span>;
  };

  const handleExport = () => {
    if (data.length === 0) {
      toast.warning('No data to export');
      return;
    }
    const headers = columns.map((c) => c.label).join(',');
    const rows = data.map((row) => columns.map((c) => `"${(row[c.key] ?? '').toString().replace(/"/g, '""')}"`).join(',')).join('\n');
    const csv = headers + '\n' + rows;
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'SMSTransactionReport.csv';
    a.click();
    URL.revokeObjectURL(url);
    toast.success('Exported successfully');
  };

  return (
    <div style={{ padding: '24px 28px', background: 'linear-gradient(180deg, #eef6ef 0%, #f7f8fa 220px)', minHeight: 'calc(100vh - 52px)' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px', marginBottom: '22px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ width: '44px', height: '44px', borderRadius: '13px', background: 'linear-gradient(135deg, #2a9629, #43a047)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 6px 16px rgba(42,150,41,0.3)' }}>
            <CreditCard size={22} color="#fff" />
          </div>
          <div>
            <h1 style={{ fontSize: '24px', fontWeight: 800, color: '#0f172a', margin: 0 }}>SMS Transaction</h1>
            <p style={{ fontSize: '13px', color: '#64748b', margin: '2px 0 0' }}>View credit transaction history for SMS</p>
          </div>
        </div>
        <button
          onClick={handleExport}
          style={{
            display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 20px', borderRadius: '10px',
            background: '#fff', color: '#475569', border: '1.5px solid #e2e8f0', cursor: 'pointer',
            fontSize: '14px', fontWeight: 600, transition: 'all 0.25s ease',
          }}
          onMouseEnter={(e) => { e.currentTarget.style.borderColor = '#2a9629'; e.currentTarget.style.color = '#2a9629'; }}
          onMouseLeave={(e) => { e.currentTarget.style.borderColor = '#e2e8f0'; e.currentTarget.style.color = '#475569'; }}
        >
          <Download size={16} />
          Export
        </button>
      </div>

      {/* Filter Card */}
      <div className="kit-card" style={{ padding: '20px 24px', marginBottom: '20px' }}>
        <form onSubmit={handleSearch}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', alignItems: 'end' }}>
            <div>
              <label style={labelStyle}>User Login</label>
              <input
                type="text"
                placeholder="Enter User Login"
                value={userLogin}
                onChange={(e) => setUserLogin(e.target.value)}
                style={inputStyle}
                onFocus={(e) => { e.target.style.borderColor = '#2a9629'; e.target.style.boxShadow = '0 0 0 3px rgba(42,150,41,0.12)'; }}
                onBlur={(e) => { e.target.style.borderColor = '#e2e8f0'; e.target.style.boxShadow = 'none'; }}
              />
            </div>
            <div>
              <label style={labelStyle}>From Date</label>
              <input
                type="date"
                value={fromDate}
                onChange={(e) => setFromDate(e.target.value)}
                style={inputStyle}
                onFocus={(e) => { e.target.style.borderColor = '#2a9629'; e.target.style.boxShadow = '0 0 0 3px rgba(42,150,41,0.12)'; }}
                onBlur={(e) => { e.target.style.borderColor = '#e2e8f0'; e.target.style.boxShadow = 'none'; }}
              />
            </div>
            <div>
              <label style={labelStyle}>To Date</label>
              <input
                type="date"
                value={toDate}
                onChange={(e) => setToDate(e.target.value)}
                style={inputStyle}
                onFocus={(e) => { e.target.style.borderColor = '#2a9629'; e.target.style.boxShadow = '0 0 0 3px rgba(42,150,41,0.12)'; }}
                onBlur={(e) => { e.target.style.borderColor = '#e2e8f0'; e.target.style.boxShadow = 'none'; }}
              />
            </div>
            <div>
              <button
                type="submit"
                style={{
                  display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 24px', borderRadius: '10px',
                  background: 'linear-gradient(135deg, #2a9629, #43a047)', color: '#fff', border: 'none',
                  cursor: 'pointer', fontSize: '14px', fontWeight: 600, width: '100%', justifyContent: 'center',
                  boxShadow: '0 4px 12px rgba(42,150,41,0.3)', transition: 'all 0.25s ease',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 20px rgba(42,150,41,0.4)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 12px rgba(42,150,41,0.3)'; }}
              >
                <Search size={16} />
                Search
              </button>
            </div>
          </div>
        </form>
      </div>

      {/* Table Card */}
      <div className="kit-card" style={{ overflow: 'hidden' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 20px', borderBottom: '1px solid #f1f5f9' }}>
          <span style={{ fontSize: '14px', fontWeight: 600, color: '#374151' }}>
            Credit Transaction Report
          </span>
          <span style={{ padding: '6px 14px', borderRadius: '99px', fontSize: '12px', fontWeight: 600, background: 'linear-gradient(135deg, #2a9629, #43a047)', color: '#fff' }}>
            {pagination.total > 0 ? `${start}–${end} of ${pagination.total}` : '0 entries'}
          </span>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '800px' }}>
            <thead>
              <tr>
                {columns.map((col) => (
                  <th
                    key={col.key}
                    onClick={() => handleSort(col.key)}
                    style={{
                      padding: '14px 20px', textAlign: 'left', fontSize: '11px', fontWeight: 700,
                      color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.8px',
                      background: '#f8fafc', borderBottom: '2px solid #eef2f7',
                      whiteSpace: 'nowrap', width: col.width, cursor: 'pointer', userSelect: 'none',
                    }}
                  >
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
                    Loading transactions...
                  </td>
                </tr>
              ) : !searched ? (
                <tr>
                  <td colSpan={columns.length} style={{ padding: '70px', textAlign: 'center' }}>
                    <div style={{ width: '72px', height: '72px', borderRadius: '20px', margin: '0 auto 16px', background: '#f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <CalendarDays size={34} style={{ color: '#cbd5e1' }} />
                    </div>
                    <div style={{ color: '#64748b', fontSize: '15px', fontWeight: 600 }}>Select date range and search</div>
                    <div style={{ color: '#94a3b8', fontSize: '13px', marginTop: '6px' }}>Filter by user login and date to view transactions</div>
                  </td>
                </tr>
              ) : data.length === 0 ? (
                <tr>
                  <td colSpan={columns.length} style={{ padding: '70px', textAlign: 'center' }}>
                    <div style={{ width: '72px', height: '72px', borderRadius: '20px', margin: '0 auto 16px', background: '#f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Inbox size={34} style={{ color: '#cbd5e1' }} />
                    </div>
                    <div style={{ color: '#64748b', fontSize: '15px', fontWeight: 600 }}>No transactions found</div>
                    <div style={{ color: '#94a3b8', fontSize: '13px', marginTop: '6px' }}>Try adjusting your filter criteria</div>
                  </td>
                </tr>
              ) : (
                pagedData.map((row, idx) => (
                  <tr
                    key={idx}
                    style={{ background: '#fff', transition: 'background 0.15s ease' }}
                    onMouseEnter={(e) => { e.currentTarget.style.background = '#f6fef6'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.background = '#fff'; }}
                  >
                    <td style={{ padding: '14px 20px', borderBottom: '1px solid #f1f5f9', fontSize: '13px', color: '#475569' }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
                        <CalendarDays size={14} color="#94a3b8" />
                        {row.Fromdate || '-'}
                      </span>
                    </td>
                    <td style={{ padding: '14px 20px', borderBottom: '1px solid #f1f5f9' }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', padding: '4px 10px', borderRadius: '8px', background: '#fef2f2', color: '#dc2626', fontSize: '12.5px', fontWeight: 600, border: '1px solid #fecaca' }}>
                        <TrendingDown size={13} />
                        {row.Debits || '0'}
                      </span>
                    </td>
                    <td style={{ padding: '14px 20px', borderBottom: '1px solid #f1f5f9' }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', padding: '4px 10px', borderRadius: '8px', background: '#f0fdf4', color: '#166534', fontSize: '12.5px', fontWeight: 600, border: '1px solid #bbf7d0' }}>
                        <TrendingUp size={13} />
                        {row.Credits || '0'}
                      </span>
                    </td>
                    <td style={{ padding: '14px 20px', borderBottom: '1px solid #f1f5f9' }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', padding: '4px 10px', borderRadius: '8px', background: '#f0f9ff', color: '#0369a1', fontSize: '12.5px', fontWeight: 600, border: '1px solid #bae6fd' }}>
                        <Wallet size={13} />
                        {row.Balance || '0'}
                      </span>
                    </td>
                    <td style={{ padding: '14px 20px', borderBottom: '1px solid #f1f5f9', fontSize: '13px', fontWeight: 600, color: '#0f172a' }}>
                      {row.User_Login || '-'}
                    </td>
                    <td style={{ padding: '14px 20px', borderBottom: '1px solid #f1f5f9', fontSize: '13px', color: '#475569' }}>
                      {row.Cr_Type || '-'}
                    </td>
                    <td style={{ padding: '14px 20px', borderBottom: '1px solid #f1f5f9', fontSize: '13px', color: '#64748b', maxWidth: '200px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {row.Remarks || '-'}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {!loading && data.length > 0 && (
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px', padding: '14px 20px', borderTop: '1px solid #f1f5f9', background: '#fafbfc' }}>
            <span style={{ fontSize: '13px', color: '#94a3b8' }}>
              Showing <b style={{ color: '#475569' }}>{start}–{end}</b> of <b style={{ color: '#475569' }}>{pagination.total}</b> records
            </span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <button
                onClick={() => setPagination((prev) => ({ ...prev, start: Math.max(0, prev.start - prev.length) }))}
                disabled={pagination.start === 0}
                style={{
                  padding: '7px 16px', borderRadius: '9px', cursor: pagination.start === 0 ? 'not-allowed' : 'pointer',
                  background: pagination.start === 0 ? '#f8fafc' : '#fff', color: pagination.start === 0 ? '#cbd5e1' : '#475569',
                  border: '1.5px solid #e2e8f0', fontSize: '13px', fontWeight: 600, transition: 'all 0.2s ease',
                }}
              >
                ← Prev
              </button>
              <span style={{ minWidth: '36px', height: '36px', borderRadius: '9px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, #2a9629, #43a047)', color: '#fff', fontSize: '13px', fontWeight: 700 }}>
                {Math.floor(pagination.start / pagination.length) + 1}
              </span>
              <button
                onClick={() => setPagination((prev) => ({ ...prev, start: prev.start + prev.length }))}
                disabled={end >= pagination.total}
                style={{
                  padding: '7px 16px', borderRadius: '9px', cursor: end >= pagination.total ? 'not-allowed' : 'pointer',
                  background: end >= pagination.total ? '#f8fafc' : '#fff', color: end >= pagination.total ? '#cbd5e1' : '#475569',
                  border: '1.5px solid #e2e8f0', fontSize: '13px', fontWeight: 600, transition: 'all 0.2s ease',
                }}
              >
                Next →
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
