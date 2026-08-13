import { useState, useEffect } from 'react';
import { Plus, Trash2, Settings, Loader2, Clock, CheckCircle2, AlertCircle, Save, X, ChevronDown, MessageSquare } from 'lucide-react';
import { getSequenceById, insertSequence, updateSequence } from '../services/sequenceService';
import Modal from '../components/common/Modal';

const GREEN = '#2a9629';
const GREEN_LIGHT = '#f0fdf4';
const GREEN_DARK = '#238a23';
const GRAY_BORDER = '#e5e7eb';
const GRAY_TEXT = '#6b7280';
const GRAY_BG = '#f9fafb';

const sequenceTypes = [
  { value: 'Whatsapp', label: 'Whatsapp', icon: '💬', color: '#25d366', bg: '#dcfce7' },
  { value: 'General', label: 'General', icon: '📋', color: '#0ea5e9', bg: '#e0f2fe' },
  { value: 'Other Activity', label: 'Other Activity', icon: '⚡', color: '#f59e0b', bg: '#fef3c7' },
  { value: 'Mass Lead', label: 'Mass Lead', icon: '👥', color: '#8b5cf6', bg: '#ede9fe' },
  { value: 'Mass Enquiry', label: 'Mass Enquiry', icon: '📩', color: '#ef4444', bg: '#fee2e2' },
];

const actionTypesBySequenceType = {
  'Whatsapp': [
    { value: 'reply', label: 'Reply', icon: '💬' },
    { value: 'template', label: 'Whatsapp Template', icon: '📄' },
    { value: 'rcstemplate', label: 'RCS Template', icon: '📱' },
    { value: 'chatbot', label: 'Chatbot', icon: '🤖' },
    { value: 'voicebot', label: 'VoiceBot', icon: '📞' },
    { value: 'snippet', label: 'Snippet', icon: '✂️' },
    { value: 'webhook', label: 'Webhook', icon: '🔗' },
    { value: 'img', label: 'Image', icon: '🖼️' },
    { value: 'doc', label: 'Doc', icon: '📎' },
    { value: 'video', label: 'Video', icon: '🎬' },
    { value: 'addToList', label: 'Add To Unsubscribe List', icon: '📝' },
    { value: 'removeFromList', label: 'Remove From Unsubscribe List', icon: '🗑️' },
    { value: 'sendMail', label: 'Send Mail', icon: '📧' },
    { value: 'sendSMS', label: 'Send SMS', icon: '💬' },
    { value: 'sendVoice', label: 'Send Voice', icon: '🔊' },
    { value: 'updateRecord', label: 'Update Record', icon: '✏️' },
    { value: 'createTicket', label: 'Create A Ticket', icon: '🎫' },
    { value: 'reAssignLead', label: 'ReAssign Lead', icon: '👤' },
    { value: 'addCommonTag', label: 'Add Tag', icon: '🏷️' },
    { value: 'removeCommonTag', label: 'Remove Tag', icon: '🏷️' },
    { value: 'addfollowup', label: 'Add Followup', icon: '📅' },
    { value: 'addAppointment', label: 'Add Appointment', icon: '📆' },
    { value: 'createTask', label: 'Add Task', icon: '✅' },
    { value: 'addDeal', label: 'Add Deal', icon: '💰' },
    { value: 'addToLead', label: 'Add To Lead', icon: '👤' },
    { value: 'addSegment', label: 'Add to segment', icon: '📊' },
    { value: 'addNotes', label: 'Add Notes', icon: '📝' },
    { value: 'removeSegment', label: 'Remove from segment', icon: '📊' },
  ],
  'General': [
    { value: 'reply', label: 'Reply', icon: '💬' },
    { value: 'template', label: 'Whatsapp Template', icon: '📄' },
    { value: 'rcstemplate', label: 'RCS Template', icon: '📱' },
    { value: 'chatbot', label: 'Chatbot', icon: '🤖' },
    { value: 'voicebot', label: 'VoiceBot', icon: '📞' },
    { value: 'snippet', label: 'Snippet', icon: '✂️' },
    { value: 'webhook', label: 'Webhook', icon: '🔗' },
    { value: 'img', label: 'Image', icon: '🖼️' },
    { value: 'doc', label: 'Doc', icon: '📎' },
    { value: 'video', label: 'Video', icon: '🎬' },
    { value: 'addToList', label: 'Add To Unsubscribe List', icon: '📝' },
    { value: 'removeFromList', label: 'Remove From Unsubscribe List', icon: '🗑️' },
    { value: 'sendMail', label: 'Send Mail', icon: '📧' },
    { value: 'sendSMS', label: 'Send SMS', icon: '💬' },
    { value: 'sendVoice', label: 'Send Voice', icon: '🔊' },
    { value: 'updateRecord', label: 'Update Record', icon: '✏️' },
    { value: 'createTicket', label: 'Create A Ticket', icon: '🎫' },
    { value: 'reAssignLead', label: 'ReAssign Lead', icon: '👤' },
    { value: 'addCommonTag', label: 'Add Tag', icon: '🏷️' },
    { value: 'removeCommonTag', label: 'Remove Tag', icon: '🏷️' },
    { value: 'addfollowup', label: 'Add Followup', icon: '📅' },
    { value: 'addAppointment', label: 'Add Appointment', icon: '📆' },
    { value: 'createTask', label: 'Add Task', icon: '✅' },
    { value: 'addDeal', label: 'Add Deal', icon: '💰' },
    { value: 'addToLead', label: 'Add To Lead', icon: '👤' },
    { value: 'addSegment', label: 'Add to segment', icon: '📊' },
    { value: 'addNotes', label: 'Add Notes', icon: '📝' },
    { value: 'removeSegment', label: 'Remove from segment', icon: '📊' },
  ],
  'Other Activity': [
    { value: 'reply', label: 'Reply', icon: '💬' },
    { value: 'template', label: 'Whatsapp Template', icon: '📄' },
    { value: 'rcstemplate', label: 'RCS Template', icon: '📱' },
    { value: 'chatbot', label: 'Chatbot', icon: '🤖' },
    { value: 'voicebot', label: 'VoiceBot', icon: '📞' },
    { value: 'snippet', label: 'Snippet', icon: '✂️' },
    { value: 'webhook', label: 'Webhook', icon: '🔗' },
    { value: 'img', label: 'Image', icon: '🖼️' },
    { value: 'doc', label: 'Doc', icon: '📎' },
    { value: 'video', label: 'Video', icon: '🎬' },
    { value: 'addToList', label: 'Add To Unsubscribe List', icon: '📝' },
    { value: 'removeFromList', label: 'Remove From Unsubscribe List', icon: '🗑️' },
    { value: 'sendMail', label: 'Send Mail', icon: '📧' },
    { value: 'sendSMS', label: 'Send SMS', icon: '💬' },
    { value: 'sendVoice', label: 'Send Voice', icon: '🔊' },
    { value: 'updateRecord', label: 'Update Record', icon: '✏️' },
    { value: 'createTicket', label: 'Create A Ticket', icon: '🎫' },
    { value: 'reAssignLead', label: 'ReAssign Lead', icon: '👤' },
    { value: 'addCommonTag', label: 'Add Tag', icon: '🏷️' },
    { value: 'removeCommonTag', label: 'Remove Tag', icon: '🏷️' },
    { value: 'addfollowup', label: 'Add Followup', icon: '📅' },
    { value: 'addAppointment', label: 'Add Appointment', icon: '📆' },
    { value: 'createTask', label: 'Add Task', icon: '✅' },
    { value: 'addDeal', label: 'Add Deal', icon: '💰' },
    { value: 'addToLead', label: 'Add To Lead', icon: '👤' },
    { value: 'addSegment', label: 'Add to segment', icon: '📊' },
    { value: 'addNotes', label: 'Add Notes', icon: '📝' },
    { value: 'removeSegment', label: 'Remove from segment', icon: '📊' },
  ],
  'Mass Lead': [
    { value: 'template', label: 'Whatsapp Template', icon: '📄' },
    { value: 'rcstemplate', label: 'RCS Template', icon: '📱' },
    { value: 'voicebot', label: 'VoiceBot', icon: '📞' },
    { value: 'sendMail', label: 'Send Mail', icon: '📧' },
    { value: 'sendSMS', label: 'Send SMS', icon: '💬' },
    { value: 'sendVoice', label: 'Send Voice', icon: '🔊' },
    { value: 'updateRecordLead', label: 'Update Record', icon: '✏️' },
    { value: 'createTicket', label: 'Create A Ticket', icon: '🎫' },
    { value: 'reAssignLead', label: 'ReAssign Lead', icon: '👤' },
    { value: 'addEnquiryTag', label: 'Add Tag', icon: '🏷️' },
    { value: 'removeEnquiryTag', label: 'Remove Tag', icon: '🏷️' },
    { value: 'addfollowup', label: 'Add Followup', icon: '📅' },
    { value: 'addScore', label: 'Add/Deduct score to lead', icon: '⭐' },
    { value: 'addAppointment', label: 'Add Appointment', icon: '📆' },
    { value: 'createTask', label: 'Add Task', icon: '✅' },
    { value: 'addDeal', label: 'Add Deal', icon: '💰' },
    { value: 'addSegment', label: 'Add to segment', icon: '📊' },
    { value: 'addNotes', label: 'Add Notes', icon: '📝' },
    { value: 'removeSegment', label: 'Remove from segment', icon: '📊' },
  ],
  'Mass Enquiry': [
    { value: 'template', label: 'Whatsapp Template', icon: '📄' },
    { value: 'rcstemplate', label: 'RCS Template', icon: '📱' },
    { value: 'voicebot', label: 'VoiceBot', icon: '📞' },
    { value: 'sendMail', label: 'Send Mail', icon: '📧' },
    { value: 'sendSMS', label: 'Send SMS', icon: '💬' },
    { value: 'sendVoice', label: 'Send Voice', icon: '🔊' },
    { value: 'updateRecordLead', label: 'Update Record', icon: '✏️' },
    { value: 'addEnquiryScore', label: 'Add Enquiry Score', icon: '⭐' },
    { value: 'addEnquiryTag', label: 'Add Tag', icon: '🏷️' },
    { value: 'removeEnquiryTag', label: 'Remove Tag', icon: '🏷️' },
    { value: 'addSegment', label: 'Add to segment', icon: '📊' },
    { value: 'addfollowup', label: 'Add Followup', icon: '📅' },
    { value: 'removeSegment', label: 'Remove from segment', icon: '📊' },
    { value: 'addToLead', label: 'Add To Lead', icon: '👤' },
  ],
};

const timeUnits = [
  { value: 'Seconds', label: 'Seconds' },
  { value: 'Minutes', label: 'Minutes' },
  { value: 'Hour', label: 'Hour' },
  { value: 'Day', label: 'Day' },
];

const hoursOptions = [
  { value: 'Anytime', label: 'Anytime' },
  { value: 'between', label: 'Send Between' },
];

const daysOptions = [
  { value: 'Anyday', label: 'Anyday' },
  { value: 'Mon', label: 'Monday' },
  { value: 'Tue', label: 'Tuesday' },
  { value: 'Wed', label: 'Wednesday' },
  { value: 'Thu', label: 'Thursday' },
  { value: 'Fri', label: 'Friday' },
  { value: 'Sat', label: 'Saturday' },
  { value: 'Sun', label: 'Sunday' },
];

const emptyAction = {
  timeInterval: '1',
  timeUnit: 'Minutes',
  actionType: '',
  actionTypeLabel: '',
  hours: 'Anytime',
  days: 'Anyday',
  timeFrom: '09:00',
  timeTo: '18:00',
  actionDetails: '',
  actionDetailsSummary: '',
};

const actionPopupTitles = {
  reply: 'Reply Message',
  template: 'WhatsApp Template',
  rcstemplate: 'RCS Template',
  chatbot: 'Chatbot Setting',
  voicebot: 'VoiceBot Setting',
  snippet: 'Snippet Setting',
  webhook: 'Webhook Setting',
  img: 'Upload Image',
  doc: 'Upload Document',
  video: 'Upload Video',
  sendMail: 'Send Email',
  sendSMS: 'Send SMS',
  sendVoice: 'Send Voice',
  updateRecord: 'Update Record',
  updateRecordLead: 'Update Record',
  createTicket: 'Create Ticket',
  reAssignLead: 'ReAssign Lead',
  addCommonTag: 'Add Tag',
  removeCommonTag: 'Remove Tag',
  addEnquiryTag: 'Add Tag',
  removeEnquiryTag: 'Remove Tag',
  addfollowup: 'Add Followup',
  addAppointment: 'Add Appointment',
  createTask: 'Add Task',
  addDeal: 'Add Deal',
  addToLead: 'Add To Lead',
  addSegment: 'Add to Segment',
  removeSegment: 'Remove from Segment',
  addNotes: 'Add Notes',
  addScore: 'Add Score',
  addEnquiryScore: 'Add Enquiry Score',
  addToList: 'Add To Unsubscribe List',
  removeFromList: 'Remove From Unsubscribe List',
};

