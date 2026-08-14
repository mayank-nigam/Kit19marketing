import { useState } from 'react';
import {
  Send, Phone, Clock, Upload, Plus, ChevronDown, ChevronRight, Mic, Music, Users, FileSpreadsheet, AlertCircle
} from 'lucide-react';
import { toast } from 'react-toastify';

const dniNumbers = ['---Choose DNI Number---', '02245678901', '02245678902', '08045678901'];
const serviceTypes = ['---Choose Service Type---', 'Kit19', '80 Series'];
const appFlows = ['---Choose App Flow---', 'Welcome IVR', 'Payment Reminder', 'Order Confirmation', 'Feedback Collection'];
const audioFiles = ['---Choose Audio File---', 'Independence Day Offer.wav', 'Payment Reminder.wav', 'Welcome Message.wav', 'Rakhi Special.wav'];
const recipientCategories = ['Choose recipient category', 'Number or Numbers', 'Group or Groups', 'CSV Import'];
const hours = Array.from({ length: 12 }, (_, i) => String(i + 1).padStart(2, '0'));
const minutes = Array.from({ length: 60 }, (_, i) => String(i).padStart(2, '0'));

export default function SendVoice() {
  const [voiceType, setVoiceType] = useState('IVR');
  const [serviceType, setServiceType] = useState('');
  const [dniNumber, setDniNumber] = useState('');
  const [appFlow, setAppFlow] = useState('');
  const [broadcastDuration, setBroadcastDuration] = useState('60');
  const [audioFile, setAudioFile] = useState('');
  const [obdSender, setObdSender] = useState('');
  const [recipientCategory, setRecipientCategory] = useState('');
  const [mobileNumbers, setMobileNumbers] = useState('');
  const [csvFile, setCsvFile] = useState(null);
  const [showSchedule, setShowSchedule] = useState(false);
  const [scheduleDate, setScheduleDate] = useState('');
  const [scheduleHour, setScheduleHour] = useState('10');
  const [scheduleMinute, setScheduleMinute] = useState('00');
  const [scheduleAmPm, setScheduleAmPm] = useState('AM');

  const handleSend = () => {
    toast.success(voiceType === 'IVR' ? 'Voice broadcast sent successfully!' : 'Voice broadcast sent successfully!');
  };

  const handleSchedule = () => {
    if (!scheduleDate) {
      toast.warning('Please select a schedule date');
      return;
    }
    toast.success(`Voice broadcast scheduled for ${scheduleDate} ${scheduleHour}:${scheduleMinute} ${scheduleAmPm}`);
  };

  const getRecipientPlaceholder = () => {
    if (recipientCategory === 'Number or Numbers') return 'Please enter or paste the numbers here without 0 or 91. Enter one number per line.';
    if (recipientCategory === 'Group or Groups') return 'Please select Group(s) by clicking My Groups';
    if (recipientCategory === 'CSV Import') return 'Select a csv, xls or xlsx file with recipients mobiles in column A';
    return '';
  };

  const inputStyle = {
    width: '100%', padding: '12px 16px', border: '1.5px solid #e2e8f0',
    borderRadius: '10px', fontSize: '13px', outline: 'none', color: '#374151',
    background: '#f8fafc', transition: 'all 0.2s ease',
  };

  const labelStyle = {
    display: 'block', fontSize: '12px', fontWeight: 600, color: '#64748b',
    marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.3px',
  };

  return (
    <div style={{ padding: '24px', background: 'linear-gradient(180deg, #eff6ff 0%, #f8fafc 300px)', minHeight: 'calc(100vh - 52px)' }}>

      {/* Header */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        marginBottom: '24px', padding: '18px 24px', borderRadius: '14px',
        background: 'linear-gradient(135deg, #2a9629 0%, #43a047 50%, #1b7f4d 100%)',
        boxShadow: '0 4px 20px rgba(42,150,41,0.3)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <div style={{
            width: '44px', height: '44px', borderRadius: '12px',
            background: 'rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Send size={24} color="#fff" />
          </div>
          <h1 style={{ fontSize: '22px', fontWeight: 700, color: '#fff', margin: 0, letterSpacing: '-0.3px' }}>
            Compose Voice Broadcast
          </h1>
        </div>
      </div>

      {/* Main Form */}
      <div style={{
        maxWidth: '800px', margin: '0 auto', borderRadius: '14px',
        boxShadow: '0 1px 4px rgba(0,0,0,0.06)', border: '1px solid #e8f5e9',
        background: '#fff', overflow: 'hidden',
      }}>
        <div style={{ padding: '28px 32px' }}>

          {/* Voice Type */}
          <div style={{ marginBottom: '24px' }}>
            <label style={labelStyle}>Voice Type</label>
            <div style={{ display: 'flex', gap: '12px' }}>
              {[
                { value: 'IVR', label: 'IVR', icon: <Mic size={16} /> },
                { value: 'Play', label: 'Play', icon: <Music size={16} /> },
              ].map((type) => (
                <label
                  key={type.value}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '8px',
                    padding: '12px 24px', borderRadius: '10px',
                    border: voiceType === type.value ? '2px solid #2a9629' : '1.5px solid #e2e8f0',
                    background: voiceType === type.value ? '#f0fdf4' : '#fff',
                    cursor: 'pointer', transition: 'all 0.2s ease', fontWeight: 600, fontSize: '14px',
                    color: voiceType === type.value ? '#15803d' : '#64748b',
                  }}
                >
                  <input
                    type="radio"
                    name="voiceType"
                    value={type.value}
                    checked={voiceType === type.value}
                    onChange={(e) => setVoiceType(e.target.value)}
                    style={{ display: 'none' }}
                  />
                  {type.icon}
                  {type.label}
                </label>
              ))}
            </div>
          </div>

          {/* Service Type */}
          <div style={{ marginBottom: '24px' }}>
            <label style={labelStyle}>Service Type</label>
            <select
              value={serviceType}
              onChange={(e) => setServiceType(e.target.value)}
              style={inputStyle}
              onFocus={(e) => { e.target.style.borderColor = '#2a9629'; e.target.style.boxShadow = '0 0 0 3px rgba(42,150,41,0.1)'; }}
              onBlur={(e) => { e.target.style.borderColor = '#e2e8f0'; e.target.style.boxShadow = 'none'; }}
            >
              {serviceTypes.map((s) => (
                <option key={s} value={s === '---Choose Service Type---' ? '' : s}>{s}</option>
              ))}
            </select>
          </div>

          {/* IVR Fields */}
          {voiceType === 'IVR' && (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '24px' }}>
              <div>
                <label style={labelStyle}>DNI Number</label>
                <select
                  value={dniNumber}
                  onChange={(e) => setDniNumber(e.target.value)}
                  style={inputStyle}
                  onFocus={(e) => { e.target.style.borderColor = '#2a9629'; e.target.style.boxShadow = '0 0 0 3px rgba(42,150,41,0.1)'; }}
                  onBlur={(e) => { e.target.style.borderColor = '#e2e8f0'; e.target.style.boxShadow = 'none'; }}
                >
                  {dniNumbers.map((d) => (
                    <option key={d} value={d === '---Choose DNI Number---' ? '' : d}>{d}</option>
                  ))}
                </select>
              </div>
              <div>
                <label style={labelStyle}>App Flow</label>
                <select
                  value={appFlow}
                  onChange={(e) => setAppFlow(e.target.value)}
                  style={inputStyle}
                  onFocus={(e) => { e.target.style.borderColor = '#2a9629'; e.target.style.boxShadow = '0 0 0 3px rgba(42,150,41,0.1)'; }}
                  onBlur={(e) => { e.target.style.borderColor = '#e2e8f0'; e.target.style.boxShadow = 'none'; }}
                >
                  {appFlows.map((a) => (
                    <option key={a} value={a === '---Choose App Flow---' ? '' : a}>{a}</option>
                  ))}
                </select>
              </div>
              <div style={{ gridColumn: '1 / -1' }}>
                <label style={labelStyle}>Broadcast Duration (seconds)</label>
                <input
                  type="number"
                  value={broadcastDuration}
                  onChange={(e) => setBroadcastDuration(e.target.value)}
                  placeholder="Enter duration in seconds"
                  style={inputStyle}
                  onFocus={(e) => { e.target.style.borderColor = '#2a9629'; e.target.style.boxShadow = '0 0 0 3px rgba(42,150,41,0.1)'; }}
                  onBlur={(e) => { e.target.style.borderColor = '#e2e8f0'; e.target.style.boxShadow = 'none'; }}
                />
              </div>
            </div>
          )}

          {/* Play Fields */}
          {voiceType === 'Play' && (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '12px', alignItems: 'end', marginBottom: '24px' }}>
              <div>
                <label style={labelStyle}>Audio File</label>
                <select
                  value={audioFile}
                  onChange={(e) => setAudioFile(e.target.value)}
                  style={inputStyle}
                  onFocus={(e) => { e.target.style.borderColor = '#2a9629'; e.target.style.boxShadow = '0 0 0 3px rgba(42,150,41,0.1)'; }}
                  onBlur={(e) => { e.target.style.borderColor = '#e2e8f0'; e.target.style.boxShadow = 'none'; }}
                >
                  {audioFiles.map((a) => (
                    <option key={a} value={a === '---Choose Audio File---' ? '' : a}>{a}</option>
                  ))}
                </select>
              </div>
              <button
                onClick={() => toast.info('Upload Audio - Coming soon')}
                style={{
                  padding: '12px 16px', borderRadius: '10px',
                  background: 'linear-gradient(135deg, #2a9629, #43a047)', color: '#fff',
                  border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  transition: 'all 0.2s ease',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.transform = 'scale(1.05)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.transform = 'scale(1)'; }}
              >
                <Plus size={20} />
              </button>
            </div>
          )}

          {/* Recipient Category */}
          <div style={{ marginBottom: '24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{ flex: 1 }}>
                <label style={labelStyle}>Recipient Category</label>
                <select
                  value={recipientCategory}
                  onChange={(e) => setRecipientCategory(e.target.value)}
                  style={inputStyle}
                  onFocus={(e) => { e.target.style.borderColor = '#2a9629'; e.target.style.boxShadow = '0 0 0 3px rgba(42,150,41,0.1)'; }}
                  onBlur={(e) => { e.target.style.borderColor = '#e2e8f0'; e.target.style.boxShadow = 'none'; }}
                >
                  {recipientCategories.map((r) => (
                    <option key={r} value={r === 'Choose recipient category' ? '' : r}>{r}</option>
                  ))}
                </select>
              </div>
              <button
                onClick={() => toast.info('My Contacts - Coming soon')}
                style={{
                  padding: '12px 20px', borderRadius: '10px', marginTop: '22px',
                  background: 'linear-gradient(135deg, #2a9629, #43a047)', color: '#fff',
                  border: 'none', cursor: 'pointer', fontSize: '13px', fontWeight: 600,
                  display: 'flex', alignItems: 'center', gap: '6px', whiteSpace: 'nowrap',
                  boxShadow: '0 2px 8px rgba(42,150,41,0.25)',
                  transition: 'all 0.2s ease',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-1px)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; }}
              >
                <Users size={15} />
                My Contacts
              </button>
            </div>
          </div>

          {/* Numbers / Groups / CSV Input */}
          {recipientCategory === 'Number or Numbers' && (
            <div style={{ marginBottom: '24px' }}>
              <label style={labelStyle}>Enter Mobile Numbers</label>
              <textarea
                value={mobileNumbers}
                onChange={(e) => setMobileNumbers(e.target.value)}
                placeholder={getRecipientPlaceholder()}
                rows={4}
                style={{
                  ...inputStyle, resize: 'vertical', minHeight: '100px',
                }}
                onFocus={(e) => { e.target.style.borderColor = '#2a9629'; e.target.style.boxShadow = '0 0 0 3px rgba(42,150,41,0.1)'; }}
                onBlur={(e) => { e.target.style.borderColor = '#e2e8f0'; e.target.style.boxShadow = 'none'; }}
              />
            </div>
          )}

          {recipientCategory === 'Group or Groups' && (
            <div style={{ marginBottom: '24px' }}>
              <label style={labelStyle}>Select Groups</label>
              <textarea
                value={mobileNumbers}
                onChange={(e) => setMobileNumbers(e.target.value)}
                placeholder={getRecipientPlaceholder()}
                rows={4}
                style={{
                  ...inputStyle, resize: 'vertical', minHeight: '100px',
                }}
                onFocus={(e) => { e.target.style.borderColor = '#2a9629'; e.target.style.boxShadow = '0 0 0 3px rgba(42,150,41,0.1)'; }}
                onBlur={(e) => { e.target.style.borderColor = '#e2e8f0'; e.target.style.boxShadow = 'none'; }}
              />
            </div>
          )}

          {recipientCategory === 'CSV Import' && (
            <div style={{ marginBottom: '24px' }}>
              <label style={labelStyle}>Upload CSV File</label>
              <div style={{
                display: 'flex', alignItems: 'center', gap: '12px',
              }}>
                <label style={{
                  flex: 1, padding: '12px 16px', border: '2px dashed #e2e8f0', borderRadius: '10px',
                  background: '#f8fafc', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px',
                  transition: 'all 0.2s ease', fontSize: '13px', color: '#64748b',
                }}>
                  <Upload size={18} />
                  {csvFile ? csvFile.name : 'Click to upload csv, xls or xlsx file'}
                  <input
                    type="file"
                    accept=".csv,.xls,.xlsx"
                    onChange={(e) => setCsvFile(e.target.files[0])}
                    style={{ display: 'none' }}
                  />
                </label>
              </div>
              <div style={{
                marginTop: '10px', padding: '12px 16px', borderRadius: '8px',
                background: '#fffbeb', border: '1px solid #fde68a', fontSize: '12px', color: '#92400e',
              }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                  <AlertCircle size={16} style={{ marginTop: '2px', flexShrink: 0 }} />
                  <div>
                    <strong>Note!</strong>
                    <ul style={{ margin: '6px 0 0 0', paddingLeft: '16px', lineHeight: 1.8 }}>
                      <li>Do not prefix 0 or + or 91 before any number while importing from a file.</li>
                      <li>1st column must always be Country Code followed by a 10 digit mobile number.</li>
                      <li>To use a column value in the message, use #Column Name#.</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Schedule Toggle */}
          <div style={{
            borderTop: '1px solid #f1f5f9', paddingTop: '24px', marginTop: '8px',
          }}>
            <button
              onClick={() => setShowSchedule(!showSchedule)}
              style={{
                padding: '12px 24px', borderRadius: '10px',
                background: showSchedule ? 'linear-gradient(135deg, #f59e0b, #d97706)' : 'linear-gradient(135deg, #2a9629, #43a047)',
                color: '#fff', border: 'none', cursor: 'pointer', fontSize: '13px', fontWeight: 600,
                display: 'flex', alignItems: 'center', gap: '8px',
                boxShadow: showSchedule ? '0 2px 8px rgba(245,158,11,0.25)' : '0 2px 8px rgba(42,150,41,0.25)',
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-1px)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; }}
            >
              <Clock size={16} />
              {showSchedule ? "Don't Schedule" : 'Schedule Voice Broadcast'}
            </button>

            {showSchedule && (
              <div style={{
                marginTop: '20px', padding: '20px', borderRadius: '12px',
                background: 'linear-gradient(135deg, #fffbeb, #fef3c7)', border: '1px solid #fde68a',
              }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr auto', gap: '12px', alignItems: 'end' }}>
                  <div>
                    <label style={{ ...labelStyle, color: '#92400e' }}>Schedule Date</label>
                    <input
                      type="date"
                      value={scheduleDate}
                      onChange={(e) => setScheduleDate(e.target.value)}
                      style={{ ...inputStyle, background: '#fff' }}
                      onFocus={(e) => { e.target.style.borderColor = '#f59e0b'; e.target.style.boxShadow = '0 0 0 3px rgba(245,158,11,0.1)'; }}
                      onBlur={(e) => { e.target.style.borderColor = '#e2e8f0'; e.target.style.boxShadow = 'none'; }}
                    />
                  </div>
                  <div>
                    <label style={{ ...labelStyle, color: '#92400e' }}>Hour</label>
                    <select
                      value={scheduleHour}
                      onChange={(e) => setScheduleHour(e.target.value)}
                      style={{ ...inputStyle, background: '#fff' }}
                    >
                      {hours.map((h) => <option key={h} value={h}>{h}</option>)}
                    </select>
                  </div>
                  <div>
                    <label style={{ ...labelStyle, color: '#92400e' }}>Minute</label>
                    <select
                      value={scheduleMinute}
                      onChange={(e) => setScheduleMinute(e.target.value)}
                      style={{ ...inputStyle, background: '#fff' }}
                    >
                      {minutes.map((m) => <option key={m} value={m}>{m}</option>)}
                    </select>
                  </div>
                  <div>
                    <label style={{ ...labelStyle, color: '#92400e' }}>AM/PM</label>
                    <select
                      value={scheduleAmPm}
                      onChange={(e) => setScheduleAmPm(e.target.value)}
                      style={{ ...inputStyle, background: '#fff', minWidth: '80px' }}
                    >
                      <option value="AM">AM</option>
                      <option value="PM">PM</option>
                    </select>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', marginTop: '28px' }}>
            {showSchedule ? (
              <button
                onClick={handleSchedule}
                style={{
                  padding: '14px 36px', borderRadius: '12px',
                  background: 'linear-gradient(135deg, #f59e0b, #d97706)', color: '#fff',
                  border: 'none', cursor: 'pointer', fontSize: '15px', fontWeight: 700,
                  display: 'flex', alignItems: 'center', gap: '10px',
                  boxShadow: '0 4px 16px rgba(245,158,11,0.3)',
                  transition: 'all 0.2s ease',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 6px 20px rgba(245,158,11,0.4)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 16px rgba(245,158,11,0.3)'; }}
              >
                <Clock size={18} />
                Send Scheduled Voice Broadcast
              </button>
            ) : (
              <button
                onClick={handleSend}
                style={{
                  padding: '14px 36px', borderRadius: '12px',
                  background: 'linear-gradient(135deg, #2a9629, #43a047)', color: '#fff',
                  border: 'none', cursor: 'pointer', fontSize: '15px', fontWeight: 700,
                  display: 'flex', alignItems: 'center', gap: '10px',
                  boxShadow: '0 4px 16px rgba(42,150,41,0.3)',
                  transition: 'all 0.2s ease',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 6px 20px rgba(42,150,41,0.4)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 16px rgba(42,150,41,0.3)'; }}
              >
                <Send size={18} />
                Send Voice Broadcast
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
