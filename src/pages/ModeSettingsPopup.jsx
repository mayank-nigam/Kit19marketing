import { useState } from 'react';
import { X } from 'lucide-react';

const GREEN = '#2a9629';

const overlayStyle = {
  position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
  background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center',
  justifyContent: 'center', zIndex: 1000, animation: 'modalOverlayIn 0.2s ease',
};

const modalStyle = {
  background: '#fff', borderRadius: '12px', width: '600px', maxHeight: '85vh',
  overflow: 'auto', boxShadow: '0 20px 60px rgba(0,0,0,0.2)',
  animation: 'modalScaleIn 0.25s ease',
};

const headerStyle = {
  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
  padding: '18px 24px', borderBottom: '1px solid #f0f0f0',
};

const labelStyle = { fontSize: '13px', fontWeight: 600, color: '#1a1a1a', marginBottom: '6px' };
const inputStyle = {
  width: '100%', padding: '9px 12px', border: '1px solid #e0e0e0', borderRadius: '8px',
  fontSize: '13px', outline: 'none', background: '#fafafa', boxSizing: 'border-box',
};
const selectStyle = { ...inputStyle, background: '#fff', cursor: 'pointer' };
const checkboxLabelStyle = { display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: '#333', cursor: 'pointer' };

const btnClose = {
  padding: '8px 20px', background: '#fff', color: '#666', border: '1px solid #d9d9d9',
  borderRadius: '8px', cursor: 'pointer', fontSize: '13px', fontWeight: 500,
};
const btnSave = {
  padding: '8px 24px', background: GREEN, color: '#fff', border: 'none',
  borderRadius: '8px', cursor: 'pointer', fontSize: '13px', fontWeight: 600,
};

function FieldGroup({ label, children }) {
  return <div style={{ marginBottom: '16px' }}><div style={labelStyle}>{label}</div>{children}</div>;
}

function CommonFooter({ onClose, onSave, saveLabel = 'Save' }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', padding: '16px 24px', borderTop: '1px solid #f0f0f0' }}>
      <button onClick={onClose} style={btnClose}>Close</button>
      <button onClick={onSave} style={btnSave}>{saveLabel}</button>
    </div>
  );
}

function SendCampaignRow({ value, unit, onValueChange, onUnitChange }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
      <div style={labelStyle}>Send Campaign</div>
      <input type="number" min="1" value={value} onChange={(e) => onValueChange(e.target.value)}
        style={{ ...inputStyle, width: '100px' }} />
      <select value={unit} onChange={(e) => onUnitChange(e.target.value)} style={{ ...selectStyle, width: '150px' }}>
        <option value="Immediately">Immediately</option>
        <option value="Minutes">Minutes</option>
        <option value="Hours">Hours</option>
        <option value="Days">Days</option>
      </select>
    </div>
  );
}

function MaxLimitRow({ value, onChange }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
      <div style={{ ...labelStyle, marginBottom: 0 }}>Set maximum limit of execution for each entity as</div>
      <input type="number" min="0" value={value} onChange={(e) => onChange(e.target.value)} style={{ ...inputStyle, width: '80px' }} />
    </div>
  );
}

