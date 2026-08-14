import { useState } from 'react';
import {
  Search, Inbox, Download, Calendar, User, Filter,
  ArrowUpRight, ArrowDownRight, FileText
} from 'lucide-react';
import { toast } from 'react-toastify';

const columns = [
  { key: 'Fromdate', label: 'Date', width: '14%' },
  { key: 'Debits', label: 'Debits', width: '12%' },
  { key: 'Credits', label: 'Credits', width: '12%' },
  { key: 'Balance', label: 'Balance', width: '12%' },
  { key: 'User_Login', label: 'User Login', width: '15%' },
  { key: 'Cr_Type', label: 'Trans Type', width: '13%' },
  { key: 'Remarks', label: 'Remarks', width: '22%' },
];

const initialData = [
  { Id: 1, Fromdate: '2024-03-15', Debits: 50, Credits: 0, Balance: 950, User_Login: 'admin', Cr_Type: 'Debit', Remarks: 'Mail sent - Welcome Campaign' },
  { Id: 2, Fromdate: '2024-03-14', Debits: 0, Credits: 500, Balance: 1000, User_Login: 'admin', Cr_Type: 'Credit', Remarks: 'Credit added via admin panel' },
  { Id: 3, Fromdate: '2024-03-13', Debits: 100, Credits: 0, Balance: 500, User_Login: 'marketing', Cr_Type: 'Debit', Remarks: 'Bulk mail - Newsletter March' },
  { Id: 4, Fromdate: '2024-03-12', Debits: 25, Credits: 0, Balance: 600, User_Login: 'admin', Cr_Type: 'Debit', Remarks: 'Single mail - Follow up' },
  { Id: 5, Fromdate: '2024-03-11', Debits: 0, Credits: 1000, Balance: 625, User_Login: 'admin', Cr_Type: 'Credit', Remarks: 'Package renewal credits' },
  { Id: 6, Fromdate: '2024-03-10', Debits: 75, Credits: 0, Balance: 625, User_Login: 'sales', Cr_Type: 'Debit', Remarks: 'Promotional campaign - Spring Sale' },
  { Id: 7, Fromdate: '2024-03-09', Debits: 30, Credits: 0, Balance: 700, User_Login: 'admin', Cr_Type: 'Debit', Remarks: 'Transactional mails - Order updates' },
  { Id: 8, Fromdate: '2024-03-08', Debits: 0, Credits: 200, Balance: 730, User_Login: 'admin', Cr_Type: 'Credit', Remarks: 'Bonus credits' },
  { Id: 9, Fromdate: '2024-03-07', Debits: 150, Credits: 0, Balance: 530, User_Login: 'marketing', Cr_Type: 'Debit', Remarks: 'Product launch announcement' },
  { Id: 10, Fromdate: '2024-03-06', Debits: 45, Credits: 0, Balance: 680, User_Login: 'admin', Cr_Type: 'Debit', Remarks: 'Customer feedback request' },
];

