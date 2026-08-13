import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { saveDltTemplate, updateDltTemplate, getSenderIdList, getUserFilter } from '../services/dltTemplateService';
import { toast } from 'react-toastify';

const GREEN = '#2a9629';

export default function AddTemplate({ isOpen, onClose, template, onSave }) {
  const [formData, setFormData] = useState({
    TemplateID: '',
    TemplateName: '',
    MessageType: '',
    TemplateText: '',
    IsUnicode: false,
    IsStock: false,
  });
  const [senderIds, setSenderIds] = useState([]);
  const [selectedSenderIds, setSelectedSenderIds] = useState(new Set());
  const [selectAll, setSelectAll] = useState(false);
  const [messageTypes, setMessageTypes] = useState([]);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const isEditing = !!template;

  useEffect(() => {
    if (!isOpen) return;
    fetchSenderIds();
    fetchMessageTypes();
    if (template) {
      setFormData({
        TemplateID: template.DLT_TemplateID || '',
        TemplateName: template.TemplateName || '',
        MessageType: template.MessageType || '',
        TemplateText: template.TemplateText || '',
        IsUnicode: template.IsUnicode === true || template.IsUnicode === 'true',
        IsStock: template.Is_Stock === true || template.Is_Stock === 'true',
      });
      if (template.SenderIDs) {
        const ids = template.SenderIDs.split('#').filter(Boolean);
        setSelectedSenderIds(new Set(ids));
      }
    } else {
      setFormData({ TemplateID: '', TemplateName: '', MessageType: '', TemplateText: '', IsUnicode: false, IsStock: false });
      setSelectedSenderIds(new Set());
      setSelectAll(false);
    }
    setError('');
  }, [template, isOpen]);

  const fetchSenderIds = async () => {
    try {
      const res = await getSenderIdList();
      if (res && res.d && Array.isArray(res.d)) {
        setSenderIds(res.d);
      } else {
        setSenderIds([]);
      }
    } catch {
      setSenderIds([]);
    }
  };

  const fetchMessageTypes = async () => {
    try {
      const res = await getUserFilter();
      if (res && res.d) {
        const filter = res.d.toString().toLowerCase().trim();
        let types = [];
        if (filter === 'mtix_pro') {
          types = ['Promotional'];
        } else if (filter === 'mtix_tr') {
          types = ['Transactional', 'Service Implicit', 'Service Explicit'];
        } else if (filter === 'mtix_trc') {
          types = ['Service Explicit'];
        } else if (filter === 'critical') {
          types = ['Transactional', 'Service Implicit'];
        }
        setMessageTypes(types);
      }
    } catch {
      setMessageTypes([]);
    }
  };

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setError('');
  };

  const handleSelectAll = (checked) => {
    setSelectAll(checked);
    const newSelected = new Set();
    if (checked) {
      senderIds.forEach((s) => newSelected.add(s.Sender_ID));
    }
    setSelectedSenderIds(newSelected);
  };

  const handleSenderToggle = (senderId, checked) => {
    const newSelected = new Set(selectedSenderIds);
    if (checked) {
      newSelected.add(senderId);
    } else {
      newSelected.delete(senderId);
    }
    setSelectedSenderIds(newSelected);
    setSelectAll(senderIds.length > 0 && senderIds.every((s) => newSelected.has(s.Sender_ID)));
  };

  const handleRemoveSender = (senderId) => {
    const newSelected = new Set(selectedSenderIds);
    newSelected.delete(senderId);
    setSelectedSenderIds(newSelected);
    setSelectAll(false);
  };

  const getSelectedSenderNames = () => {
    return senderIds
      .filter((s) => selectedSenderIds.has(s.Sender_ID))
      .map((s) => ({ id: s.Sender_ID, name: s.Sender_Name }));
  };

  const handleSave = async () => {
    const errors = [];
    if (!formData.TemplateID.trim()) {
      errors.push('Please type template id');
    } else if (formData.TemplateID.trim().length !== 19) {
      errors.push('Please type 19 digits template id');
    }
    if (!formData.TemplateName.trim()) {
      errors.push('Please provide template name');
    }
    if (!formData.MessageType) {
      errors.push('Please select message type');
    }
    if (!formData.TemplateText.trim()) {
      errors.push('Please type template text');
    }
    if (selectedSenderIds.size === 0) {
      errors.push('Please select at least one sender id');
    }

    if (errors.length > 0) {
      setError(errors.join('\n'));
      return;
    }

    setSaving(true);
    try {
      const senderIdStr = Array.from(selectedSenderIds).join('#');
      const payload = {
        ...formData,
        SenderIDs: senderIdStr,
      };

      if (isEditing) {
        const res = await updateDltTemplate(payload);
        if (res && res.d && res.d.toString().trim().toLowerCase() === 'Template Updated'.trim().toLowerCase()) {
          toast.success('Template updated successfully');
          onSave();
        } else {
          toast.error(res?.d || 'Failed to update template');
        }
      } else {
        const res = await saveDltTemplate(payload);
        if (res && res.d && res.d.toString().trim().toLowerCase() === 'Template Saved'.trim().toLowerCase()) {
          toast.success('Template saved successfully');
          onSave();
        } else {
          toast.error(res?.d || 'Failed to save template');
        }
      }
    } catch {
      toast.error('Failed to save template');
    } finally {
      setSaving(false);
    }
  };

  if (!isOpen) return null;

  const selectedNames = getSelectedSenderNames();

  return (
    <div
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
        background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center',
        zIndex: 1000, animation: 'modalOverlayIn 0.2s ease',
      }}
      onClick={onClose}
    >
      <div
        style={{
          background: '#fff', borderRadius: '12px', width: '680px', maxHeight: '90vh',
          boxShadow: '0 8px 32px rgba(0,0,0,0.15)', animation: 'popupScaleIn 0.2s ease',
          display: 'flex', flexDirection: 'column',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '16px 20px', borderBottom: '1px solid #e8e8e8', flexShrink: 0,
        }}>
          <h3 style={{ margin: 0, fontSize: '16px', fontWeight: 600, color: '#1a1a1a' }}>
            {isEditing ? 'Update Template' : 'Add Template'}
          </h3>
          <button onClick={onClose} style={{
            background: 'none', border: 'none', cursor: 'pointer', padding: '4px',
            color: '#999', borderRadius: '4px',
          }}>
            <X size={18} />
          </button>
        </div>

        {/* Body */}
        <div style={{ padding: '20px', overflow: 'auto', flex: 1 }}>
          {error && (
            <div style={{
              padding: '10px 14px', background: '#fff2f0', border: '1px solid #ffccc7',
              borderRadius: '6px', fontSize: '12px', color: '#ff4d4f', marginBottom: '16px',
              whiteSpace: 'pre-line',
            }}>
              {error}
            </div>
          )}

          {/* Template ID and Name */}
          <div style={{ display: 'flex', gap: '16px', marginBottom: '16px' }}>
            <div style={{ flex: 1 }}>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#333', marginBottom: '6px' }}>
                Template ID
              </label>
              <input
                type="text"
                value={formData.TemplateID}
                onChange={(e) => handleChange('TemplateID', e.target.value)}
                placeholder="Please Enter your 19 digit approved DLT Template ID"
                maxLength={19}
                readOnly={isEditing}
                style={{
                  width: '100%', padding: '8px 12px', border: `1px solid ${isEditing ? '#e8e8e8' : '#d9d9d9'}`,
                  borderRadius: '6px', fontSize: '13px', outline: 'none',
                  background: isEditing ? '#f5f5f5' : '#fff',
                }}
                onFocus={(e) => { if (!isEditing) e.target.style.borderColor = GREEN; }}
                onBlur={(e) => { if (!isEditing) e.target.style.borderColor = '#d9d9d9'; }}
              />
            </div>
            <div style={{ flex: 1 }}>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#333', marginBottom: '6px' }}>
                Template Name
              </label>
              <input
                type="text"
                value={formData.TemplateName}
                onChange={(e) => handleChange('TemplateName', e.target.value)}
                placeholder="Enter Template Name"
                maxLength={100}
                style={{
                  width: '100%', padding: '8px 12px', border: '1px solid #d9d9d9',
                  borderRadius: '6px', fontSize: '13px', outline: 'none',
                }}
                onFocus={(e) => { e.target.style.borderColor = GREEN; }}
                onBlur={(e) => { e.target.style.borderColor = '#d9d9d9'; }}
              />
            </div>
          </div>

          {/* Message Type */}
          <div style={{ marginBottom: '16px' }}>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#333', marginBottom: '6px' }}>
              Type of Message
            </label>
            <select
              value={formData.MessageType}
              onChange={(e) => handleChange('MessageType', e.target.value)}
              style={{
                width: '100%', padding: '8px 12px', border: '1px solid #d9d9d9',
                borderRadius: '6px', fontSize: '13px', outline: 'none', background: '#fff',
              }}
              onFocus={(e) => { e.target.style.borderColor = GREEN; }}
              onBlur={(e) => { e.target.style.borderColor = '#d9d9d9'; }}
            >
              <option value="">Choose Type of Message</option>
              {messageTypes.map((type) => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>

          {/* Template Text */}
          <div style={{ marginBottom: '16px' }}>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#333', marginBottom: '6px' }}>
              Template Text
            </label>
            <textarea
              value={formData.TemplateText}
              onChange={(e) => handleChange('TemplateText', e.target.value)}
              placeholder="Please Type the DLT approved Template Text. Please replace all #var# with %"
              rows={4}
              style={{
                width: '100%', padding: '8px 12px', border: '1px solid #d9d9d9',
                borderRadius: '6px', fontSize: '13px', outline: 'none', resize: 'vertical',
              }}
              onFocus={(e) => { e.target.style.borderColor = GREEN; }}
              onBlur={(e) => { e.target.style.borderColor = '#d9d9d9'; }}
            />
          </div>

          {/* Checkboxes */}
          <div style={{ display: 'flex', gap: '24px', marginBottom: '16px' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: '#333', cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={formData.IsUnicode}
                onChange={(e) => handleChange('IsUnicode', e.target.checked)}
                style={{ accentColor: GREEN, width: '16px', height: '16px', cursor: 'pointer' }}
              />
              Is Unicode
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: '#333', cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={formData.IsStock}
                onChange={(e) => handleChange('IsStock', e.target.checked)}
                style={{ accentColor: GREEN, width: '16px', height: '16px', cursor: 'pointer' }}
              />
              Is Stock
            </label>
          </div>

          {/* Sender IDs Section */}
          <div style={{ marginBottom: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '10px' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: '#333', cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={selectAll}
                  onChange={(e) => handleSelectAll(e.target.checked)}
                  style={{ accentColor: GREEN, width: '16px', height: '16px', cursor: 'pointer' }}
                />
                Select All
              </label>
            </div>
            <div style={{
              border: '1px solid #e8e8e8', borderRadius: '6px', maxHeight: '140px',
              overflow: 'auto', padding: '8px',
            }}>
              {senderIds.length === 0 ? (
                <div style={{ padding: '16px', textAlign: 'center', color: '#999', fontSize: '13px' }}>
                  No sender IDs available
                </div>
              ) : (
                senderIds.map((sender) => (
                  <label key={sender.Sender_ID} style={{
                    display: 'flex', alignItems: 'center', gap: '8px',
                    padding: '6px 8px', fontSize: '13px', color: '#333',
                    cursor: 'pointer', borderRadius: '4px',
                  }}
                    onMouseEnter={(e) => { e.currentTarget.style.background = '#f6ffed'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; }}
                  >
                    <input
                      type="checkbox"
                      checked={selectedSenderIds.has(sender.Sender_ID)}
                      onChange={(e) => handleSenderToggle(sender.Sender_ID, e.target.checked)}
                      style={{ accentColor: GREEN, width: '14px', height: '14px', cursor: 'pointer' }}
                    />
                    {sender.Sender_Name}
                  </label>
                ))
              )}
            </div>
          </div>

          {/* Selected Sender IDs Display */}
          {selectedNames.length > 0 && (
            <div style={{
              display: 'flex', flexWrap: 'wrap', gap: '8px', padding: '10px',
              background: '#f9f9f9', borderRadius: '6px', border: '1px solid #e8e8e8',
            }}>
              {selectedNames.map((s) => (
                <span key={s.id} style={{
                  display: 'inline-flex', alignItems: 'center', gap: '6px',
                  padding: '4px 10px', background: '#e6f7ff', border: '1px solid #91d5ff',
                  borderRadius: '12px', fontSize: '12px', color: '#1890ff',
                }}>
                  {s.name}
                  <button
                    onClick={() => handleRemoveSender(s.id)}
                    style={{
                      background: 'none', border: 'none', cursor: 'pointer',
                      padding: 0, color: '#1890ff', fontSize: '14px', lineHeight: 1,
                    }}
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div style={{
          display: 'flex', justifyContent: 'flex-end', gap: '10px',
          padding: '16px 20px', borderTop: '1px solid #e8e8e8', flexShrink: 0,
        }}>
          <button onClick={onClose} style={{
            padding: '8px 20px', background: '#6c757d', color: '#fff', border: 'none',
            borderRadius: '6px', cursor: 'pointer', fontSize: '13px', fontWeight: 500,
          }}>
            Close
          </button>
          <button onClick={handleSave} disabled={saving} style={{
            padding: '8px 20px', background: GREEN, color: '#fff', border: 'none',
            borderRadius: '6px', cursor: saving ? 'not-allowed' : 'pointer', fontSize: '13px', fontWeight: 500,
            opacity: saving ? 0.7 : 1,
          }}>
            {saving ? 'Saving...' : 'Save'}
          </button>
        </div>
      </div>
    </div>
  );
}
