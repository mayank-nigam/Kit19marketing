import { useState } from 'react';
import {
  Search, Download, FileText, FileSpreadsheet, Send, BarChart3, Clock, CheckCircle2, AlertCircle, XCircle, SlidersHorizontal
} from 'lucide-react';
import { toast } from 'react-toastify';

const smsReports = [
  { SenderID: 'KITAPP', Mobile: '8557051703', Message: 'Dear , Your process stage is changed to If you agree that click on pel.im/1234 Thanks Kit19', Status: 'Delivered', MessageDeliveredDate: '29-Jul-2026 18:15:04' },
  { SenderID: 'KITAPP', Mobile: '8860379848', Message: 'Thanks for attending the conclave of Kit19. Now you will see the magic of drip campaign. kit19 https://kit19.com', Status: 'Delivered', MessageDeliveredDate: '29-Jul-2026 15:03:01' },
  { SenderID: 'KITAPP', Mobile: '8929529589', Message: 'Thanks for attending the conclave of Kit19. Now you will see the magic of drip campaign. kit19 https://kit19.com', Status: 'Delivered', MessageDeliveredDate: '29-Jul-2026 14:48:13' },
  { SenderID: 'KITAPP', Mobile: '9946974226', Message: 'Dear Miss Marion Bayer, You have just opened our email which we have sent to you. If you have query please call or whatsapp on +91- 9310000523 Regards Kit19', Status: 'Delivered', MessageDeliveredDate: '28-Jul-2026 21:20:58' },
  { SenderID: 'KITAPP', Mobile: '7840049991', Message: 'Dear Mukesh Kumar, This is a Reminder message for Documents Approved for Lead No: 97947, Lead Name: chinTest, M: +91 7984517943, E: chinTest@gmail.com, Remarks: This is a test followup., On Jun 7 2028 3:20PM', Status: 'Not Sent', MessageDeliveredDate: '28-Jul-2026 21:10:01' },
  { SenderID: 'KITAPP', Mobile: '9876543210', Message: 'Dear Customer, your appointment with Dr. Sharma has been confirmed for 30-Jul-2026 at 10:30 AM. Please arrive 15 minutes early.', Status: 'Delivered', MessageDeliveredDate: '28-Jul-2026 19:45:22' },
  { SenderID: 'KITAPP', Mobile: '8765432109', Message: 'Your order #ORD-4521 has been dispatched and will be delivered by 30-Jul-2026. Track your order at https://kit19.com/track', Status: 'Delivered', MessageDeliveredDate: '28-Jul-2026 18:30:15' },
  { SenderID: 'KITAPP', Mobile: '7654321098', Message: 'Reminder: Your subscription for Kit19 CRM is expiring on 01-Aug-2026. Renew now to avoid disruption. Call +91-9310000523', Status: 'Delivered', MessageDeliveredDate: '28-Jul-2026 17:22:08' },
  { SenderID: 'KITAPP', Mobile: '9543210987', Message: 'Dear Rajesh, Thank you for your interest in our product. Our team will contact you within 24 hours. Regards Kit19', Status: 'Delivered', MessageDeliveredDate: '28-Jul-2026 16:15:33' },
  { SenderID: 'KITAPP', Mobile: '8432109876', Message: 'Your payment of Rs. 5000 has been received successfully for Invoice #INV-2026-156. Thank you for your business!', Status: 'Delivered', MessageDeliveredDate: '28-Jul-2026 15:08:47' },
  { SenderID: 'KITAPP', Mobile: '9321098765', Message: 'Dear User, Your OTP for verification is 456789. Do not share this with anyone. Valid for 5 minutes only.', Status: 'Not Sent', MessageDeliveredDate: '28-Jul-2026 14:02:11' },
  { SenderID: 'KITAPP', Mobile: '8210987654', Message: 'Welcome to Kit19 CRM! Your account has been created successfully. Login at https://app.kit19.com with your credentials.', Status: 'Delivered', MessageDeliveredDate: '28-Jul-2026 12:55:39' },
  { SenderID: 'KITAPP', Mobile: '9109876543', Message: 'Dear Support Team, Lead #12345 requires immediate attention. Customer has been waiting for 2 hours. Priority: High', Status: 'Delivered', MessageDeliveredDate: '28-Jul-2026 11:48:26' },
  { SenderID: 'KITAPP', Mobile: '8098765432', Message: 'Thank you for attending the webinar on Drip Campaign Strategies. Recording: https://kit19.com/webinar/drip-campaign', Status: 'Delivered', MessageDeliveredDate: '27-Jul-2026 22:35:14' },
  { SenderID: 'KITAPP', Mobile: '7987654321', Message: 'Dear Partner, Your commission for July 2026 has been calculated. Total: Rs. 15,750. Payment will be processed within 7 days.', Status: 'Delivered', MessageDeliveredDate: '27-Jul-2026 21:22:03' },
  { SenderID: 'KITAPP', Mobile: '9871234567', Message: 'Important: System maintenance scheduled for 31-Jul-2026 from 2:00 AM to 4:00 AM IST. Services may be temporarily unavailable.', Status: 'Delivered', MessageDeliveredDate: '27-Jul-2026 20:10:51' },
  { SenderID: 'KITAPP', Mobile: '8761234567', Message: 'Dear Amit Singh, Your demo request for Kit19 CRM has been scheduled for 30-Jul-2026 at 3:00 PM. Join link: https://meet.kit19.com/demo', Status: 'Delivered', MessageDeliveredDate: '27-Jul-2026 19:05:42' },
  { SenderID: 'KITAPP', Mobile: '7651234567', Message: 'Congratulations! You have been upgraded to Kit19 Premium plan. Enjoy unlimited contacts, advanced automation, and priority support.', Status: 'Delivered', MessageDeliveredDate: '27-Jul-2026 17:58:30' },
  { SenderID: 'KITAPP', Mobile: '9541234567', Message: 'Dear Team, Monthly sales report is ready for review. Total leads: 1245, Converted: 89, Revenue: Rs. 4,50,000. Dashboard: https://app.kit19.com/reports', Status: 'Delivered', MessageDeliveredDate: '27-Jul-2026 16:51:18' },
  { SenderID: 'KITAPP', Mobile: '8431234567', Message: 'Your support ticket #TKT-7891 has been resolved. If you have any further questions, please reply to this message.', Status: 'Not Sent', MessageDeliveredDate: '27-Jul-2026 15:44:06' },
];

