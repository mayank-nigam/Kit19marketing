import { useState } from 'react';
import {
  Search, Download, FileText, CheckCircle2, XCircle, BarChart3
} from 'lucide-react';
import { toast } from 'react-toastify';

const voiceDeliveryData = [
  { Mobile: '919876543210', AppName: 'Independence Day Offer - Welcome to KIT19. Your order has been shipped successfully and will arrive within 3-5 business days.', Status: 'Delivered', SubmitDate: '29-Jul-2026 10:24:00' },
  { Mobile: '919876543211', AppName: 'Payment Reminder - Your subscription is expiring soon. Please renew to continue enjoying our services without interruption.', Status: 'Not Sent', SubmitDate: '29-Jul-2026 09:45:00' },
  { Mobile: '919876543212', AppName: 'Rakhi Special - Exclusive Rakhi offer! Flat 30% off on all products. Use code RAKHI30 at checkout. Valid till 12th Aug.', Status: 'Delivered', SubmitDate: '28-Jul-2026 18:10:00' },
  { Mobile: '919876543213', AppName: 'Thank You - Thank you for contacting customer support. Your query has been logged and our team will respond within 24 hours.', Status: 'Delivered', SubmitDate: '28-Jul-2026 15:32:00' },
  { Mobile: '919876543215', AppName: 'Appointment Confirmation - Your appointment is confirmed for tomorrow at 10 AM. Please arrive 10 minutes early with valid ID.', Status: 'Delivered', SubmitDate: '28-Jul-2026 11:28:00' },
  { Mobile: '919876543216', AppName: 'Order Update - Your order #ORD-7892 has been dispatched via BlueDart. Tracking number: BD1234567890.', Status: 'Delivered', SubmitDate: '28-Jul-2026 09:15:00' },
  { Mobile: '919876543217', AppName: 'Webinar Invite - You are invited to our exclusive webinar on CRM Automation Strategies. Date: 30-Jul-2026 at 3 PM IST.', Status: 'Not Sent', SubmitDate: '27-Jul-2026 17:42:00' },
  { Mobile: '919876543218', AppName: 'Feedback Request - We value your feedback! Please take our 2-minute survey and help us improve our services.', Status: 'Delivered', SubmitDate: '27-Jul-2026 14:20:00' },
  { Mobile: '919876543219', AppName: 'Renewal Notice - Your Kit19 CRM license expires on 05-Aug-2026. Renew now to get 10% early bird discount.', Status: 'Delivered', SubmitDate: '27-Jul-2026 11:08:00' },
  { Mobile: '919876543220', AppName: 'Welcome Message - Welcome to Kit19 CRM family! Your account is now active. Login at app.kit19.com to get started.', Status: 'Delivered', SubmitDate: '26-Jul-2026 16:55:00' },
  { Mobile: '919876543221', AppName: 'Invoice Reminder - Outstanding invoice #INV-2026-089 for Rs. 15,000 is due on 01-Aug-2026. Pay now to avoid late fees.', Status: 'Not Sent', SubmitDate: '26-Jul-2026 13:30:00' },
  { Mobile: '919876543222', AppName: 'Festival Offer - Monsoon Mega Sale! Up to 50% off on all annual plans. Limited time offer. Visit kit19.com/monsoon.', Status: 'Delivered', SubmitDate: '26-Jul-2026 10:12:00' },
  { Mobile: '919876543223', AppName: 'Account Security - A new login detected from Chrome on Windows. If this was not you, please change your password immediately.', Status: 'Delivered', SubmitDate: '25-Jul-2026 18:45:00' },
  { Mobile: '919876543224', AppName: 'Team Meeting - Reminder: Team standup meeting scheduled for tomorrow at 9:30 AM in Conference Room A.', Status: 'Delivered', SubmitDate: '25-Jul-2026 15:20:00' },
  { Mobile: '919876543225', AppName: 'Support Ticket - Your support ticket #TKT-4567 has been resolved. If the issue persists, please reply to this message.', Status: 'Not Sent', SubmitDate: '25-Jul-2026 12:05:00' },
  { Mobile: '919876543226', AppName: 'Product Launch - Introducing Kit19 AI Assistant! Automate your follow-ups with smart AI-powered voice campaigns.', Status: 'Delivered', SubmitDate: '24-Jul-2026 17:30:00' },
  { Mobile: '919876543227', AppName: 'Compliance Notice - As per TRAI regulations, your DND registration has been updated. You may receive promotional messages.', Status: 'Delivered', SubmitDate: '24-Jul-2026 14:15:00' },
  { Mobile: '919876543228', AppName: 'Holiday Greetings - Wishing you a Happy Independence Day! Our office will remain closed on 15th Aug 2026.', Status: 'Delivered', SubmitDate: '24-Jul-2026 10:48:00' },
  { Mobile: '919876543229', AppName: 'Demo Followup - Thank you for attending the Kit19 CRM demo. Our team will contact you within 2 business days.', Status: 'Delivered', SubmitDate: '23-Jul-2026 16:22:00' },
  { Mobile: '919876543230', AppName: 'Subscription Upgrade - Congratulations! You have been upgraded to Kit19 Premium. Enjoy unlimited contacts and advanced features.', Status: 'Delivered', SubmitDate: '23-Jul-2026 13:10:00' },
];