function SMSModal({ onClose, onSave }) {
  const [senderId, setSenderId] = useState('');
  const [template, setTemplate] = useState('');
  const [message, setMessage] = useState('');
  const [isUnicode, setIsUnicode] = useState(false);
  const [track, setTrack] = useState(false);
  const [isActive, setIsActive] = useState(true);
  const [maxLimit, setMaxLimit] = useState('0');
  const [sendValue, setSendValue] = useState('1');
  const [sendUnit, setSendUnit] = useState('Immediately');

  return (
    <div style={overlayStyle} onClick={onClose}>
      <div style={modalStyle} onClick={(e) => e.stopPropagation()}>
        <div style={headerStyle}>
          <h3 style={{ margin: 0, fontSize: '16px', fontWeight: 700, color: '#1a1a1a' }}>SMS Settings</h3>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '4px' }}><X size={18} color="#999" /></button>
        </div>
        <div style={{ padding: '20px 24px' }}>
          <div style={{ display: 'flex', gap: '16px' }}>
            <FieldGroup label="Sender ID" >
              <select value={senderId} onChange={(e) => setSenderId(e.target.value)} style={selectStyle}>
                <option value="">--Select--</option>
                <option value="KITAPP">KITAPP</option>
              </select>
            </FieldGroup>
            <FieldGroup label="Select Template">
              <select value={template} onChange={(e) => setTemplate(e.target.value)} style={selectStyle}>
                <option value="">--Select Template--</option>
              </select>
            </FieldGroup>
          </div>
          <FieldGroup label="Message">
            <textarea value={message} onChange={(e) => setMessage(e.target.value)}
              style={{ ...inputStyle, height: '100px', resize: 'vertical' }} placeholder="Enter message..." />
            <div style={{ textAlign: 'right', fontSize: '12px', color: '#999', marginTop: '4px' }}>{message.length}</div>
          </FieldGroup>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px', fontSize: '13px', color: '#555' }}>
            <span style={{ fontSize: '16px' }}>📋</span> Click Icon to Insert Placeholder
          </div>
          <label style={checkboxLabelStyle}>
            <input type="checkbox" checked={isUnicode} onChange={(e) => setIsUnicode(e.target.checked)} style={{ accentColor: GREEN, width: '16px', height: '16px' }} />
            IsUnicode
          </label>
          <label style={{ ...checkboxLabelStyle, marginTop: '8px' }}>
            <input type="checkbox" checked={track} onChange={(e) => setTrack(e.target.checked)} style={{ accentColor: GREEN, width: '16px', height: '16px' }} />
            Track
          </label>
          <div style={{ marginTop: '16px' }}>
            <SendCampaignRow value={sendValue} unit={sendUnit} onValueChange={setSendValue} onUnitChange={setSendUnit} />
          </div>
          <label style={{ ...checkboxLabelStyle, marginBottom: '16px' }}>
            <input type="checkbox" checked={isActive} onChange={(e) => setIsActive(e.target.checked)} style={{ accentColor: GREEN, width: '16px', height: '16px' }} />
            Is Active
          </label>
          <MaxLimitRow value={maxLimit} onChange={setMaxLimit} />
          <div style={{ fontSize: '11px', color: '#999', marginTop: '2px' }}>99 = Unlimited</div>
        </div>
        <CommonFooter onClose={onClose} onSave={() => onSave({ senderId, template, message, isUnicode, track, isActive, maxLimit, sendValue, sendUnit })} />
      </div>
    </div>
  );
}

function EmailModal({ onClose, onSave }) {
  const [fromEmail, setFromEmail] = useState('');
  const [replyTo, setReplyTo] = useState('');
  const [contentType, setContentType] = useState('compose');
  const [subject, setSubject] = useState('');
  const [composeContent, setComposeContent] = useState('');
  const [isActive, setIsActive] = useState(true);
  const [maxLimit, setMaxLimit] = useState('0');
  const [sendValue, setSendValue] = useState('1');
  const [sendUnit, setSendUnit] = useState('Immediately');

  return (
    <div style={overlayStyle} onClick={onClose}>
      <div style={modalStyle} onClick={(e) => e.stopPropagation()}>
        <div style={headerStyle}>
          <h3 style={{ margin: 0, fontSize: '16px', fontWeight: 700, color: '#1a1a1a' }}>Email Settings</h3>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '4px' }}><X size={18} color="#999" /></button>
        </div>
        <div style={{ padding: '20px 24px' }}>
          <FieldGroup label="From Email">
            <select value={fromEmail} onChange={(e) => setFromEmail(e.target.value)} style={selectStyle}>
              <option value="">Please select Email ID</option>
            </select>
          </FieldGroup>
          <FieldGroup label="Reply To">
            <select value={replyTo} onChange={(e) => setReplyTo(e.target.value)} style={selectStyle}>
              <option value="">Please select Email ID</option>
            </select>
          </FieldGroup>
          <div style={{ display: 'flex', gap: '20px', marginBottom: '16px' }}>
            {['compose', 'template', 'mailbot'].map((val) => (
              <label key={val} style={checkboxLabelStyle}>
                <input type="radio" name="emailType" value={val} checked={contentType === val}
                  onChange={(e) => setContentType(e.target.value)}
                  style={{ accentColor: GREEN, width: '16px', height: '16px' }} />
                {val.charAt(0).toUpperCase() + val.slice(1)}
              </label>
            ))}
          </div>
          {contentType !== 'mailbot' && (
            <FieldGroup label="Subject">
              <input type="text" value={subject} onChange={(e) => setSubject(e.target.value)}
                style={inputStyle} placeholder="Please enter Subject" />
            </FieldGroup>
          )}
          <FieldGroup label={contentType === 'template' ? 'Template' : contentType === 'mailbot' ? 'MailBot' : 'Compose Template'}>
            {contentType === 'template' ? (
              <select style={selectStyle}><option value="">--Select Template--</option></select>
            ) : contentType === 'mailbot' ? (
              <select style={selectStyle}><option value="">--Select Bot--</option></select>
            ) : (
              <textarea value={composeContent} onChange={(e) => setComposeContent(e.target.value)}
                style={{ ...inputStyle, height: '120px', resize: 'vertical' }} placeholder="compose template" />
            )}
          </FieldGroup>
          <SendCampaignRow value={sendValue} unit={sendUnit} onValueChange={setSendValue} onUnitChange={setSendUnit} />
          <label style={{ ...checkboxLabelStyle, marginBottom: '16px' }}>
            <input type="checkbox" checked={isActive} onChange={(e) => setIsActive(e.target.checked)} style={{ accentColor: GREEN, width: '16px', height: '16px' }} />
            Is Active
          </label>
          <MaxLimitRow value={maxLimit} onChange={setMaxLimit} />
          <div style={{ fontSize: '11px', color: '#999', marginTop: '2px' }}>99 = Unlimited</div>
        </div>
        <CommonFooter onClose={onClose} onSave={() => onSave({ fromEmail, replyTo, contentType, subject, composeContent, isActive, maxLimit, sendValue, sendUnit })} />
      </div>
    </div>
  );
}

