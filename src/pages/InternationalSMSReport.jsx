import { useState, useCallback, useEffect, useRef } from 'react';
import {
  Search, Loader2, Inbox, Download, CalendarDays,
  Globe, Phone, CheckCircle, Hash
} from 'lucide-react';
import { toast } from 'react-toastify';

const staticIntlDeliveries = [
  { SrNo: '1', Mobile: '+1 2015550142', Message: 'Welcome to Kit19 global SMS! Your OTP is 45219.', SenderID: 'KIT19GL', StatusDescription: 'Delivered to handset', MessageStatus: 'DELIV', MessageDeliveredDate: '12-Aug-2026 09:12:40' },
  { SrNo: '2', Mobile: '+44 7911123456', Message: 'Your booking on Kit19 Travel is confirmed. Ref: INT-8821', SenderID: 'KIT19GL', StatusDescription: 'Delivered to handset', MessageStatus: 'DELIV', MessageDeliveredDate: '12-Aug-2026 08:45:19' },
  { SrNo: '3', Mobile: '+971 501234567', Message: 'Dear customer, your wallet recharge of AED 100 was successful.', SenderID: 'KIT19GL', StatusDescription: 'Delivered to handset', MessageStatus: 'DELIV', MessageDeliveredDate: '12-Aug-2026 07:58:03' },
  { SrNo: '4', Mobile: '+65 81234567', Message: 'Your OTP for Kit19 account recovery is 908371.', SenderID: 'KIT19GL', StatusDescription: 'Failed - network error', MessageStatus: 'FAIL', MessageDeliveredDate: '11-Aug-2026 23:20:56' },
  { SrNo: '5', Mobile: '+61 412345678', Message: 'Flash sale for international customers! Use code GLOBAL20. Kit19', SenderID: 'KIT19GL', StatusDescription: 'Delivered to handset', MessageStatus: 'DELIV', MessageDeliveredDate: '11-Aug-2026 19:33:27' },
  { SrNo: '6', Mobile: '+49 15212345678', Message: 'Ihr Kit19 Konto wurde erfolgreich verifiziert. (Your Kit19 account verified)', SenderID: 'KIT19GL', StatusDescription: 'Delivered to handset', MessageStatus: 'DELIV', MessageDeliveredDate: '11-Aug-2026 15:08:12' },
  { SrNo: '7', Mobile: '+81 9012345678', Message: 'Your international plan is active. Happy texting from Kit19!', SenderID: 'KIT19GL', StatusDescription: 'Pending - operator queue', MessageStatus: 'WAIT', MessageDeliveredDate: '11-Aug-2026 11:26:49' },
  { SrNo: '8', Mobile: '+91 9823456780', Message: 'Thank you for choosing Kit19 global services.', SenderID: 'KIT19GL', StatusDescription: 'Delivered to handset', MessageStatus: 'DELIV', MessageDeliveredDate: '10-Aug-2026 21:14:33' },
  { SrNo: '9', Mobile: '+1 6505550188', Message: 'Your Kit19 invoice INV-GL-4412 has been generated.', SenderID: 'KIT19GL', StatusDescription: 'Delivered to handset', MessageStatus: 'DELIV', MessageDeliveredDate: '10-Aug-2026 17:52:08' },
  { SrNo: '10', Mobile: '+44 7700900123', Message: 'Alert: Unusual sign-in attempt from a new device. Kit19 Security', SenderID: 'KIT19GL', StatusDescription: 'Failed - invalid number', MessageStatus: 'FAIL', MessageDeliveredDate: '10-Aug-2026 13:40:15' },
  { SrNo: '11', Mobile: '+971 552345678', Message: 'Happy Independence Day wishes from Kit19! Special discounts inside.', SenderID: 'KIT19GL', StatusDescription: 'Delivered to handset', MessageStatus: 'DELIV', MessageDeliveredDate: '09-Aug-2026 20:05:37' },
  { SrNo: '12', Mobile: '+65 91223344', Message: 'Your OTP is 662831. Valid for 5 minutes. Do not share.', SenderID: 'KIT19GL', StatusDescription: 'Delivered to handset', MessageStatus: 'DELIV', MessageDeliveredDate: '09-Aug-2026 16:21:59' },
  { SrNo: '13', Mobile: '+61 409998877', Message: 'International roaming pack activated for your number. Kit19', SenderID: 'KIT19GL', StatusDescription: 'Pending - network validation', MessageStatus: 'WAIT', MessageDeliveredDate: '09-Aug-2026 10:47:22' },
  { SrNo: '14', Mobile: '+49 15234567890', Message: 'Zahlung erhalten: 19,99 EUR. Vielen Dank! Kit19 (Payment received)', SenderID: 'KIT19GL', StatusDescription: 'Delivered to handset', MessageStatus: 'DELIV', MessageDeliveredDate: '08-Aug-2026 22:33:41' },
  { SrNo: '15', Mobile: '+81 8034567890', Message: 'Kit19 service maintenance scheduled this weekend. Thank you!', SenderID: 'KIT19GL', StatusDescription: 'Delivered to handset', MessageStatus: 'DELIV', MessageDeliveredDate: '08-Aug-2026 14:15:26' },
  { SrNo: '16', Mobile: '+91 9811223344', Message: 'Your global SMS balance is 5,000 credits. Refill at kit19.com', SenderID: 'KIT19GL', StatusDescription: 'Failed - SMS blocked by operator', MessageStatus: 'FAIL', MessageDeliveredDate: '08-Aug-2026 09:29:13' },
];