const PAGE_SIZE = 10;

export default function VoiceDeliveryReponly() {
  const [senderId, setSenderId] = useState('');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [showFilter, setShowFilter] = useState(false);

  const filteredData = voiceDeliveryData.filter((t) => {
    const matchSender = !senderId || senderId === '#ALL#' || t.AppName.toLowerCase().includes(senderId.toLowerCase());
    return matchSender;
  });

  const totalPages = Math.ceil(filteredData.length / PAGE_SIZE);
  const pagedData = filteredData.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  const deliveredCount = filteredData.filter((r) => r.Status === 'Delivered').length;
  const notSentCount = filteredData.filter((r) => r.Status === 'Not Sent').length;

  const handleSearch = (e) => {
    e.preventDefault();
    setCurrentPage(1);
    toast.success('Search applied');
  };

  const handleExport = () => {
    const headers = 'Mobile,App Name,Status,Submit Date';
    const rows = filteredData.map((r) =>
      `"${r.Mobile}","${(r.AppName || '').replace(/"/g, '""')}","${r.Status}","${r.SubmitDate}"`
    ).join('\n');
    const blob = new Blob([headers + '\n' + rows], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'VoiceDeliveryReportOnly.csv';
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

  const statusBadge = (status) => {
    const colors = {
      'Delivered': { bg: '#dcfce7', color: '#15803d', border: '#bbf7d0' },
      'Not Sent': { bg: '#fef2f2', color: '#dc2626', border: '#fecaca' },
      'Pending': { bg: '#fffbeb', color: '#d97706', border: '#fde68a' },
    };
    const c = colors[status] || colors['Pending'];
    return (
      <span style={{
        display: 'inline-flex', alignItems: 'center', gap: '5px',
        padding: '4px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: 600,
        background: c.bg, color: c.color, border: `1px solid ${c.border}`,
      }}>
        {status === 'Delivered' ? <CheckCircle2 size={13} /> : <XCircle size={13} />}
        {status}
      </span>
    );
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
            <BarChart3 size={22} color="#fff" />
          </div>
          <h1 style={{ fontSize: '20px', fontWeight: 700, color: '#fff', margin: 0, letterSpacing: '-0.3px' }}>
            Delivery Reports
          </h1>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <button
            onClick={() => setShowFilter(!showFilter)}
            title="Filter"
            style={{
              width: '38px', height: '38px', borderRadius: '10px',
              border: showFilter ? '1.5px solid rgba(255,255,255,0.8)' : '1.5px solid rgba(255,255,255,0.3)',
              background: showFilter ? 'rgba(255,255,255,0.35)' : 'rgba(255,255,255,0.15)',
              cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: '#fff', transition: 'all 0.2s ease', backdropFilter: 'blur(4px)',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.35)'; e.currentTarget.style.transform = 'scale(1.05)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = showFilter ? 'rgba(255,255,255,0.35)' : 'rgba(255,255,255,0.15)'; e.currentTarget.style.transform = 'scale(1)'; }}
          >
            <Search size={17} />
          </button>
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
      </div>

      {/* Main Panel */}
      <div style={{
        borderRadius: '12px', overflow: 'hidden',
        boxShadow: '0 1px 4px rgba(0,0,0,0.06)', border: '1px solid #e8f5e9',
        background: '#fff',
      }}>

        {/* Filter Section */}
        {showFilter && (
        <div style={{ padding: '16px 20px', borderBottom: '1px solid #f1f5f9', background: '#fafffe' }}>
          <form onSubmit={handleSearch}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
              <select
                value={senderId}
                onChange={(e) => setSenderId(e.target.value)}
                style={{
                  flex: '1 1 200px', padding: '10px 14px', border: '1.5px solid #e2e8f0',
                  borderRadius: '10px', fontSize: '13px', outline: 'none', color: '#374151',
                  background: '#f8fafc', minWidth: '180px', transition: 'all 0.2s ease',
                }}
                onFocus={(e) => { e.target.style.borderColor = '#2a9629'; e.target.style.boxShadow = '0 0 0 3px rgba(42,150,41,0.1)'; }}
                onBlur={(e) => { e.target.style.borderColor = '#e2e8f0'; e.target.style.boxShadow = 'none'; }}
              >
                <option value="#ALL#">#ALL#</option>
                <option value="KITAPP">KITAPP</option>
                <option value="KIT19">KIT19</option>
                <option value="VBC001">VBC001</option>
              </select>
              <input
                type="text"
                placeholder="From Date"
                value={fromDate}
                onChange={(e) => setFromDate(e.target.value)}
                style={{
                  flex: '1 1 140px', padding: '10px 14px', border: '1.5px solid #e2e8f0',
                  borderRadius: '10px', fontSize: '13px', outline: 'none', color: '#374151',
                  background: '#f8fafc', minWidth: '130px', transition: 'all 0.2s ease',
                }}
                onFocus={(e) => { e.target.style.borderColor = '#2a9629'; e.target.style.boxShadow = '0 0 0 3px rgba(42,150,41,0.1)'; }}
                onBlur={(e) => { e.target.style.borderColor = '#e2e8f0'; e.target.style.boxShadow = 'none'; }}
              />
              <input
                type="text"
                placeholder="To Date"
                value={toDate}
                onChange={(e) => setToDate(e.target.value)}
                style={{
                  flex: '1 1 140px', padding: '10px 14px', border: '1.5px solid #e2e8f0',
                  borderRadius: '10px', fontSize: '13px', outline: 'none', color: '#374151',
                  background: '#f8fafc', minWidth: '130px', transition: 'all 0.2s ease',
                }}
                onFocus={(e) => { e.target.style.borderColor = '#2a9629'; e.target.style.boxShadow = '0 0 0 3px rgba(42,150,41,0.1)'; }}
                onBlur={(e) => { e.target.style.borderColor = '#e2e8f0'; e.target.style.boxShadow = 'none'; }}
              />
              <button
                type="submit"
                title="Search"
                style={{
                  padding: '10px 20px', borderRadius: '10px',
                  background: 'linear-gradient(135deg, #2a9629, #43a047)', color: '#fff',
                  border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center',
                  gap: '6px', flexShrink: 0, fontSize: '13px', fontWeight: 600,
                  boxShadow: '0 2px 8px rgba(42,150,41,0.25)',
                  transition: 'all 0.2s ease',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-1px)'; e.currentTarget.style.boxShadow = '0 4px 12px rgba(42,150,41,0.35)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 2px 8px rgba(42,150,41,0.25)'; }}
              >
                <Search size={15} />
                Search
              </button>
              <button
                type="button"
                title="Export"
                onClick={handleExport}
                style={{
                  padding: '10px 20px', borderRadius: '10px',
                  background: 'linear-gradient(135deg, #0ea5e9, #0284c7)', color: '#fff',
                  border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center',
                  gap: '6px', flexShrink: 0, fontSize: '13px', fontWeight: 600,
                  boxShadow: '0 2px 8px rgba(14,165,233,0.25)',
                  transition: 'all 0.2s ease',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-1px)'; e.currentTarget.style.boxShadow = '0 4px 12px rgba(14,165,233,0.35)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 2px 8px rgba(14,165,233,0.25)'; }}
              >
                <FileText size={15} />
                Export
              </button>
              <button
                type="button"
                title="Status Code Description"
                onClick={() => toast.info('Status Code Description reference document')}
                style={{
                  padding: '10px 20px', borderRadius: '10px',
                  background: 'linear-gradient(135deg, #8b5cf6, #7c3aed)', color: '#fff',
                  border: 'none', cursor: 'pointer', fontSize: '13px', fontWeight: 600,
                  whiteSpace: 'nowrap', display: 'flex', alignItems: 'center', gap: '6px',
                  boxShadow: '0 2px 8px rgba(139,92,246,0.25)',
                  transition: 'all 0.2s ease',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-1px)'; e.currentTarget.style.boxShadow = '0 4px 12px rgba(139,92,246,0.35)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 2px 8px rgba(139,92,246,0.25)'; }}
              >
                <FileText size={14} />
                Status Code Description
              </button>
            </div>
          </form>
        </div>
        )}

        {/* Record Count Cards */}
        <div style={{
          padding: '20px 24px', borderBottom: '1px solid #f1f5f9',
          display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px',
        }}>
          {[
            { label: 'Total', value: filteredData.length, icon: <BarChart3 size={22} color="#16a34a" />, bg: '#f0fdf4', border: '#e2f0e8' },
            { label: 'Delivered', value: deliveredCount, icon: <CheckCircle2 size={22} color="#16a34a" />, bg: '#f0fdf4', border: '#e2f0e8' },
            { label: 'Not Sent', value: notSentCount, icon: <XCircle size={22} color="#dc2626" />, bg: '#fef2f2', border: '#fecaca' },
          ].map((card) => (
            <div
              key={card.label}
              style={{
                display: 'flex', alignItems: 'center', gap: '16px',
                padding: '18px 20px', borderRadius: '12px',
                background: '#fff', border: `1px solid ${card.border}`,
                boxShadow: '0 1px 3px rgba(0,0,0,0.04), 0 1px 2px rgba(0,0,0,0.02)',
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.06)'; e.currentTarget.style.transform = 'translateY(-1px)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.04), 0 1px 2px rgba(0,0,0,0.02)'; e.currentTarget.style.transform = 'translateY(0)'; }}
            >
              <div style={{
                width: '48px', height: '48px', borderRadius: '12px',
                background: card.bg, display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexShrink: 0,
              }}>
                {card.icon}
              </div>
              <div>
                <div style={{ fontSize: '26px', fontWeight: 800, color: '#1e293b', lineHeight: 1.1 }}>
                  {card.value.toLocaleString()}
                </div>
                <div style={{ fontSize: '13px', fontWeight: 500, color: '#64748b', marginTop: '2px' }}>
                  {card.label}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        <div style={{
          padding: '14px 20px', borderBottom: '1px solid #f1f5f9',
          display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap',
        }}>
          {renderPageNumbers()}
        </div>

        {/* Table */}
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '900px' }}>
            <thead>
              <tr>
                {[
                  { label: 'Mobile', width: '14%' },
                  { label: 'App Name', width: '52%' },
                  { label: 'Status', width: '12%' },
                  { label: 'Submit Date', width: '14%' },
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
                        <FileText size={28} color="#94a3b8" />
                      </div>
                      <span style={{ fontSize: '14px', color: '#94a3b8', fontWeight: 500 }}>No Data Available</span>
                    </div>
                  </td>
                </tr>
              ) : (
                pagedData.map((row, idx) => (
                  <tr
                    key={idx}
                    style={{
                      background: idx % 2 === 0 ? '#fff' : '#fafffe',
                      transition: 'background 0.15s ease',
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.background = '#f0fdf4'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.background = idx % 2 === 0 ? '#fff' : '#fafffe'; }}
                  >
                    <td style={{ padding: '14px 16px', borderBottom: '1px solid #f1f5f9', fontSize: '13px', color: '#374151', fontWeight: 500, fontVariantNumeric: 'tabular-nums' }}>
                      {row.Mobile}
                    </td>
                    <td style={{ padding: '14px 16px', borderBottom: '1px solid #f1f5f9', fontSize: '13px', color: '#374151', lineHeight: 1.5, wordBreak: 'break-word' }}>
                      {row.AppName}
                    </td>
                    <td style={{ padding: '14px 16px', borderBottom: '1px solid #f1f5f9' }}>
                      {statusBadge(row.Status)}
                    </td>
                    <td style={{ padding: '14px 16px', borderBottom: '1px solid #f1f5f9', fontSize: '13px', color: '#64748b', whiteSpace: 'nowrap' }}>
                      {row.SubmitDate}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
