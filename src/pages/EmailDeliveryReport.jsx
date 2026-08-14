import { useState } from 'react';
import {
  Search, Inbox, Download, Calendar, User, Filter,
  Mail, CheckCircle, XCircle, Clock
} from 'lucide-react';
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

const initialData = [
  { Id: 1, SentDateTime: '2024-03-15 10:30:00', Email_Id: 'user1@example.com', ReplyTo: 'marketing@kit19.com', Email_Subject: 'Welcome to Kit19!', Status: 'Delivered' },
  { Id: 2, SentDateTime: '2024-03-15 10:31:00', Email_Id: 'user2@example.com', ReplyTo: 'marketing@kit19.com', Email_Subject: 'Welcome to Kit19!', Status: 'Delivered' },
  { Id: 3, SentDateTime: '2024-03-15 10:32:00', Email_Id: 'user3@example.com', ReplyTo: 'marketing@kit19.com', Email_Subject: 'Welcome to Kit19!', Status: 'Failed' },
  { Id: 4, SentDateTime: '2024-03-15 11:00:00', Email_Id: 'client1@business.com', ReplyTo: 'sales@kit19.com', Email_Subject: 'Special Discount Inside!', Status: 'Delivered' },
  { Id: 5, SentDateTime: '2024-03-15 11:05:00', Email_Id: 'client2@business.com', ReplyTo: 'sales@kit19.com', Email_Subject: 'Special Discount Inside!', Status: 'Bounced' },
  { Id: 6, SentDateTime: '2024-03-14 09:15:00', Email_Id: 'contact@xyzcorp.com', ReplyTo: 'marketing@kit19.com', Email_Subject: 'Monthly Newsletter - Kit19', Status: 'Delivered' },
  { Id: 7, SentDateTime: '2024-03-14 09:16:00', Email_Id: 'info@xyzcorp.com', ReplyTo: 'marketing@kit19.com', Email_Subject: 'Monthly Newsletter - Kit19', Status: 'Pending' },
  { Id: 8, SentDateTime: '2024-03-14 14:30:00', Email_Id: 'demo@test.com', ReplyTo: 'support@kit19.com', Email_Subject: 'Your order has been confirmed', Status: 'Delivered' },
  { Id: 9, SentDateTime: '2024-03-13 16:45:00', Email_Id: 'lead@startup.io', ReplyTo: 'sales@kit19.com', Email_Subject: 'Following up on your inquiry', Status: 'Sent' },
  { Id: 10, SentDateTime: '2024-03-13 16:50:00', Email_Id: 'invalid@bademail.com', ReplyTo: 'sales@kit19.com', Email_Subject: 'Following up on your inquiry', Status: 'Failed' },
  { Id: 11, SentDateTime: '2024-03-12 08:00:00', Email_Id: 'customer@shop.com', ReplyTo: 'noreply@kit19.com', Email_Subject: 'Thank you for your purchase', Status: 'Delivered' },
  { Id: 12, SentDateTime: '2024-03-12 08:05:00', Email_Id: 'feedback@review.com', ReplyTo: 'marketing@kit19.com', Email_Subject: 'We value your feedback', Status: 'Delivered' },
];

export default function EmailDeliveryReport() {
  const [dataList] = useState(initialData);
  const [name, setName] = useState('');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [sortKey, setSortKey] = useState('');
  const [sortDir, setSortDir] = useState('asc');
  const [showFilters, setShowFilters] = useState(true);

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
    if (name && row.Email_Id !== name) return false;
    if (fromDate && row.SentDateTime.split(' ')[0] < fromDate) return false;
    if (toDate && row.SentDateTime.split(' ')[0] > toDate) return false;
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

  const getStatusStyle = (status) => {
    const key = (status || '').toLowerCase();
    const found = STATUS_MAP[key] || { color: '#666', bg: '#f3f4f6', border: '#e5e7eb', icon: Mail };
    return found;
  };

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
                  <option value="user1@example.com">user1@example.com</option>
                  <option value="user2@example.com">user2@example.com</option>
                  <option value="client1@business.com">client1@business.com</option>
                  <option value="contact@xyzcorp.com">contact@xyzcorp.com</option>
                  <option value="demo@test.com">demo@test.com</option>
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
            {sortedList.length > 0 ? `1 to ${sortedList.length} of ${sortedList.length} records` : 'No records'}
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
              {sortedList.length === 0 ? (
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
                    <tr key={row.Id} style={{
                      background: idx % 2 === 0 ? '#fff' : '#f9f9f9',
                      borderBottom: '1px solid #eee',
                    }}>
                      <td style={tdStyle}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <Calendar size={13} color="#999" />
                          {row.SentDateTime}
                        </span>
                      </td>
                      <td style={tdStyle}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <Mail size={13} color="#999" />
                          {row.Email_Id}
                        </span>
                      </td>
                      <td style={tdStyle}>{row.ReplyTo}</td>
                      <td style={tdStyle}>
                        <span style={{ fontWeight: 500 }}>{row.Email_Subject}</span>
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
                          {row.Status}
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

const tdStyle = {
  padding: '12px 16px', fontSize: '13px', color: '#333',
};
