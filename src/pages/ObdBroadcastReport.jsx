import { useState } from 'react';
import {
  Search, Download, Phone, Clock, ChevronDown, ChevronRight, X, FileText
} from 'lucide-react';
import { toast } from 'react-toastify';

const obdData = [
  { BatchId: 'BATCH-2026-001', Filename: 'Independence_Day_Offer', CreatedDate: '10-Aug-2026 09:15:00', ScheduleDate: '12-Aug-2026 10:00:00', TotalCount: 1250, Delivered: 980, Failed: 170, Status: 'Completed' },
  { BatchId: 'BATCH-2026-002', Filename: 'Rakhi_Promo_Blast', CreatedDate: '08-Aug-2026 14:30:00', ScheduleDate: '09-Aug-2026 08:00:00', TotalCount: 875, Delivered: 720, Failed: 155, Status: 'Completed' },
  { BatchId: 'BATCH-2026-003', Filename: 'Festival_Advance_Booking', CreatedDate: '05-Aug-2026 11:00:00', ScheduleDate: '06-Aug-2026 09:30:00', TotalCount: 540, Delivered: 410, Failed: 130, Status: 'Completed' },
  { BatchId: 'BATCH-2026-004', Filename: 'Payment_Reminder_V2', CreatedDate: '03-Aug-2026 16:45:00', ScheduleDate: '04-Aug-2026 10:00:00', TotalCount: 320, Delivered: 290, Failed: 30, Status: 'Completed' },
  { BatchId: 'BATCH-2026-005', Filename: 'Weekend_Promotion', CreatedDate: '01-Aug-2026 08:20:00', ScheduleDate: '02-Aug-2026 07:00:00', TotalCount: 680, Delivered: 550, Failed: 130, Status: 'Completed' },
  { BatchId: 'BATCH-2026-006', Filename: 'Webinar_Invite_Drip', CreatedDate: '30-Jul-2026 13:10:00', ScheduleDate: '31-Jul-2026 09:00:00', TotalCount: 420, Delivered: 380, Failed: 40, Status: 'Completed' },
  { BatchId: 'BATCH-2026-007', Filename: 'Product_Launch_Voice', CreatedDate: '28-Jul-2026 10:05:00', ScheduleDate: '29-Jul-2026 11:00:00', TotalCount: 960, Delivered: 830, Failed: 130, Status: 'Completed' },
  { BatchId: 'BATCH-2026-008', Filename: 'Customer_Feedback_IVR', CreatedDate: '25-Jul-2026 15:30:00', ScheduleDate: '26-Jul-2026 10:30:00', TotalCount: 310, Delivered: 275, Failed: 35, Status: 'Completed' },
  { BatchId: 'BATCH-2026-009', Filename: 'Renewal_Reminder_Batch3', CreatedDate: '22-Jul-2026 09:00:00', ScheduleDate: '23-Jul-2026 08:00:00', TotalCount: 180, Delivered: 165, Failed: 15, Status: 'Completed' },
  { BatchId: 'BATCH-2026-010', Filename: 'Demo_Confirmation_Call', CreatedDate: '20-Jul-2026 14:20:00', ScheduleDate: '21-Jul-2026 10:00:00', TotalCount: 95, Delivered: 88, Failed: 7, Status: 'Completed' },
  { BatchId: 'BATCH-2026-011', Filename: 'Monsoon_Sale_Broadcast', CreatedDate: '18-Jul-2026 11:45:00', ScheduleDate: '19-Jul-2026 09:00:00', TotalCount: 1100, Delivered: 0, Failed: 0, Status: 'Pending' },
  { BatchId: 'BATCH-2026-012', Filename: 'App_Download_Reminder', CreatedDate: '15-Jul-2026 16:00:00', ScheduleDate: '16-Jul-2026 10:00:00', TotalCount: 450, Delivered: 400, Failed: 50, Status: 'Completed' },
];

