import { useState } from 'react';
import {
  Search, Plus, Download, Music, Upload, Globe, Lock, RefreshCw,
  CheckCircle, X, FileAudio
} from 'lucide-react';
import { toast } from 'react-toastify';

const initialAudioList = [
  { LibraryId: 1, FileName: 'welcome_message', Path: '/audio/welcome_message.mp3', FileType: 'mp3', User_Login: 'admin', CreatedDate: '2024-01-10 10:30:00', Active: 1, AccessType: 0 },
  { LibraryId: 2, FileName: 'customer_support_ivr', Path: '/audio/customer_support_ivr.mp3', FileType: 'mp3', User_Login: 'admin', CreatedDate: '2024-01-15 14:20:00', Active: 1, AccessType: 1 },
  { LibraryId: 3, FileName: 'sales_promo_offer', Path: '/audio/sales_promo_offer.mp3', FileType: 'mp3', User_Login: 'marketing', CreatedDate: '2024-02-05 09:45:00', Active: 1, AccessType: 0 },
  { LibraryId: 4, FileName: 'payment_reminder', Path: '/audio/payment_reminder.mp3', FileType: 'mp3', User_Login: 'admin', CreatedDate: '2024-02-20 16:00:00', Active: 1, AccessType: 0 },
  { LibraryId: 5, FileName: 'feedback_request', Path: '/audio/feedback_request.mp3', FileType: 'mp3', User_Login: 'marketing', CreatedDate: '2024-03-10 11:15:00', Active: 0, AccessType: 1 },
  { LibraryId: 6, FileName: 'order_status_update', Path: '/audio/order_status_update.mp3', FileType: 'mp3', User_Login: 'admin', CreatedDate: '2024-03-25 08:30:00', Active: 1, AccessType: 0 },
  { LibraryId: 7, FileName: 'appointment_booking', Path: '/audio/appointment_booking.mp3', FileType: 'mp3', User_Login: 'admin', CreatedDate: '2024-04-05 13:40:00', Active: 1, AccessType: 0 },
  { LibraryId: 8, FileName: 'hr_helpdesk_ivr', Path: '/audio/hr_helpdesk_ivr.mp3', FileType: 'mp3', User_Login: 'admin', CreatedDate: '2024-04-15 10:00:00', Active: 0, AccessType: 1 },
];

const panelOverlay = {
  position: 'fixed', inset: 0, zIndex: 100,
  display: 'flex', justifyContent: 'flex-end',
  background: 'rgba(0,0,0,0.35)',
};

const panelContainer = {
  width: '55%', maxWidth: '750px', minWidth: '480px', height: '100%',
  background: '#fff', boxShadow: '-4px 0 20px rgba(0,0,0,0.15)',
  display: 'flex', flexDirection: 'column',
  animation: 'slideInRight 0.3s ease',
};

const labelStyle = {
  fontSize: '13px', fontWeight: 600, color: '#374151',
  display: 'block', marginBottom: '8px',
};

const inputStyle = {
  width: '100%', padding: '10px 14px', border: '1.5px solid #e2e8f0',
  borderRadius: '10px', fontSize: '14px', outline: 'none', boxSizing: 'border-box',
  transition: 'all 0.2s ease',
};

const iconBtn = {
  width: '32px', height: '32px', borderRadius: '9px',
  display: 'flex', alignItems: 'center', justifyContent: 'center',
  border: '1px solid #e2e8f0', cursor: 'pointer',
  transition: 'all 0.2s ease', background: '#f8fafc',
};

