import { useState } from 'react';
import { Search, Download, ChevronDown, ChevronRight } from 'lucide-react';
import { toast } from 'react-toastify';

const staticTransactions = [
  { Fromdate: '14-Aug-2026 09:18:32', Debits: '0.2100', Credits: '0.0000', Balance: '125554.5400', User_Login: 'kmukesh343', Cr_Type: 'Whatsapp', Remarks: 'Balance has been deducted for the WhatsApp API/Service associated with mobile number +919810200205, using template category "UTILITY" and template name "dayproductivity", on 14-Aug-2026 09:18:32' },
  { Fromdate: '14-Aug-2026 09:18:32', Debits: '0.2100', Credits: '0.0000', Balance: '125554.7500', User_Login: 'kmukesh343', Cr_Type: 'Whatsapp', Remarks: 'Balance has been deducted for the WhatsApp API/Service associated with mobile number +919667992975, using template category "UTILITY" and template name "dayproductivity", on 14-Aug-2026 09:18:32' },
  { Fromdate: '14-Aug-2026 09:15:10', Debits: '0.2100', Credits: '0.0000', Balance: '125554.9600', User_Login: 'kmukesh343', Cr_Type: 'Whatsapp', Remarks: 'Balance has been deducted for the WhatsApp API/Service associated with mobile number +919810200205, using template category "UTILITY" and template name "dayproductivity", on 14-Aug-2026 09:15:10' },
  { Fromdate: '14-Aug-2026 09:10:05', Debits: '0.2100', Credits: '0.0000', Balance: '125555.1700', User_Login: 'kmukesh343', Cr_Type: 'Whatsapp', Remarks: 'Balance has been deducted for the WhatsApp API/Service associated with mobile number +919667992975, using template category "UTILITY" and template name "dayproductivity", on 14-Aug-2026 09:10:05' },
  { Fromdate: '13-Aug-2026 18:42:00', Debits: '0.2100', Credits: '0.0000', Balance: '125555.3800', User_Login: 'kmukesh343', Cr_Type: 'Whatsapp', Remarks: 'Balance has been deducted for the WhatsApp API/Service associated with mobile number +919810200205, using template category "UTILITY" and template name "dayproductivity", on 13-Aug-2026 18:42:00' },
  { Fromdate: '13-Aug-2026 18:38:22', Debits: '0.2100', Credits: '0.0000', Balance: '125555.5900', User_Login: 'kmukesh343', Cr_Type: 'Whatsapp', Remarks: 'Balance has been deducted for the WhatsApp API/Service associated with mobile number +919667992975, using template category "UTILITY" and template name "dayproductivity", on 13-Aug-2026 18:38:22' },
  { Fromdate: '13-Aug-2026 14:20:11', Debits: '1.2600', Credits: '0.0000', Balance: '125555.8000', User_Login: 'marketing', Cr_Type: 'Voice', Remarks: 'Balance has been deducted for 6 voice calls campaign "Independence Day Offer" on 13-Aug-2026 14:20:11' },
  { Fromdate: '13-Aug-2026 11:05:00', Debits: '0.0000', Credits: '509.0000', Balance: '125557.0600', User_Login: 'admin', Cr_Type: 'Mail', Remarks: 'Credit has been added for mail campaign "Rakhi Offer" on 13-Aug-2026 11:05:00' },
  { Fromdate: '12-Aug-2026 16:30:45', Debits: '0.8400', Credits: '0.0000', Balance: '125557.0600', User_Login: 'kmukesh343', Cr_Type: 'Voice', Remarks: 'Balance has been deducted for 4 voice calls campaign "Festival Advance Booking" on 12-Aug-2026 16:30:45' },
  { Fromdate: '12-Aug-2026 10:12:33', Debits: '0.2100', Credits: '0.0000', Balance: '125557.9000', User_Login: 'kmukesh343', Cr_Type: 'Whatsapp', Remarks: 'Balance has been deducted for the WhatsApp API/Service associated with mobile number +919810200205, using template category "UTILITY" and template name "dayproductivity", on 12-Aug-2026 10:12:33' },
  { Fromdate: '11-Aug-2026 15:45:00', Debits: '0.0000', Credits: '1000.0000', Balance: '125558.1100', User_Login: 'admin', Cr_Type: 'Purchase', Remarks: 'Credit has been added for SMS pack purchase - 100,000 credits on 11-Aug-2026 15:45:00' },
  { Fromdate: '11-Aug-2026 09:20:18', Debits: '0.4200', Credits: '0.0000', Balance: '125558.1100', User_Login: 'marketing', Cr_Type: 'Voice', Remarks: 'Balance has been deducted for 2 voice calls campaign "Weekend Promotion Blast" on 11-Aug-2026 09:20:18' },
  { Fromdate: '10-Aug-2026 17:55:00', Debits: '0.2100', Credits: '0.0000', Balance: '125558.5300', User_Login: 'kmukesh343', Cr_Type: 'Whatsapp', Remarks: 'Balance has been deducted for the WhatsApp API/Service associated with mobile number +919667992975, using template category "UTILITY" and template name "dayproductivity", on 10-Aug-2026 17:55:00' },
  { Fromdate: '10-Aug-2026 12:41:00', Debits: '0.6300', Credits: '0.0000', Balance: '125558.7400', User_Login: 'kmukesh343', Cr_Type: 'Voice', Remarks: 'Balance has been deducted for 3 voice calls campaign "Payment Reminder IVR" on 10-Aug-2026 12:41:00' },
  { Fromdate: '09-Aug-2026 19:22:00', Debits: '0.2100', Credits: '0.0000', Balance: '125559.3700', User_Login: 'kmukesh343', Cr_Type: 'Whatsapp', Remarks: 'Balance has been deducted for the WhatsApp API/Service associated with mobile number +919810200205, using template category "UTILITY" and template name "dayproductivity", on 09-Aug-2026 19:22:00' },
  { Fromdate: '09-Aug-2026 10:15:00', Debits: '40.0000', Credits: '0.0000', Balance: '125559.5800', User_Login: 'admin', Cr_Type: 'PhoneNo', Remarks: 'Phone number charges deducted for dedicated number renewal on 09-Aug-2026 10:15:00' },
  { Fromdate: '08-Aug-2026 16:48:00', Debits: '0.2100', Credits: '0.0000', Balance: '125599.5800', User_Login: 'kmukesh343', Cr_Type: 'Whatsapp', Remarks: 'Balance has been deducted for the WhatsApp API/Service associated with mobile number +919667992975, using template category "UTILITY" and template name "dayproductivity", on 08-Aug-2026 16:48:00' },
  { Fromdate: '08-Aug-2026 13:37:00', Debits: '0.2100', Credits: '0.0000', Balance: '125599.7900', User_Login: 'kmukesh343', Cr_Type: 'Whatsapp', Remarks: 'Balance has been deducted for the WhatsApp API/Service associated with mobile number +919810200205, using template category "UTILITY" and template name "dayproductivity", on 08-Aug-2026 13:37:00' },
  { Fromdate: '07-Aug-2026 20:03:00', Debits: '0.2100', Credits: '0.0000', Balance: '125600.0000', User_Login: 'kmukesh343', Cr_Type: 'Whatsapp', Remarks: 'Balance has been deducted for the WhatsApp API/Service associated with mobile number +919667992975, using template category "UTILITY" and template name "dayproductivity", on 07-Aug-2026 20:03:00' },
];