function VoiceModal({ onClose, onSave }) {
  const [callType, setCallType] = useState('transactional');
  const [dniNumber, setDniNumber] = useState('');
  const [appFlow, setAppFlow] = useState('');
  const [duration, setDuration] = useState('60');
  const [isActive, setIsActive] = useState(true);
  const [maxLimit, setMaxLimit] = useState('0');
  const [sendValue, setSendValue] = useState('1');
  const [sendUnit, setSendUnit] = useState('Immediately');

  return (
    <div style={overlayStyle} onClick={onClose}>
      <div style={modalStyle} onClick={(e) => e.stopPropagation()}>
        <div style={headerStyle}>
          <h3 style={{ margin: 0, fontSize: '16px', fontWeight: 700, color: '#1a1a1a' }}>Voice Broadcast Settings</h3>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '4px' }}><X size={18} color="#999" /></button>
        </div>
        <div style={{ padding: '20px 24px' }}>
          <div style={{ display: 'flex', gap: '20px', marginBottom: '16px' }}>
            {['transactional', 'promotional'].map((val) => (
              <label key={val} style={checkboxLabelStyle}>
                <input type="radio" name="callType" value={val} checked={callType === val}
                  onChange={(e) => setCallType(e.target.value)}
                  style={{ accentColor: GREEN, width: '16px', height: '16px' }} />
                {val.charAt(0).toUpperCase() + val.slice(1)}
              </label>
            ))}
          </div>
          <FieldGroup label="DNI Number">
            <select value={dniNumber} onChange={(e) => setDniNumber(e.target.value)} style={selectStyle}>
              <option value="">Choose DNI Number</option>
            </select>
          </FieldGroup>
          <FieldGroup label="App Flow">
            <select value={appFlow} onChange={(e) => setAppFlow(e.target.value)} style={selectStyle}>
              <option value="">Choose App Flow</option>
            </select>
          </FieldGroup>
          <FieldGroup label="Broadcast Duration in Second:">
            <input type="text" value={duration} onChange={(e) => setDuration(e.target.value)} style={inputStyle} />
          </FieldGroup>
          <SendCampaignRow value={sendValue} unit={sendUnit} onValueChange={setSendValue} onUnitChange={setSendUnit} />
          <label style={{ ...checkboxLabelStyle, marginBottom: '16px' }}>
            <input type="checkbox" checked={isActive} onChange={(e) => setIsActive(e.target.checked)} style={{ accentColor: GREEN, width: '16px', height: '16px' }} />
            Is Active
          </label>
          <MaxLimitRow value={maxLimit} onChange={setMaxLimit} />
          <div style={{ fontSize: '11px', color: '#999', marginTop: '2px' }}>99 = Unlimited</div>
        </div>
        <CommonFooter onClose={onClose} onSave={() => onSave({ callType, dniNumber, appFlow, duration, isActive, maxLimit, sendValue, sendUnit })} />
      </div>
    </div>
  );
}