const columns = [
  { key: 'SrNo', label: 'Serial No', width: '10%' },
  { key: 'Mobile', label: 'Mobile', width: '14%' },
  { key: 'Message', label: 'Message', width: '28%' },
  { key: 'SenderID', label: 'Sender ID', width: '12%' },
  { key: 'StatusDescription', label: 'Status Description', width: '14%' },
  { key: 'MessageStatus', label: 'Status', width: '10%' },
  { key: 'MessageDeliveredDate', label: 'Deliver Date', width: '12%' },
];

const inputStyle = {
  padding: '9px 14px', border: '1.5px solid #e2e8f0', borderRadius: '10px',
  fontSize: '13px', outline: 'none', background: '#f8fafc',
  transition: 'all 0.2s ease', color: '#1e293b', width: '100%',
};

const labelStyle = {
  fontSize: '13px', fontWeight: 600, color: '#374151', marginBottom: '6px', display: 'block',
};

export default function InternationalSMSReport() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [senderId, setSenderId] = useState('');
  const [mobile, setMobile] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('');
  const [fromDate, setFromDate] = useState('2026-08-05');
  const [toDate, setToDate] = useState('2026-08-12');
  const [searched, setSearched] = useState(false);
  const [sortKey, setSortKey] = useState('');
  const [sortDir, setSortDir] = useState('asc');
  const [pagination, setPagination] = useState({ start: 0, length: 50, total: 0 });

  const fetchData = useCallback(() => {
    setLoading(true);
    setTimeout(() => {
      try {
        const lowerSender = (senderId || '').trim().toLowerCase();
        const lowerMobile = (mobile || '').trim().toLowerCase();
        const lowerMessage = (message || '').trim().toLowerCase();
        const lowerStatus = (status || '').trim().toLowerCase();
        const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        const arr = staticIntlDeliveries.filter((d) => {
          const matchesSender = !lowerSender || (d.SenderID || '').toLowerCase().includes(lowerSender);
          const matchesMobile = !lowerMobile || (d.Mobile || '').toLowerCase().includes(lowerMobile);
          const matchesMessage = !lowerMessage || (d.Message || '').toLowerCase().includes(lowerMessage);
          const matchesStatus = !lowerStatus ||
            (d.MessageStatus || '').toLowerCase().includes(lowerStatus) ||
            (d.StatusDescription || '').toLowerCase().includes(lowerStatus);
          const [datePart] = (d.MessageDeliveredDate || '').split(' ');
          const [day, mon, yr] = (datePart || '').split('-');
          const iso = months.indexOf(mon) >= 0 ? `${yr}-${String(months.indexOf(mon) + 1).padStart(2, '0')}-${day}` : '';
          const matchesDate = (!fromDate || iso >= fromDate) && (!toDate || iso <= toDate);
          return matchesSender && matchesMobile && matchesMessage && matchesStatus && matchesDate;
        });
        setData(arr);
        setPagination((prev) => ({ ...prev, total: arr.length, start: 0 }));
        setSearched(true);
      } finally {
        setLoading(false);
      }
    }, 400);
  }, [senderId, mobile, message, status, fromDate, toDate]);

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
    a.download = 'InternationalSMSReport.csv';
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
            <Globe size={22} color="#fff" />
          </div>
          <div>
            <h1 style={{ fontSize: '24px', fontWeight: 800, color: '#0f172a', margin: 0 }}>International SMS Report</h1>
            <p style={{ fontSize: '13px', color: '#64748b', margin: '2px 0 0' }}>Track international SMS delivery status</p>
          </div>
        </div>
        <button
          onClick={handleExport}
          disabled={data.length === 0}
          style={{
            display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 20px', borderRadius: '10px',
            background: '#fff', color: data.length === 0 ? '#cbd5e1' : '#475569',
            border: '1.5px solid #e2e8f0', cursor: data.length === 0 ? 'not-allowed' : 'pointer',
            fontSize: '14px', fontWeight: 600, transition: 'all 0.25s ease',
          }}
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
              <label style={labelStyle}>Sender ID</label>
              <input
                type="text"
                placeholder="Enter Sender ID"
                value={senderId}
                onChange={(e) => setSenderId(e.target.value)}
                style={inputStyle}
                onFocus={(e) => { e.target.style.borderColor = '#2a9629'; e.target.style.boxShadow = '0 0 0 3px rgba(42,150,41,0.12)'; }}
                onBlur={(e) => { e.target.style.borderColor = '#e2e8f0'; e.target.style.boxShadow = 'none'; }}
              />
            </div>
            <div>
              <label style={labelStyle}>Mobile</label>
              <input
                type="text"
                placeholder="Enter Mobile Number"
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                style={inputStyle}
                onFocus={(e) => { e.target.style.borderColor = '#2a9629'; e.target.style.boxShadow = '0 0 0 3px rgba(42,150,41,0.12)'; }}
                onBlur={(e) => { e.target.style.borderColor = '#e2e8f0'; e.target.style.boxShadow = 'none'; }}
              />
            </div>
            <div>
              <label style={labelStyle}>Message</label>
              <input
                type="text"
                placeholder="Search in message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                style={inputStyle}
                onFocus={(e) => { e.target.style.borderColor = '#2a9629'; e.target.style.boxShadow = '0 0 0 3px rgba(42,150,41,0.12)'; }}
                onBlur={(e) => { e.target.style.borderColor = '#e2e8f0'; e.target.style.boxShadow = 'none'; }}
              />
            </div>
            <div>
              <label style={labelStyle}>Delivery Status</label>
              <input
                type="text"
                placeholder="e.g. 6, 200, -108"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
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
            <div style={{ gridColumn: 'span 2' }}>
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
          <span style={{ fontSize: '14px', fontWeight: 600, color: '#374151' }}>International SMS Delivery Report</span>
          <span style={{ padding: '6px 14px', borderRadius: '99px', fontSize: '12px', fontWeight: 600, background: 'linear-gradient(135deg, #2a9629, #43a047)', color: '#fff' }}>
            {pagination.total > 0 ? `${start}–${end} of ${pagination.total}` : '0 entries'}
          </span>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '1000px' }}>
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
                    Loading international SMS report...
                  </td>
                </tr>
              ) : !searched ? (
                <tr>
                  <td colSpan={columns.length} style={{ padding: '70px', textAlign: 'center' }}>
                    <div style={{ width: '72px', height: '72px', borderRadius: '20px', margin: '0 auto 16px', background: '#f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Globe size={34} style={{ color: '#cbd5e1' }} />
                    </div>
                    <div style={{ color: '#64748b', fontSize: '15px', fontWeight: 600 }}>Select filters and search</div>
                    <div style={{ color: '#94a3b8', fontSize: '13px', marginTop: '6px' }}>Filter by sender ID, mobile, status, or date range</div>
                  </td>
                </tr>
              ) : data.length === 0 ? (
                <tr>
                  <td colSpan={columns.length} style={{ padding: '70px', textAlign: 'center' }}>
                    <div style={{ width: '72px', height: '72px', borderRadius: '20px', margin: '0 auto 16px', background: '#f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Inbox size={34} style={{ color: '#cbd5e1' }} />
                    </div>
                    <div style={{ color: '#64748b', fontSize: '15px', fontWeight: 600 }}>No records found</div>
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
                    <td style={{ padding: '14px 20px', borderBottom: '1px solid #f1f5f9' }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', padding: '4px 10px', borderRadius: '8px', background: '#f0fdf4', color: '#166534', fontSize: '12.5px', fontWeight: 600, border: '1px solid #bbf7d0' }}>
                        <Hash size={12} />
                        {row.SrNo || idx + 1}
                      </span>
                    </td>
                    <td style={{ padding: '14px 20px', borderBottom: '1px solid #f1f5f9' }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '7px', fontSize: '13px', color: '#475569' }}>
                        <Phone size={14} color="#94a3b8" />
                        {row.Mobile || '-'}
                      </span>
                    </td>
                    <td style={{ padding: '14px 20px', borderBottom: '1px solid #f1f5f9' }}>
                      <div style={{ maxWidth: '280px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', fontSize: '13px', color: '#475569' }} title={row.Message}>
                        {row.Message || '-'}
                      </div>
                    </td>
                    <td style={{ padding: '14px 20px', borderBottom: '1px solid #f1f5f9' }}>
                      <span style={{ display: 'inline-block', padding: '5px 12px', borderRadius: '8px', background: '#f0fdf4', color: '#166534', fontSize: '12.5px', fontWeight: 600, border: '1px solid #bbf7d0' }}>
                        {row.SenderID || '-'}
                      </span>
                    </td>
                    <td style={{ padding: '14px 20px', borderBottom: '1px solid #f1f5f9', fontSize: '13px', color: '#475569' }}>
                      {row.StatusDescription || '-'}
                    </td>
                    <td style={{ padding: '14px 20px', borderBottom: '1px solid #f1f5f9' }}>
                      <span style={{
                        display: 'inline-flex', alignItems: 'center', gap: '5px', padding: '4px 10px', borderRadius: '8px',
                        background: row.MessageStatus === 'DELIV' ? '#f0fdf4' : row.MessageStatus === 'FAIL' ? '#fef2f2' : '#f0f9ff',
                        color: row.MessageStatus === 'DELIV' ? '#166534' : row.MessageStatus === 'FAIL' ? '#dc2626' : '#0369a1',
                        fontSize: '12px', fontWeight: 600,
                        border: `1px solid ${row.MessageStatus === 'DELIV' ? '#bbf7d0' : row.MessageStatus === 'FAIL' ? '#fecaca' : '#bae6fd'}`,
                      }}>
                        <CheckCircle size={12} />
                        {row.MessageStatus || '-'}
                      </span>
                    </td>
                    <td style={{ padding: '14px 20px', borderBottom: '1px solid #f1f5f9' }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '7px', color: '#64748b', fontSize: '13px' }}>
                        <CalendarDays size={14} color="#94a3b8" />
                        {row.MessageDeliveredDate || '-'}
                      </span>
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