const summaryData = [
  { label: 'SMS', value: 0, bg: 'linear-gradient(135deg, #e0f2fe 0%, #bae6fd 100%)', numColor: '#ea580c', iconBg: '#e0f2fe' },
  { label: 'Mail', value: 509, bg: 'linear-gradient(135deg, #dcfce7 0%, #bbf7d0 100%)', numColor: '#16a34a', iconBg: '#dcfce7' },
  { label: 'Voice', value: 10982, bg: 'linear-gradient(135deg, #fef9c3 0%, #fef08a 100%)', numColor: '#ea580c', iconBg: '#fef9c3' },
  { label: 'Telephony', value: 0, bg: 'linear-gradient(135deg, #fce7f3 0%, #fbcfe8 100%)', numColor: '#16a34a', iconBg: '#fce7f3' },
  { label: 'Landing', value: 0, bg: 'linear-gradient(135deg, #dcfce7 0%, #bbf7d0 100%)', numColor: '#16a34a', iconBg: '#dcfce7' },
  { label: 'Webform', value: 0, bg: 'linear-gradient(135deg, #fef9c3 0%, #fef08a 100%)', numColor: '#ca8a04', iconBg: '#fef9c3' },
  { label: 'User', value: 0, bg: 'linear-gradient(135deg, #f3e8ff 0%, #e9d5ff 100%)', numColor: '#7c3aed', iconBg: '#f3e8ff' },
  { label: 'PhoneNo', value: 1, bg: 'linear-gradient(135deg, #ffedd5 0%, #fed7aa 100%)', numColor: '#ea580c', iconBg: '#ffedd5' },
  { label: 'Adword', value: 0, bg: 'linear-gradient(135deg, #e0f2fe 0%, #bae6fd 100%)', numColor: '#2563eb', iconBg: '#e0f2fe' },
  { label: 'Facebook', value: 0, bg: 'linear-gradient(135deg, #f3e8ff 0%, #e9d5ff 100%)', numColor: '#7c3aed', iconBg: '#f3e8ff' },
  { label: 'Whatsapp', value: 49763, bg: 'linear-gradient(135deg, #d1fae5 0%, #a7f3d0 100%)', numColor: '#059669', iconBg: '#d1fae5' },
  { label: 'AI Tool', value: 0, bg: 'linear-gradient(135deg, #cffafe 0%, #a5f3fc 100%)', numColor: '#0891b2', iconBg: '#cffafe' },
  { label: 'Chatbot', value: 0, bg: 'linear-gradient(135deg, #f1f5f9 0%, #e2e8f0 100%)', numColor: '#64748b', iconBg: '#f1f5f9' },
  { label: 'WA Rental', value: 0, bg: 'linear-gradient(135deg, #fef9c3 0%, #fef08a 100%)', numColor: '#ca8a04', iconBg: '#fef9c3' },
  { label: 'Purchase', value: 40, bg: 'linear-gradient(135deg, #fce7f3 0%, #fbcfe8 100%)', numColor: '#db2777', iconBg: '#fce7f3' },
  { label: 'Unknown', value: 0, bg: 'linear-gradient(135deg, #f3e8ff 0%, #e9d5ff 100%)', numColor: '#7c3aed', iconBg: '#f3e8ff' },
];

