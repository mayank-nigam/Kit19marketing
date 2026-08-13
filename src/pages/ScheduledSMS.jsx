import { useState } from 'react';
import {
  Send, Upload, Users, Phone, FileText, Clock,
  AlertCircle, Calendar, Info
} from 'lucide-react';
import { toast } from 'react-toastify';

const inputStyle = {
  padding: '9px 14px', border: '1.5px solid #e2e8f0', borderRadius: '10px',
  fontSize: '13px', outline: 'none', background: '#f8fafc',
  transition: 'all 0.2s ease', color: '#1e293b', width: '100%',
};

const labelStyle = {
  fontSize: '13px', fontWeight: 600, color: '#374151', marginBottom: '6px', display: 'block',
};

const categoryOptions = [
  { value: 'numbers', label: 'Number or Numbers', icon: Phone },
  { value: 'groups', label: 'Group or Groups', icon: Users },
  { value: 'csv', label: 'CSV Import', icon: Upload },
];

const hours = Array.from({ length: 12 }, (_, i) => String(i + 1));
const minutes = Array.from({ length: 60 }, (_, i) => String(i).padStart(2, '0'));

export default function ScheduledSMS() {
  const [senderId, setSenderId] = useState('');
  const [recipientCategory, setRecipientCategory] = useState('numbers');
  const [numbers, setNumbers] = useState('');
  const [groups, setGroups] = useState('');
  const [csvFile, setCsvFile] = useState(null);
  const [message, setMessage] = useState('');
  const [isFlash, setIsFlash] = useState(false);
  const [isUnicode, setIsUnicode] = useState(false);
  const [isTrackUrl, setIsTrackUrl] = useState(false);
  const [scheduleDate, setScheduleDate] = useState('');
  const [scheduleHour, setScheduleHour] = useState('1');
  const [scheduleMinute, setScheduleMinute] = useState('00');
  const [scheduleAmPm, setScheduleAmPm] = useState('AM');
  const [sending, setSending] = useState(false);

  const charCount = message.length;
  const smsCount = isUnicode
    ? (charCount <= 70 ? 1 : Math.ceil(charCount / 67))
    : (charCount <= 160 ? 1 : Math.ceil(charCount / 153));

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const regex = /^([a-zA-Z0-9\s_\\.\-:])+(.csv|.xls|.xlsx)$/;
      if (regex.test(file.name.toLowerCase())) {
        setCsvFile(file);
        toast.success(`File selected: ${file.name}`);
      } else {
        toast.error('Please upload a valid csv, xls or xlsx file.');
        e.target.value = '';
      }
    }
  };

  const handleSend = async (e) => {
    e.preventDefault();

    if (!senderId) {
      toast.warning('Please select a Sender ID');
      return;
    }
    if (!message.trim()) {
      toast.warning('Please enter a message');
      return;
    }
    if (recipientCategory === 'numbers' && !numbers.trim()) {
      toast.warning('Please enter phone numbers');
      return;
    }
    if (recipientCategory === 'groups' && !groups.trim()) {
      toast.warning('Please enter group numbers');
      return;
    }
    if (recipientCategory === 'csv' && !csvFile) {
      toast.warning('Please upload a CSV file');
      return;
    }
    if (!scheduleDate) {
      toast.warning('Please select a schedule date');
      return;
    }

    setSending(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      toast.success('SMS scheduled successfully!');
      setMessage('');
      setNumbers('');
      setGroups('');
      setCsvFile(null);
      setScheduleDate('');
    } catch {
      toast.error('Failed to schedule SMS');
    } finally {
      setSending(false);
    }
  };

  return (
    <div style={{ padding: '24px 28px', background: 'linear-gradient(180deg, #eef6ef 0%, #f7f8fa 220px)', minHeight: 'calc(100vh - 52px)' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '22px' }}>
        <div style={{ width: '44px', height: '44px', borderRadius: '13px', background: 'linear-gradient(135deg, #2a9629, #43a047)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 6px 16px rgba(42,150,41,0.3)' }}>
          <Clock size={22} color="#fff" />
        </div>
        <div>
          <h1 style={{ fontSize: '24px', fontWeight: 800, color: '#0f172a', margin: 0 }}>Scheduled SMS</h1>
          <p style={{ fontSize: '13px', color: '#64748b', margin: '2px 0 0' }}>Schedule messages to be sent at a later date and time</p>
        </div>
      </div>

      {/* DLT Notice */}
      <div style={{
        background: 'linear-gradient(120deg, #f0f9ff 0%, #e0f2fe 100%)',
        border: '1px solid #bae6fd', borderLeft: '5px solid #0ea5e9',
        borderRadius: '14px', padding: '14px 20px', marginBottom: '20px',
        display: 'flex', gap: '12px', alignItems: 'center',
      }}>
        <Info size={18} color="#0369a1" />
        <p style={{ fontSize: '13px', color: '#0c4a6e', margin: 0 }}>
          <b>DLT Registration is Must</b> —{' '}
          <a href="https://kit19.com/CompanyDetails.aspx?cname=traiupdate01062020&CampaignName=" target="_blank" rel="noopener noreferrer" style={{ color: '#0284c7', fontWeight: 600, textDecoration: 'underline' }}>
            Click here to know more
          </a>
        </p>
      </div>

      <form onSubmit={handleSend}>
        <div className="kit-card" style={{ padding: '24px', marginBottom: '20px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
            {/* Sender ID */}
            <div>
              <label style={labelStyle}>Sender ID <span style={{ color: '#dc2626' }}>*</span></label>
              <select
                value={senderId}
                onChange={(e) => setSenderId(e.target.value)}
                style={{ ...inputStyle, appearance: 'none', cursor: 'pointer' }}
              >
                <option value="">Select Sender ID</option>
                <option value="KIT19">KIT19</option>
                <option value="KITMKT">KITMKT</option>
              </select>
            </div>

            {/* Recipient Category */}
            <div>
              <label style={labelStyle}>Recipient Category <span style={{ color: '#dc2626' }}>*</span></label>
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                {categoryOptions.map((opt) => {
                  const Icon = opt.icon;
                  return (
                    <label
                      key={opt.value}
                      style={{
                        display: 'flex', alignItems: 'center', gap: '8px',
                        padding: '10px 16px', borderRadius: '10px', cursor: 'pointer',
                        border: `1.5px solid ${recipientCategory === opt.value ? '#2a9629' : '#e2e8f0'}`,
                        background: recipientCategory === opt.value ? '#f0fdf4' : '#fff',
                        color: recipientCategory === opt.value ? '#166534' : '#475569',
                        fontSize: '13px', fontWeight: 600, transition: 'all 0.2s ease',
                        flex: 1,
                      }}
                    >
                      <input
                        type="radio"
                        name="category"
                        value={opt.value}
                        checked={recipientCategory === opt.value}
                        onChange={(e) => setRecipientCategory(e.target.value)}
                        style={{ display: 'none' }}
                      />
                      <Icon size={16} />
                      {opt.label}
                    </label>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Numbers Input */}
          {recipientCategory === 'numbers' && (
            <div style={{ marginTop: '20px' }}>
              <label style={labelStyle}>Phone Numbers <span style={{ color: '#dc2626' }}>*</span></label>
              <textarea
                value={numbers}
                onChange={(e) => setNumbers(e.target.value)}
                placeholder="Enter or paste numbers here without '0' or '91'. Enter one number per line without commas."
                rows={4}
                style={{ ...inputStyle, resize: 'vertical', minHeight: '80px' }}
              />
              <p style={{ fontSize: '12px', color: '#94a3b8', marginTop: '6px' }}>
                Enter one number per line. Do not prefix 0 or +91.
              </p>
            </div>
          )}

          {/* Groups Input */}
          {recipientCategory === 'groups' && (
            <div style={{ marginTop: '20px' }}>
              <label style={labelStyle}>Group Numbers <span style={{ color: '#dc2626' }}>*</span></label>
              <textarea
                value={groups}
                onChange={(e) => setGroups(e.target.value)}
                placeholder="Enter or paste group numbers here without '0' or '91'."
                rows={4}
                style={{ ...inputStyle, resize: 'vertical', minHeight: '80px' }}
              />
            </div>
          )}

          {/* CSV Upload */}
          {recipientCategory === 'csv' && (
            <div style={{ marginTop: '20px' }}>
              <label style={labelStyle}>Upload CSV File <span style={{ color: '#dc2626' }}>*</span></label>
              <div style={{
                border: '2px dashed #e2e8f0', borderRadius: '12px', padding: '30px',
                textAlign: 'center', background: '#f8fafc', transition: 'all 0.2s ease',
                cursor: 'pointer',
              }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = '#2a9629'; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = '#e2e8f0'; }}
              >
                <Upload size={32} color="#94a3b8" style={{ marginBottom: '10px' }} />
                <p style={{ fontSize: '14px', color: '#475569', margin: '0 0 8px' }}>
                  {csvFile ? csvFile.name : 'Click to upload CSV, XLS, or XLSX file'}
                </p>
                <p style={{ fontSize: '12px', color: '#94a3b8', margin: 0 }}>
                  1st column must be a 10-digit mobile number
                </p>
                <input
                  type="file"
                  accept=".csv,.xls,.xlsx"
                  onChange={handleFileChange}
                  style={{ display: 'none' }}
                  id="csvUpload"
                />
                <label htmlFor="csvUpload" style={{
                  display: 'inline-block', marginTop: '12px', padding: '8px 20px',
                  borderRadius: '8px', background: '#f1f5f9', color: '#475569',
                  fontSize: '13px', fontWeight: 600, cursor: 'pointer',
                  border: '1px solid #e2e8f0', transition: 'all 0.2s ease',
                }}>
                  Browse File
                </label>
              </div>

              <div style={{
                background: '#fffbeb', border: '1px solid #fde68a', borderLeft: '4px solid #f59e0b',
                borderRadius: '10px', padding: '14px 18px', marginTop: '14px',
              }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                  <AlertCircle size={18} color="#d97706" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <div style={{ fontSize: '12px', color: '#92400e', lineHeight: 1.7 }}>
                    <p style={{ margin: '0 0 4px' }}><b>Note!</b></p>
                    <ul style={{ margin: 0, paddingLeft: '16px' }}>
                      <li>Do not prefix 0 or +91 before any number while importing from a file.</li>
                      <li>1st column must always be a 10-digit numeric mobile number.</li>
                      <li>To use a column value in the message, use #Column Name#.</li>
                      <li>Do not copy-paste content from other pages. Type in the message box.</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Message Card */}
        <div className="kit-card" style={{ padding: '24px', marginBottom: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
            <label style={{ ...labelStyle, margin: 0 }}>Message <span style={{ color: '#dc2626' }}>*</span></label>
            <button
              type="button"
              style={{
                padding: '6px 14px', borderRadius: '8px', background: '#f0fdf4',
                color: '#2a9629', border: '1px solid #bbf7d0', cursor: 'pointer',
                fontSize: '12px', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '6px',
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.background = '#2a9629'; e.currentTarget.style.color = '#fff'; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = '#f0fdf4'; e.currentTarget.style.color = '#2a9629'; }}
            >
              <FileText size={14} />
              Templates
            </button>
          </div>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Type your message here or select a template..."
            rows={5}
            style={{ ...inputStyle, resize: 'vertical', minHeight: '100px' }}
          />
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '12px', flexWrap: 'wrap', gap: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <span style={{ fontSize: '13px', color: '#64748b' }}>
                <b style={{ color: '#2a9629' }}>{charCount}</b> characters, <b style={{ color: '#2a9629' }}>{smsCount}</b> SMS messages
              </span>
              <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', color: '#475569', cursor: 'pointer' }}>
                <input type="checkbox" checked={isFlash} onChange={(e) => setIsFlash(e.target.checked)} style={{ accentColor: '#2a9629' }} />
                Flash
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', color: '#475569', cursor: 'pointer' }}>
                <input type="checkbox" checked={isUnicode} onChange={(e) => setIsUnicode(e.target.checked)} style={{ accentColor: '#2a9629' }} />
                Unicode
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', color: '#475569', cursor: 'pointer' }}>
                <input type="checkbox" checked={isTrackUrl} onChange={(e) => setIsTrackUrl(e.target.checked)} style={{ accentColor: '#2a9629' }} />
                Track URL
              </label>
            </div>
          </div>

          {isUnicode && (
            <div style={{
              background: '#f0f9ff', border: '1px solid #bae6fd', borderLeft: '4px solid #0ea5e9',
              borderRadius: '10px', padding: '12px 16px', marginTop: '12px',
              display: 'flex', alignItems: 'center', gap: '10px',
            }}>
              <AlertCircle size={16} color="#0369a1" />
              <span style={{ fontSize: '12px', color: '#0c4a6e' }}>
                <b>Note!</b> 1 Credit = 70 Characters for unicode messages. Messages in Hindi, Tamil, Urdu etc. are unicode messages.
              </span>
            </div>
          )}
        </div>

        {/* Schedule Card */}
        <div className="kit-card" style={{ padding: '24px', marginBottom: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '18px' }}>
            <Calendar size={20} color="#2a9629" />
            <label style={{ ...labelStyle, margin: 0, fontSize: '15px' }}>Schedule Date & Time <span style={{ color: '#dc2626' }}>*</span></label>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '16px', alignItems: 'end' }}>
            <div>
              <label style={labelStyle}>Date</label>
              <input
                type="date"
                value={scheduleDate}
                onChange={(e) => setScheduleDate(e.target.value)}
                style={inputStyle}
              />
            </div>
            <div>
              <label style={labelStyle}>Hour (HH)</label>
              <select
                value={scheduleHour}
                onChange={(e) => setScheduleHour(e.target.value)}
                style={{ ...inputStyle, appearance: 'none', cursor: 'pointer' }}
              >
                {hours.map((h) => <option key={h} value={h}>{h}</option>)}
              </select>
            </div>
            <div>
              <label style={labelStyle}>Minute (MM)</label>
              <select
                value={scheduleMinute}
                onChange={(e) => setScheduleMinute(e.target.value)}
                style={{ ...inputStyle, appearance: 'none', cursor: 'pointer' }}
              >
                {minutes.map((m) => <option key={m} value={m}>{m}</option>)}
              </select>
            </div>
            <div>
              <label style={labelStyle}>AM/PM</label>
              <select
                value={scheduleAmPm}
                onChange={(e) => setScheduleAmPm(e.target.value)}
                style={{ ...inputStyle, appearance: 'none', cursor: 'pointer' }}
              >
                <option value="AM">AM</option>
                <option value="PM">PM</option>
              </select>
            </div>
          </div>
          {scheduleDate && (
            <div style={{
              marginTop: '14px', padding: '10px 16px', borderRadius: '10px',
              background: '#f0fdf4', border: '1px solid #bbf7d0',
              display: 'flex', alignItems: 'center', gap: '8px',
            }}>
              <Clock size={16} color="#2a9629" />
              <span style={{ fontSize: '13px', color: '#166534', fontWeight: 600 }}>
                SMS will be sent on {scheduleDate} at {scheduleHour}:{scheduleMinute} {scheduleAmPm}
              </span>
            </div>
          )}
        </div>

        {/* Send Button */}
        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <button
            type="submit"
            disabled={sending}
            style={{
              display: 'flex', alignItems: 'center', gap: '10px', padding: '12px 32px',
              borderRadius: '12px', background: 'linear-gradient(135deg, #2a9629, #43a047)',
              color: '#fff', border: 'none', cursor: sending ? 'not-allowed' : 'pointer',
              fontSize: '15px', fontWeight: 700, opacity: sending ? 0.7 : 1,
              boxShadow: '0 4px 14px rgba(42,150,41,0.35)', transition: 'all 0.25s ease',
            }}
            onMouseEnter={(e) => { if (!sending) { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 24px rgba(42,150,41,0.45)'; } }}
            onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 14px rgba(42,150,41,0.35)'; }}
          >
            <Send size={18} />
            {sending ? 'Scheduling...' : 'Send Scheduled SMS'}
          </button>
        </div>
      </form>
    </div>
  );
}
