import { useState, useRef } from 'react';
import {
  Send, Mail, Users, Upload, FileText, AlertCircle,
  ExternalLink, Paperclip, ChevronDown, Bold, Italic, Underline as UnderlineIcon,
  AlignLeft, AlignCenter, AlignRight, List, Indent, Type, Palette,
  Sparkles, Zap, MessageSquare, UserPlus
} from 'lucide-react';
import { toast } from 'react-toastify';

const RECIPIENT_OPTIONS = [
  { value: '', label: 'Choose recipient category' },
  { value: 'email', label: 'Email or Emails' },
  { value: 'group', label: 'Group or Groups' },
  { value: 'csv', label: 'CSV Import' },
];

export default function SendMail() {
  const [mailType, setMailType] = useState('transactional');
  const [fromEmail, setFromEmail] = useState('');
  const [replyTo, setReplyTo] = useState('');
  const [recipientCategory, setRecipientCategory] = useState('');
  const [mailMode, setMailMode] = useState('compose');
  const [templateName, setTemplateName] = useState('');
  const [subject, setSubject] = useState('');
  const [bodyContent, setBodyContent] = useState('');
  const [sending, setSending] = useState(false);
  const [showTemplateSearch, setShowTemplateSearch] = useState(false);
  const editorRef = useRef(null);

  const handleFromEmailChange = (e) => {
    const val = e.target.value;
    setFromEmail(val);
    setReplyTo(val);
  };

  const handleSend = async (e) => {
    e.preventDefault();
    if (!fromEmail) { toast.warning('Please select a From Email'); return; }
    if (!recipientCategory) { toast.warning('Please select a recipient category'); return; }
    if (!subject.trim()) { toast.warning('Please enter a subject'); return; }

    const content = editorRef.current?.innerHTML || bodyContent;
    if (!content || content === '<br>' || content.trim() === '') {
      toast.warning('Please enter mail content');
      return;
    }

    setSending(true);
    try {
      await new Promise((r) => setTimeout(r, 1500));
      toast.success('Mail sent successfully!');
      setSubject('');
      setBodyContent('');
      if (editorRef.current) editorRef.current.innerHTML = '';
    } catch {
      toast.error('Failed to send mail');
    } finally {
      setSending(false);
    }
  };

  const execCommand = (command, value = null) => {
    document.execCommand(command, false, value);
    editorRef.current?.focus();
  };

  return (
    <div style={{ padding: 0, minHeight: 'calc(100vh - 52px)' }}>

      {/* Main Content */}
      <div style={{
        padding: '28px 32px',
        background: 'linear-gradient(135deg, #eef6ef 0%, #f7f8fa 100%)',
        minHeight: 'calc(100vh - 52px)',
      }}>

        {/* Compose Mail Card */}
        <div style={{
          maxWidth: '960px', margin: '0 auto',
          borderRadius: '16px', overflow: 'hidden',
          boxShadow: '0 4px 24px rgba(0,0,0,0.08), 0 1px 4px rgba(0,0,0,0.04)',
          background: '#fff',
          animation: 'fadeInUp 0.4s ease',
        }}>

          {/* Hero Header */}
          <div style={{
            background: 'linear-gradient(135deg, #2a9629 0%, #43a047 50%, #66bb6a 100%)',
            padding: '24px 32px',
            position: 'relative',
            overflow: 'hidden',
          }}>
            <div style={{
              position: 'absolute', top: '-30px', right: '-20px',
              width: '120px', height: '120px',
              borderRadius: '50%',
              background: 'rgba(255,255,255,0.08)',
            }} />
            <div style={{
              position: 'absolute', bottom: '-40px', left: '30%',
              width: '160px', height: '160px',
              borderRadius: '50%',
              background: 'rgba(255,255,255,0.05)',
            }} />
            <div style={{ position: 'relative', zIndex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '6px' }}>
                <div style={{
                  width: '40px', height: '40px', borderRadius: '12px',
                  background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(8px)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <MessageSquare size={20} color="#fff" />
                </div>
                <h2 style={{ fontSize: '22px', fontWeight: 700, color: '#fff', margin: 0 }}>
                  Compose Mail
                </h2>
              </div>
              <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.85)', margin: 0 }}>
                Create and send professional emails to your audience
              </p>
            </div>
          </div>

          {/* Card Body */}
          <div style={{ padding: '28px 32px' }}>

            {/* Mail Type Toggle */}
            <div style={{
              display: 'flex', justifyContent: 'center', marginBottom: '28px',
            }}>
              <div style={{
                display: 'flex', gap: '4px', padding: '4px',
                background: '#f1f5f9', borderRadius: '12px',
              }}>
                <button
                  onClick={() => setMailType('transactional')}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '8px',
                    padding: '10px 24px', borderRadius: '10px',
                    border: 'none', fontSize: '13px', fontWeight: 600,
                    background: mailType === 'transactional' ? '#fff' : 'transparent',
                    color: mailType === 'transactional' ? '#2a9629' : '#64748b',
                    boxShadow: mailType === 'transactional' ? '0 2px 8px rgba(0,0,0,0.08)' : 'none',
                    cursor: 'pointer', transition: 'all 0.2s ease',
                  }}
                >
                  <Zap size={16} />
                  Transactional
                </button>
                <button
                  onClick={() => setMailType('promotional')}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '8px',
                    padding: '10px 24px', borderRadius: '10px',
                    border: 'none', fontSize: '13px', fontWeight: 600,
                    background: mailType === 'promotional' ? '#fff' : 'transparent',
                    color: mailType === 'promotional' ? '#2a9629' : '#64748b',
                    boxShadow: mailType === 'promotional' ? '0 2px 8px rgba(0,0,0,0.08)' : 'none',
                    cursor: 'pointer', transition: 'all 0.2s ease',
                  }}
                >
                  <Sparkles size={16} />
                  Promotional
                </button>
              </div>
            </div>

            {/* From Email + Add MailID */}
            <div style={{ marginBottom: '20px' }}>
              <label style={labelStyle}>From Email</label>
              <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                <div style={{ flex: 1, position: 'relative' }}>
                  <div style={inputWrapper}>
                    <Mail size={18} style={inputIcon} />
                    <select
                      value={fromEmail}
                      onChange={handleFromEmailChange}
                      style={selectInput}
                    >
                      <option value="">Select Email</option>
                      <option value="abcd@gmail.com">abcd@gmail.com</option>
                      <option value="contactus@email19.in">contactus@email19.in</option>
                      <option value="demo@email19.in">demo@email19.in</option>
                      <option value="mail@concepttc.com">mail@concepttc.com</option>
                      <option value="sales@pelsoftlabs.in">sales@pelsoftlabs.in</option>
                    </select>
                  </div>
                </div>
                <a
                  href="/add-mails"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={greenBtn}
                >
                  <ExternalLink size={15} />
                  Add MailID
                </a>
              </div>
            </div>

            {/* Reply To */}
            <div style={{ marginBottom: '20px' }}>
              <label style={labelStyle}>Reply To</label>
              <div style={inputWrapper}>
                <Mail size={18} style={inputIcon} />
                <input
                  type="email"
                  value={replyTo}
                  onChange={(e) => setReplyTo(e.target.value)}
                  placeholder="Reply To"
                  style={inputField}
                />
              </div>
            </div>

            {/* Max Recipients Note */}
            <div style={noteBox}>
              <AlertCircle size={15} color="#d97706" />
              <span>Maximum no. of recipients should not exceed 50,000</span>
            </div>

            {/* Recipient Category */}
            <div style={{ marginBottom: '24px' }}>
              <label style={labelStyle}>Recipient Category</label>
              <div style={selectWrapper}>
                <Users size={18} style={inputIcon} />
                <select
                  value={recipientCategory}
                  onChange={(e) => setRecipientCategory(e.target.value)}
                  style={selectInput}
                >
                  {RECIPIENT_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* ComposeMail / Template Toggle */}
            <div style={{
              display: 'flex', justifyContent: 'center', marginBottom: '24px',
            }}>
              <div style={{
                display: 'flex', gap: '4px', padding: '4px',
                background: '#f1f5f9', borderRadius: '12px',
              }}>
                <button
                  onClick={() => setMailMode('compose')}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '8px',
                    padding: '10px 24px', borderRadius: '10px',
                    border: 'none', fontSize: '13px', fontWeight: 600,
                    background: mailMode === 'compose' ? '#fff' : 'transparent',
                    color: mailMode === 'compose' ? '#2a9629' : '#64748b',
                    boxShadow: mailMode === 'compose' ? '0 2px 8px rgba(0,0,0,0.08)' : 'none',
                    cursor: 'pointer', transition: 'all 0.2s ease',
                  }}
                >
                  <Mail size={16} />
                  ComposeMail
                </button>
                <button
                  onClick={() => setMailMode('template')}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '8px',
                    padding: '10px 24px', borderRadius: '10px',
                    border: 'none', fontSize: '13px', fontWeight: 600,
                    background: mailMode === 'template' ? '#fff' : 'transparent',
                    color: mailMode === 'template' ? '#2a9629' : '#64748b',
                    boxShadow: mailMode === 'template' ? '0 2px 8px rgba(0,0,0,0.08)' : 'none',
                    cursor: 'pointer', transition: 'all 0.2s ease',
                  }}
                >
                  <FileText size={16} />
                  Template
                </button>
              </div>
            </div>

            {/* Template Search (shown when template mode) */}
            {mailMode === 'template' && (
              <div style={{
                marginBottom: '20px', padding: '16px 20px',
                background: '#f0fdf4', borderRadius: '12px',
                border: '1px solid #bbf7d0',
                animation: 'fadeIn 0.2s ease',
              }}>
                <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-end' }}>
                  <div style={{ flex: 1 }}>
                    <label style={labelStyle}>Template Name</label>
                    <div style={inputWrapper}>
                      <FileText size={18} style={inputIcon} />
                      <input
                        type="text"
                        value={templateName}
                        onChange={(e) => setTemplateName(e.target.value)}
                        placeholder="Search template..."
                        style={inputField}
                      />
                    </div>
                  </div>
                  <a
                    href="/add-mail-template"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={greenBtn}
                  >
                    Click To View
                  </a>
                </div>
              </div>
            )}

            {/* Subject */}
            <div style={{ marginBottom: '24px' }}>
              <label style={labelStyle}>Subject</label>
              <div style={inputWrapper}>
                <Type size={18} style={inputIcon} />
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Enter email subject..."
                  style={inputField}
                />
              </div>
            </div>

            {/* Rich Text Editor */}
            <div style={{ marginBottom: '28px' }}>
              <label style={labelStyle}>Body Content</label>
              <div style={{
                border: '2px solid #e2e8f0', borderRadius: '12px',
                overflow: 'hidden', background: '#fff',
                transition: 'border-color 0.2s ease',
              }}>
                {/* Toolbar */}
                <div style={{
                  display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '2px',
                  padding: '8px 12px', background: '#f8fafc',
                  borderBottom: '1px solid #e2e8f0',
                }}>
                  <button type="button" onClick={() => execCommand('bold')} style={toolbarBtn} title="Bold">
                    <Bold size={15} />
                  </button>
                  <button type="button" onClick={() => execCommand('italic')} style={toolbarBtn} title="Italic">
                    <Italic size={15} />
                  </button>
                  <button type="button" onClick={() => execCommand('underline')} style={toolbarBtn} title="Underline">
                    <UnderlineIcon size={15} />
                  </button>

                  <div style={toolbarDivider} />

                  <input
                    type="color"
                    defaultValue="#000000"
                    onChange={(e) => execCommand('foreColor', e.target.value)}
                    style={colorPicker}
                    title="Font Color"
                  />
                  <input
                    type="color"
                    defaultValue="#ffffff"
                    onChange={(e) => execCommand('hiliteColor', e.target.value)}
                    style={colorPicker}
                    title="Background Color"
                  />

                  <div style={toolbarDivider} />

                  <button type="button" onClick={() => execCommand('justifyLeft')} style={toolbarBtn} title="Align Left">
                    <AlignLeft size={15} />
                  </button>
                  <button type="button" onClick={() => execCommand('justifyCenter')} style={toolbarBtn} title="Align Center">
                    <AlignCenter size={15} />
                  </button>
                  <button type="button" onClick={() => execCommand('justifyRight')} style={toolbarBtn} title="Align Right">
                    <AlignRight size={15} />
                  </button>

                  <div style={toolbarDivider} />

                  <button type="button" onClick={() => execCommand('insertUnorderedList')} style={toolbarBtn} title="Bullet List">
                    <List size={15} />
                  </button>
                  <button type="button" onClick={() => execCommand('insertOrderedList')} style={toolbarBtn} title="Numbered List">
                    <List size={15} />
                  </button>

                  <div style={toolbarDivider} />

                  <button type="button" onClick={() => execCommand('outdent')} style={toolbarBtn} title="Outdent">
                    <Indent size={15} style={{ transform: 'scaleX(-1)' }} />
                  </button>
                  <button type="button" onClick={() => execCommand('indent')} style={toolbarBtn} title="Indent">
                    <Indent size={15} />
                  </button>

                  <div style={toolbarDivider} />

                  <select
                    onChange={(e) => execCommand('formatBlock', e.target.value)}
                    style={toolbarSelect}
                    defaultValue=""
                  >
                    <option value="" disabled>Paragraph</option>
                    <option value="p">Paragraph</option>
                    <option value="h1">Heading 1</option>
                    <option value="h2">Heading 2</option>
                    <option value="h3">Heading 3</option>
                    <option value="blockquote">Blockquote</option>
                  </select>

                  <select
                    onChange={(e) => execCommand('fontName', e.target.value)}
                    style={toolbarSelect}
                    defaultValue=""
                  >
                    <option value="" disabled>Font family</option>
                    <option value="Arial">Arial</option>
                    <option value="Helvetica">Helvetica</option>
                    <option value="Times New Roman">Times New Roman</option>
                    <option value="Courier New">Courier New</option>
                    <option value="Verdana">Verdana</option>
                    <option value="Georgia">Georgia</option>
                  </select>

                  <select
                    onChange={(e) => execCommand('fontSize', e.target.value)}
                    style={toolbarSelect}
                    defaultValue=""
                  >
                    <option value="" disabled>Font size</option>
                    <option value="1">Very small</option>
                    <option value="2">Tiny</option>
                    <option value="3">Small</option>
                    <option value="4">Normal</option>
                    <option value="5">Large</option>
                    <option value="6">Very large</option>
                    <option value="7">Huge</option>
                  </select>

                  <div style={toolbarDivider} />

                  <button type="button" onClick={() => execCommand('undo')} style={toolbarBtn} title="Undo">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="1 4 1 10 7 10" /><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10" /></svg>
                  </button>
                  <button type="button" onClick={() => execCommand('redo')} style={toolbarBtn} title="Redo">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 4 23 10 17 10" /><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" /></svg>
                  </button>

                  <div style={toolbarDivider} />

                  <button
                    type="button"
                    onClick={() => {
                      const html = prompt('Edit HTML:', editorRef.current?.innerHTML || '');
                      if (html !== null && editorRef.current) editorRef.current.innerHTML = html;
                    }}
                    style={toolbarBtn}
                    title="HTML Source"
                  >
                    <span style={{ fontSize: '11px', fontWeight: 700 }}>HTML</span>
                  </button>
                </div>

                {/* Editor Area */}
                <div
                  ref={editorRef}
                  contentEditable
                  suppressContentEditableWarning
                  onInput={() => setBodyContent(editorRef.current?.innerHTML || '')}
                  style={{
                    minHeight: '220px', padding: '18px 20px',
                    fontSize: '14px', color: '#333', lineHeight: 1.8,
                    outline: 'none', fontFamily: 'inherit',
                  }}
                  data-placeholder="Type your message here..."
                />
              </div>
            </div>

            {/* Send Button */}
            <div style={{
              display: 'flex', justifyContent: 'flex-end', gap: '12px',
              paddingTop: '8px', borderTop: '1px solid #f1f5f9',
            }}>
              <button
                onClick={handleSend}
                disabled={sending}
                style={{
                  display: 'flex', alignItems: 'center', gap: '10px',
                  padding: '14px 36px', borderRadius: '12px',
                  background: sending ? '#94a3b8' : 'linear-gradient(135deg, #2a9629, #43a047)',
                  color: '#fff', border: 'none',
                  cursor: sending ? 'not-allowed' : 'pointer',
                  fontSize: '15px', fontWeight: 700,
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  boxShadow: sending ? 'none' : '0 6px 20px rgba(42,150,41,0.35)',
                  transition: 'all 0.25s ease',
                  letterSpacing: '0.3px',
                }}
                onMouseEnter={(e) => {
                  if (!sending) {
                    e.currentTarget.style.transform = 'translateY(-2px)';
                    e.currentTarget.style.boxShadow = '0 10px 28px rgba(42,150,41,0.45)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!sending) {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 6px 20px rgba(42,150,41,0.35)';
                  }
                }}
              >
                <Send size={18} />
                Send Mail
              </button>
            </div>

          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-4px); }
          to { opacity: 1; transform: translateY(0); }
        }
        [contenteditable]:empty:before {
          content: attr(data-placeholder);
          color: #94a3b8;
          pointer-events: none;
        }
      `}</style>
    </div>
  );
}

const inputWrapper = {
  display: 'flex', alignItems: 'center',
  border: '2px solid #e2e8f0', borderRadius: '10px',
  background: '#f8fafc', transition: 'all 0.2s ease', overflow: 'hidden',
};

const inputIcon = {
  marginLeft: '14px', color: '#94a3b8', flexShrink: 0,
};

const inputField = {
  flex: 1, padding: '12px 14px', border: 'none', outline: 'none',
  fontSize: '13.5px', color: '#1e293b', background: 'transparent',
};

const selectWrapper = {
  display: 'flex', alignItems: 'center',
  border: '2px solid #e2e8f0', borderRadius: '10px',
  background: '#f8fafc', transition: 'all 0.2s ease', overflow: 'hidden',
};

const selectInput = {
  flex: 1, padding: '12px 14px', border: 'none', outline: 'none',
  fontSize: '13.5px', color: '#1e293b', background: 'transparent',
  cursor: 'pointer', appearance: 'none',
};

const labelStyle = {
  fontSize: '13px', fontWeight: 600, color: '#374151',
  marginBottom: '8px', display: 'block',
};

const greenBtn = {
  display: 'flex', alignItems: 'center', gap: '6px',
  padding: '12px 18px', borderRadius: '10px',
  background: 'linear-gradient(135deg, #2a9629, #43a047)',
  color: '#fff', textDecoration: 'none', fontSize: '13px', fontWeight: 600,
  whiteSpace: 'nowrap', boxShadow: '0 2px 8px rgba(42,150,41,0.3)',
  transition: 'all 0.2s ease', cursor: 'pointer', height: '44px',
  flexShrink: 0,
};

const noteBox = {
  display: 'flex', alignItems: 'center', gap: '8px',
  padding: '10px 14px', marginBottom: '20px', fontSize: '12.5px',
  color: '#92400e', background: '#fffbeb', borderRadius: '10px',
  border: '1px solid #fde68a',
};

const toolbarBtn = {
  width: '32px', height: '32px', borderRadius: '8px',
  display: 'flex', alignItems: 'center', justifyContent: 'center',
  border: 'none', background: 'transparent', cursor: 'pointer',
  color: '#555', transition: 'all 0.15s',
};

const toolbarSelect = {
  padding: '5px 8px', borderRadius: '6px', fontSize: '12px',
  border: '1px solid #e2e8f0', background: '#fff', color: '#555',
  cursor: 'pointer', outline: 'none',
};

const toolbarDivider = {
  width: '1px', height: '20px', background: '#e2e8f0', margin: '0 6px',
};

const colorPicker = {
  width: '26px', height: '26px', border: 'none', cursor: 'pointer',
  borderRadius: '6px',
};