const PAGE_SIZE = 10;

export default function VoiceTransaction() {
  const [fromDate, setFromDate] = useState('2023-01-01');
  const [toDate, setToDate] = useState('2026-08-14');
  const [creditType, setCreditType] = useState('');
  const [summaryOpen, setSummaryOpen] = useState(true);
  const [detailOpen, setDetailOpen] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(staticTransactions.length / PAGE_SIZE);
  const pagedData = staticTransactions.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  const handleSearch = (e) => {
    e.preventDefault();
    setCurrentPage(1);
    toast.success('Search applied');
  };

  const handleExport = () => {
    const headers = 'Date,Debits,Credits,Balance,User Login,Trans Type,Remarks';
    const rows = staticTransactions.map((r) =>
      `"${r.Fromdate}","${r.Debits}","${r.Credits}","${r.Balance}","${r.User_Login}","${r.Cr_Type}","${r.Remarks.replace(/"/g, '""')}"`
    ).join('\n');
    const blob = new Blob([headers + '\n' + rows], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'VoiceTransactionReport.csv';
    a.click();
    URL.revokeObjectURL(url);
    toast.success('Exported successfully');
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
            <span style={{ fontSize: '20px' }}>&#128176;</span>
          </div>
          <h1 style={{ fontSize: '20px', fontWeight: 700, color: '#fff', margin: 0, letterSpacing: '-0.3px' }}>
            Wallet Transactions
          </h1>
        </div>
        <button
          onClick={handleExport}
          title="Export"
          style={{
            width: '38px', height: '38px', borderRadius: '10px',
            border: '1.5px solid rgba(255,255,255,0.3)', background: 'rgba(255,255,255,0.15)',
            cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#fff', transition: 'all 0.2s ease', backdropFilter: 'blur(4px)',
          }}
          onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.3)'; e.currentTarget.style.transform = 'scale(1.05)'; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.15)'; e.currentTarget.style.transform = 'scale(1)'; }}
        >
          <Download size={17} />
        </button>
      </div>

      {/* Filter Bar */}
      <div style={{
        padding: '16px 20px', marginBottom: '20px', borderRadius: '12px',
        background: '#fff', boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
        border: '1px solid #e8f5e9',
      }}>
        <form onSubmit={handleSearch}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
            <input
              type="date"
              value={fromDate}
              onChange={(e) => setFromDate(e.target.value)}
              style={{
                padding: '10px 14px', border: '1.5px solid #e2e8f0', borderRadius: '10px',
                fontSize: '13px', outline: 'none', color: '#374151', background: '#f8fafc',
                flex: '1 1 150px', transition: 'all 0.2s ease',
              }}
              onFocus={(e) => { e.target.style.borderColor = '#2a9629'; e.target.style.boxShadow = '0 0 0 3px rgba(42,150,41,0.1)'; }}
              onBlur={(e) => { e.target.style.borderColor = '#e2e8f0'; e.target.style.boxShadow = 'none'; }}
            />
            <input
              type="date"
              value={toDate}
              onChange={(e) => setToDate(e.target.value)}
              style={{
                padding: '10px 14px', border: '1.5px solid #e2e8f0', borderRadius: '10px',
                fontSize: '13px', outline: 'none', color: '#374151', background: '#f8fafc',
                flex: '1 1 150px', transition: 'all 0.2s ease',
              }}
              onFocus={(e) => { e.target.style.borderColor = '#2a9629'; e.target.style.boxShadow = '0 0 0 3px rgba(42,150,41,0.1)'; }}
              onBlur={(e) => { e.target.style.borderColor = '#e2e8f0'; e.target.style.boxShadow = 'none'; }}
            />
            <select
              value={creditType}
              onChange={(e) => setCreditType(e.target.value)}
              style={{
                padding: '10px 14px', border: '1.5px solid #e2e8f0', borderRadius: '10px',
                fontSize: '13px', outline: 'none', color: '#374151', background: '#f8fafc',
                flex: '1 1 180px', appearance: 'auto', transition: 'all 0.2s ease',
              }}
              onFocus={(e) => { e.target.style.borderColor = '#2a9629'; e.target.style.boxShadow = '0 0 0 3px rgba(42,150,41,0.1)'; }}
              onBlur={(e) => { e.target.style.borderColor = '#e2e8f0'; e.target.style.boxShadow = 'none'; }}
            >
              <option value="">Select Credit Type</option>
              <option value="Whatsapp">Whatsapp</option>
              <option value="Voice">Voice</option>
              <option value="Mail">Mail</option>
              <option value="SMS">SMS</option>
              <option value="PhoneNo">PhoneNo</option>
              <option value="Purchase">Purchase</option>
            </select>
            <button
              type="submit"
              style={{
                padding: '10px 28px', borderRadius: '10px',
                background: 'linear-gradient(135deg, #2a9629, #43a047)', color: '#fff',
                border: 'none', cursor: 'pointer', fontSize: '13px', fontWeight: 600,
                whiteSpace: 'nowrap', boxShadow: '0 2px 8px rgba(42,150,41,0.25)',
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-1px)'; e.currentTarget.style.boxShadow = '0 4px 12px rgba(42,150,41,0.35)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 2px 8px rgba(42,150,41,0.25)'; }}
            >
              <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Search size={15} />
                Search
              </span>
            </button>
          </div>
        </form>
      </div>

      {/* Summary Accordion */}
      <div style={{
        marginBottom: '20px', borderRadius: '12px', overflow: 'hidden',
        boxShadow: '0 1px 4px rgba(0,0,0,0.06)', border: '1px solid #e8f5e9',
      }}>
        <div
          onClick={() => setSummaryOpen(!summaryOpen)}
          style={{
            display: 'flex', alignItems: 'center', gap: '12px',
            padding: '0', cursor: 'pointer', userSelect: 'none',
            background: 'linear-gradient(135deg, #2a9629 0%, #1b7f4d 100%)',
            borderRadius: summaryOpen ? '12px 12px 0 0' : '12px',
            transition: 'border-radius 0.3s ease',
          }}
        >
          <div style={{ padding: '14px 16px', display: 'flex', alignItems: 'center' }}>
            <div style={{
              width: '30px', height: '30px', borderRadius: '8px',
              background: 'rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              {summaryOpen ? <ChevronDown size={17} color="#fff" /> : <ChevronRight size={17} color="#fff" />}
            </div>
          </div>
          <span style={{ fontSize: '15px', fontWeight: 700, color: '#fff', flex: 1, letterSpacing: '0.2px' }}>
            Summary
          </span>
        </div>
        {summaryOpen && (
          <div style={{ padding: '20px', background: '#fff' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(8, 1fr)', gap: '12px' }}>
              {summaryData.map((item) => (
                <div
                  key={item.label}
                  style={{
                    padding: '18px 12px', borderRadius: '12px',
                    background: item.bg, textAlign: 'center',
                    transition: 'all 0.25s ease', cursor: 'default',
                    boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
                    border: '1px solid rgba(255,255,255,0.5)',
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 8px 20px rgba(0,0,0,0.08)'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.04)'; }}
                >
                  <div style={{
                    fontSize: '22px', fontWeight: 800, color: item.numColor, lineHeight: 1.2,
                    marginBottom: '4px', letterSpacing: '-0.5px',
                  }}>
                    {item.value.toLocaleString()}
                  </div>
                  <div style={{ fontSize: '11px', fontWeight: 600, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.3px' }}>
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Detail Accordion */}
      <div style={{
        borderRadius: '12px', overflow: 'hidden',
        boxShadow: '0 1px 4px rgba(0,0,0,0.06)', border: '1px solid #e8f5e9',
      }}>
        <div
          onClick={() => setDetailOpen(!detailOpen)}
          style={{
            display: 'flex', alignItems: 'center', gap: '12px',
            padding: '0', cursor: 'pointer', userSelect: 'none',
            background: 'linear-gradient(135deg, #2a9629 0%, #1b7f4d 100%)',
            borderRadius: detailOpen ? '12px 12px 0 0' : '12px',
            transition: 'border-radius 0.3s ease',
          }}
        >
          <div style={{ padding: '14px 16px', display: 'flex', alignItems: 'center' }}>
            <div style={{
              width: '30px', height: '30px', borderRadius: '8px',
              background: 'rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              {detailOpen ? <ChevronDown size={17} color="#fff" /> : <ChevronRight size={17} color="#fff" />}
            </div>
          </div>
          <span style={{ fontSize: '15px', fontWeight: 700, color: '#fff', flex: 1, letterSpacing: '0.2px' }}>
            Detail
          </span>
        </div>
        {detailOpen && (
          <div style={{ background: '#fff' }}>
            {/* Pagination */}
            <div style={{ padding: '16px 20px', display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap', borderBottom: '1px solid #f1f5f9' }}>
              {renderPageNumbers()}
            </div>

            {/* Table */}
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '1000px' }}>
                <thead>
                  <tr>
                    {[
                      { label: 'Date', width: '16%' },
                      { label: 'Debits', width: '10%' },
                      { label: 'Credits', width: '10%' },
                      { label: 'Balance', width: '12%' },
                      { label: 'User Login', width: '14%' },
                      { label: 'Trans Type', width: '10%' },
                      { label: 'Remarks', width: '28%' },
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
                  {pagedData.map((row, idx) => (
                    <tr
                      key={idx}
                      style={{
                        background: idx % 2 === 0 ? '#fff' : '#fafffe',
                        transition: 'background 0.15s ease',
                      }}
                      onMouseEnter={(e) => { e.currentTarget.style.background = '#f0fdf4'; }}
                      onMouseLeave={(e) => { e.currentTarget.style.background = idx % 2 === 0 ? '#fff' : '#fafffe'; }}
                    >
                      <td style={{ padding: '14px 16px', borderBottom: '1px solid #f1f5f9', fontSize: '13px', color: '#374151', whiteSpace: 'nowrap' }}>
                        {row.Fromdate}
                      </td>
                      <td style={{ padding: '14px 16px', borderBottom: '1px solid #f1f5f9', fontSize: '13px', color: '#374151', fontVariantNumeric: 'tabular-nums' }}>
                        {row.Debits}
                      </td>
                      <td style={{ padding: '14px 16px', borderBottom: '1px solid #f1f5f9', fontSize: '13px', color: '#374151', fontVariantNumeric: 'tabular-nums' }}>
                        {row.Credits}
                      </td>
                      <td style={{ padding: '14px 16px', borderBottom: '1px solid #f1f5f9', fontSize: '13px', color: '#374151', fontWeight: 500, fontVariantNumeric: 'tabular-nums' }}>
                        {row.Balance}
                      </td>
                      <td style={{ padding: '14px 16px', borderBottom: '1px solid #f1f5f9', fontSize: '13px', color: '#374151', fontWeight: 500 }}>
                        {row.User_Login}
                      </td>
                      <td style={{ padding: '14px 16px', borderBottom: '1px solid #f1f5f9', fontSize: '13px', color: '#374151' }}>
                        {row.Cr_Type}
                      </td>
                      <td style={{ padding: '14px 16px', borderBottom: '1px solid #f1f5f9', fontSize: '13px', color: '#64748b', lineHeight: 1.5, maxWidth: '400px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {row.Remarks}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
