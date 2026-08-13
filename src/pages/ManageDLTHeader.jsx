import { useState, useEffect, useCallback } from 'react';
import { toast } from 'react-toastify';
import {
  ShieldCheck, Building2, Fingerprint, Link2, Unlink2,
  MessageSquareText, CheckCircle2, Clock3, LayoutGrid, Loader2
} from 'lucide-react';
import {
  getDltEntityInfo, getSenderIdDetails, associateSenderId, dissociateSenderId
} from '../services/dltHeaderService';

export default function ManageDLTHeader() {
  const [entityInfo, setEntityInfo] = useState({ EntityName: '', PEId: '', IsActive: false });
  const [senderIds, setSenderIds] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState('Name');
  const [selectedIds, setSelectedIds] = useState(new Set());
  const [selectAll, setSelectAll] = useState(false);
  const [entityActive, setEntityActive] = useState(false);

  const fetchEntityInfo = useCallback(async () => {
    try {
      const res = await getDltEntityInfo();
      if (res && res.d) {
        const info = res.d;
        setEntityInfo({
          EntityName: info.EntityName || '',
          PEId: info.PEId || '',
          IsActive: info.IsActive || false,
        });
        setEntityActive(info.IsActive || false);
      }
    } catch {
      /* ignore */
    }
  }, []);

  const fetchSenderIds = useCallback(async () => {
    setLoading(true);
    try {
      const res = await getSenderIdDetails(filter);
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
  }, [filter]);

  useEffect(() => {
    fetchEntityInfo();
  }, [fetchEntityInfo]);

  useEffect(() => {
    fetchSenderIds();
  }, [fetchSenderIds]);

  const handleFilterChange = (newFilter) => {
    setFilter(newFilter);
    setSelectedIds(new Set());
    setSelectAll(false);
  };

  const handleSelectAll = (checked) => {
    setSelectAll(checked);
    const newSelected = new Set();
    if (checked) {
      senderIds.forEach((s) => {
        if (s.Status !== '1') newSelected.add(s.Sender_ID);
      });
    }
    setSelectedIds(newSelected);
  };

  const handleSingleSelect = (senderId, checked) => {
    const newSelected = new Set(selectedIds);
    if (checked) newSelected.add(senderId);
    else newSelected.delete(senderId);
    setSelectedIds(newSelected);
    const pendingIds = senderIds.filter((s) => s.Status !== '1').map((s) => s.Sender_ID);
    setSelectAll(pendingIds.length > 0 && pendingIds.every((id) => newSelected.has(id)));
  };

  const handleAssociate = async () => {
    if (selectedIds.size === 0) {
      toast.warning('Please select sender ID(s) to associate');
      return;
    }
    const senderList = Array.from(selectedIds).map((id) => ({
      Sender_ID: id,
      Sender_Name: '',
      Status: '',
    }));
    try {
      const res = await associateSenderId(senderList);
      if (res && res.d && res.d.trim().toLowerCase() === 'Record Updated'.trim().toLowerCase()) {
        toast.success(`${selectedIds.size} sender ID(s) associated successfully`);
        setSelectedIds(new Set());
        setSelectAll(false);
        fetchSenderIds();
      } else {
        toast.error(res?.d || 'Failed to associate sender IDs');
      }
    } catch {
      toast.error('Failed to associate sender IDs');
    }
  };

  const handleDissociate = async (senderId) => {
    if (!window.confirm('Are you sure you want to dissociate this sender ID from the DLT entity?')) return;
    try {
      const res = await dissociateSenderId(senderId);
      if (res && res.d && res.d.trim().toLowerCase() === 'Record Updated'.trim().toLowerCase()) {
        toast.success('Sender ID dissociated successfully');
        fetchSenderIds();
      } else {
        toast.error(res?.d || 'Failed to dissociate sender ID');
      }
    } catch {
      toast.error('Failed to dissociate sender ID');
    }
  };

  const approvedCount = senderIds.filter((s) => s.Status === '1').length;
  const pendingCount = senderIds.length - approvedCount;

  const filters = [
    { key: 'Name', label: 'All', icon: LayoutGrid },
    { key: 'Approved', label: 'Approved', icon: CheckCircle2 },
    { key: 'Pending', label: 'Pending', icon: Clock3 },
  ];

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
              background: 'linear-gradient(135deg, #0284c7, #0ea5e9)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 6px 16px rgba(14,165,233,0.3)',
            }}>
              <MessageSquareText size={22} color="#fff" />
            </div>
            <div>
              <h1 style={{ fontSize: '24px', fontWeight: 800, color: '#0f172a', margin: 0, letterSpacing: '-0.4px' }}>
                DLT Header <span style={{ fontWeight: 500, fontSize: '16px', color: '#64748b' }}>(Sender ID)</span>
              </h1>
              <p style={{ fontSize: '13px', color: '#64748b', margin: '2px 0 0' }}>
                Associate and manage your approved Sender IDs with the DLT entity
              </p>
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '8px' }}>
          {filters.map((f) => {
            const Icon = f.icon;
            const active = filter === f.key;
            return (
              <button
                key={f.key}
                onClick={() => handleFilterChange(f.key)}
                style={{
                  display: 'flex', alignItems: 'center', gap: '7px',
                  padding: '9px 16px', borderRadius: '99px', cursor: 'pointer',
                  fontSize: '13px', fontWeight: 600,
                  border: `1.5px solid ${active ? '#2a9629' : '#e2e8f0'}`,
                  background: active ? 'linear-gradient(135deg, #2a9629, #43a047)' : '#fff',
                  color: active ? '#fff' : '#475569',
                  boxShadow: active ? '0 3px 10px rgba(42,150,41,0.25)' : 'none',
                  transition: 'all 0.2s ease',
                }}
              >
                <Icon size={14} />
                {f.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Info Banner */}
      <div style={{
        background: 'linear-gradient(120deg, #f0f9ff 0%, #e0f2fe 100%)',
        border: '1px solid #bae6fd', borderLeft: '5px solid #0ea5e9',
        borderRadius: '14px', padding: '16px 20px', marginBottom: '20px',
        display: 'flex', gap: '14px', alignItems: 'flex-start',
        animation: 'fadeInUp 0.45s ease',
      }}>
        <div style={{
          width: '34px', height: '34px', borderRadius: '10px', flexShrink: 0,
          background: 'rgba(14,165,233,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <ShieldCheck size={18} color="#0369a1" />
        </div>
        <p style={{ fontSize: '13px', color: '#0c4a6e', lineHeight: '1.7', margin: 0 }}>
          <b>As per TRAI regulations</b>, once you get an entity ID for your organisation, you must get SenderId(s)
          or Header(s) approved for sending out SMS.{' '}
          <a
            href="https://www.trai.gov.in/sites/default/files/Recommendation%20on%20Registration%20of%20Telemarketers%20and%20their%20DLT%20platform%20%2816-07-2018%29.pdf"
            target="_blank" rel="noopener noreferrer"
            style={{ color: '#0284c7', fontWeight: 600, textDecoration: 'underline' }}
          >
            Click here to know more →
          </a>
        </p>
      </div>

      {/* Entity Info Card */}
      <div style={{
        background: '#fff', borderRadius: '16px', padding: '20px 24px', marginBottom: '20px',
        border: '1px solid rgba(226,232,240,0.8)',
        boxShadow: '0 1px 3px rgba(0,0,0,0.06), 0 8px 24px rgba(0,0,0,0.04)',
        animation: 'fadeInUp 0.5s ease',
      }}>
        <div style={{
          display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '20px',
        }}>
          {/* Entity Status */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: '12px',
            padding: '12px 18px', borderRadius: '12px',
            background: entityActive ? 'linear-gradient(135deg, #f0fdf4, #dcfce7)' : '#f8fafc',
            border: `1.5px solid ${entityActive ? '#86efac' : '#e2e8f0'}`,
            transition: 'all 0.3s ease',
          }}>
            <div style={{
              width: '12px', height: '12px', borderRadius: '50%',
              background: entityActive ? '#16a34a' : '#94a3b8',
              animation: entityActive ? 'pulseDot 2s ease infinite' : 'none',
              flexShrink: 0,
            }} />
            <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer', fontSize: '13.5px', fontWeight: 700, color: '#1e293b' }}>
              <input
                type="checkbox"
                checked={entityActive}
                onChange={(e) => setEntityActive(e.target.checked)}
                style={{ width: '17px', height: '17px', accentColor: '#16a34a', cursor: 'pointer' }}
              />
              Entity Status
            </label>
          </div>

          {/* Entity Name */}
          <div style={{ flex: 1, minWidth: '220px' }}>
            <div style={{ fontSize: '11px', fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.6px', display: 'flex', alignItems: 'center', gap: '5px' }}>
              <Building2 size={12} /> Entity Name
            </div>
            <div style={{ fontSize: '16px', fontWeight: 700, color: '#0f172a', marginTop: '4px' }}>
              {entityInfo.EntityName || '—'}
            </div>
          </div>

          {/* DLT PE ID */}
          <div style={{ minWidth: '220px' }}>
            <div style={{ fontSize: '11px', fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.6px', display: 'flex', alignItems: 'center', gap: '5px' }}>
              <Fingerprint size={12} /> DLT PE ID
            </div>
            <div style={{ marginTop: '4px' }}>
              <span style={{
                display: 'inline-block', padding: '5px 14px', borderRadius: '9px',
                background: 'linear-gradient(135deg, #2a9629, #43a047)', color: '#fff',
                fontSize: '13.5px', fontWeight: 700, boxShadow: '0 3px 10px rgba(42,150,41,0.25)',
              }}>
                {entityInfo.PEId || '—'}
              </span>
            </div>
          </div>

          {/* Counts */}
          <div style={{ display: 'flex', gap: '10px' }}>
            <div style={{ textAlign: 'center', padding: '8px 16px', borderRadius: '10px', background: '#f0fdf4' }}>
              <div style={{ fontSize: '18px', fontWeight: 800, color: '#16a34a' }}>{approvedCount}</div>
              <div style={{ fontSize: '11px', color: '#16a34a', fontWeight: 600 }}>Approved</div>
            </div>
            <div style={{ textAlign: 'center', padding: '8px 16px', borderRadius: '10px', background: '#fffbeb' }}>
              <div style={{ fontSize: '18px', fontWeight: 800, color: '#d97706' }}>{pendingCount}</div>
              <div style={{ fontSize: '11px', color: '#d97706', fontWeight: 600 }}>Pending</div>
            </div>
          </div>
        </div>
      </div>

      {/* Action Bar */}
      <div style={{
        background: '#fff', borderRadius: '14px', padding: '14px 20px', marginBottom: '20px',
        border: '1px solid rgba(226,232,240,0.8)', boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        flexWrap: 'wrap', gap: '14px', animation: 'fadeInUp 0.55s ease',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap' }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: '9px', cursor: 'pointer', fontSize: '13.5px', fontWeight: 600, color: '#334155' }}>
            <input
              type="checkbox"
              checked={selectAll}
              onChange={(e) => handleSelectAll(e.target.checked)}
              style={{ width: '17px', height: '17px', accentColor: '#2a9629', cursor: 'pointer' }}
            />
            Select All
          </label>
          <button
            onClick={handleAssociate}
            style={{
              display: 'flex', alignItems: 'center', gap: '8px',
              padding: '9px 18px', borderRadius: '10px', cursor: 'pointer',
              fontSize: '13px', fontWeight: 600,
              background: 'linear-gradient(135deg, #2a9629, #43a047)', color: '#fff', border: 'none',
              boxShadow: '0 3px 10px rgba(42,150,41,0.25)',
              transition: 'all 0.25s ease',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 6px 16px rgba(42,150,41,0.35)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 3px 10px rgba(42,150,41,0.25)'; }}
          >
            <Link2 size={15} />
            Associate With DLT Entity
          </button>
        </div>
        {selectedIds.size > 0 && (
          <span style={{
            padding: '6px 14px', borderRadius: '99px', fontSize: '12px', fontWeight: 700,
            background: '#ecfdf5', color: '#047857', border: '1px solid #a7f3d0',
            animation: 'fadeIn 0.3s ease',
          }}>
            {selectedIds.size} selected
          </span>
        )}
      </div>

      {/* Sender IDs Grid */}
      <div style={{ animation: 'fadeInUp 0.6s ease' }}>
        {loading ? (
          <div style={{
            background: '#fff', borderRadius: '14px', padding: '70px', textAlign: 'center',
            border: '1px solid rgba(226,232,240,0.8)', boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
          }}>
            <Loader2 size={30} style={{ animation: 'spin 1s linear infinite', color: '#2a9629', margin: '0 auto 14px', display: 'block' }} />
            <div style={{ color: '#64748b', fontSize: '14px', fontWeight: 600 }}>Loading sender IDs...</div>
          </div>
        ) : senderIds.length === 0 ? (
          <div style={{
            background: '#fff', borderRadius: '14px', padding: '70px', textAlign: 'center',
            border: '1px solid rgba(226,232,240,0.8)', boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
          }}>
            <div style={{
              width: '72px', height: '72px', borderRadius: '20px', margin: '0 auto 16px',
              background: '#f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <MessageSquareText size={34} style={{ color: '#cbd5e1' }} />
            </div>
            <div style={{ color: '#64748b', fontSize: '15px', fontWeight: 600 }}>No sender IDs found</div>
            <div style={{ color: '#94a3b8', fontSize: '13px', marginTop: '6px' }}>No records available for the selected filter</div>
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(230px, 1fr))',
            gap: '16px',
          }}>
            {senderIds.map((sender, idx) => {
              const isApproved = sender.Status === '1';
              const isSelected = selectedIds.has(sender.Sender_ID);
              return (
                <div
                  key={sender.Sender_ID}
                  style={{
                    position: 'relative', padding: '18px 18px 16px',
                    background: isApproved
                      ? 'linear-gradient(135deg, #f0fdf4, #ffffff)'
                      : '#fff',
                    border: `1.5px solid ${
                      isSelected ? '#2a9629' : isApproved ? '#bbf7d0' : '#e2e8f0'
                    }`,
                    borderRadius: '14px',
                    boxShadow: isSelected
                      ? '0 0 0 3px rgba(42,150,41,0.15), 0 8px 20px rgba(0,0,0,0.06)'
                      : '0 1px 3px rgba(0,0,0,0.04), 0 6px 16px rgba(0,0,0,0.04)',
                    transition: 'all 0.25s ease',
                    animation: `fadeInUp 0.4s ease ${idx * 0.04}s both`,
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-4px)';
                    e.currentTarget.style.boxShadow = '0 14px 30px rgba(0,0,0,0.1)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = isSelected
                      ? '0 0 0 3px rgba(42,150,41,0.15), 0 8px 20px rgba(0,0,0,0.06)'
                      : '0 1px 3px rgba(0,0,0,0.04), 0 6px 16px rgba(0,0,0,0.04)';
                  }}
                >
                  {/* Dissociate Button (approved) */}
                  {isApproved && (
                    <button
                      onClick={() => handleDissociate(sender.Sender_ID)}
                      title="Dissociate From DLT Entity"
                      style={{
                        position: 'absolute', top: '10px', right: '10px',
                        width: '26px', height: '26px', borderRadius: '8px',
                        background: '#fff', border: '1px solid #e2e8f0', cursor: 'pointer',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        color: '#94a3b8', transition: 'all 0.2s ease',
                      }}
                      onMouseEnter={(e) => { e.currentTarget.style.background = '#fef2f2'; e.currentTarget.style.borderColor = '#fca5a5'; e.currentTarget.style.color = '#ef4444'; }}
                      onMouseLeave={(e) => { e.currentTarget.style.background = '#fff'; e.currentTarget.style.borderColor = '#e2e8f0'; e.currentTarget.style.color = '#94a3b8'; }}
                    >
                      <Unlink2 size={14} />
                    </button>
                  )}

                  {/* Checkbox (pending) */}
                  {!isApproved && (
                    <div style={{ marginBottom: '10px' }}>
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={(e) => handleSingleSelect(sender.Sender_ID, e.target.checked)}
                        style={{ width: '18px', height: '18px', accentColor: '#2a9629', cursor: 'pointer' }}
                      />
                    </div>
                  )}

                  {/* Icon */}
                  <div style={{
                    width: '38px', height: '38px', borderRadius: '11px',
                    background: isApproved ? 'rgba(22,163,74,0.12)' : 'rgba(217,119,6,0.12)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '10px',
                  }}>
                    {isApproved
                      ? <CheckCircle2 size={20} color="#16a34a" />
                      : <Clock3 size={20} color="#d97706" />}
                  </div>

                  {/* Sender Name */}
                  <div style={{
                    fontSize: '14.5px', fontWeight: 700, color: '#0f172a',
                    wordBreak: 'break-word', paddingRight: isApproved ? '22px' : 0, lineHeight: 1.4,
                  }}>
                    {sender.Sender_Name || sender.Sender_ID}
                  </div>

                  {/* Status Badge */}
                  <div style={{ marginTop: '10px' }}>
                    <span style={{
                      display: 'inline-flex', alignItems: 'center', gap: '6px',
                      padding: '4px 11px', borderRadius: '99px',
                      fontSize: '11px', fontWeight: 700, letterSpacing: '0.3px',
                      background: isApproved ? '#dcfce7' : '#fef3c7',
                      color: isApproved ? '#15803d' : '#b45309',
                    }}>
                      <span style={{
                        width: '6px', height: '6px', borderRadius: '50%',
                        background: isApproved ? '#16a34a' : '#d97706',
                        animation: 'pulseDot 2s ease infinite',
                      }} />
                      {isApproved ? 'Approved' : 'Pending'}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
