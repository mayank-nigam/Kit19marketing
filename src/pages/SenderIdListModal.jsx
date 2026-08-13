import { useState, useEffect, useCallback } from 'react';
import { X } from 'lucide-react';
import { getSenderIdsByTemplate } from '../services/dltTemplateService';

export default function SenderIdListModal({ isOpen, onClose, templateId }) {
  const [senderIds, setSenderIds] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchSenderIds = useCallback(async () => {
    if (!templateId) return;
    setLoading(true);
    try {
      const res = await getSenderIdsByTemplate(templateId);
      if (res && res.d && Array.isArray(res.d)) {
        setSenderIds(res.d);
      } else {
        setSenderIds([]);
      }
    } catch {
      setSenderIds([]);
    } finally {
      setLoading(false);
    }
  }, [templateId]);

  useEffect(() => {
    if (isOpen && templateId) {
      fetchSenderIds();
    } else {
      setSenderIds([]);
    }
  }, [isOpen, templateId, fetchSenderIds]);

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
          background: '#fff', borderRadius: '12px', width: '420px', maxHeight: '70vh',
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
            SenderId List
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
          {loading ? (
            <div style={{ padding: '30px', textAlign: 'center', color: '#999' }}>
              Loading...
            </div>
          ) : senderIds.length === 0 ? (
            <div style={{ padding: '30px', textAlign: 'center', color: '#999', fontSize: '13px' }}>
              No record(s) found
            </div>
          ) : (
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {senderIds.map((sender, idx) => (
                <li key={idx} style={{
                  padding: '10px 12px', fontSize: '13px', color: '#333',
                  borderBottom: idx < senderIds.length - 1 ? '1px solid #f0f0f0' : 'none',
                }}>
                  {sender.Sender_Name}
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        <div style={{
          display: 'flex', justifyContent: 'flex-end', padding: '12px 20px',
          borderTop: '1px solid #e8e8e8', flexShrink: 0,
        }}>
          <button onClick={onClose} style={{
            padding: '8px 20px', background: '#6c757d', color: '#fff', border: 'none',
            borderRadius: '6px', cursor: 'pointer', fontSize: '13px', fontWeight: 500,
          }}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