export default function EmailTransaction() {
  const [dataList] = useState(initialData);
  const [userLogin, setUserLogin] = useState('');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [sortKey, setSortKey] = useState('');
  const [sortDir, setSortDir] = useState('asc');
  const [showFilters, setShowFilters] = useState(false);

  const handleSearch = () => {
    toast.info('Search applied');
  };

  const handleExport = () => {
    toast.success('Export completed');
  };

  const handleSort = (key) => {
    if (sortKey === key) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortDir('asc');
    }
  };

  const filteredList = dataList.filter((row) => {
    if (userLogin && !row.User_Login.toLowerCase().includes(userLogin.toLowerCase())) return false;
    if (fromDate && row.Fromdate < fromDate) return false;
    if (toDate && row.Fromdate > toDate) return false;
    return true;
  });

  const sortedList = [...filteredList].sort((a, b) => {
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

  return (
    <div style={{ padding: 0, minHeight: 'calc(100vh - 52px)' }}>

      {/* Page Header */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '14px 20px', borderBottom: '1px solid #e5e7eb', background: '#fff',
      }}>
        <h2 style={{ fontSize: '18px', fontWeight: 700, color: '#1a1a1a', margin: 0 }}>
          Email Transaction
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
            style={headerBtn}
          >
            <Download size={16} />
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
              <label style={labelStyle}>User Login</label>
              <div style={inputWrapper}>
                <User size={16} style={inputIcon} />
                <input
                  type="text"
                  value={userLogin}
                  onChange={(e) => setUserLogin(e.target.value)}
                  placeholder="Enter User Login"
                  style={inputField}
                />
              </div>
            </div>
            <div>
              <label style={labelStyle}>From Date</label>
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
              <label style={labelStyle}>To Date</label>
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
              <button
                onClick={handleSearch}
                style={searchBtn}
              >
                <Search size={14} />
                Search
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div style={{ padding: '20px 24px', background: '#fff', minHeight: 'calc(100vh - 105px)' }}>

        {/* Stats Row */}
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          gap: '14px', marginBottom: '20px',
        }}>
          <div style={statCard}>
            <div style={{ ...statIcon, background: 'rgba(42,150,41,0.1)' }}>
              <FileText size={20} color="#2a9629" />
            </div>
            <div>
              <div style={statValue}>{sortedList.length}</div>
              <div style={statLabel}>Total Transactions</div>
            </div>
          </div>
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
              {sortedList.length === 0 ? (
                <tr>
                  <td colSpan={columns.length} style={{ padding: '60px', textAlign: 'center', color: '#999' }}>
                    <Inbox size={36} style={{ color: '#ccc', marginBottom: '10px' }} />
                    <div style={{ fontSize: '14px', fontWeight: 500 }}>No data available</div>
                  </td>
                </tr>
              ) : (
                sortedList.map((row, idx) => (
                  <tr key={row.Id} style={{
                    background: idx % 2 === 0 ? '#fff' : '#f9f9f9',
                    borderBottom: '1px solid #eee',
                  }}>
                    <td style={tdStyle}>{row.Fromdate}</td>
                    <td style={tdStyle}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#dc2626', fontWeight: 600 }}>
                        {row.Debits > 0 && <ArrowUpRight size={14} />}
                        {row.Debits || '0'}
                      </span>
                    </td>
                    <td style={tdStyle}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#16a34a', fontWeight: 600 }}>
                        {row.Credits > 0 && <ArrowDownRight size={14} />}
                        {row.Credits || '0'}
                      </span>
                    </td>
                    <td style={tdStyle}>
                      <span style={{
                        display: 'inline-block', padding: '3px 10px', borderRadius: '6px',
                        background: '#f0fdf4', color: '#166534', fontSize: '13px', fontWeight: 600,
                        border: '1px solid #bbf7d0',
                      }}>
                        {row.Balance || '0'}
                      </span>
                    </td>
                    <td style={tdStyle}>{row.User_Login}</td>
                    <td style={tdStyle}>
                      <span style={{
                        display: 'inline-block', padding: '3px 10px', borderRadius: '6px',
                        background: row.Cr_Type === 'Debit' ? '#fef2f2' : '#f0f9ff',
                        color: row.Cr_Type === 'Debit' ? '#dc2626' : '#0369a1',
                        fontSize: '12px', fontWeight: 600,
                      }}>
                        {row.Cr_Type}
                      </span>
                    </td>
                    <td style={tdStyle}>{row.Remarks}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {sortedList.length > 0 && (
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            flexWrap: 'wrap', gap: '12px', padding: '14px 0',
            borderTop: '1px solid #e5e7eb', marginTop: '10px',
          }}>
            <span style={{ fontSize: '13px', color: '#999' }}>
              Showing <b style={{ color: '#555' }}>1</b>–<b style={{ color: '#555' }}>{sortedList.length}</b> of{' '}
              <b style={{ color: '#555' }}>{sortedList.length}</b> records
            </span>
          </div>
        )}
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-4px); }
          to { opacity: 1; transform: translateY(0); }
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

const statCard = {
  display: 'flex', alignItems: 'center', gap: '12px',
  padding: '14px 16px', borderRadius: '8px',
  background: '#fff', border: '1px solid #e5e7eb',
};

const statIcon = {
  width: '40px', height: '40px', borderRadius: '10px',
  display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
};

const statValue = {
  fontSize: '20px', fontWeight: 700, color: '#1a1a1a', lineHeight: 1.2,
};

const statLabel = {
  fontSize: '12px', color: '#888', marginTop: '2px',
};

const tdStyle = {
  padding: '12px 16px', fontSize: '13px', color: '#333',
};
