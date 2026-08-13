import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { insertTriggerCampaign, updateTriggerCampaign } from '../services/engagementCenterService';

const GREEN = '#2a9629';

export default function AddCampaign({ isOpen, onClose, campaign, onSave, events = [] }) {
  const [formData, setFormData] = useState({
    CampaignName: '',
    EventId: '',
    Audience: '',
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (campaign) {
      setFormData({
        CampaignName: campaign.CampaignName || '',
        EventId: campaign.EventId || '',
        Audience: campaign.Audience || '',
      });
    }
  }, [campaign]);

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setError('');
  };

  const handleSave = async () => {
    if (!formData.CampaignName.trim()) {
      setError('Please enter campaign name');
      return;
    }
    if (!formData.EventId) {
      setError('Please select a trigger');
      return;
    }

    setSaving(true);
    try {
      if (campaign) {
        await updateTriggerCampaign({ ...formData, Id: campaign.Id });
      } else {
        await insertTriggerCampaign(formData);
      }
      onSave();
    } catch (err) {
      setError(err.message || 'Failed to save campaign');
    } finally {
      setSaving(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
      background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center',
      zIndex: 1000, animation: 'modalOverlayIn 0.2s ease',
    }} onClick={onClose}>
      <div style={{
        background: '#fff', borderRadius: '12px', width: '480px', maxHeight: '90vh',
        boxShadow: '0 8px 32px rgba(0,0,0,0.15)', animation: 'popupScaleIn 0.2s ease',
      }} onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '16px 20px', borderBottom: '1px solid #e8e8e8',
        }}>
          <h3 style={{ margin: 0, fontSize: '16px', fontWeight: 600, color: '#1a1a1a' }}>
            {campaign ? 'Edit Campaign' : 'Add New Campaign'}
          </h3>
          <button onClick={onClose} style={{
            background: 'none', border: 'none', cursor: 'pointer', padding: '4px',
            color: '#999', borderRadius: '4px',
          }}>
            <X size={18} />
          </button>
        </div>

        {/* Body */}
        <div style={{ padding: '20px' }}>
          {error && (
            <div style={{
              padding: '10px 14px', background: '#fff2f0', border: '1px solid #ffccc7',
              borderRadius: '6px', fontSize: '13px', color: '#ff4d4f', marginBottom: '16px',
            }}>
              {error}
            </div>
          )}

          <div style={{ marginBottom: '16px' }}>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#333', marginBottom: '6px' }}>
              Campaign Name
            </label>
            <input
              type="text"
              value={formData.CampaignName}
              onChange={(e) => handleChange('CampaignName', e.target.value)}
              placeholder="Please Enter Name"
              style={{
                width: '100%', padding: '8px 12px', border: '1px solid #d9d9d9',
                borderRadius: '6px', fontSize: '13px', outline: 'none',
              }}
              onFocus={(e) => { e.target.style.borderColor = GREEN; }}
              onBlur={(e) => { e.target.style.borderColor = '#d9d9d9'; }}
            />
          </div>

          <div style={{ marginBottom: '16px' }}>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#333', marginBottom: '6px' }}>
              Trigger
            </label>
            <select
              value={formData.EventId}
              onChange={(e) => handleChange('EventId', e.target.value)}
              style={{
                width: '100%', padding: '8px 12px', border: '1px solid #d9d9d9',
                borderRadius: '6px', fontSize: '13px', outline: 'none', background: '#fff',
              }}
              onFocus={(e) => { e.target.style.borderColor = GREEN; }}
              onBlur={(e) => { e.target.style.borderColor = '#d9d9d9'; }}
            >
              <option value="">Select Trigger</option>
              {events.map((evt) => (
                <option key={evt.Id || evt.Value} value={evt.Id || evt.Value}>
                  {evt.Name || evt.Text}
                </option>
              ))}
            </select>
          </div>

          <div style={{ marginBottom: '16px' }}>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#333', marginBottom: '6px' }}>
              Audience
            </label>
            <input
              type="text"
              value={formData.Audience}
              onChange={(e) => handleChange('Audience', e.target.value)}
              placeholder="select search name and after selection enter comma"
              style={{
                width: '100%', padding: '8px 12px', border: '1px solid #d9d9d9',
                borderRadius: '6px', fontSize: '13px', outline: 'none',
              }}
              onFocus={(e) => { e.target.style.borderColor = GREEN; }}
              onBlur={(e) => { e.target.style.borderColor = '#d9d9d9'; }}
            />
          </div>
        </div>

        {/* Footer */}
        <div style={{
          display: 'flex', justifyContent: 'flex-end', gap: '10px',
          padding: '16px 20px', borderTop: '1px solid #e8e8e8',
        }}>
          <button onClick={onClose} style={{
            padding: '8px 20px', background: '#fff', color: '#666', border: '1px solid #d9d9d9',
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