const actionPopupIcons = {
  reply: '💬', template: '📄', rcstemplate: '📱', chatbot: '🤖', voicebot: '📞',
  snippet: '✂️', webhook: '🔗', img: '🖼️', doc: '📎', video: '🎬',
  sendMail: '📧', sendSMS: '💬', sendVoice: '🔊', updateRecord: '✏️',
  updateRecordLead: '✏️', createTicket: '🎫', reAssignLead: '👤',
  addCommonTag: '🏷️', removeCommonTag: '🏷️', addEnquiryTag: '🏷️', removeEnquiryTag: '🏷️',
  addfollowup: '📅', addAppointment: '📆', createTask: '✅', addDeal: '💰',
  addToLead: '👤', addSegment: '📊', removeSegment: '📊', addNotes: '📝',
  addScore: '⭐', addEnquiryScore: '⭐', addToList: '📝', removeFromList: '🗑️',
};

function getSummaryFromDetails(actionType, details) {
  if (!details || Object.keys(details).length === 0) return '';
  switch (actionType) {
    case 'reply':
      return details.message || '';
    case 'template':
      return details.templateId ? `Template: ${details.templateId}, Category: ${details.templateCategory || 'N/A'}, Lang: ${details.templateLanguage || 'N/A'}` : '';
    case 'rcstemplate':
      return details.rcsTemplateId ? `RCS Template: ${details.rcsTemplateId}` : '';
    case 'chatbot':
      return details.chatbotId ? `Chatbot: ${details.chatbotId}` : '';
    case 'voicebot':
      return details.voiceBotId ? `VoiceBotName: ${details.voiceBotId}, From Number: ${details.fromNumber || 'N/A'}` : '';
    case 'snippet':
      return details.snippetId ? `Snippet: ${details.snippetId}` : '';
    case 'webhook':
      return details.webhookUrl || '';
    case 'img':
      return details.imageFile || '';
    case 'doc':
      return details.docFile || '';
    case 'video':
      return details.videoFile || '';
    case 'sendMail':
      return details.mailSubject ? `Subject: ${details.mailSubject}` : '';
    case 'sendSMS':
      return details.smsMessage ? `SMS: ${details.smsMessage.substring(0, 50)}${details.smsMessage.length > 50 ? '...' : ''}` : '';
    case 'sendVoice':
      return details.voiceTemplate ? `Voice Template: ${details.voiceTemplate}` : '';
    case 'updateRecord':
    case 'updateRecordLead':
      return details.updateField ? `Field: ${details.updateField}, Value: ${details.updateValue || ''}` : '';
    case 'createTicket':
      return details.ticketSubject ? `Subject: ${details.ticketSubject}` : '';
    case 'reAssignLead':
      return 'ReAssign per lead assignment rules';
    case 'addCommonTag':
    case 'addEnquiryTag':
      return details.tags?.length ? `Tags: ${details.tags.join(', ')}` : '';
    case 'removeCommonTag':
    case 'removeEnquiryTag':
      return details.removeTags?.length ? `Tags: ${details.removeTags.join(', ')}` : '';
    case 'addfollowup':
      return details.followupDate ? `Date: ${details.followupDate} ${details.followupTime || ''}` : '';
    case 'addAppointment':
      return details.appointmentDate ? `Date: ${details.appointmentDate} ${details.appointmentTime || ''}` : '';
    case 'createTask':
      return details.taskSubject ? `Subject: ${details.taskSubject}` : '';
    case 'addDeal':
      return details.dealName ? `Deal: ${details.dealName}, Amount: ${details.dealAmount || ''}` : '';
    case 'addToLead':
      return 'Convert enquiry to lead';
    case 'addSegment':
    case 'removeSegment':
      return details.segmentId ? `Segment: ${details.segmentId} (${details.segmentType || 'lead'})` : '';
    case 'addNotes':
      return details.notes || '';
    case 'addScore':
    case 'addEnquiryScore':
      return details.score ? `Score: ${details.score}` : '';
    case 'addToList':
      return 'Add to unsubscribe list';
    case 'removeFromList':
      return 'Remove from unsubscribe list';
    default:
      return '';
  }
}

const popupAnimations = `
@keyframes popupOverlayIn {
  from { opacity: 0; }
  to { opacity: 1; }
}
@keyframes popupScaleIn {
  from { opacity: 0; transform: scale(0.95) translateY(10px); }
  to { opacity: 1; transform: scale(1) translateY(0); }
}
@keyframes shimmer {
  0% { background-position: -200% 0; }
  100% { background-position: 200% 0; }
}
`;

if (!document.getElementById('add-sequence-styles')) {
  const tag = document.createElement('style');
  tag.id = 'add-sequence-styles';
  tag.textContent = popupAnimations;
  document.head.appendChild(tag);
}