const mobileDetailData = [
  { MobileNo: '9422442606', CallerId: '02245678901', Status: 'Submitted', StartTime: '12-Aug-2026 10:01:12', CallEndTime: '12-Aug-2026 10:01:45', CallDisposition: 'Answered', DTMFKeyPress: '1' },
  { MobileNo: '9764410013', CallerId: '02245678901', Status: 'Submitted', StartTime: '12-Aug-2026 10:01:14', CallEndTime: '12-Aug-2026 10:02:01', CallDisposition: 'Answered', DTMFKeyPress: '2' },
  { MobileNo: '9372865792', CallerId: '02245678901', Status: 'Submitted', StartTime: '12-Aug-2026 10:01:18', CallEndTime: '12-Aug-2026 10:01:30', CallDisposition: 'No Answer', DTMFKeyPress: '-' },
  { MobileNo: '8557051703', CallerId: '02245678901', Status: 'Submitted', StartTime: '12-Aug-2026 10:01:22', CallEndTime: '12-Aug-2026 10:02:10', CallDisposition: 'Answered', DTMFKeyPress: '1' },
  { MobileNo: '8860379848', CallerId: '02245678901', Status: 'Submitted', StartTime: '12-Aug-2026 10:01:25', CallEndTime: '12-Aug-2026 10:01:55', CallDisposition: 'Busy', DTMFKeyPress: '-' },
  { MobileNo: '8929529589', CallerId: '02245678901', Status: 'Submitted', StartTime: '12-Aug-2026 10:01:28', CallEndTime: '12-Aug-2026 10:02:15', CallDisposition: 'Answered', DTMFKeyPress: '3' },
  { MobileNo: '9946974226', CallerId: '02245678901', Status: 'Submitted', StartTime: '12-Aug-2026 10:01:31', CallEndTime: '12-Aug-2026 10:01:48', CallDisposition: 'Answered', DTMFKeyPress: '1' },
  { MobileNo: '7840049991', CallerId: '02245678901', Status: 'Submitted', StartTime: '12-Aug-2026 10:01:35', CallEndTime: '12-Aug-2026 10:02:05', CallDisposition: 'Answered', DTMFKeyPress: '2' },
  { MobileNo: '9876543210', CallerId: '02245678901', Status: 'Submitted', StartTime: '12-Aug-2026 10:01:38', CallEndTime: '12-Aug-2026 10:01:52', CallDisposition: 'No Answer', DTMFKeyPress: '-' },
  { MobileNo: '8765432109', CallerId: '02245678901', Status: 'Submitted', StartTime: '12-Aug-2026 10:01:42', CallEndTime: '12-Aug-2026 10:02:20', CallDisposition: 'Answered', DTMFKeyPress: '1' },
  { MobileNo: '7654321098', CallerId: '02245678901', Status: 'Submitted', StartTime: '12-Aug-2026 10:01:45', CallEndTime: '12-Aug-2026 10:02:08', CallDisposition: 'Answered', DTMFKeyPress: '2' },
  { MobileNo: '9543210987', CallerId: '02245678901', Status: 'Submitted', StartTime: '12-Aug-2026 10:01:48', CallEndTime: '12-Aug-2026 10:01:58', CallDisposition: 'Failed', DTMFKeyPress: '-' },
];

const PAGE_SIZE = 10;