const mailReports = [
  { SenderID: 'KITMAIL', Mobile: 'client1@company.com', Message: 'Your Monthly Invoice & Receipt for July 2026 is ready. Download from your dashboard.', Status: 'Delivered', MessageDeliveredDate: '29-Jul-2026 10:00:00' },
  { SenderID: 'KITMAIL', Mobile: 'client2@company.com', Message: 'Exclusive Rakhi Offer - Flat 30% Off on all CRM plans. Use code RAKHI30 at checkout.', Status: 'Delivered', MessageDeliveredDate: '29-Jul-2026 09:30:00' },
  { SenderID: 'KITMAIL', Mobile: 'client3@company.com', Message: 'Your Order Status Update - Order #ORD-5678 has been shipped.', Status: 'Delivered', MessageDeliveredDate: '28-Jul-2026 18:20:00' },
  { SenderID: 'KITMAIL', Mobile: 'client4@company.com', Message: 'We Value Your Feedback - Please take our 2-minute survey.', Status: 'Not Sent', MessageDeliveredDate: '28-Jul-2026 15:10:00' },
  { SenderID: 'KITMAIL', Mobile: 'client5@company.com', Message: 'Appointment Confirmation - Your meeting with our sales team is confirmed.', Status: 'Delivered', MessageDeliveredDate: '28-Jul-2026 12:45:00' },
];