function ActionPopup({ actionType, details, onSave, onClose }) {
  const [localDetails, setLocalDetails] = useState({ ...details });

  const handleChange = (field, value) => {
    setLocalDetails((prev) => ({ ...prev, [field]: value }));
  };

  const labelStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    fontSize: '12px',
    fontWeight: 600,
    color: '#374151',
    marginBottom: '7px',
    letterSpacing: '0.2px',
  };

  const fieldGroupStyle = { marginBottom: '18px' };

  const popupIcon = actionPopupIcons[actionType] || '⚙️';
  const popupTitle = actionPopupTitles[actionType] || 'Configure Action';

  const renderFields = () => {
    switch (actionType) {
      case 'reply':
        return (
          <div style={fieldGroupStyle}>
            <label style={labelStyle}>
              <MessageSquare size={13} style={{ color: GREEN }} /> Reply Message
            </label>
            <textarea
              value={localDetails.message || ''}
              onChange={(e) => handleChange('message', e.target.value)}
              placeholder="Enter reply message. Use #placeholder# for dynamic fields."
              rows={4}
              style={{
                width: '100%', boxSizing: 'border-box', padding: '12px 14px',
                border: `1.5px solid ${GRAY_BORDER}`, borderRadius: '10px',
                fontSize: '13px', outline: 'none', background: '#fafbfc',
                resize: 'vertical', lineHeight: '1.6', transition: 'all 0.25s ease',
                fontFamily: 'inherit',
              }}
              onFocus={(e) => { e.target.style.borderColor = GREEN; e.target.style.boxShadow = '0 0 0 3px rgba(42,150,41,0.1)'; e.target.style.background = '#fff'; }}
              onBlur={(e) => { e.target.style.borderColor = GRAY_BORDER; e.target.style.boxShadow = 'none'; e.target.style.background = '#fafbfc'; }}
            />
            <div style={{ fontSize: '11px', color: GRAY_TEXT, marginTop: '8px', display: 'flex', alignItems: 'center', gap: '5px', padding: '6px 10px', background: '#f0f7ff', borderRadius: '6px', border: '1px solid #d0e3f7' }}>
              <AlertCircle size={12} style={{ color: '#3b82f6', flexShrink: 0 }} />
              Placeholders: #lead.Name#, #lead.Company#, #lead.Phone#
            </div>
          </div>
        );

      case 'template':
        return (
          <>
            <div style={fieldGroupStyle}>
              <label style={labelStyle}>
                <span style={{ fontSize: '14px' }}>📄</span> WhatsApp Template
              </label>
              <div style={{ position: 'relative' }}>
                <select value={localDetails.templateId || ''} onChange={(e) => handleChange('templateId', e.target.value)}
                  style={{
                    width: '100%', boxSizing: 'border-box', padding: '10px 36px 10px 12px',
                    border: `1.5px solid ${GRAY_BORDER}`, borderRadius: '10px',
                    fontSize: '13px', outline: 'none', background: '#fafbfc',
                    appearance: 'none', cursor: 'pointer', transition: 'all 0.25s ease',
                  }}
                  onFocus={(e) => { e.target.style.borderColor = GREEN; e.target.style.boxShadow = '0 0 0 3px rgba(42,150,41,0.1)'; e.target.style.background = '#fff'; }}
                  onBlur={(e) => { e.target.style.borderColor = GRAY_BORDER; e.target.style.boxShadow = 'none'; e.target.style.background = '#fafbfc'; }}>
                  <option value="">Select Template</option>
                  <option value="1">Welcome Message</option>
                  <option value="2">Follow Up</option>
                  <option value="3">Thank You</option>
                </select>
                <ChevronDown size={14} style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', color: GRAY_TEXT, pointerEvents: 'none' }} />
              </div>
            </div>
            <div style={fieldGroupStyle}>
              <label style={labelStyle}>
                <span style={{ fontSize: '14px' }}>🏷️</span> Template Category
              </label>
              <div style={{ position: 'relative' }}>
                <select value={localDetails.templateCategory || 'AUTO_REPLY'} onChange={(e) => handleChange('templateCategory', e.target.value)}
                  style={{
                    width: '100%', boxSizing: 'border-box', padding: '10px 36px 10px 12px',
                    border: `1.5px solid ${GRAY_BORDER}`, borderRadius: '10px',
                    fontSize: '13px', outline: 'none', background: '#fafbfc',
                    appearance: 'none', cursor: 'pointer', transition: 'all 0.25s ease',
                  }}
                  onFocus={(e) => { e.target.style.borderColor = GREEN; e.target.style.boxShadow = '0 0 0 3px rgba(42,150,41,0.1)'; e.target.style.background = '#fff'; }}
                  onBlur={(e) => { e.target.style.borderColor = GRAY_BORDER; e.target.style.boxShadow = 'none'; e.target.style.background = '#fafbfc'; }}>
                  <option value="ACCOUNT_UPDATE">Account Update</option>
                  <option value="PAYMENT_UPDATE">Payment Update</option>
                  <option value="SHIPPING_UPDATE">Shipping Update</option>
                  <option value="APPOINTMENT_UPDATE">Appointment Update</option>
                  <option value="ISSUE_RESOLUTION">Issue Resolution</option>
                  <option value="AUTO_REPLY">Auto Reply</option>
                </select>
                <ChevronDown size={14} style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', color: GRAY_TEXT, pointerEvents: 'none' }} />
              </div>
            </div>
            <div style={fieldGroupStyle}>
              <label style={labelStyle}>
                <span style={{ fontSize: '14px' }}>🌐</span> Template Language
              </label>
              <div style={{ position: 'relative' }}>
                <select value={localDetails.templateLanguage || 'en'} onChange={(e) => handleChange('templateLanguage', e.target.value)}
                  style={{
                    width: '100%', boxSizing: 'border-box', padding: '10px 36px 10px 12px',
                    border: `1.5px solid ${GRAY_BORDER}`, borderRadius: '10px',
                    fontSize: '13px', outline: 'none', background: '#fafbfc',
                    appearance: 'none', cursor: 'pointer', transition: 'all 0.25s ease',
                  }}
                  onFocus={(e) => { e.target.style.borderColor = GREEN; e.target.style.boxShadow = '0 0 0 3px rgba(42,150,41,0.1)'; e.target.style.background = '#fff'; }}
                  onBlur={(e) => { e.target.style.borderColor = GRAY_BORDER; e.target.style.boxShadow = 'none'; e.target.style.background = '#fafbfc'; }}>
                  <option value="en">English</option>
                  <option value="hi">Hindi</option>
                  <option value="ar">Arabic</option>
                  <option value="fr">French</option>
                  <option value="de">German</option>
                  <option value="es">Spanish</option>
                </select>
                <ChevronDown size={14} style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', color: GRAY_TEXT, pointerEvents: 'none' }} />
              </div>
            </div>
          </>
        );

      case 'rcstemplate':
        return (
          <div style={fieldGroupStyle}>
            <label style={labelStyle}>
              <span style={{ fontSize: '14px' }}>📱</span> RCS Template
            </label>
            <div style={{ position: 'relative' }}>
              <select value={localDetails.rcsTemplateId || ''} onChange={(e) => handleChange('rcsTemplateId', e.target.value)}
                style={{
                  width: '100%', boxSizing: 'border-box', padding: '10px 36px 10px 12px',
                  border: `1.5px solid ${GRAY_BORDER}`, borderRadius: '10px',
                  fontSize: '13px', outline: 'none', background: '#fafbfc',
                  appearance: 'none', cursor: 'pointer', transition: 'all 0.25s ease',
                }}
                onFocus={(e) => { e.target.style.borderColor = GREEN; e.target.style.boxShadow = '0 0 0 3px rgba(42,150,41,0.1)'; e.target.style.background = '#fff'; }}
                onBlur={(e) => { e.target.style.borderColor = GRAY_BORDER; e.target.style.boxShadow = 'none'; e.target.style.background = '#fafbfc'; }}>
                <option value="">Select RCS Template</option>
                <option value="1">Promotional Card</option>
                <option value="2">Carousel Template</option>
              </select>
              <ChevronDown size={14} style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', color: GRAY_TEXT, pointerEvents: 'none' }} />
            </div>
          </div>
        );

      case 'chatbot':
        return (
          <div style={fieldGroupStyle}>
            <label style={labelStyle}>
              <span style={{ fontSize: '14px' }}>🤖</span> Chatbot
            </label>
            <div style={{ position: 'relative' }}>
              <select value={localDetails.chatbotId || ''} onChange={(e) => handleChange('chatbotId', e.target.value)}
                style={{
                  width: '100%', boxSizing: 'border-box', padding: '10px 36px 10px 12px',
                  border: `1.5px solid ${GRAY_BORDER}`, borderRadius: '10px',
                  fontSize: '13px', outline: 'none', background: '#fafbfc',
                  appearance: 'none', cursor: 'pointer', transition: 'all 0.25s ease',
                }}
                onFocus={(e) => { e.target.style.borderColor = GREEN; e.target.style.boxShadow = '0 0 0 3px rgba(42,150,41,0.1)'; e.target.style.background = '#fff'; }}
                onBlur={(e) => { e.target.style.borderColor = GRAY_BORDER; e.target.style.boxShadow = 'none'; e.target.style.background = '#fafbfc'; }}>
                <option value="">Select Chatbot</option>
                <option value="1">Support Bot</option>
                <option value="2">Sales Bot</option>
              </select>
              <ChevronDown size={14} style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', color: GRAY_TEXT, pointerEvents: 'none' }} />
            </div>
          </div>
        );

      case 'voicebot':
        return (
          <>
            <div style={fieldGroupStyle}>
              <label style={labelStyle}>
                <span style={{ fontSize: '14px' }}>📞</span> Voice Bot
              </label>
              <div style={{ position: 'relative' }}>
                <select value={localDetails.voiceBotId || ''} onChange={(e) => handleChange('voiceBotId', e.target.value)}
                  style={{
                    width: '100%', boxSizing: 'border-box', padding: '10px 36px 10px 12px',
                    border: `1.5px solid ${GRAY_BORDER}`, borderRadius: '10px',
                    fontSize: '13px', outline: 'none', background: '#fafbfc',
                    appearance: 'none', cursor: 'pointer', transition: 'all 0.25s ease',
                  }}
                  onFocus={(e) => { e.target.style.borderColor = GREEN; e.target.style.boxShadow = '0 0 0 3px rgba(42,150,41,0.1)'; e.target.style.background = '#fff'; }}
                  onBlur={(e) => { e.target.style.borderColor = GRAY_BORDER; e.target.style.boxShadow = 'none'; e.target.style.background = '#fafbfc'; }}>
                  <option value="">Nothing selected</option>
                  <option value="1">Outbound Call Bot</option>
                  <option value="2">Follow-up Bot</option>
                </select>
                <ChevronDown size={14} style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', color: GRAY_TEXT, pointerEvents: 'none' }} />
              </div>
            </div>
            <div style={fieldGroupStyle}>
              <label style={labelStyle}>
                <span style={{ fontSize: '14px' }}>🔢</span> From Number
              </label>
              <div style={{ position: 'relative' }}>
                <select value={localDetails.fromNumber || ''} onChange={(e) => handleChange('fromNumber', e.target.value)}
                  style={{
                    width: '100%', boxSizing: 'border-box', padding: '10px 36px 10px 12px',
                    border: `1.5px solid ${GRAY_BORDER}`, borderRadius: '10px',
                    fontSize: '13px', outline: 'none', background: '#fafbfc',
                    appearance: 'none', cursor: 'pointer', transition: 'all 0.25s ease',
                  }}
                  onFocus={(e) => { e.target.style.borderColor = GREEN; e.target.style.boxShadow = '0 0 0 3px rgba(42,150,41,0.1)'; e.target.style.background = '#fff'; }}
                  onBlur={(e) => { e.target.style.borderColor = GRAY_BORDER; e.target.style.boxShadow = 'none'; e.target.style.background = '#fafbfc'; }}>
                  <option value="">Nothing selected</option>
                  <option value="+919876543210">+91 98765 43210</option>
                  <option value="+919123456789">+91 91234 56789</option>
                </select>
                <ChevronDown size={14} style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', color: GRAY_TEXT, pointerEvents: 'none' }} />
              </div>
            </div>
          </>
        );

      case 'snippet':
        return (
          <div style={fieldGroupStyle}>
            <label style={labelStyle}>
              <span style={{ fontSize: '14px' }}>✂️</span> Snippet
            </label>
            <div style={{ position: 'relative' }}>
              <select value={localDetails.snippetId || ''} onChange={(e) => handleChange('snippetId', e.target.value)}
                style={{
                  width: '100%', boxSizing: 'border-box', padding: '10px 36px 10px 12px',
                  border: `1.5px solid ${GRAY_BORDER}`, borderRadius: '10px',
                  fontSize: '13px', outline: 'none', background: '#fafbfc',
                  appearance: 'none', cursor: 'pointer', transition: 'all 0.25s ease',
                }}
                onFocus={(e) => { e.target.style.borderColor = GREEN; e.target.style.boxShadow = '0 0 0 3px rgba(42,150,41,0.1)'; e.target.style.background = '#fff'; }}
                onBlur={(e) => { e.target.style.borderColor = GRAY_BORDER; e.target.style.boxShadow = 'none'; e.target.style.background = '#fafbfc'; }}>
                <option value="">Select Snippet</option>
                <option value="1">Greeting Snippet</option>
                <option value="2">Closing Snippet</option>
              </select>
              <ChevronDown size={14} style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', color: GRAY_TEXT, pointerEvents: 'none' }} />
            </div>
          </div>
        );

      case 'webhook':
        return (
          <>
            <div style={fieldGroupStyle}>
              <label style={labelStyle}>
                <span style={{ fontSize: '14px' }}>🔗</span> Webhook URL
              </label>
              <input type="url" value={localDetails.webhookUrl || ''} onChange={(e) => handleChange('webhookUrl', e.target.value)}
                placeholder="https://example.com/webhook"
                style={{
                  width: '100%', boxSizing: 'border-box', padding: '10px 12px',
                  border: `1.5px solid ${GRAY_BORDER}`, borderRadius: '10px',
                  fontSize: '13px', outline: 'none', background: '#fafbfc', transition: 'all 0.25s ease',
                }}
                onFocus={(e) => { e.target.style.borderColor = GREEN; e.target.style.boxShadow = '0 0 0 3px rgba(42,150,41,0.1)'; e.target.style.background = '#fff'; }}
                onBlur={(e) => { e.target.style.borderColor = GRAY_BORDER; e.target.style.boxShadow = 'none'; e.target.style.background = '#fafbfc'; }} />
            </div>
            <div style={fieldGroupStyle}>
              <label style={labelStyle}>
                <span style={{ fontSize: '14px' }}>📡</span> Method
              </label>
              <div style={{ position: 'relative' }}>
                <select value={localDetails.webhookMethod || 'POST'} onChange={(e) => handleChange('webhookMethod', e.target.value)}
                  style={{
                    width: '100%', boxSizing: 'border-box', padding: '10px 36px 10px 12px',
                    border: `1.5px solid ${GRAY_BORDER}`, borderRadius: '10px',
                    fontSize: '13px', outline: 'none', background: '#fafbfc',
                    appearance: 'none', cursor: 'pointer', transition: 'all 0.25s ease',
                  }}
                  onFocus={(e) => { e.target.style.borderColor = GREEN; e.target.style.boxShadow = '0 0 0 3px rgba(42,150,41,0.1)'; e.target.style.background = '#fff'; }}
                  onBlur={(e) => { e.target.style.borderColor = GRAY_BORDER; e.target.style.boxShadow = 'none'; e.target.style.background = '#fafbfc'; }}>
                  <option value="POST">POST</option>
                  <option value="GET">GET</option>
                  <option value="PUT">PUT</option>
                </select>
                <ChevronDown size={14} style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', color: GRAY_TEXT, pointerEvents: 'none' }} />
              </div>
            </div>
          </>
        );

      case 'img':
        return (
          <div style={fieldGroupStyle}>
            <label style={labelStyle}>
              <span style={{ fontSize: '14px' }}>🖼️</span> Select Image
            </label>
            <div style={{
              border: `2px dashed ${GRAY_BORDER}`, borderRadius: '12px', padding: '28px 20px', textAlign: 'center',
              background: 'linear-gradient(135deg, #fafbfc 0%, #f0f9ff 100%)', transition: 'all 0.25s ease',
              cursor: 'pointer',
            }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = GREEN; e.currentTarget.style.background = GREEN_LIGHT; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = GRAY_BORDER; e.currentTarget.style.background = 'linear-gradient(135deg, #fafbfc 0%, #f0f9ff 100%)'; }}
            >
              <div style={{ fontSize: '28px', marginBottom: '8px' }}>📁</div>
              <div style={{ fontSize: '12px', color: '#555', fontWeight: 500, marginBottom: '4px' }}>Click to browse or drag & drop</div>
              <div style={{ fontSize: '11px', color: GRAY_TEXT }}>PNG, JPG, GIF up to 10MB</div>
              <input type="file" accept="image/*" onChange={(e) => { const f = e.target.files[0]; if (f) handleChange('imageFile', f.name); }}
                style={{ width: '100%', border: 'none', padding: 0, background: 'transparent', marginTop: '8px', fontSize: '12px' }} />
            </div>
            {localDetails.imageFile && (
              <div style={{ fontSize: '12px', color: GREEN, marginTop: '10px', display: 'flex', alignItems: 'center', gap: '6px', padding: '8px 12px', background: GREEN_LIGHT, borderRadius: '8px', border: `1px solid ${GREEN}30` }}>
                <CheckCircle2 size={14} /> {localDetails.imageFile}
              </div>
            )}
          </div>
        );

      case 'doc':
        return (
          <div style={fieldGroupStyle}>
            <label style={labelStyle}>
              <span style={{ fontSize: '14px' }}>📎</span> Select Document
            </label>
            <div style={{
              border: `2px dashed ${GRAY_BORDER}`, borderRadius: '12px', padding: '28px 20px', textAlign: 'center',
              background: 'linear-gradient(135deg, #fafbfc 0%, #fef3c7 100%)', transition: 'all 0.25s ease',
              cursor: 'pointer',
            }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = '#f59e0b'; e.currentTarget.style.background = '#fffbeb'; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = GRAY_BORDER; e.currentTarget.style.background = 'linear-gradient(135deg, #fafbfc 0%, #fef3c7 100%)'; }}
            >
              <div style={{ fontSize: '28px', marginBottom: '8px' }}>📄</div>
              <div style={{ fontSize: '12px', color: '#555', fontWeight: 500, marginBottom: '4px' }}>Click to browse or drag & drop</div>
              <div style={{ fontSize: '11px', color: GRAY_TEXT }}>DOC, DOCX, PDF up to 10MB</div>
              <input type="file" accept=".doc,.docx,.pdf" onChange={(e) => { const f = e.target.files[0]; if (f) handleChange('docFile', f.name); }}
                style={{ width: '100%', border: 'none', padding: 0, background: 'transparent', marginTop: '8px', fontSize: '12px' }} />
            </div>
            {localDetails.docFile && (
              <div style={{ fontSize: '12px', color: GREEN, marginTop: '10px', display: 'flex', alignItems: 'center', gap: '6px', padding: '8px 12px', background: GREEN_LIGHT, borderRadius: '8px', border: `1px solid ${GREEN}30` }}>
                <CheckCircle2 size={14} /> {localDetails.docFile}
              </div>
            )}
          </div>
        );

      case 'video':
        return (
          <div style={fieldGroupStyle}>
            <label style={labelStyle}>
              <span style={{ fontSize: '14px' }}>🎬</span> Select Video
            </label>
            <div style={{
              border: `2px dashed ${GRAY_BORDER}`, borderRadius: '12px', padding: '28px 20px', textAlign: 'center',
              background: 'linear-gradient(135deg, #fafbfc 0%, #ede9fe 100%)', transition: 'all 0.25s ease',
              cursor: 'pointer',
            }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = '#8b5cf6'; e.currentTarget.style.background = '#f5f3ff'; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = GRAY_BORDER; e.currentTarget.style.background = 'linear-gradient(135deg, #fafbfc 0%, #ede9fe 100%)'; }}
            >
              <div style={{ fontSize: '28px', marginBottom: '8px' }}>🎥</div>
              <div style={{ fontSize: '12px', color: '#555', fontWeight: 500, marginBottom: '4px' }}>Click to browse or drag & drop</div>
              <div style={{ fontSize: '11px', color: GRAY_TEXT }}>MP4, MOV, AVI up to 50MB</div>
              <input type="file" accept="video/mp4,video/*" onChange={(e) => { const f = e.target.files[0]; if (f) handleChange('videoFile', f.name); }}
                style={{ width: '100%', border: 'none', padding: 0, background: 'transparent', marginTop: '8px', fontSize: '12px' }} />
            </div>
            {localDetails.videoFile && (
              <div style={{ fontSize: '12px', color: GREEN, marginTop: '10px', display: 'flex', alignItems: 'center', gap: '6px', padding: '8px 12px', background: GREEN_LIGHT, borderRadius: '8px', border: `1px solid ${GREEN}30` }}>
                <CheckCircle2 size={14} /> {localDetails.videoFile}
              </div>
            )}
          </div>
        );

      case 'sendMail':
        return (
          <>
            <div style={fieldGroupStyle}>
              <label style={labelStyle}>
                <span style={{ fontSize: '14px' }}>📤</span> From
              </label>
              <div style={{ position: 'relative' }}>
                <select value={localDetails.mailFrom || ''} onChange={(e) => handleChange('mailFrom', e.target.value)}
                  style={{
                    width: '100%', boxSizing: 'border-box', padding: '10px 36px 10px 12px',
                    border: `1.5px solid ${GRAY_BORDER}`, borderRadius: '10px',
                    fontSize: '13px', outline: 'none', background: '#fafbfc',
                    appearance: 'none', cursor: 'pointer', transition: 'all 0.25s ease',
                  }}
                  onFocus={(e) => { e.target.style.borderColor = GREEN; e.target.style.boxShadow = '0 0 0 3px rgba(42,150,41,0.1)'; e.target.style.background = '#fff'; }}
                  onBlur={(e) => { e.target.style.borderColor = GRAY_BORDER; e.target.style.boxShadow = 'none'; e.target.style.background = '#fafbfc'; }}>
                  <option value="">Select From Email</option>
                  <option value="noreply@kit19.com">noreply@kit19.com</option>
                  <option value="sales@kit19.com">sales@kit19.com</option>
                </select>
                <ChevronDown size={14} style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', color: GRAY_TEXT, pointerEvents: 'none' }} />
              </div>
            </div>
            <div style={fieldGroupStyle}>
              <label style={labelStyle}>
                <span style={{ fontSize: '14px' }}>📋</span> Mail Template
              </label>
              <div style={{ position: 'relative' }}>
                <select value={localDetails.mailTemplate || ''} onChange={(e) => handleChange('mailTemplate', e.target.value)}
                  style={{
                    width: '100%', boxSizing: 'border-box', padding: '10px 36px 10px 12px',
                    border: `1.5px solid ${GRAY_BORDER}`, borderRadius: '10px',
                    fontSize: '13px', outline: 'none', background: '#fafbfc',
                    appearance: 'none', cursor: 'pointer', transition: 'all 0.25s ease',
                  }}
                  onFocus={(e) => { e.target.style.borderColor = GREEN; e.target.style.boxShadow = '0 0 0 3px rgba(42,150,41,0.1)'; e.target.style.background = '#fff'; }}
                  onBlur={(e) => { e.target.style.borderColor = GRAY_BORDER; e.target.style.boxShadow = 'none'; e.target.style.background = '#fafbfc'; }}>
                  <option value="">Select Mail Template</option>
                  <option value="1">Welcome Email</option>
                  <option value="2">Follow Up Email</option>
                </select>
                <ChevronDown size={14} style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', color: GRAY_TEXT, pointerEvents: 'none' }} />
              </div>
            </div>
            <div style={fieldGroupStyle}>
              <label style={labelStyle}>
                <span style={{ fontSize: '14px' }}>✏️</span> Subject
              </label>
              <input type="text" value={localDetails.mailSubject || ''} onChange={(e) => handleChange('mailSubject', e.target.value)}
                placeholder="Email subject"
                style={{
                  width: '100%', boxSizing: 'border-box', padding: '10px 12px',
                  border: `1.5px solid ${GRAY_BORDER}`, borderRadius: '10px',
                  fontSize: '13px', outline: 'none', background: '#fafbfc', transition: 'all 0.25s ease',
                }}
                onFocus={(e) => { e.target.style.borderColor = GREEN; e.target.style.boxShadow = '0 0 0 3px rgba(42,150,41,0.1)'; e.target.style.background = '#fff'; }}
                onBlur={(e) => { e.target.style.borderColor = GRAY_BORDER; e.target.style.boxShadow = 'none'; e.target.style.background = '#fafbfc'; }} />
            </div>
            <div style={fieldGroupStyle}>
              <label style={labelStyle}>
                <span style={{ fontSize: '14px' }}>📝</span> Body
              </label>
              <textarea value={localDetails.mailBody || ''} onChange={(e) => handleChange('mailBody', e.target.value)}
                placeholder="Email body" rows={3}
                style={{
                  width: '100%', boxSizing: 'border-box', padding: '12px 14px',
                  border: `1.5px solid ${GRAY_BORDER}`, borderRadius: '10px',
                  fontSize: '13px', outline: 'none', background: '#fafbfc',
                  resize: 'vertical', lineHeight: '1.6', transition: 'all 0.25s ease', fontFamily: 'inherit',
                }}
                onFocus={(e) => { e.target.style.borderColor = GREEN; e.target.style.boxShadow = '0 0 0 3px rgba(42,150,41,0.1)'; e.target.style.background = '#fff'; }}
                onBlur={(e) => { e.target.style.borderColor = GRAY_BORDER; e.target.style.boxShadow = 'none'; e.target.style.background = '#fafbfc'; }} />
            </div>
          </>
        );

      case 'sendSMS':
        return (
          <>
            <div style={fieldGroupStyle}>
              <label style={labelStyle}>
                <span style={{ fontSize: '14px' }}>📋</span> SMS Template
              </label>
              <div style={{ position: 'relative' }}>
                <select value={localDetails.smsTemplate || ''} onChange={(e) => handleChange('smsTemplate', e.target.value)}
                  style={{
                    width: '100%', boxSizing: 'border-box', padding: '10px 36px 10px 12px',
                    border: `1.5px solid ${GRAY_BORDER}`, borderRadius: '10px',
                    fontSize: '13px', outline: 'none', background: '#fafbfc',
                    appearance: 'none', cursor: 'pointer', transition: 'all 0.25s ease',
                  }}
                  onFocus={(e) => { e.target.style.borderColor = GREEN; e.target.style.boxShadow = '0 0 0 3px rgba(42,150,41,0.1)'; e.target.style.background = '#fff'; }}
                  onBlur={(e) => { e.target.style.borderColor = GRAY_BORDER; e.target.style.boxShadow = 'none'; e.target.style.background = '#fafbfc'; }}>
                  <option value="">Select SMS Template</option>
                  <option value="1">Welcome SMS</option>
                  <option value="2">Reminder SMS</option>
                </select>
                <ChevronDown size={14} style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', color: GRAY_TEXT, pointerEvents: 'none' }} />
              </div>
            </div>
            <div style={fieldGroupStyle}>
              <label style={labelStyle}>
                <span style={{ fontSize: '14px' }}>💬</span> Message
              </label>
              <textarea value={localDetails.smsMessage || ''} onChange={(e) => handleChange('smsMessage', e.target.value)}
                placeholder="Enter SMS message" rows={3}
                style={{
                  width: '100%', boxSizing: 'border-box', padding: '12px 14px',
                  border: `1.5px solid ${GRAY_BORDER}`, borderRadius: '10px',
                  fontSize: '13px', outline: 'none', background: '#fafbfc',
                  resize: 'vertical', lineHeight: '1.6', transition: 'all 0.25s ease', fontFamily: 'inherit',
                }}
                onFocus={(e) => { e.target.style.borderColor = GREEN; e.target.style.boxShadow = '0 0 0 3px rgba(42,150,41,0.1)'; e.target.style.background = '#fff'; }}
                onBlur={(e) => { e.target.style.borderColor = GRAY_BORDER; e.target.style.boxShadow = 'none'; e.target.style.background = '#fafbfc'; }} />
              <div style={{ fontSize: '11px', color: GRAY_TEXT, marginTop: '6px', textAlign: 'right' }}>
                {localDetails.smsMessage?.length || 0} / 160 characters
              </div>
            </div>
          </>
        );

      case 'sendVoice':
        return (
          <div style={fieldGroupStyle}>
            <label style={labelStyle}>
              <span style={{ fontSize: '14px' }}>🔊</span> Voice Template
            </label>
            <div style={{ position: 'relative' }}>
              <select value={localDetails.voiceTemplate || ''} onChange={(e) => handleChange('voiceTemplate', e.target.value)}
                style={{
                  width: '100%', boxSizing: 'border-box', padding: '10px 36px 10px 12px',
                  border: `1.5px solid ${GRAY_BORDER}`, borderRadius: '10px',
                  fontSize: '13px', outline: 'none', background: '#fafbfc',
                  appearance: 'none', cursor: 'pointer', transition: 'all 0.25s ease',
                }}
                onFocus={(e) => { e.target.style.borderColor = GREEN; e.target.style.boxShadow = '0 0 0 3px rgba(42,150,41,0.1)'; e.target.style.background = '#fff'; }}
                onBlur={(e) => { e.target.style.borderColor = GRAY_BORDER; e.target.style.boxShadow = 'none'; e.target.style.background = '#fafbfc'; }}>
                <option value="">Select Voice Template</option>
                <option value="1">Welcome Voice</option>
                <option value="2">Follow Up Voice</option>
              </select>
              <ChevronDown size={14} style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', color: GRAY_TEXT, pointerEvents: 'none' }} />
            </div>
          </div>
        );

      case 'updateRecord':
      case 'updateRecordLead':
        return (
          <>
            <div style={fieldGroupStyle}>
              <label style={labelStyle}>
                <span style={{ fontSize: '14px' }}>🏷️</span> Field
              </label>
              <div style={{ position: 'relative' }}>
                <select value={localDetails.updateField || ''} onChange={(e) => handleChange('updateField', e.target.value)}
                  style={{
                    width: '100%', boxSizing: 'border-box', padding: '10px 36px 10px 12px',
                    border: `1.5px solid ${GRAY_BORDER}`, borderRadius: '10px',
                    fontSize: '13px', outline: 'none', background: '#fafbfc',
                    appearance: 'none', cursor: 'pointer', transition: 'all 0.25s ease',
                  }}
                  onFocus={(e) => { e.target.style.borderColor = GREEN; e.target.style.boxShadow = '0 0 0 3px rgba(42,150,41,0.1)'; e.target.style.background = '#fff'; }}
                  onBlur={(e) => { e.target.style.borderColor = GRAY_BORDER; e.target.style.boxShadow = 'none'; e.target.style.background = '#fafbfc'; }}>
                  <option value="">Select Field</option>
                  <option value="Status">Status</option>
                  <option value="Source">Source</option>
                  <option value="Priority">Priority</option>
                  <option value="AssignedTo">Assigned To</option>
                </select>
                <ChevronDown size={14} style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', color: GRAY_TEXT, pointerEvents: 'none' }} />
              </div>
            </div>
            <div style={fieldGroupStyle}>
              <label style={labelStyle}>
                <span style={{ fontSize: '14px' }}>✏️</span> New Value
              </label>
              <input type="text" value={localDetails.updateValue || ''} onChange={(e) => handleChange('updateValue', e.target.value)}
                placeholder="Enter new value"
                style={{
                  width: '100%', boxSizing: 'border-box', padding: '10px 12px',
                  border: `1.5px solid ${GRAY_BORDER}`, borderRadius: '10px',
                  fontSize: '13px', outline: 'none', background: '#fafbfc', transition: 'all 0.25s ease',
                }}
                onFocus={(e) => { e.target.style.borderColor = GREEN; e.target.style.boxShadow = '0 0 0 3px rgba(42,150,41,0.1)'; e.target.style.background = '#fff'; }}
                onBlur={(e) => { e.target.style.borderColor = GRAY_BORDER; e.target.style.boxShadow = 'none'; e.target.style.background = '#fafbfc'; }} />
            </div>
          </>
        );

      case 'createTicket':
        return (
          <>
            <div style={fieldGroupStyle}>
              <label style={labelStyle}>
                <span style={{ fontSize: '14px' }}>✏️</span> Subject
              </label>
              <input type="text" value={localDetails.ticketSubject || ''} onChange={(e) => handleChange('ticketSubject', e.target.value)}
                placeholder="Ticket subject"
                style={{
                  width: '100%', boxSizing: 'border-box', padding: '10px 12px',
                  border: `1.5px solid ${GRAY_BORDER}`, borderRadius: '10px',
                  fontSize: '13px', outline: 'none', background: '#fafbfc', transition: 'all 0.25s ease',
                }}
                onFocus={(e) => { e.target.style.borderColor = GREEN; e.target.style.boxShadow = '0 0 0 3px rgba(42,150,41,0.1)'; e.target.style.background = '#fff'; }}
                onBlur={(e) => { e.target.style.borderColor = GRAY_BORDER; e.target.style.boxShadow = 'none'; e.target.style.background = '#fafbfc'; }} />
            </div>
            <div style={fieldGroupStyle}>
              <label style={labelStyle}>
                <span style={{ fontSize: '14px' }}>📝</span> Description
              </label>
              <textarea value={localDetails.ticketDescription || ''} onChange={(e) => handleChange('ticketDescription', e.target.value)}
                placeholder="Ticket description" rows={3}
                style={{
                  width: '100%', boxSizing: 'border-box', padding: '12px 14px',
                  border: `1.5px solid ${GRAY_BORDER}`, borderRadius: '10px',
                  fontSize: '13px', outline: 'none', background: '#fafbfc',
                  resize: 'vertical', lineHeight: '1.6', transition: 'all 0.25s ease', fontFamily: 'inherit',
                }}
                onFocus={(e) => { e.target.style.borderColor = GREEN; e.target.style.boxShadow = '0 0 0 3px rgba(42,150,41,0.1)'; e.target.style.background = '#fff'; }}
                onBlur={(e) => { e.target.style.borderColor = GRAY_BORDER; e.target.style.boxShadow = 'none'; e.target.style.background = '#fafbfc'; }} />
            </div>
            <div style={fieldGroupStyle}>
              <label style={labelStyle}>
                <span style={{ fontSize: '14px' }}>🚦</span> Priority
              </label>
              <div style={{ display: 'flex', gap: '8px' }}>
                {[
                  { value: 'Low', color: '#10b981', bg: '#ecfdf5', border: '#a7f3d0' },
                  { value: 'Medium', color: '#f59e0b', bg: '#fffbeb', border: '#fde68a' },
                  { value: 'High', color: '#ef4444', bg: '#fef2f2', border: '#fecaca' },
                  { value: 'Critical', color: '#dc2626', bg: '#fef2f2', border: '#fca5a5' },
                ].map((p) => (
                  <label key={p.value} style={{
                    flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center',
                    gap: '4px', fontSize: '12px', cursor: 'pointer', padding: '8px 6px',
                    borderRadius: '8px', border: `1.5px solid ${localDetails.ticketPriority === p.value ? p.color : GRAY_BORDER}`,
                    background: localDetails.ticketPriority === p.value ? p.bg : '#fff',
                    color: localDetails.ticketPriority === p.value ? p.color : '#666',
                    fontWeight: localDetails.ticketPriority === p.value ? 600 : 400,
                    transition: 'all 0.2s ease',
                  }}>
                    <input type="radio" name="popupTicketPriority" value={p.value} checked={localDetails.ticketPriority === p.value}
                      onChange={(e) => handleChange('ticketPriority', e.target.value)}
                      style={{ accentColor: p.color, width: '12px', height: '12px' }} /> {p.value}
                  </label>
                ))}
              </div>
            </div>
          </>
        );

      case 'reAssignLead':
        return (
          <div style={{ textAlign: 'center', padding: '40px 20px', color: GRAY_TEXT, fontSize: '13px', background: 'linear-gradient(135deg, #fafbfc 0%, #f0f9ff 100%)', borderRadius: '12px', border: `1.5px solid ${GRAY_BORDER}` }}>
            <div style={{ fontSize: '36px', marginBottom: '12px' }}>👤</div>
            <div style={{ fontWeight: 600, color: '#374151', marginBottom: '4px' }}>Auto ReAssignment</div>
            Lead will be assigned to the user as per lead assignment rules.
          </div>
        );

      case 'addCommonTag':
      case 'addEnquiryTag':
        return (
          <div style={fieldGroupStyle}>
            <label style={labelStyle}>
              <span style={{ fontSize: '14px' }}>🏷️</span> Select Tags
            </label>
            <div style={{
              border: `1.5px solid ${GRAY_BORDER}`, borderRadius: '10px', padding: '10px',
              background: '#fafbfc', transition: 'all 0.25s ease',
            }}>
              {['Priority Lead', 'Hot Lead', 'Follow Up', 'Enterprise', 'New'].map((tag) => (
                <label key={tag} style={{
                  display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 10px',
                  borderRadius: '6px', cursor: 'pointer', fontSize: '13px', color: '#444',
                  transition: 'all 0.15s ease',
                  background: (localDetails.tags || []).includes(tag) ? GREEN_LIGHT : 'transparent',
                  border: `1px solid ${(localDetails.tags || []).includes(tag) ? `${GREEN}40` : 'transparent'}`,
                }}
                  onMouseEnter={(e) => { if (!(localDetails.tags || []).includes(tag)) e.currentTarget.style.background = '#f3f4f6'; }}
                  onMouseLeave={(e) => { if (!(localDetails.tags || []).includes(tag)) e.currentTarget.style.background = 'transparent'; }}
                >
                  <input type="checkbox" value={tag} checked={(localDetails.tags || []).includes(tag)}
                    onChange={(e) => {
                      const tags = localDetails.tags || [];
                      if (e.target.checked) handleChange('tags', [...tags, tag]);
                      else handleChange('tags', tags.filter((t) => t !== tag));
                    }}
                    style={{ accentColor: GREEN, width: '14px', height: '14px' }} />
                  {tag}
                </label>
              ))}
            </div>
          </div>
        );

      case 'removeCommonTag':
      case 'removeEnquiryTag':
        return (
          <div style={fieldGroupStyle}>
            <label style={labelStyle}>
              <span style={{ fontSize: '14px' }}>🏷️</span> Select Tags to Remove
            </label>
            <div style={{
              border: `1.5px solid ${GRAY_BORDER}`, borderRadius: '10px', padding: '10px',
              background: '#fafbfc', transition: 'all 0.25s ease',
            }}>
              {['Priority Lead', 'Hot Lead', 'Follow Up', 'Enterprise', 'New'].map((tag) => (
                <label key={tag} style={{
                  display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 10px',
                  borderRadius: '6px', cursor: 'pointer', fontSize: '13px', color: '#444',
                  transition: 'all 0.15s ease',
                  background: (localDetails.removeTags || []).includes(tag) ? '#fef2f2' : 'transparent',
                  border: `1px solid ${(localDetails.removeTags || []).includes(tag) ? '#fca5a5' : 'transparent'}`,
                }}
                  onMouseEnter={(e) => { if (!(localDetails.removeTags || []).includes(tag)) e.currentTarget.style.background = '#f3f4f6'; }}
                  onMouseLeave={(e) => { if (!(localDetails.removeTags || []).includes(tag)) e.currentTarget.style.background = 'transparent'; }}
                >
                  <input type="checkbox" value={tag} checked={(localDetails.removeTags || []).includes(tag)}
                    onChange={(e) => {
                      const tags = localDetails.removeTags || [];
                      if (e.target.checked) handleChange('removeTags', [...tags, tag]);
                      else handleChange('removeTags', tags.filter((t) => t !== tag));
                    }}
                    style={{ accentColor: '#ef4444', width: '14px', height: '14px' }} />
                  {tag}
                </label>
              ))}
            </div>
          </div>
        );

      case 'addfollowup':
        return (
          <>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', marginBottom: '18px' }}>
              <div>
                <label style={labelStyle}>
                  <span style={{ fontSize: '14px' }}>📅</span> Followup Date
                </label>
                <input type="date" value={localDetails.followupDate || ''} onChange={(e) => handleChange('followupDate', e.target.value)}
                  style={{
                    width: '100%', boxSizing: 'border-box', padding: '10px 12px',
                    border: `1.5px solid ${GRAY_BORDER}`, borderRadius: '10px',
                    fontSize: '13px', outline: 'none', background: '#fafbfc', transition: 'all 0.25s ease',
                  }}
                  onFocus={(e) => { e.target.style.borderColor = GREEN; e.target.style.boxShadow = '0 0 0 3px rgba(42,150,41,0.1)'; e.target.style.background = '#fff'; }}
                  onBlur={(e) => { e.target.style.borderColor = GRAY_BORDER; e.target.style.boxShadow = 'none'; e.target.style.background = '#fafbfc'; }} />
              </div>
              <div>
                <label style={labelStyle}>
                  <span style={{ fontSize: '14px' }}>⏰</span> Followup Time
                </label>
                <input type="time" value={localDetails.followupTime || ''} onChange={(e) => handleChange('followupTime', e.target.value)}
                  style={{
                    width: '100%', boxSizing: 'border-box', padding: '10px 12px',
                    border: `1.5px solid ${GRAY_BORDER}`, borderRadius: '10px',
                    fontSize: '13px', outline: 'none', background: '#fafbfc', transition: 'all 0.25s ease',
                  }}
                  onFocus={(e) => { e.target.style.borderColor = GREEN; e.target.style.boxShadow = '0 0 0 3px rgba(42,150,41,0.1)'; e.target.style.background = '#fff'; }}
                  onBlur={(e) => { e.target.style.borderColor = GRAY_BORDER; e.target.style.boxShadow = 'none'; e.target.style.background = '#fafbfc'; }} />
              </div>
            </div>
            <div style={fieldGroupStyle}>
              <label style={labelStyle}>
                <span style={{ fontSize: '14px' }}>📝</span> Remarks
              </label>
              <textarea value={localDetails.followupRemarks || ''} onChange={(e) => handleChange('followupRemarks', e.target.value)}
                placeholder="Remarks" rows={2}
                style={{
                  width: '100%', boxSizing: 'border-box', padding: '12px 14px',
                  border: `1.5px solid ${GRAY_BORDER}`, borderRadius: '10px',
                  fontSize: '13px', outline: 'none', background: '#fafbfc',
                  resize: 'vertical', lineHeight: '1.6', transition: 'all 0.25s ease', fontFamily: 'inherit',
                }}
                onFocus={(e) => { e.target.style.borderColor = GREEN; e.target.style.boxShadow = '0 0 0 3px rgba(42,150,41,0.1)'; e.target.style.background = '#fff'; }}
                onBlur={(e) => { e.target.style.borderColor = GRAY_BORDER; e.target.style.boxShadow = 'none'; e.target.style.background = '#fafbfc'; }} />
            </div>
          </>
        );

      case 'addAppointment':
        return (
          <>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', marginBottom: '18px' }}>
              <div>
                <label style={labelStyle}>
                  <span style={{ fontSize: '14px' }}>📆</span> Appointment Date
                </label>
                <input type="date" value={localDetails.appointmentDate || ''} onChange={(e) => handleChange('appointmentDate', e.target.value)}
                  style={{
                    width: '100%', boxSizing: 'border-box', padding: '10px 12px',
                    border: `1.5px solid ${GRAY_BORDER}`, borderRadius: '10px',
                    fontSize: '13px', outline: 'none', background: '#fafbfc', transition: 'all 0.25s ease',
                  }}
                  onFocus={(e) => { e.target.style.borderColor = GREEN; e.target.style.boxShadow = '0 0 0 3px rgba(42,150,41,0.1)'; e.target.style.background = '#fff'; }}
                  onBlur={(e) => { e.target.style.borderColor = GRAY_BORDER; e.target.style.boxShadow = 'none'; e.target.style.background = '#fafbfc'; }} />
              </div>
              <div>
                <label style={labelStyle}>
                  <span style={{ fontSize: '14px' }}>⏰</span> Appointment Time
                </label>
                <input type="time" value={localDetails.appointmentTime || ''} onChange={(e) => handleChange('appointmentTime', e.target.value)}
                  style={{
                    width: '100%', boxSizing: 'border-box', padding: '10px 12px',
                    border: `1.5px solid ${GRAY_BORDER}`, borderRadius: '10px',
                    fontSize: '13px', outline: 'none', background: '#fafbfc', transition: 'all 0.25s ease',
                  }}
                  onFocus={(e) => { e.target.style.borderColor = GREEN; e.target.style.boxShadow = '0 0 0 3px rgba(42,150,41,0.1)'; e.target.style.background = '#fff'; }}
                  onBlur={(e) => { e.target.style.borderColor = GRAY_BORDER; e.target.style.boxShadow = 'none'; e.target.style.background = '#fafbfc'; }} />
              </div>
            </div>
            <div style={fieldGroupStyle}>
              <label style={labelStyle}>
                <span style={{ fontSize: '14px' }}>📍</span> Location
              </label>
              <input type="text" value={localDetails.appointmentLocation || ''} onChange={(e) => handleChange('appointmentLocation', e.target.value)}
                placeholder="Location or meeting link"
                style={{
                  width: '100%', boxSizing: 'border-box', padding: '10px 12px',
                  border: `1.5px solid ${GRAY_BORDER}`, borderRadius: '10px',
                  fontSize: '13px', outline: 'none', background: '#fafbfc', transition: 'all 0.25s ease',
                }}
                onFocus={(e) => { e.target.style.borderColor = GREEN; e.target.style.boxShadow = '0 0 0 3px rgba(42,150,41,0.1)'; e.target.style.background = '#fff'; }}
                onBlur={(e) => { e.target.style.borderColor = GRAY_BORDER; e.target.style.boxShadow = 'none'; e.target.style.background = '#fafbfc'; }} />
            </div>
            <div style={fieldGroupStyle}>
              <label style={labelStyle}>
                <span style={{ fontSize: '14px' }}>📝</span> Notes
              </label>
              <textarea value={localDetails.appointmentNotes || ''} onChange={(e) => handleChange('appointmentNotes', e.target.value)}
                placeholder="Notes" rows={2}
                style={{
                  width: '100%', boxSizing: 'border-box', padding: '12px 14px',
                  border: `1.5px solid ${GRAY_BORDER}`, borderRadius: '10px',
                  fontSize: '13px', outline: 'none', background: '#fafbfc',
                  resize: 'vertical', lineHeight: '1.6', transition: 'all 0.25s ease', fontFamily: 'inherit',
                }}
                onFocus={(e) => { e.target.style.borderColor = GREEN; e.target.style.boxShadow = '0 0 0 3px rgba(42,150,41,0.1)'; e.target.style.background = '#fff'; }}
                onBlur={(e) => { e.target.style.borderColor = GRAY_BORDER; e.target.style.boxShadow = 'none'; e.target.style.background = '#fafbfc'; }} />
            </div>
          </>
        );

      case 'createTask':
        return (
          <>
            <div style={fieldGroupStyle}>
              <label style={labelStyle}>
                <span style={{ fontSize: '14px' }}>✅</span> Task Subject
              </label>
              <input type="text" value={localDetails.taskSubject || ''} onChange={(e) => handleChange('taskSubject', e.target.value)}
                placeholder="Task subject"
                style={{
                  width: '100%', boxSizing: 'border-box', padding: '10px 12px',
                  border: `1.5px solid ${GRAY_BORDER}`, borderRadius: '10px',
                  fontSize: '13px', outline: 'none', background: '#fafbfc', transition: 'all 0.25s ease',
                }}
                onFocus={(e) => { e.target.style.borderColor = GREEN; e.target.style.boxShadow = '0 0 0 3px rgba(42,150,41,0.1)'; e.target.style.background = '#fff'; }}
                onBlur={(e) => { e.target.style.borderColor = GRAY_BORDER; e.target.style.boxShadow = 'none'; e.target.style.background = '#fafbfc'; }} />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', marginBottom: '18px' }}>
              <div>
                <label style={labelStyle}>
                  <span style={{ fontSize: '14px' }}>📅</span> Due Date
                </label>
                <input type="date" value={localDetails.taskDueDate || ''} onChange={(e) => handleChange('taskDueDate', e.target.value)}
                  style={{
                    width: '100%', boxSizing: 'border-box', padding: '10px 12px',
                    border: `1.5px solid ${GRAY_BORDER}`, borderRadius: '10px',
                    fontSize: '13px', outline: 'none', background: '#fafbfc', transition: 'all 0.25s ease',
                  }}
                  onFocus={(e) => { e.target.style.borderColor = GREEN; e.target.style.boxShadow = '0 0 0 3px rgba(42,150,41,0.1)'; e.target.style.background = '#fff'; }}
                  onBlur={(e) => { e.target.style.borderColor = GRAY_BORDER; e.target.style.boxShadow = 'none'; e.target.style.background = '#fafbfc'; }} />
              </div>
              <div>
                <label style={labelStyle}>
                  <span style={{ fontSize: '14px' }}>🚦</span> Priority
                </label>
                <div style={{ position: 'relative' }}>
                  <select value={localDetails.taskPriority || 'Medium'} onChange={(e) => handleChange('taskPriority', e.target.value)}
                    style={{
                      width: '100%', boxSizing: 'border-box', padding: '10px 36px 10px 12px',
                      border: `1.5px solid ${GRAY_BORDER}`, borderRadius: '10px',
                      fontSize: '13px', outline: 'none', background: '#fafbfc',
                      appearance: 'none', cursor: 'pointer', transition: 'all 0.25s ease',
                    }}
                    onFocus={(e) => { e.target.style.borderColor = GREEN; e.target.style.boxShadow = '0 0 0 3px rgba(42,150,41,0.1)'; e.target.style.background = '#fff'; }}
                    onBlur={(e) => { e.target.style.borderColor = GRAY_BORDER; e.target.style.boxShadow = 'none'; e.target.style.background = '#fafbfc'; }}>
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                  </select>
                  <ChevronDown size={14} style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', color: GRAY_TEXT, pointerEvents: 'none' }} />
                </div>
              </div>
            </div>
            <div style={fieldGroupStyle}>
              <label style={labelStyle}>
                <span style={{ fontSize: '14px' }}>📝</span> Description
              </label>
              <textarea value={localDetails.taskDescription || ''} onChange={(e) => handleChange('taskDescription', e.target.value)}
                placeholder="Description" rows={2}
                style={{
                  width: '100%', boxSizing: 'border-box', padding: '12px 14px',
                  border: `1.5px solid ${GRAY_BORDER}`, borderRadius: '10px',
                  fontSize: '13px', outline: 'none', background: '#fafbfc',
                  resize: 'vertical', lineHeight: '1.6', transition: 'all 0.25s ease', fontFamily: 'inherit',
                }}
                onFocus={(e) => { e.target.style.borderColor = GREEN; e.target.style.boxShadow = '0 0 0 3px rgba(42,150,41,0.1)'; e.target.style.background = '#fff'; }}
                onBlur={(e) => { e.target.style.borderColor = GRAY_BORDER; e.target.style.boxShadow = 'none'; e.target.style.background = '#fafbfc'; }} />
            </div>
          </>
        );

      case 'addDeal':
        return (
          <>
            <div style={fieldGroupStyle}>
              <label style={labelStyle}>
                <span style={{ fontSize: '14px' }}>💰</span> Deal Name
              </label>
              <input type="text" value={localDetails.dealName || ''} onChange={(e) => handleChange('dealName', e.target.value)}
                placeholder="Deal name"
                style={{
                  width: '100%', boxSizing: 'border-box', padding: '10px 12px',
                  border: `1.5px solid ${GRAY_BORDER}`, borderRadius: '10px',
                  fontSize: '13px', outline: 'none', background: '#fafbfc', transition: 'all 0.25s ease',
                }}
                onFocus={(e) => { e.target.style.borderColor = GREEN; e.target.style.boxShadow = '0 0 0 3px rgba(42,150,41,0.1)'; e.target.style.background = '#fff'; }}
                onBlur={(e) => { e.target.style.borderColor = GRAY_BORDER; e.target.style.boxShadow = 'none'; e.target.style.background = '#fafbfc'; }} />
            </div>
            <div style={fieldGroupStyle}>
              <label style={labelStyle}>
                <span style={{ fontSize: '14px' }}>💵</span> Amount
              </label>
              <input type="number" value={localDetails.dealAmount || ''} onChange={(e) => handleChange('dealAmount', e.target.value)}
                placeholder="Amount"
                style={{
                  width: '100%', boxSizing: 'border-box', padding: '10px 12px',
                  border: `1.5px solid ${GRAY_BORDER}`, borderRadius: '10px',
                  fontSize: '13px', outline: 'none', background: '#fafbfc', transition: 'all 0.25s ease',
                }}
                onFocus={(e) => { e.target.style.borderColor = GREEN; e.target.style.boxShadow = '0 0 0 3px rgba(42,150,41,0.1)'; e.target.style.background = '#fff'; }}
                onBlur={(e) => { e.target.style.borderColor = GRAY_BORDER; e.target.style.boxShadow = 'none'; e.target.style.background = '#fafbfc'; }} />
            </div>
            <div style={fieldGroupStyle}>
              <label style={labelStyle}>
                <span style={{ fontSize: '14px' }}>📊</span> Stage
              </label>
              <div style={{ position: 'relative' }}>
                <select value={localDetails.dealStage || 'Prospecting'} onChange={(e) => handleChange('dealStage', e.target.value)}
                  style={{
                    width: '100%', boxSizing: 'border-box', padding: '10px 36px 10px 12px',
                    border: `1.5px solid ${GRAY_BORDER}`, borderRadius: '10px',
                    fontSize: '13px', outline: 'none', background: '#fafbfc',
                    appearance: 'none', cursor: 'pointer', transition: 'all 0.25s ease',
                  }}
                  onFocus={(e) => { e.target.style.borderColor = GREEN; e.target.style.boxShadow = '0 0 0 3px rgba(42,150,41,0.1)'; e.target.style.background = '#fff'; }}
                  onBlur={(e) => { e.target.style.borderColor = GRAY_BORDER; e.target.style.boxShadow = 'none'; e.target.style.background = '#fafbfc'; }}>
                  <option value="Prospecting">Prospecting</option>
                  <option value="Qualification">Qualification</option>
                  <option value="Proposal">Proposal</option>
                  <option value="Negotiation">Negotiation</option>
                  <option value="Closed Won">Closed Won</option>
                  <option value="Closed Lost">Closed Lost</option>
                </select>
                <ChevronDown size={14} style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', color: GRAY_TEXT, pointerEvents: 'none' }} />
              </div>
            </div>
          </>
        );

      case 'addToLead':
        return (
          <div style={{ textAlign: 'center', padding: '40px 20px', color: GRAY_TEXT, fontSize: '13px', background: 'linear-gradient(135deg, #fafbfc 0%, #f0fdf4 100%)', borderRadius: '12px', border: `1.5px solid ${GRAY_BORDER}` }}>
            <div style={{ fontSize: '36px', marginBottom: '12px' }}>👤</div>
            <div style={{ fontWeight: 600, color: '#374151', marginBottom: '4px' }}>Convert to Lead</div>
            This enquiry will be converted and added to the lead pipeline.
          </div>
        );

      case 'addSegment':
      case 'removeSegment':
        return (
          <>
            <div style={fieldGroupStyle}>
              <label style={labelStyle}>
                <span style={{ fontSize: '14px' }}>📊</span> Segment Type
              </label>
              <div style={{ display: 'flex', gap: '10px' }}>
                {[
                  { value: 'lead', label: 'Lead', icon: '👤' },
                  { value: 'enquiry', label: 'Enquiry', icon: '📩' },
                ].map((opt) => (
                  <label key={opt.value} style={{
                    flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center',
                    gap: '8px', fontSize: '13px', cursor: 'pointer', padding: '10px 14px',
                    borderRadius: '10px', border: `1.5px solid ${(localDetails.segmentType === opt.value || (!localDetails.segmentType && opt.value === 'lead')) ? GREEN : GRAY_BORDER}`,
                    background: (localDetails.segmentType === opt.value || (!localDetails.segmentType && opt.value === 'lead')) ? GREEN_LIGHT : '#fff',
                    color: (localDetails.segmentType === opt.value || (!localDetails.segmentType && opt.value === 'lead')) ? GREEN : '#555',
                    fontWeight: (localDetails.segmentType === opt.value || (!localDetails.segmentType && opt.value === 'lead')) ? 600 : 400,
                    transition: 'all 0.2s ease',
                  }}>
                    <input type="radio" name="popupSegmentType" value={opt.value}
                      checked={localDetails.segmentType === opt.value || (!localDetails.segmentType && opt.value === 'lead')}
                      onChange={(e) => handleChange('segmentType', e.target.value)}
                      style={{ accentColor: GREEN, width: '14px', height: '14px' }} />
                    <span style={{ fontSize: '16px' }}>{opt.icon}</span> {opt.label}
                  </label>
                ))}
              </div>
            </div>
            <div style={fieldGroupStyle}>
              <label style={labelStyle}>
                <span style={{ fontSize: '14px' }}>📊</span> Select Segment
              </label>
              <div style={{ position: 'relative' }}>
                <select value={localDetails.segmentId || ''} onChange={(e) => handleChange('segmentId', e.target.value)}
                  style={{
                    width: '100%', boxSizing: 'border-box', padding: '10px 36px 10px 12px',
                    border: `1.5px solid ${GRAY_BORDER}`, borderRadius: '10px',
                    fontSize: '13px', outline: 'none', background: '#fafbfc',
                    appearance: 'none', cursor: 'pointer', transition: 'all 0.25s ease',
                  }}
                  onFocus={(e) => { e.target.style.borderColor = GREEN; e.target.style.boxShadow = '0 0 0 3px rgba(42,150,41,0.1)'; e.target.style.background = '#fff'; }}
                  onBlur={(e) => { e.target.style.borderColor = GRAY_BORDER; e.target.style.boxShadow = 'none'; e.target.style.background = '#fafbfc'; }}>
                  <option value="">Select Segment</option>
                  <option value="1">High Priority</option>
                  <option value="2">North Region</option>
                  <option value="3">Enterprise</option>
                </select>
                <ChevronDown size={14} style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', color: GRAY_TEXT, pointerEvents: 'none' }} />
              </div>
            </div>
          </>
        );

      case 'addNotes':
        return (
          <div style={fieldGroupStyle}>
            <label style={labelStyle}>
              <span style={{ fontSize: '14px' }}>📝</span> Notes
            </label>
            <textarea value={localDetails.notes || ''} onChange={(e) => handleChange('notes', e.target.value)}
              placeholder="Enter notes" rows={4}
              style={{
                width: '100%', boxSizing: 'border-box', padding: '12px 14px',
                border: `1.5px solid ${GRAY_BORDER}`, borderRadius: '10px',
                fontSize: '13px', outline: 'none', background: '#fafbfc',
                resize: 'vertical', lineHeight: '1.6', transition: 'all 0.25s ease', fontFamily: 'inherit',
              }}
              onFocus={(e) => { e.target.style.borderColor = GREEN; e.target.style.boxShadow = '0 0 0 3px rgba(42,150,41,0.1)'; e.target.style.background = '#fff'; }}
              onBlur={(e) => { e.target.style.borderColor = GRAY_BORDER; e.target.style.boxShadow = 'none'; e.target.style.background = '#fafbfc'; }} />
          </div>
        );

      case 'addScore':
      case 'addEnquiryScore':
        return (
          <div style={fieldGroupStyle}>
            <label style={labelStyle}>
              <span style={{ fontSize: '14px' }}>⭐</span> {actionType === 'addScore' ? 'Add/Deduct Score to Lead' : 'Add/Deduct Score to Enquiry'}
            </label>
            <input type="number" value={localDetails.score || ''} onChange={(e) => handleChange('score', e.target.value)}
              placeholder="Enter score (-9999 to 9999)" min={-9999} max={9999}
              style={{
                width: '100%', boxSizing: 'border-box', padding: '10px 12px',
                border: `1.5px solid ${GRAY_BORDER}`, borderRadius: '10px',
                fontSize: '13px', outline: 'none', background: '#fafbfc', transition: 'all 0.25s ease',
              }}
              onFocus={(e) => { e.target.style.borderColor = GREEN; e.target.style.boxShadow = '0 0 0 3px rgba(42,150,41,0.1)'; e.target.style.background = '#fff'; }}
              onBlur={(e) => { e.target.style.borderColor = GRAY_BORDER; e.target.style.boxShadow = 'none'; e.target.style.background = '#fafbfc'; }} />
          </div>
        );

      case 'addToList':
        return (
          <div style={{ textAlign: 'center', padding: '40px 20px', color: GRAY_TEXT, fontSize: '13px', background: 'linear-gradient(135deg, #fafbfc 0%, #fef2f2 100%)', borderRadius: '12px', border: `1.5px solid ${GRAY_BORDER}` }}>
            <div style={{ fontSize: '36px', marginBottom: '12px' }}>📝</div>
            <div style={{ fontWeight: 600, color: '#374151', marginBottom: '4px' }}>Add to Unsubscribe</div>
            Contact will be added to the unsubscribe list.
          </div>
        );

      case 'removeFromList':
        return (
          <div style={{ textAlign: 'center', padding: '40px 20px', color: GRAY_TEXT, fontSize: '13px', background: 'linear-gradient(135deg, #fafbfc 0%, #dcfce7 100%)', borderRadius: '12px', border: `1.5px solid ${GRAY_BORDER}` }}>
            <div style={{ fontSize: '36px', marginBottom: '12px' }}>🗑️</div>
            <div style={{ fontWeight: 600, color: '#374151', marginBottom: '4px' }}>Remove from Unsubscribe</div>
            Contact will be removed from the unsubscribe list.
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'linear-gradient(135deg, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.5) 100%)',
        backdropFilter: 'blur(8px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 11000,
        animation: 'popupOverlayIn 0.25s ease',
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: '#fff',
          borderRadius: '20px',
          width: '500px',
          maxHeight: '88vh',
          overflow: 'hidden',
          boxShadow: '0 32px 100px rgba(0,0,0,0.3), 0 12px 40px rgba(0,0,0,0.15), 0 0 0 1px rgba(0,0,0,0.05)',
          animation: 'popupScaleIn 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Header */}
        <div style={{
          padding: '20px 24px',
          borderBottom: `1px solid ${GRAY_BORDER}`,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          background: 'linear-gradient(180deg, #fafbfc 0%, #fff 100%)',
          flexShrink: 0,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div style={{
              width: '44px', height: '44px', borderRadius: '12px',
              background: 'linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '22px',
              boxShadow: '0 2px 8px rgba(42,150,41,0.12), inset 0 1px 2px rgba(255,255,255,0.5)',
              border: `1px solid ${GREEN}25`,
            }}>{popupIcon}</div>
            <div>
              <h3 style={{ margin: 0, fontSize: '17px', fontWeight: 700, color: '#1a1a2e', lineHeight: 1.3 }}>
                {popupTitle}
              </h3>
              <span style={{ fontSize: '12px', color: GRAY_TEXT, fontWeight: 400 }}>Configure action settings</span>
            </div>
          </div>
          <button onClick={onClose} style={{
            background: '#fff', border: `1.5px solid ${GRAY_BORDER}`, borderRadius: '10px',
            cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
            width: '34px', height: '34px', color: GRAY_TEXT, transition: 'all 0.2s ease',
            boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
          }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = '#ef4444'; e.currentTarget.style.color = '#ef4444'; e.currentTarget.style.background = '#fef2f2'; e.currentTarget.style.transform = 'scale(1.05)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = GRAY_BORDER; e.currentTarget.style.color = GRAY_TEXT; e.currentTarget.style.background = '#fff'; e.currentTarget.style.transform = 'scale(1)'; }}
          ><X size={16} /></button>
        </div>

        {/* Body */}
        <div style={{ padding: '24px', overflowY: 'auto', flex: 1 }}>
          {renderFields()}
        </div>

        {/* Footer */}
        <div style={{
          padding: '16px 24px',
          borderTop: `1px solid ${GRAY_BORDER}`,
          display: 'flex',
          justifyContent: 'flex-end',
          gap: '10px',
          background: 'linear-gradient(180deg, #fafbfc 0%, #f5f6fa 100%)',
          flexShrink: 0,
        }}>
          <button onClick={onClose} style={{
            padding: '10px 22px', background: '#fff', color: '#666',
            border: `1.5px solid ${GRAY_BORDER}`, borderRadius: '10px',
            cursor: 'pointer', fontSize: '13px', fontWeight: 500,
            transition: 'all 0.2s ease', display: 'flex', alignItems: 'center', gap: '6px',
            boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
          }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = '#ef4444'; e.currentTarget.style.color = '#ef4444'; e.currentTarget.style.background = '#fef2f2'; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = GRAY_BORDER; e.currentTarget.style.color = '#666'; e.currentTarget.style.background = '#fff'; }}
          >
            <X size={14} /> Close
          </button>
          <button onClick={() => onSave(localDetails)} style={{
            padding: '10px 24px', background: `linear-gradient(135deg, ${GREEN} 0%, ${GREEN_DARK} 100%)`,
            color: '#fff', border: 'none', borderRadius: '10px',
            cursor: 'pointer', fontSize: '13px', fontWeight: 600,
            transition: 'all 0.2s ease', display: 'flex', alignItems: 'center', gap: '7px',
            boxShadow: '0 3px 10px rgba(42,150,41,0.3), inset 0 1px 2px rgba(255,255,255,0.2)',
          }}
            onMouseEnter={(e) => { e.currentTarget.style.boxShadow = '0 6px 20px rgba(42,150,41,0.4), inset 0 1px 2px rgba(255,255,255,0.2)'; e.currentTarget.style.transform = 'translateY(-1px)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.boxShadow = '0 3px 10px rgba(42,150,41,0.3), inset 0 1px 2px rgba(255,255,255,0.2)'; e.currentTarget.style.transform = 'translateY(0)'; }}
          >
            <Save size={14} /> Save
          </button>
        </div>
      </div>
    </div>
  );
}

export default function AddSequence({ isOpen, onClose, sequenceId, onSave }) {
  const [sequenceType, setSequenceType] = useState('Whatsapp');
  const [sequenceName, setSequenceName] = useState('');
  const [actions, setActions] = useState([]);
  const [currentAction, setCurrentAction] = useState({ ...emptyAction });
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [popupOpen, setPopupOpen] = useState(false);

  const actionTypes = actionTypesBySequenceType[sequenceType] || actionTypesBySequenceType['Whatsapp'];

  useEffect(() => {
    if (isOpen && sequenceId) {
      loadSequence(sequenceId);
    } else if (isOpen) {
      resetForm();
    }
  }, [isOpen, sequenceId]);

  useEffect(() => {
    setCurrentAction((prev) => ({ ...prev, actionType: '', actionTypeLabel: '', actionDetails: '', actionDetailsSummary: '' }));
  }, [sequenceType]);

  const resetForm = () => {
    setSequenceType('Whatsapp');
    setSequenceName('');
    setActions([]);
    setCurrentAction({ ...emptyAction });
  };

  const loadSequence = async (id) => {
    setLoading(true);
    try {
      const res = await getSequenceById(id);
      if (res && res.Details) {
        const d = res.Details;
        setSequenceType(d.SequenceType || 'Whatsapp');
        setSequenceName(d.SequenceName || '');
        setActions(d.Actions || d.SequenceActions || []);
      }
    } catch { /* ignore */ } finally {
      setLoading(false);
    }
  };

  const handleActionTypeChange = (value) => {
    const found = actionTypes.find((a) => a.value === value);
    const label = found?.label || value;
    setCurrentAction((prev) => ({
      ...prev,
      actionType: value,
      actionTypeLabel: label,
      actionDetails: '',
      actionDetailsSummary: '',
    }));
  };

  const handleConfigureClick = () => {
    if (!currentAction.actionType) return;
    setPopupOpen(true);
  };

  const handlePopupSave = (details) => {
    const summary = getSummaryFromDetails(currentAction.actionType, details);
    setCurrentAction((prev) => ({
      ...prev,
      actionDetails: JSON.stringify(details),
      actionDetailsSummary: summary,
    }));
    setPopupOpen(false);
  };

  const handleAddAction = () => {
    if (!currentAction.actionType) return;
    setActions((prev) => [
      ...prev,
      {
        Id: 0,
        TimeInterval: `${currentAction.timeInterval} ${currentAction.timeUnit}`,
        ActionType: currentAction.actionTypeLabel,
        ActionTypeValue: currentAction.actionType,
        Details: currentAction.actionDetailsSummary || 'No details',
        ActionDetailsJSON: currentAction.actionDetails,
        TimeValue: currentAction.timeInterval,
        TimeUnit: currentAction.timeUnit,
        Hours: currentAction.hours,
        Days: currentAction.days,
        TimeFrom: currentAction.timeFrom,
        TimeTo: currentAction.timeTo,
      },
    ]);
    setCurrentAction((prev) => ({
      ...prev,
      actionType: '',
      actionTypeLabel: '',
      actionDetails: '',
      actionDetailsSummary: '',
    }));
  };

  const handleRemoveAction = (index) => {
    setActions((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSave = async () => {
    if (!sequenceName.trim()) return;
    setSaving(true);
    try {
      const payload = {
        SequenceType: sequenceType,
        SequenceName: sequenceName,
        Actions: actions,
      };
      if (sequenceId) {
        await updateSequence({ Id: sequenceId, ...payload });
      } else {
        await insertSequence(payload);
      }
      onSave();
    } catch { /* ignore */ } finally {
      setSaving(false);
    }
  };

  const inputStyle = {
    width: '100%',
    boxSizing: 'border-box',
    padding: '10px 12px',
    border: `1px solid ${GRAY_BORDER}`,
    borderRadius: '8px',
    fontSize: '13px',
    outline: 'none',
    background: '#fff',
    transition: 'all 0.2s ease',
  };

  const selectStyle = { ...inputStyle, appearance: 'none', cursor: 'pointer', paddingRight: '10px' };

  const labelStyle = { display: 'block', fontSize: '11px', fontWeight: 600, color: '#555', marginBottom: '4px', letterSpacing: '0.3px' };

  const needsConfig = currentAction.actionType && !['addToList', 'removeFromList', 'reAssignLead', 'addToLead'].includes(currentAction.actionType);

  const handleInputFocus = (e) => {
    e.target.style.borderColor = GREEN;
    e.target.style.boxShadow = '0 0 0 3px rgba(42,150,41,0.1)';
  };
  const handleInputBlur = (e) => {
    e.target.style.borderColor = GRAY_BORDER;
    e.target.style.boxShadow = 'none';
  };

  const currentTypeConfig = sequenceTypes.find((t) => t.value === sequenceType);

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Sequence Master" width={660}>
      <div>
        {/* Title */}
        <div style={{ marginBottom: '24px' }}>
          <h2 style={{ fontSize: '20px', fontWeight: 700, color: '#1a1a2e', margin: '0 0 4px' }}>
            {sequenceId ? 'Edit Sequence' : 'Create New Sequence'}
          </h2>
          <p style={{ fontSize: '13px', color: GRAY_TEXT, margin: 0 }}>
            {sequenceId ? 'Update your sequence configuration' : 'Set up a new automated sequence workflow'}
          </p>
        </div>

        {loading ? (
          <div style={{ padding: '60px 40px', textAlign: 'center' }}>
            <Loader2 size={32} style={{ color: GREEN, animation: 'spinLoader 1s linear infinite', marginBottom: '12px' }} />
            <div style={{ color: GRAY_TEXT, fontSize: '13px', fontWeight: 500 }}>Loading sequence...</div>
          </div>
        ) : (
          <>
            {/* Sequence Type */}
            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#374151', marginBottom: '10px', letterSpacing: '0.3px' }}>
                Sequence Type
              </label>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                {sequenceTypes.map((t) => (
                  <label key={t.value} style={{
                    display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: sequenceType === t.value ? t.color : '#555',
                    cursor: 'pointer', padding: '8px 14px', borderRadius: '10px', border: `1.5px solid ${sequenceType === t.value ? t.color : GRAY_BORDER}`,
                    background: sequenceType === t.value ? t.bg : '#fff', transition: 'all 0.2s ease',
                    boxShadow: sequenceType === t.value ? `0 2px 8px ${t.color}20` : 'none',
                    fontWeight: sequenceType === t.value ? 600 : 400,
                  }}>
                    <input type="radio" name="sequenceType" value={t.value} checked={sequenceType === t.value} onChange={(e) => setSequenceType(e.target.value)}
                      style={{ accentColor: t.color, width: '14px', height: '14px' }} />
                    <span style={{ fontSize: '16px' }}>{t.icon}</span>
                    {t.label}
                  </label>
                ))}
              </div>
            </div>

            {/* Sequence Name */}
            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#374151', marginBottom: '6px' }}>
                Sequence Name <span style={{ color: '#ef4444' }}>*</span>
              </label>
              <input type="text" value={sequenceName} onChange={(e) => setSequenceName(e.target.value)}
                placeholder="Enter sequence name" style={inputStyle}
                onFocus={handleInputFocus} onBlur={handleInputBlur} />
            </div>

            {/* Action Builder */}
            <div style={{
              border: `1.5px dashed ${currentTypeConfig?.color || GRAY_BORDER}`,
              borderRadius: '12px', padding: '18px', marginBottom: '20px',
              background: `linear-gradient(135deg, ${currentTypeConfig?.bg || GRAY_BG} 0%, #fff 100%)`,
              transition: 'all 0.3s ease',
            }}>
              <div style={{
                fontSize: '13px', fontWeight: 700, color: '#374151', marginBottom: '14px',
                display: 'flex', alignItems: 'center', gap: '8px',
              }}>
                <div style={{
                  width: '28px', height: '28px', borderRadius: '8px', background: '#fff',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  border: `1px solid ${GRAY_BORDER}`, fontSize: '14px',
                }}>{currentTypeConfig?.icon || '⚙️'}</div>
                Action Builder
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '12px' }}>
                <div>
                  <label style={labelStyle}>Action Type</label>
                  <select value={currentAction.actionType} onChange={(e) => handleActionTypeChange(e.target.value)} style={selectStyle}
                    onFocus={handleInputFocus} onBlur={handleInputBlur}>
                    <option value="">Select Action Type</option>
                    {actionTypes.map((a) => (
                      <option key={a.value} value={a.value}>{a.icon} {a.label}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label style={labelStyle}>Time Interval</label>
                  <input type="number" min="0" value={currentAction.timeInterval}
                    onChange={(e) => setCurrentAction((prev) => ({ ...prev, timeInterval: e.target.value }))}
                    style={inputStyle} onFocus={handleInputFocus} onBlur={handleInputBlur} />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '12px', marginBottom: '14px' }}>
                <div>
                  <label style={labelStyle}>Time Unit</label>
                  <select value={currentAction.timeUnit} onChange={(e) => setCurrentAction((prev) => ({ ...prev, timeUnit: e.target.value }))} style={selectStyle}
                    onFocus={handleInputFocus} onBlur={handleInputBlur}>
                    {timeUnits.map((u) => (<option key={u.value} value={u.value}>{u.label}</option>))}
                  </select>
                </div>
                <div>
                  <label style={labelStyle}>Hours</label>
                  <select value={currentAction.hours} onChange={(e) => setCurrentAction((prev) => ({ ...prev, hours: e.target.value }))} style={selectStyle}
                    onFocus={handleInputFocus} onBlur={handleInputBlur}>
                    {hoursOptions.map((h) => (<option key={h.value} value={h.value}>{h.label}</option>))}
                  </select>
                </div>
                <div>
                  <label style={labelStyle}>Days</label>
                  <select value={currentAction.days} onChange={(e) => setCurrentAction((prev) => ({ ...prev, days: e.target.value }))} style={selectStyle}
                    onFocus={handleInputFocus} onBlur={handleInputBlur}>
                    {daysOptions.map((d) => (<option key={d.value} value={d.value}>{d.label}</option>))}
                  </select>
                </div>
              </div>

              {currentAction.hours === 'between' && (
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '14px' }}>
                  <div>
                    <label style={labelStyle}>Time From</label>
                    <input type="time" value={currentAction.timeFrom} onChange={(e) => setCurrentAction((prev) => ({ ...prev, timeFrom: e.target.value }))}
                      style={inputStyle} onFocus={handleInputFocus} onBlur={handleInputBlur} />
                  </div>
                  <div>
                    <label style={labelStyle}>Time To</label>
                    <input type="time" value={currentAction.timeTo} onChange={(e) => setCurrentAction((prev) => ({ ...prev, timeTo: e.target.value }))}
                      style={inputStyle} onFocus={handleInputFocus} onBlur={handleInputBlur} />
                  </div>
                </div>
              )}

              {currentAction.actionType && (
                <div style={{ marginTop: '10px' }}>
                  <div style={{ fontSize: '12px', fontWeight: 700, color: GREEN, marginBottom: '6px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <span style={{ fontSize: '14px' }}>{actionTypes.find((a) => a.value === currentAction.actionType)?.icon || '⚙️'}</span>
                    {currentAction.actionTypeLabel}
                  </div>
                  {currentAction.actionDetailsSummary ? (
                    <div
                      onClick={handleConfigureClick}
                      style={{
                        fontSize: '12px', color: GREEN, cursor: 'pointer', wordBreak: 'break-all',
                        padding: '10px 12px', background: GREEN_LIGHT, borderRadius: '8px',
                        border: `1px solid ${GREEN}30`, marginBottom: '10px', transition: 'all 0.2s ease',
                      }}
                      onMouseEnter={(e) => { e.currentTarget.style.background = '#dcfce7'; e.currentTarget.style.borderColor = GREEN; }}
                      onMouseLeave={(e) => { e.currentTarget.style.background = GREEN_LIGHT; e.currentTarget.style.borderColor = `${GREEN}30`; }}
                    >
                      {currentAction.actionDetailsSummary}
                    </div>
                  ) : needsConfig ? (
                    <div
                      onClick={handleConfigureClick}
                      style={{
                        display: 'inline-flex', alignItems: 'center', gap: '8px',
                        fontSize: '12px', color: GREEN, cursor: 'pointer', padding: '10px 16px',
                        background: GREEN_LIGHT, borderRadius: '8px',
                        border: `1.5px dashed ${GREEN}`, marginBottom: '10px',
                        transition: 'all 0.2s ease', fontWeight: 500,
                      }}
                      onMouseEnter={(e) => { e.currentTarget.style.background = '#dcfce7'; e.currentTarget.style.boxShadow = '0 2px 8px rgba(42,150,41,0.15)'; }}
                      onMouseLeave={(e) => { e.currentTarget.style.background = GREEN_LIGHT; e.currentTarget.style.boxShadow = 'none'; }}
                    >
                      <Settings size={14} />
                      Configure {currentAction.actionTypeLabel}
                    </div>
                  ) : (
                    <div style={{ fontSize: '12px', color: GRAY_TEXT, marginBottom: '10px', padding: '8px 12px', background: GRAY_BG, borderRadius: '6px' }}>
                      {currentAction.actionTypeLabel} - No additional configuration needed
                    </div>
                  )}
                </div>
              )}

              <div>
                <button onClick={handleAddAction} disabled={!currentAction.actionType} style={{
                  display: 'flex', alignItems: 'center', gap: '6px', padding: '8px 16px',
                  background: currentAction.actionType ? GREEN : '#d1d5db', color: '#fff',
                  border: 'none', borderRadius: '8px', cursor: currentAction.actionType ? 'pointer' : 'not-allowed',
                  fontSize: '12px', fontWeight: 600, transition: 'all 0.2s ease',
                  boxShadow: currentAction.actionType ? '0 2px 6px rgba(42,150,41,0.25)' : 'none',
                }}
                  onMouseEnter={(e) => { if (currentAction.actionType) { e.currentTarget.style.background = GREEN_DARK; e.currentTarget.style.boxShadow = '0 4px 12px rgba(42,150,41,0.35)'; e.currentTarget.style.transform = 'translateY(-1px)'; } }}
                  onMouseLeave={(e) => { if (currentAction.actionType) { e.currentTarget.style.background = GREEN; e.currentTarget.style.boxShadow = '0 2px 6px rgba(42,150,41,0.25)'; e.currentTarget.style.transform = 'translateY(0)'; } }}
                >
                  <Plus size={14} /> Add Action
                </button>
              </div>
            </div>

            {/* Actions List */}
            {actions.length > 0 && (
              <div style={{ marginBottom: '20px' }}>
                <div style={{ fontSize: '12px', fontWeight: 700, color: '#374151', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <CheckCircle2 size={14} style={{ color: GREEN }} />
                  Added Actions ({actions.length})
                </div>
                <div style={{ border: `1px solid ${GRAY_BORDER}`, borderRadius: '10px', overflow: 'hidden' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                      <tr>
                        {['TIME INTERVAL', 'ACTION TYPE', 'DETAILS', ''].map((h, i) => (
                          <th key={i} style={{
                            padding: '10px 14px', textAlign: 'left', fontSize: '10px', fontWeight: 700,
                            color: GRAY_TEXT, textTransform: 'uppercase', letterSpacing: '0.5px',
                            background: '#fafbfc', borderBottom: `1px solid ${GRAY_BORDER}`,
                            ...(i === 3 ? { width: '40px' } : {}),
                          }}>
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {actions.map((action, idx) => (
                        <tr key={idx} style={{ transition: 'background 0.15s ease' }}
                          onMouseEnter={(e) => e.currentTarget.style.background = '#fafbfc'}
                          onMouseLeave={(e) => e.currentTarget.style.background = '#fff'}>
                          <td style={{ padding: '10px 14px', fontSize: '12px', borderBottom: `1px solid #f0f0f0`, color: '#333' }}>
                            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                              <Clock size={12} style={{ color: GRAY_TEXT }} />
                              {action.TimeInterval || '-'}
                            </span>
                          </td>
                          <td style={{ padding: '10px 14px', fontSize: '12px', borderBottom: `1px solid #f0f0f0`, fontWeight: 600, color: '#333' }}>
                            {action.ActionType || '-'}
                          </td>
                          <td style={{
                            padding: '10px 14px', fontSize: '12px', borderBottom: `1px solid #f0f0f0`,
                            maxWidth: '200px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                            color: GRAY_TEXT,
                          }}>{action.Details || '-'}</td>
                          <td style={{ padding: '10px 14px', borderBottom: `1px solid #f0f0f0`, textAlign: 'center' }}>
                            <button onClick={() => handleRemoveAction(idx)} style={{
                              background: 'none', border: 'none', cursor: 'pointer', color: '#ef4444',
                              padding: '4px', borderRadius: '6px', display: 'flex', alignItems: 'center',
                              transition: 'all 0.2s ease',
                            }}
                              onMouseEnter={(e) => e.currentTarget.style.background = '#fee2e2'}
                              onMouseLeave={(e) => e.currentTarget.style.background = 'none'}
                              title="Remove action"
                            >
                              <Trash2 size={13} />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Footer Actions */}
            <div style={{
              display: 'flex', justifyContent: 'flex-end', gap: '10px',
              paddingTop: '16px', borderTop: `1px solid ${GRAY_BORDER}`,
            }}>
              <button onClick={onClose} style={{
                padding: '9px 20px', background: '#fff', color: '#666',
                border: `1px solid ${GRAY_BORDER}`, borderRadius: '8px', cursor: 'pointer',
                fontSize: '13px', fontWeight: 500, transition: 'all 0.2s ease',
                display: 'flex', alignItems: 'center', gap: '6px',
              }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = '#ef4444'; e.currentTarget.style.color = '#ef4444'; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = GRAY_BORDER; e.currentTarget.style.color = '#666'; }}
              >
                <X size={14} /> Cancel
              </button>
              <button onClick={handleSave} disabled={saving || !sequenceName.trim()} style={{
                padding: '9px 22px',
                background: saving || !sequenceName.trim() ? '#93c993' : GREEN,
                color: '#fff', border: 'none', borderRadius: '8px',
                cursor: saving || !sequenceName.trim() ? 'not-allowed' : 'pointer',
                fontSize: '13px', fontWeight: 600, transition: 'all 0.2s ease',
                display: 'flex', alignItems: 'center', gap: '6px',
                boxShadow: saving || !sequenceName.trim() ? 'none' : '0 2px 8px rgba(42,150,41,0.3)',
              }}
                onMouseEnter={(e) => { if (!saving && sequenceName.trim()) { e.currentTarget.style.background = GREEN_DARK; e.currentTarget.style.boxShadow = '0 4px 14px rgba(42,150,41,0.4)'; e.currentTarget.style.transform = 'translateY(-1px)'; } }}
                onMouseLeave={(e) => { if (!saving && sequenceName.trim()) { e.currentTarget.style.background = GREEN; e.currentTarget.style.boxShadow = '0 2px 8px rgba(42,150,41,0.3)'; e.currentTarget.style.transform = 'translateY(0)'; } }}
              >
                {saving ? <Loader2 size={14} style={{ animation: 'spinLoader 1s linear infinite' }} /> : <Save size={14} />}
                {saving ? 'Saving...' : 'Save Sequence'}
              </button>
            </div>
          </>
        )}
      </div>

      {popupOpen && (
        <ActionPopup
          actionType={currentAction.actionType}
          details={currentAction.actionDetails ? JSON.parse(currentAction.actionDetails) : {}}
          onSave={handlePopupSave}
          onClose={() => setPopupOpen(false)}
        />
      )}
    </Modal>
  );
}