export default function ObdBroadcastReport() {
  const [showFilter, setShowFilter] = useState(false);
  const [filename, setFilename] = useState('');
  const [createdFrom, setCreatedFrom] = useState('');
  const [createdTo, setCreatedTo] = useState('');
  const [scheduleFrom, setScheduleFrom] = useState('');
  const [scheduleTo, setScheduleTo] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [showModal, setShowModal] = useState(false);
  const [selectedBatch, setSelectedBatch] = useState(null);

  const totalPages = Math.ceil(obdData.length / PAGE_SIZE);
  const pagedData = obdData.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  const handleSearch = (e) => {
    e.preventDefault();
    setCurrentPage(1);
    toast.success('Filter applied');
  };

  const handleViewMobiles = (batch) => {
    setSelectedBatch(batch);
    setShowModal(true);
  };

  const handleExport = () => {
    const headers = 'Batch ID,Filename,Created Date,Schedule Date,Total Count,Delivered,Failed,Status';
    const rows = obdData.map((r) =>
      `"${r.BatchId}","${r.Filename}","${r.CreatedDate}","${r.ScheduleDate}","${r.TotalCount}","${r.Delivered}","${r.Failed}","${r.Status}"`
    ).join('\n');
    const blob = new Blob([headers + '\n' + rows], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'OBDBroadcastReport.csv';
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
      'Completed': { bg: '#dcfce7', color: '#15803d', border: '#bbf7d0' },
      'Pending': { bg: '#fffbeb', color: '#d97706', border: '#fde68a' },
      'Failed': { bg: '#fef2f2', color: '#dc2626', border: '#fecaca' },
    };
    const c = colors[status] || colors['Pending'];
    return (
      <span style={{
        display: 'inline-flex', alignItems: 'center', gap: '5px',
        padding: '4px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: 600,
        background: c.bg, color: c.color, border: `1px solid ${c.border}`,
      }}>
        {status}
      </span>
    );
  };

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
            <Phone size={22} color="#fff" />
          </div>
          <h1 style={{ fontSize: '20px', fontWeight: 700, color: '#fff', margin: 0, letterSpacing: '-0.3px' }}>
            Voice Broadcast Report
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
        <div style={{ padding: '20px', borderBottom: '1px solid #f1f5f9', background: '#fafffe' }}>
          <form onSubmit={handleSearch}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '12px', alignItems: 'end' }}>
              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#64748b', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.3px' }}>Filename</label>
                <select
                  value={filename}
                  onChange={(e) => setFilename(e.target.value)}
                  style={{
                    width: '100%', padding: '10px 14px', border: '1.5px solid #e2e8f0',
                    borderRadius: '10px', fontSize: '13px', outline: 'none', color: '#374151',
                    background: '#f8fafc', transition: 'all 0.2s ease',
                  }}
                  onFocus={(e) => { e.target.style.borderColor = '#2a9629'; e.target.style.boxShadow = '0 0 0 3px rgba(42,150,41,0.1)'; }}
                  onBlur={(e) => { e.target.style.borderColor = '#e2e8f0'; e.target.style.boxShadow = 'none'; }}
                >
                  <option value="">Select Filename</option>
                  <option value="Independence_Day_Offer">Independence_Day_Offer</option>
                  <option value="Rakhi_Promo_Blast">Rakhi_Promo_Blast</option>
                  <option value="Festival_Advance_Booking">Festival_Advance_Booking</option>
                </select>
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#64748b', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.3px' }}>Created Date From</label>
                <input
                  type="date"
                  value={createdFrom}
                  onChange={(e) => setCreatedFrom(e.target.value)}
                  style={{
                    width: '100%', padding: '10px 14px', border: '1.5px solid #e2e8f0',
                    borderRadius: '10px', fontSize: '13px', outline: 'none', color: '#374151',
                    background: '#f8fafc', transition: 'all 0.2s ease',
                  }}
                  onFocus={(e) => { e.target.style.borderColor = '#2a9629'; e.target.style.boxShadow = '0 0 0 3px rgba(42,150,41,0.1)'; }}
                  onBlur={(e) => { e.target.style.borderColor = '#e2e8f0'; e.target.style.boxShadow = 'none'; }}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#64748b', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.3px' }}>Created Date To</label>
                <input
                  type="date"
                  value={createdTo}
                  onChange={(e) => setCreatedTo(e.target.value)}
                  style={{
                    width: '100%', padding: '10px 14px', border: '1.5px solid #e2e8f0',
                    borderRadius: '10px', fontSize: '13px', outline: 'none', color: '#374151',
                    background: '#f8fafc', transition: 'all 0.2s ease',
                  }}
                  onFocus={(e) => { e.target.style.borderColor = '#2a9629'; e.target.style.boxShadow = '0 0 0 3px rgba(42,150,41,0.1)'; }}
                  onBlur={(e) => { e.target.style.borderColor = '#e2e8f0'; e.target.style.boxShadow = 'none'; }}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#64748b', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.3px' }}>Schedule Date From</label>
                <input
                  type="date"
                  value={scheduleFrom}
                  onChange={(e) => setScheduleFrom(e.target.value)}
                  style={{
                    width: '100%', padding: '10px 14px', border: '1.5px solid #e2e8f0',
                    borderRadius: '10px', fontSize: '13px', outline: 'none', color: '#374151',
                    background: '#f8fafc', transition: 'all 0.2s ease',
                  }}
                  onFocus={(e) => { e.target.style.borderColor = '#2a9629'; e.target.style.boxShadow = '0 0 0 3px rgba(42,150,41,0.1)'; }}
                  onBlur={(e) => { e.target.style.borderColor = '#e2e8f0'; e.target.style.boxShadow = 'none'; }}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#64748b', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.3px' }}>Schedule Date To</label>
                <input
                  type="date"
                  value={scheduleTo}
                  onChange={(e) => setScheduleTo(e.target.value)}
                  style={{
                    width: '100%', padding: '10px 14px', border: '1.5px solid #e2e8f0',
                    borderRadius: '10px', fontSize: '13px', outline: 'none', color: '#374151',
                    background: '#f8fafc', transition: 'all 0.2s ease',
                  }}
                  onFocus={(e) => { e.target.style.borderColor = '#2a9629'; e.target.style.boxShadow = '0 0 0 3px rgba(42,150,41,0.1)'; }}
                  onBlur={(e) => { e.target.style.borderColor = '#e2e8f0'; e.target.style.boxShadow = 'none'; }}
                />
              </div>
            </div>
            <div style={{ marginTop: '14px', display: 'flex', justifyContent: 'flex-end' }}>
              <button
                type="submit"
                style={{
                  padding: '10px 28px', borderRadius: '10px',
                  background: 'linear-gradient(135deg, #2a9629, #43a047)', color: '#fff',
                  border: 'none', cursor: 'pointer', fontSize: '13px', fontWeight: 600,
                  boxShadow: '0 2px 8px rgba(42,150,41,0.25)',
                  transition: 'all 0.2s ease',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-1px)'; e.currentTarget.style.boxShadow = '0 4px 12px rgba(42,150,41,0.35)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 2px 8px rgba(42,150,41,0.25)'; }}
              >
                <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Search size={15} />
                  Go
                </span>
              </button>
            </div>
          </form>
        </div>
        )}

        {/* Pagination */}
        <div style={{
          padding: '14px 20px', borderBottom: '1px solid #f1f5f9',
          display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap',
        }}>
          {renderPageNumbers()}
        </div>

        {/* Table */}
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '1100px' }}>
            <thead>
              <tr>
                {[
                  { label: 'Batch ID', width: '13%' },
                  { label: 'Filename', width: '18%' },
                  { label: 'Created Date', width: '14%' },
                  { label: 'Schedule Date', width: '14%' },
                  { label: 'Total Count', width: '9%' },
                  { label: 'Delivered', width: '9%' },
                  { label: 'Failed', width: '8%' },
                  { label: 'Status', width: '8%' },
                  { label: 'Mobiles', width: '7%' },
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
                  <td colSpan={9} style={{ padding: '80px 60px', textAlign: 'center' }}>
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
                    <td style={{ padding: '14px 16px', borderBottom: '1px solid #f1f5f9', fontSize: '13px', color: '#374151', fontWeight: 600 }}>
                      {row.BatchId}
                    </td>
                    <td style={{ padding: '14px 16px', borderBottom: '1px solid #f1f5f9', fontSize: '13px', color: '#374151' }}>
                      {row.Filename}
                    </td>
                    <td style={{ padding: '14px 16px', borderBottom: '1px solid #f1f5f9', fontSize: '13px', color: '#64748b', whiteSpace: 'nowrap' }}>
                      {row.CreatedDate}
                    </td>
                    <td style={{ padding: '14px 16px', borderBottom: '1px solid #f1f5f9', fontSize: '13px', color: '#64748b', whiteSpace: 'nowrap' }}>
                      {row.ScheduleDate}
                    </td>
                    <td style={{ padding: '14px 16px', borderBottom: '1px solid #f1f5f9', fontSize: '13px', color: '#374151', fontWeight: 600, textAlign: 'center' }}>
                      {row.TotalCount.toLocaleString()}
                    </td>
                    <td style={{ padding: '14px 16px', borderBottom: '1px solid #f1f5f9', fontSize: '13px', color: '#15803d', fontWeight: 600, textAlign: 'center' }}>
                      {row.Delivered.toLocaleString()}
                    </td>
                    <td style={{ padding: '14px 16px', borderBottom: '1px solid #f1f5f9', fontSize: '13px', color: '#dc2626', fontWeight: 600, textAlign: 'center' }}>
                      {row.Failed.toLocaleString()}
                    </td>
                    <td style={{ padding: '14px 16px', borderBottom: '1px solid #f1f5f9' }}>
                      {statusBadge(row.Status)}
                    </td>
                    <td style={{ padding: '14px 16px', borderBottom: '1px solid #f1f5f9', textAlign: 'center' }}>
                      <button
                        onClick={() => handleViewMobiles(row)}
                        title="View Mobiles"
                        style={{
                          padding: '6px 12px', borderRadius: '8px',
                          background: 'linear-gradient(135deg, #0ea5e9, #0284c7)', color: '#fff',
                          border: 'none', cursor: 'pointer', fontSize: '12px', fontWeight: 600,
                          display: 'flex', alignItems: 'center', gap: '4px',
                          boxShadow: '0 2px 6px rgba(14,165,233,0.25)',
                          transition: 'all 0.2s ease',
                        }}
                        onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-1px)'; }}
                        onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; }}
                      >
                        <Phone size={12} />
                        View
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mobile Detail Modal */}
      {showModal && selectedBatch && (
        <div
          style={{
            position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
            background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center',
            justifyContent: 'center', zIndex: 9999, backdropFilter: 'blur(4px)',
          }}
          onClick={() => setShowModal(false)}
        >
          <div
            style={{
              width: '90%', maxWidth: '1000px', maxHeight: '80vh', borderRadius: '16px',
              background: '#fff', boxShadow: '0 20px 60px rgba(0,0,0,0.2)',
              display: 'flex', flexDirection: 'column', overflow: 'hidden',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div style={{
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              padding: '18px 24px', borderBottom: '1px solid #f1f5f9',
              background: 'linear-gradient(135deg, #2a9629, #43a047)',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Phone size={20} color="#fff" />
                <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#fff', margin: 0 }}>
                  OBD Call Report — {selectedBatch.BatchId}
                </h3>
              </div>
              <button
                onClick={() => setShowModal(false)}
                style={{
                  width: '32px', height: '32px', borderRadius: '8px',
                  border: '1.5px solid rgba(255,255,255,0.3)', background: 'rgba(255,255,255,0.15)',
                  cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: '#fff',
                }}
              >
                <X size={16} />
              </button>
            </div>

            {/* Modal Body */}
            <div style={{ flex: 1, overflowY: 'auto', padding: '0' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr>
                    {['MobileNo', 'CallerId', 'Status', 'Start Time', 'Call End Time', 'Call Disposition', 'DTMF KeyPress'].map((col) => (
                      <th key={col} style={{
                        padding: '12px 16px', textAlign: 'left', fontSize: '12px', fontWeight: 700,
                        color: '#475569', textTransform: 'uppercase', letterSpacing: '0.5px',
                        background: '#f8fafc', borderBottom: '2px solid #e2e8f0', whiteSpace: 'nowrap',
                      }}>
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {mobileDetailData.map((row, idx) => (
                    <tr
                      key={idx}
                      style={{
                        background: idx % 2 === 0 ? '#fff' : '#fafffe',
                        transition: 'background 0.15s ease',
                      }}
                      onMouseEnter={(e) => { e.currentTarget.style.background = '#f0fdf4'; }}
                      onMouseLeave={(e) => { e.currentTarget.style.background = idx % 2 === 0 ? '#fff' : '#fafffe'; }}
                    >
                      <td style={{ padding: '12px 16px', borderBottom: '1px solid #f1f5f9', fontSize: '13px', color: '#374151', fontWeight: 500 }}>
                        {row.MobileNo}
                      </td>
                      <td style={{ padding: '12px 16px', borderBottom: '1px solid #f1f5f9', fontSize: '13px', color: '#64748b' }}>
                        {row.CallerId}
                      </td>
                      <td style={{ padding: '12px 16px', borderBottom: '1px solid #f1f5f9', fontSize: '13px' }}>
                        <span style={{
                          display: 'inline-flex', alignItems: 'center', gap: '4px',
                          padding: '3px 10px', borderRadius: '12px', fontSize: '12px', fontWeight: 600,
                          background: '#dcfce7', color: '#15803d', border: '1px solid #bbf7d0',
                        }}>
                          {row.Status}
                        </span>
                      </td>
                      <td style={{ padding: '12px 16px', borderBottom: '1px solid #f1f5f9', fontSize: '13px', color: '#64748b', whiteSpace: 'nowrap' }}>
                        {row.StartTime}
                      </td>
                      <td style={{ padding: '12px 16px', borderBottom: '1px solid #f1f5f9', fontSize: '13px', color: '#64748b', whiteSpace: 'nowrap' }}>
                        {row.CallEndTime}
                      </td>
                      <td style={{ padding: '12px 16px', borderBottom: '1px solid #f1f5f9', fontSize: '13px', color: '#374151', fontWeight: 500 }}>
                        {row.CallDisposition}
                      </td>
                      <td style={{ padding: '12px 16px', borderBottom: '1px solid #f1f5f9', fontSize: '13px', color: '#374151', fontWeight: 600, textAlign: 'center' }}>
                        {row.DTMFKeyPress}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Modal Footer */}
            <div style={{
              padding: '14px 24px', borderTop: '1px solid #f1f5f9',
              display: 'flex', justifyContent: 'flex-end', gap: '10px', background: '#f8fafc',
            }}>
              <button
                onClick={() => setShowModal(false)}
                style={{
                  padding: '10px 24px', borderRadius: '10px',
                  background: '#f1f5f9', color: '#64748b', border: '1px solid #e2e8f0',
                  cursor: 'pointer', fontSize: '13px', fontWeight: 600, transition: 'all 0.2s ease',
                }}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