const intSmsReports = [
  { SenderID: 'KITINT', Mobile: '+14155552671', Message: 'Welcome to Kit19 International. Call us today for CRM solutions.', Status: 'Delivered', MessageDeliveredDate: '29-Jul-2026 09:20:00' },
  { SenderID: 'KITINT', Mobile: '+14155552672', Message: 'Your booking is confirmed. See you soon at our office!', Status: 'Delivered', MessageDeliveredDate: '28-Jul-2026 16:10:00' },
  { SenderID: 'KITINT', Mobile: '+14155552673', Message: 'Monthly offer for loyal customers - 20% off on annual plans.', Status: 'Not Sent', MessageDeliveredDate: '28-Jul-2026 14:55:00' },
];

const voiceReports = [
  { SenderID: 'VBC001', Mobile: '919876543210', Message: 'Welcome to KIT19. Your order has been shipped successfully.', Status: 'Delivered', MessageDeliveredDate: '29-Jul-2026 10:24:00' },
  { SenderID: 'VBC001', Mobile: '919876543211', Message: 'Payment reminder for your subscription. Please renew.', Status: 'Not Sent', MessageDeliveredDate: '29-Jul-2026 09:45:00' },
  { SenderID: 'VBC002', Mobile: '919876543212', Message: 'Exclusive Rakhi offer! Flat 30% off on all products.', Status: 'Delivered', MessageDeliveredDate: '28-Jul-2026 18:10:00' },
  { SenderID: 'VBC002', Mobile: '919876543213', Message: 'Thank you for contacting customer support.', Status: 'Delivered', MessageDeliveredDate: '28-Jul-2026 15:32:00' },
  { SenderID: 'VBC003', Mobile: '919876543215', Message: 'Your appointment is confirmed for tomorrow at 10 AM.', Status: 'Delivered', MessageDeliveredDate: '28-Jul-2026 11:28:00' },
];

const PAGE_SIZE = 10;

const statusIcon = (status) => {
  if (status === 'Delivered') return <CheckCircle2 size={15} color="#16a34a" />;
  if (status === 'Not Sent') return <XCircle size={15} color="#dc2626" />;
  return <AlertCircle size={15} color="#f59e0b" />;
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
      {statusIcon(status)}
      {status}
    </span>
  );
};