function WhatsAppModal({ onClose, onSave }) {
  const [recipient, setRecipient] = useState('C');
  const [template, setTemplate] = useState('');
  const [isActive, setIsActive] = useState(true);
  const [maxLimit, setMaxLimit] = useState('0');
  const [sendValue, setSendValue] = useState('1');
  const [sendUnit, setSendUnit] = useState('Immediately');

  return (
    <div style={overlayStyle} onClick={onClose}>
      <div style={modalStyle} onClick={(e) => e.stopPropagation()}>
        <div style={headerStyle}>
          <h3 style={{ margin: 0, fontSize: '16px', fontWeight: 700, color: '#1a1a1a' }}>Whatsapp Settings</h3>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '4px' }}><X size={18} color="#999" /></button>
        </div>
        <div style={{ padding: '20px 24px' }}>
          <div style={{ marginBottom: '16px' }}>
            <div style={labelStyle}>Include Recipient</div>
            <div style={{ display: 'flex', gap: '20px' }}>
              {[
                { val: 'C', label: 'Already added Contact' },
                { val: 'A', label: 'All Contact' },
              ].map(({ val, label }) => (
                <label key={val} style={checkboxLabelStyle}>
                  <input type="radio" name="waRecipient" value={val} checked={recipient === val}
                    onChange={(e) => setRecipient(e.target.value)}
                    style={{ accentColor: GREEN, width: '16px', height: '16px' }} />
                  {label}
                </label>
              ))}
            </div>
          </div>
          <FieldGroup label="Select Template">
            <select value={template} onChange={(e) => setTemplate(e.target.value)} style={selectStyle}>
              <option value="">--Select Template--</option>
            </select>
          </FieldGroup>
          <div style={{ background: '#fff7e6', border: '1px solid #ffe58f', borderRadius: '8px', padding: '12px', marginBottom: '16px', fontSize: '12px', color: '#ad6800' }}>
            <b>Note:</b> Message length should not exceed 4096 characters including placeholder values otherwise message delivery would fail. Message delivery is restricted as per your quota per day.
          </div>
          <SendCampaignRow value={sendValue} unit={sendUnit} onValueChange={setSendValue} onUnitChange={setSendUnit} />
          <label style={{ ...checkboxLabelStyle, marginBottom: '16px' }}>
            <input type="checkbox" checked={isActive} onChange={(e) => setIsActive(e.target.checked)} style={{ accentColor: GREEN, width: '16px', height: '16px' }} />
            Is Active
          </label>
          <MaxLimitRow value={maxLimit} onChange={setMaxLimit} />
          <div style={{ fontSize: '11px', color: '#999', marginTop: '2px' }}>99 = Unlimited</div>
        </div>
        <CommonFooter onClose={onClose} onSave={() => onSave({ recipient, template, isActive, maxLimit, sendValue, sendUnit })} />
      </div>
    </div>
  );
}

function RCSModal({ onClose, onSave }) {
  const [recipient, setRecipient] = useState('C');
  const [template, setTemplate] = useState('');
  const [isActive, setIsActive] = useState(true);
  const [maxLimit, setMaxLimit] = useState('0');
  const [sendValue, setSendValue] = useState('1');
  const [sendUnit, setSendUnit] = useState('Immediately');

  return (
    <div style={overlayStyle} onClick={onClose}>
      <div style={modalStyle} onClick={(e) => e.stopPropagation()}>
        <div style={headerStyle}>
          <h3 style={{ margin: 0, fontSize: '16px', fontWeight: 700, color: '#1a1a1a' }}>RCS Settings</h3>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '4px' }}><X size={18} color="#999" /></button>
        </div>
        <div style={{ padding: '20px 24px' }}>
          <div style={{ marginBottom: '16px' }}>
            <div style={labelStyle}>Include Recipient</div>
            <div style={{ display: 'flex', gap: '20px' }}>
              {[
                { val: 'C', label: 'Already added Contact' },
                { val: 'A', label: 'All Contact' },
              ].map(({ val, label }) => (
                <label key={val} style={checkboxLabelStyle}>
                  <input type="radio" name="rcsRecipient" value={val} checked={recipient === val}
                    onChange={(e) => setRecipient(e.target.value)}
                    style={{ accentColor: GREEN, width: '16px', height: '16px' }} />
                  {label}
                </label>
              ))}
            </div>
          </div>
          <FieldGroup label="Select Template">
            <select value={template} onChange={(e) => setTemplate(e.target.value)} style={selectStyle}>
              <option value="">--Select Template--</option>
            </select>
          </FieldGroup>
          <div style={{ background: '#fff7e6', border: '1px solid #ffe58f', borderRadius: '8px', padding: '12px', marginBottom: '16px', fontSize: '12px', color: '#ad6800' }}>
            <b>Note:</b> Message length should not exceed 4096 characters including placeholder values otherwise message delivery would fail. Message delivery is restricted as per your quota per day.
          </div>
          <SendCampaignRow value={sendValue} unit={sendUnit} onValueChange={setSendValue} onUnitChange={setSendUnit} />
          <label style={{ ...checkboxLabelStyle, marginBottom: '16px' }}>
            <input type="checkbox" checked={isActive} onChange={(e) => setIsActive(e.target.checked)} style={{ accentColor: GREEN, width: '16px', height: '16px' }} />
            Is Active
          </label>
          <MaxLimitRow value={maxLimit} onChange={setMaxLimit} />
          <div style={{ fontSize: '11px', color: '#999', marginTop: '2px' }}>99 = Unlimited</div>
        </div>
        <CommonFooter onClose={onClose} onSave={() => onSave({ recipient, template, isActive, maxLimit, sendValue, sendUnit })} />
      </div>
    </div>
  );
}