export default function UploadVoice() {
  const [audioList, setAudioList] = useState(initialAudioList);
  const [searchText, setSearchText] = useState('');
  const [showUploadPanel, setShowUploadPanel] = useState(false);
  const [formData, setFormData] = useState({ fileName: '', fileAccess: '0', file: null });

  const filteredList = searchText
    ? audioList.filter((audio) => audio.FileName.toLowerCase().includes(searchText.toLowerCase()))
    : audioList;

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const ext = file.name.split('.').pop().toLowerCase();
    if (ext !== 'mp3') {
      toast.error('Please upload only mp3 file');
      e.target.value = '';
      return;
    }
    setFormData({ ...formData, file });
    toast.success(`File selected: ${file.name}`);
  };

  const handleUpload = () => {
    if (!formData.fileName.trim()) {
      toast.error('Please enter file name');
      return;
    }
    if (!formData.file) {
      toast.error('Please choose an mp3 file');
      return;
    }
    const newAudio = {
      LibraryId: audioList.length + 1,
      FileName: formData.fileName,
      Path: `/audio/${formData.file.name}`,
      FileType: 'mp3',
      User_Login: 'admin',
      CreatedDate: new Date().toISOString().slice(0, 19).replace('T', ' '),
      Active: 1,
      AccessType: Number(formData.fileAccess),
    };
    setAudioList([newAudio, ...audioList]);
    toast.success('Audio file uploaded successfully');
    setShowUploadPanel(false);
    setFormData({ fileName: '', fileAccess: '0', file: null });
  };

  const toggleAccessType = (audio) => {
    setAudioList(audioList.map((item) =>
      item.LibraryId === audio.LibraryId
        ? { ...item, AccessType: item.AccessType === 0 ? 1 : 0 }
        : item
    ));
    toast.success(`Access type changed to ${audio.AccessType === 0 ? 'Public' : 'Private'}`);
  };

  const handleDownload = (audio) => {
    toast.success(`Downloading ${audio.FileName}.mp3...`);
  };

  const handleReset = () => {
    setFormData({ fileName: '', fileAccess: '0', file: null });
  };

  return (
    <div style={{
      padding: '24px 28px',
      background: 'linear-gradient(180deg, #eef6ef 0%, #f7f8fa 220px)',
      minHeight: 'calc(100vh - 52px)',
    }}>

      {/* Hero Header */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        flexWrap: 'wrap', gap: '16px', marginBottom: '22px',
        animation: 'fadeInUp 0.4s ease',
      }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{
              width: '44px', height: '44px', borderRadius: '13px',
              background: 'linear-gradient(135deg, #7c3aed, #8b5cf6)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 6px 16px rgba(124,58,237,0.3)',
            }}>
              <Music size={22} color="#fff" />
            </div>
            <div>
              <h1 style={{ fontSize: '24px', fontWeight: 800, color: '#0f172a', margin: 0, letterSpacing: '-0.4px' }}>
                Upload Voice - Audio Master
              </h1>
              <p style={{ fontSize: '13px', color: '#64748b', margin: '2px 0 0' }}>
                Upload and manage your audio files for voice campaigns
              </p>
            </div>
          </div>
        </div>
        <button
          onClick={() => { handleReset(); setShowUploadPanel(true); }}
          style={{
            display: 'flex', alignItems: 'center', gap: '8px',
            padding: '10px 20px', borderRadius: '10px',
            background: 'linear-gradient(135deg, #7c3aed, #8b5cf6)',
            color: '#fff', border: 'none', cursor: 'pointer',
            fontSize: '14px', fontWeight: 600,
            boxShadow: '0 4px 12px rgba(124,58,237,0.3)',
            transition: 'all 0.25s ease',
          }}
          onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 20px rgba(124,58,237,0.4)'; }}
          onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 12px rgba(124,58,237,0.3)'; }}
        >
          <Upload size={18} />
          Upload Audio
        </button>
      </div>

      {/* Main Card */}
      <div className="kit-card" style={{ overflow: 'hidden', animation: 'fadeInUp 0.5s ease' }}>
        {/* Toolbar */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          flexWrap: 'wrap', gap: '14px', padding: '16px 20px',
          borderBottom: '1px solid #f1f5f9',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ position: 'relative' }}>
              <Search size={15} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
              <input
                type="text"
                placeholder="Type file name to search..."
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                style={{
                  padding: '9px 14px 9px 36px', border: '1.5px solid #e2e8f0', borderRadius: '10px',
                  fontSize: '13px', width: '320px', outline: 'none', background: '#f8fafc',
                  transition: 'all 0.2s ease', color: '#1e293b',
                }}
                onFocus={(e) => { e.target.style.borderColor = '#7c3aed'; e.target.style.background = '#fff'; e.target.style.boxShadow = '0 0 0 3px rgba(124,58,237,0.12)'; }}
                onBlur={(e) => { e.target.style.borderColor = '#e2e8f0'; e.target.style.background = '#f8fafc'; e.target.style.boxShadow = 'none'; }}
              />
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <button
              onClick={() => toast.success('Audio list refreshed')}
              style={{
                display: 'flex', alignItems: 'center', gap: '6px',
                padding: '8px 16px', borderRadius: '10px', background: '#f1f5f9',
                color: '#475569', border: '1.5px solid #e2e8f0', cursor: 'pointer',
                fontSize: '13px', fontWeight: 600,
              }}
              onMouseEnter={(e) => { e.currentTarget.style.background = '#7c3aed'; e.currentTarget.style.color = '#fff'; e.currentTarget.style.borderColor = '#7c3aed'; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = '#f1f5f9'; e.currentTarget.style.color = '#475569'; e.currentTarget.style.borderColor = '#e2e8f0'; }}
            >
              <RefreshCw size={14} />
              Refresh
            </button>
            <span style={{
              padding: '6px 14px', borderRadius: '99px', fontSize: '12px', fontWeight: 600,
              background: 'linear-gradient(135deg, #7c3aed, #8b5cf6)', color: '#fff',
              boxShadow: '0 2px 8px rgba(124,58,237,0.25)',
            }}>
              {filteredList.length} Audio Files
            </span>
          </div>
        </div>

        {/* Table */}
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '1000px' }}>
            <thead>
              <tr>
                {['File Name', 'File', 'File Type', 'Created By', 'Created On', 'Active', 'Access Type', 'Actions'].map((col) => (
                  <th key={col} style={{
                    padding: '14px 20px', textAlign: 'left', fontSize: '11px', fontWeight: 700,
                    color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.8px',
                    background: '#f8fafc', borderBottom: '2px solid #eef2f7',
                    whiteSpace: 'nowrap',
                  }}>
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filteredList.length === 0 ? (
                <tr>
                  <td colSpan={8} style={{ padding: '70px', textAlign: 'center' }}>
                    <div style={{
                      width: '72px', height: '72px', borderRadius: '20px', margin: '0 auto 16px',
                      background: '#f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                      <FileAudio size={34} style={{ color: '#cbd5e1' }} />
                    </div>
                    <div style={{ color: '#64748b', fontSize: '15px', fontWeight: 600 }}>No audio files found</div>
                    <div style={{ color: '#94a3b8', fontSize: '13px', marginTop: '6px' }}>Click "Upload Audio" to add your first file</div>
                  </td>
                </tr>
              ) : (
                filteredList.map((audio, idx) => (
                  <tr key={audio.LibraryId} style={{
                    background: '#fff',
                    transition: 'background 0.15s ease',
                  }}
                    onMouseEnter={(e) => { e.currentTarget.style.background = '#f8f6fd'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.background = '#fff'; }}
                  >
                    <td style={{ padding: '15px 20px', borderBottom: '1px solid #f1f5f9' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <div style={{
                          width: '34px', height: '34px', borderRadius: '10px', flexShrink: 0,
                          background: 'linear-gradient(135deg, #ede9fe, #ddd6fe)',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                        }}>
                          <Music size={16} color="#7c3aed" />
                        </div>
                        <span style={{ fontSize: '14px', fontWeight: 600, color: '#0f172a' }}>
                          {audio.FileName}
                        </span>
                      </div>
                    </td>
                    <td style={{ padding: '15px 20px', borderBottom: '1px solid #f1f5f9' }}>
                      <audio controls preload="none" style={{ height: '32px', maxWidth: '220px' }}>
                        <source src={audio.Path} type="audio/mp3" />
                      </audio>
                    </td>
                    <td style={{ padding: '15px 20px', borderBottom: '1px solid #f1f5f9' }}>
                      <span style={{
                        display: 'inline-block', padding: '4px 12px', borderRadius: '99px',
                        fontSize: '11px', fontWeight: 700, textTransform: 'uppercase',
                        background: '#ede9fe', color: '#6d28d9',
                      }}>
                        {audio.FileType}
                      </span>
                    </td>
                    <td style={{ padding: '15px 20px', borderBottom: '1px solid #f1f5f9' }}>
                      <span style={{ fontSize: '13px', color: '#64748b' }}>
                        {audio.User_Login}
                      </span>
                    </td>
                    <td style={{ padding: '15px 20px', borderBottom: '1px solid #f1f5f9' }}>
                      <span style={{ fontSize: '13px', color: '#64748b' }}>
                        {audio.CreatedDate}
                      </span>
                    </td>
                    <td style={{ padding: '15px 20px', borderBottom: '1px solid #f1f5f9' }}>
                      <span style={{
                        display: 'inline-flex', alignItems: 'center', gap: '6px',
                        padding: '4px 12px', borderRadius: '99px', fontSize: '12px', fontWeight: 600,
                        background: audio.Active === 1 ? '#f0fdf4' : '#fef2f2',
                        color: audio.Active === 1 ? '#166534' : '#dc2626',
                        border: `1px solid ${audio.Active === 1 ? '#bbf7d0' : '#fecaca'}`,
                      }}>
                        <CheckCircle size={12} />
                        {audio.Active === 1 ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td style={{ padding: '15px 20px', borderBottom: '1px solid #f1f5f9' }}>
                      <button
                        onClick={() => toggleAccessType(audio)}
                        title={audio.AccessType === 0 ? 'Make Public' : 'Make Private'}
                        style={{
                          display: 'inline-flex', alignItems: 'center', gap: '6px',
                          padding: '6px 14px', borderRadius: '99px', cursor: 'pointer',
                          fontSize: '12px', fontWeight: 600, border: 'none',
                          background: audio.AccessType === 1 ? '#f0fdf4' : '#f1f5f9',
                          color: audio.AccessType === 1 ? '#166534' : '#64748b',
                          transition: 'all 0.2s ease',
                        }}
                        onMouseEnter={(e) => { e.currentTarget.style.transform = 'scale(1.05)'; }}
                        onMouseLeave={(e) => { e.currentTarget.style.transform = 'scale(1)'; }}
                      >
                        {audio.AccessType === 1 ? <Globe size={13} /> : <Lock size={13} />}
                        {audio.AccessType === 1 ? 'Public' : 'Private'}
                      </button>
                    </td>
                    <td style={{ padding: '15px 20px', borderBottom: '1px solid #f1f5f9' }}>
                      <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                        <button
                          onClick={() => handleDownload(audio)}
                          title="Download"
                          style={{ ...iconBtn, color: '#16a34a' }}
                          onMouseEnter={(e) => { e.currentTarget.style.background = '#f0fdf4'; e.currentTarget.style.borderColor = '#86efac'; }}
                          onMouseLeave={(e) => { e.currentTarget.style.background = '#f8fafc'; e.currentTarget.style.borderColor = '#e2e8f0'; }}
                        >
                          <Download size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* ========== UPLOAD AUDIO PANEL ========== */}
      {showUploadPanel && (
        <div style={panelOverlay} onClick={() => setShowUploadPanel(false)}>
          <div style={panelContainer} onClick={(e) => e.stopPropagation()}>
            <div style={{
              padding: '16px 24px', borderBottom: '1px solid #e5e7eb',
              display: 'flex', alignItems: 'center', gap: '10px',
            }}>
              <button
                onClick={() => setShowUploadPanel(false)}
                style={{
                  background: 'none', border: 'none', cursor: 'pointer',
                  color: '#7c3aed', fontSize: '20px', fontWeight: 700, padding: 0, lineHeight: 1,
                }}
              >
                &times;
              </button>
              <span style={{ fontSize: '16px', fontWeight: 600, color: '#7c3aed' }}>
                Upload Voice Master
              </span>
            </div>

            <div style={{ flex: 1, padding: '24px', overflowY: 'auto' }}>
              <div style={{ border: '1px solid #e5e7eb', borderRadius: '4px', overflow: 'hidden' }}>
                <div style={{
                  padding: '12px 16px', background: '#f9fafb',
                  borderBottom: '1px solid #e5e7eb', fontSize: '14px', fontWeight: 600, color: '#333',
                }}>
                  Upload New Audio File
                </div>

                <div style={{ padding: '20px 16px' }}>
                  <div style={{ marginBottom: '16px' }}>
                    <label style={labelStyle}>
                      File Name <span style={{ color: '#dc2626' }}>*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.fileName}
                      onChange={(e) => setFormData({ ...formData, fileName: e.target.value })}
                      placeholder="Enter file name (alphanumeric only)"
                      style={inputStyle}
                      onFocus={(e) => { e.target.style.borderColor = '#7c3aed'; e.target.style.boxShadow = '0 0 0 3px rgba(124,58,237,0.12)'; }}
                      onBlur={(e) => { e.target.style.borderColor = '#e2e8f0'; e.target.style.boxShadow = 'none'; }}
                    />
                  </div>

                  <div style={{ marginBottom: '16px' }}>
                    <label style={labelStyle}>File Access</label>
                    <select
                      value={formData.fileAccess}
                      onChange={(e) => setFormData({ ...formData, fileAccess: e.target.value })}
                      style={{ ...inputStyle, background: '#f8fafc', cursor: 'pointer' }}
                      onFocus={(e) => { e.target.style.borderColor = '#7c3aed'; e.target.style.boxShadow = '0 0 0 3px rgba(124,58,237,0.12)'; }}
                      onBlur={(e) => { e.target.style.borderColor = '#e2e8f0'; e.target.style.boxShadow = 'none'; }}
                    >
                      <option value="0">Private</option>
                      <option value="1">Public</option>
                    </select>
                  </div>

                  <div style={{ marginBottom: '16px' }}>
                    <label style={labelStyle}>
                      Choose mp3 file <span style={{ color: '#dc2626' }}>*</span>
                    </label>
                    <div style={{
                      border: '2px dashed #d8b4fe', borderRadius: '12px', padding: '30px',
                      textAlign: 'center', background: '#faf5ff', transition: 'all 0.2s ease',
                      cursor: 'pointer',
                    }}
                      onMouseEnter={(e) => { e.currentTarget.style.borderColor = '#7c3aed'; }}
                      onMouseLeave={(e) => { e.currentTarget.style.borderColor = '#d8b4fe'; }}
                    >
                      <Upload size={32} color="#a78bfa" style={{ marginBottom: '10px' }} />
                      <p style={{ fontSize: '14px', color: '#475569', margin: '0 0 8px' }}>
                        {formData.file ? formData.file.name : 'Click to upload MP3 file'}
                      </p>
                      <p style={{ fontSize: '12px', color: '#94a3b8', margin: 0 }}>
                        Only .mp3 files are allowed
                      </p>
                      <input
                        type="file"
                        accept=".mp3"
                        onChange={handleFileChange}
                        style={{ display: 'none' }}
                        id="audioUpload"
                      />
                      <label htmlFor="audioUpload" style={{
                        display: 'inline-block', marginTop: '12px', padding: '8px 20px',
                        borderRadius: '8px', background: '#ede9fe', color: '#6d28d9',
                        fontSize: '13px', fontWeight: 600, cursor: 'pointer',
                        border: '1px solid #ddd6fe', transition: 'all 0.2s ease',
                      }}>
                        Browse File
                      </label>
                    </div>
                  </div>

                  <div style={{
                    background: '#fffbeb', border: '1px solid #fde68a',
                    borderLeft: '4px solid #f59e0b', borderRadius: '10px',
                    padding: '12px 16px', display: 'flex', alignItems: 'flex-start', gap: '10px',
                  }}>
                    <X size={18} color="#d97706" style={{ flexShrink: 0, marginTop: '2px' }} />
                    <span style={{ fontSize: '12.5px', color: '#92400e', lineHeight: 1.6 }}>
                      <b>Note!</b> Special characters and spaces are not allowed in the file name. Please use only alphanumeric characters.
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div style={{
              padding: '14px 24px', borderTop: '1px solid #e5e7eb',
              display: 'flex', justifyContent: 'flex-end', alignItems: 'center',
              background: '#f9fafb',
            }}>
              <button
                onClick={handleUpload}
                style={{
                  padding: '8px 22px', borderRadius: '4px', fontSize: '14px', fontWeight: 600,
                  border: 'none', cursor: 'pointer',
                  background: '#7c3aed', color: '#fff',
                  display: 'flex', alignItems: 'center', gap: '6px',
                }}
              >
                <Upload size={14} />
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideInRight {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
      `}</style>
    </div>
  );
}