export default function VoiceDeliveryReport() {
  const [activeTab, setActiveTab] = useState('sms');
  const [senderId, setSenderId] = useState('');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('2026-08-14');
  const [currentPage, setCurrentPage] = useState(1);
  const [showFilter, setShowFilter] = useState(false);

  const getSource = (tab) => {
    if (tab === 'sms') return smsReports;
    if (tab === 'mail') return mailReports;
    if (tab === 'intsms') return intSmsReports;
    return voiceReports;
  };

  const data = getSource(activeTab);
  const filteredData = data.filter((t) => {
    const matchSender = !senderId || senderId === '#ALL#' || t.SenderID === senderId;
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
    const headers = 'ID,Mobile,Message,Status,Submit Date';
    const rows = filteredData.map((r) =>
      `"${r.SenderID}","${r.Mobile}","${(r.Message || '').replace(/"/g, '""')}","${r.Status}","${r.MessageDeliveredDate}"`
    ).join('\n');
    const blob = new Blob([headers + '\n' + rows], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'DeliveryReport.csv';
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

  const getSenderOptions = () => {
    if (activeTab === 'sms') return ['KITAPP', 'KIT19', 'KITMKT'];
    if (activeTab === 'mail') return ['support@kit19.com', 'sales@kit19.com'];
    if (activeTab === 'intsms') return ['KITINT'];
    return ['VBC001', 'VBC002', 'VBC003'];
  };

  const tabs = [
    { key: 'sms', label: 'SMS', icon: <Send size={16} /> },
    { key: 'mail', label: 'Mail', icon: <FileText size={16} /> },
    { key: 'intsms', label: 'Int SMS', icon: <BarChart3 size={16} /> },
    { key: 'voice', label: 'Voice Brodcast', icon: <Clock size={16} /> },
  ];

  return (
    <div style={{ padding: '24px', background: 'linear-gradient(180deg, #eff6ff 0%, #f8fafc 300px)', minHeight: 'calc(100vh - 52px)' }}>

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
            <SlidersHorizontal size={17} />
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

        {/* Radio Tabs - Centered */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          gap: '8px', padding: '20px 24px', borderBottom: '1px solid #f1f5f9',
          background: 'linear-gradient(180deg, #f8fafc 0%, #fff 100%)',
        }}>
          {tabs.map((tab) => (
            <label
              key={tab.key}
              style={{
                display: 'flex', alignItems: 'center', gap: '8px',
                cursor: 'pointer', padding: '10px 20px', borderRadius: '10px',
                fontSize: '14px', fontWeight: 600, userSelect: 'none',
                transition: 'all 0.2s ease',
                background: activeTab === tab.key
                  ? 'linear-gradient(135deg, #2a9629 0%, #43a047 100%)'
                  : '#fff',
                color: activeTab === tab.key ? '#fff' : '#64748b',
                border: activeTab === tab.key
                  ? '1px solid #2a9629'
                  : '1px solid #e2e8f0',
                boxShadow: activeTab === tab.key
                  ? '0 2px 8px rgba(42,150,41,0.2)'
                  : '0 1px 2px rgba(0,0,0,0.04)',
              }}
              onMouseEnter={(e) => {
                if (activeTab !== tab.key) {
                  e.currentTarget.style.borderColor = '#2a9629';
                  e.currentTarget.style.color = '#2a9629';
                  e.currentTarget.style.background = '#f0fdf4';
                }
              }}
              onMouseLeave={(e) => {
                if (activeTab !== tab.key) {
                  e.currentTarget.style.borderColor = '#e2e8f0';
                  e.currentTarget.style.color = '#64748b';
                  e.currentTarget.style.background = '#fff';
                }
              }}
            >
              <input
                type="radio"
                name="deliveryTab"
                value={tab.key}
                checked={activeTab === tab.key}
                onChange={(e) => { setActiveTab(e.target.value); setCurrentPage(1); setSenderId(''); }}
                style={{ display: 'none' }}
              />
              {tab.icon}
              {tab.label}
            </label>
          ))}
        </div>

        {/* Filter Row */}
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
                {getSenderOptions().map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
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
                <FileSpreadsheet size={15} />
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
                  { label: 'ID', width: '8%' },
                  { label: 'Mobile', width: '12%' },
                  { label: 'Message', width: '48%' },
                  { label: 'Status', width: '10%' },
                  { label: 'Submit Date', width: '12%' },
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
                  <td colSpan={5} style={{ padding: '80px 60px', textAlign: 'center' }}>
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
                    <td style={{ padding: '14px 16px', borderBottom: '1px solid #f1f5f9', fontSize: '13px', color: '#374151', fontWeight: 500 }}>
                      {row.SenderID}
                    </td>
                    <td style={{ padding: '14px 16px', borderBottom: '1px solid #f1f5f9', fontSize: '13px', color: '#374151', fontVariantNumeric: 'tabular-nums' }}>
                      {row.Mobile}
                    </td>
                    <td style={{ padding: '14px 16px', borderBottom: '1px solid #f1f5f9', fontSize: '13px', color: '#374151', lineHeight: 1.5, wordBreak: 'break-word' }}>
                      {row.Message}
                    </td>
                    <td style={{ padding: '14px 16px', borderBottom: '1px solid #f1f5f9' }}>
                      {statusBadge(row.Status)}
                    </td>
                    <td style={{ padding: '14px 16px', borderBottom: '1px solid #f1f5f9', fontSize: '13px', color: '#64748b', whiteSpace: 'nowrap' }}>
                      {row.MessageDeliveredDate}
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
