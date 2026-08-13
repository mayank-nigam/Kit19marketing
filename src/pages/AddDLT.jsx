import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { insertDltRegistration, updateDltRegistration } from '../services/dltService';

const GREEN = '#2a9629';

export default function AddDLT({ isOpen, onClose, dlt, onSave }) {
  const [formData, setFormData] = useState({
    EntityName: '',
    PEId: '',
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (dlt) {
      setFormData({
        EntityName: dlt.EntityName || '',
        PEId: dlt.PEId || '',
      });
    } else {
      setFormData({ EntityName: '', PEId: '' });
    }
    setError('');
  }, [dlt, isOpen]);

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setError('');
  };

  const handleSave = async () => {
    if (!formData.EntityName.trim()) {
      setError('Please enter DLT Entity Name');
      return;
    }
    if (!formData.PEId.trim()) {
      setError('Please enter DLT PE ID');
      return;
    }

    setSaving(true);
    try {
      if (dlt) {
        await updateDltRegistration({ ...formData, Id: dlt.Id });
      } else {
        await insertDltRegistration(formData);
      }
      onSave();
    } catch (err) {
      setError(err.message || 'Failed to save DLT registration');
    } finally {
      setSaving(false);
    }
  };

  if (!isOpen) return null;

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
          background: '#fff', borderRadius: '12px', width: '520px', maxHeight: '90vh',
          boxShadow: '0 8px 32px rgba(0,0,0,0.15)', animation: 'popupScaleIn 0.2s ease',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '16px 20px', borderBottom: '1px solid #e8e8e8',
        }}>
          <h3 style={{ margin: 0, fontSize: '16px', fontWeight: 600, color: '#1a1a1a' }}>
            {dlt ? 'Edit DLT' : 'Add DLT'}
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

          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px' }}>
            <label style={{ minWidth: '130px', fontSize: '13px', fontWeight: 500, color: '#333' }}>
              DLT Entity Name
            </label>
            <input
              type="text"
              value={formData.EntityName}
              onChange={(e) => handleChange('EntityName', e.target.value)}
              placeholder="Please Enter Entity Name"
              style={{
                flex: 1, padding: '8px 12px', border: '1px solid #d9d9d9',
                borderRadius: '6px', fontSize: '13px', outline: 'none',
              }}
              onFocus={(e) => { e.target.style.borderColor = GREEN; }}
              onBlur={(e) => { e.target.style.borderColor = '#d9d9d9'; }}
            />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px' }}>
            <label style={{ minWidth: '130px', fontSize: '13px', fontWeight: 500, color: '#333' }}>
              DLT PE ID
            </label>
            <input
              type="text"
              value={formData.PEId}
              onChange={(e) => handleChange('PEId', e.target.value)}
              placeholder="Please Enter P Entity ID"
              style={{
                flex: 1, padding: '8px 12px', border: '1px solid #d9d9d9',
                borderRadius: '6px', fontSize: '13px', outline: 'none',
              }}
              onFocus={(e) => { e.target.style.borderColor = GREEN; }}
              onBlur={(e) => { e.target.style.borderColor = '#d9d9d9'; }}
            />
          </div>
        </div>

        {/* Footer */}
        <div style={{
          display: 'flex', justifyContent: 'space-between',
          padding: '16px 20px', borderTop: '1px solid #e8e8e8',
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