function BotModal({ onClose, onSave }) {
  const [voiceBot, setVoiceBot] = useState('');
  const [fromNumber, setFromNumber] = useState('');
  const [isActive, setIsActive] = useState(true);
  const [maxLimit, setMaxLimit] = useState('0');
  const [sendValue, setSendValue] = useState('1');
  const [sendUnit, setSendUnit] = useState('Immediately');

  return (
    <div style={overlayStyle} onClick={onClose}>
      <div style={modalStyle} onClick={(e) => e.stopPropagation()}>
        <div style={headerStyle}>
          <h3 style={{ margin: 0, fontSize: '16px', fontWeight: 700, color: '#1a1a1a' }}>Bot Settings</h3>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '4px' }}><X size={18} color="#999" /></button>
        </div>
        <div style={{ padding: '20px 24px' }}>
          <FieldGroup label="Voice Bot">
            <select value={voiceBot} onChange={(e) => setVoiceBot(e.target.value)} style={selectStyle}>
              <option value="">Nothing selected</option>
            </select>
          </FieldGroup>
          <FieldGroup label="From Number">
            <select value={fromNumber} onChange={(e) => setFromNumber(e.target.value)} style={selectStyle}>
              <option value="">Nothing selected</option>
            </select>
          </FieldGroup>
          <SendCampaignRow value={sendValue} unit={sendUnit} onValueChange={setSendValue} onUnitChange={setSendUnit} />
          <label style={{ ...checkboxLabelStyle, marginBottom: '16px' }}>
            <input type="checkbox" checked={isActive} onChange={(e) => setIsActive(e.target.checked)} style={{ accentColor: GREEN, width: '16px', height: '16px' }} />
            Is Active
          </label>
          <MaxLimitRow value={maxLimit} onChange={setMaxLimit} />
          <div style={{ fontSize: '11px', color: '#999', marginTop: '2px' }}>99 = Unlimited</div>
        </div>
        <CommonFooter onClose={onClose} onSave={() => onSave({ voiceBot, fromNumber, isActive, maxLimit, sendValue, sendUnit })} />
      </div>
    </div>
  );
}

function SequenceModal({ onClose, onSave }) {
  const [sequence, setSequence] = useState('');
  const [isActive, setIsActive] = useState(true);
  const [maxLimit, setMaxLimit] = useState('0');

  return (
    <div style={overlayStyle} onClick={onClose}>
      <div style={{ ...modalStyle, width: '480px' }} onClick={(e) => e.stopPropagation()}>
        <div style={headerStyle}>
          <h3 style={{ margin: 0, fontSize: '16px', fontWeight: 700, color: '#1a1a1a' }}>Sequence Settings</h3>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '4px' }}><X size={18} color="#999" /></button>
        </div>
        <div style={{ padding: '20px 24px' }}>
          <FieldGroup label="Sequence Name">
            <select value={sequence} onChange={(e) => setSequence(e.target.value)} style={selectStyle}>
              <option value="">--Select Sequence--</option>
            </select>
          </FieldGroup>
          <label style={{ ...checkboxLabelStyle, marginBottom: '16px' }}>
            <input type="checkbox" checked={isActive} onChange={(e) => setIsActive(e.target.checked)} style={{ accentColor: GREEN, width: '16px', height: '16px' }} />
            Is Active
          </label>
          <MaxLimitRow value={maxLimit} onChange={setMaxLimit} />
          <div style={{ fontSize: '11px', color: '#999', marginTop: '2px' }}>99 = Unlimited</div>
        </div>
        <CommonFooter onClose={onClose} onSave={() => onSave({ sequence, isActive, maxLimit })} saveLabel="Update" />
      </div>
    </div>
  );
}

const modals = {
  sms: SMSModal,
  email: EmailModal,
  voice: VoiceModal,
  whatsapp: WhatsAppModal,
  rcs: RCSModal,
  bot: BotModal,
  sequence: SequenceModal,
};

export default function ModeSettingsPopup({ mode, campaignId: _campaignId, onClose, onSave }) {
  const ModalComponent = modals[mode];
  if (!ModalComponent) return null;
  return <ModalComponent onClose={onClose} onSave={onSave} />;
}
