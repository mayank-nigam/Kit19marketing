import { useState, useEffect, useCallback } from 'react';
import {
  Plus, Search, Loader2, Inbox, Filter, MessageSquare, Mail, Phone,
  MessageCircle, Bot, Repeat, ChevronDown, ChevronUp, Megaphone, Clock, AlertCircle, CheckCircle
} from 'lucide-react';
import {
  getTriggerCampaignList, updateTriggerCampaignStatus, getEventCollection
} from '../services/engagementCenterService';
import Toggle from '../components/common/Toggle';
import AddCampaign from './AddCampaign';
import ModeSettingsPopup from './ModeSettingsPopup';

const GREEN = '#2a9629';

const Send = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13" /><polygon points="22 2 15 22 11 13 2 9 22 2" /></svg>
);

const defaultCampaigns = [
  { Id: 1, CampaignName: 'Normal data', EventName: 'Agent Ticket Created for Enquiry', Audience: 'All Enquiries', RulesCount: 0, IsSmsEnabled: true, IsEmailEnabled: true, IsVoiceEnabled: true, IsWhatsappEnabled: true, IsBotEnabled: true, IsSequenceEnabled: true, TotalReached: 0, ExecutionCount: 0, LastRun: 'Never Run', IsActive: true },
  { Id: 2, CampaignName: 'Testraw123094354', EventName: 'Lead date is due', Audience: 'All Leads', RulesCount: 0, IsSmsEnabled: true, IsEmailEnabled: true, IsVoiceEnabled: true, IsWhatsappEnabled: true, IsBotEnabled: true, IsSequenceEnabled: true, TotalReached: 0, ExecutionCount: 0, LastRun: 'Never Run', IsActive: true },
  { Id: 3, CampaignName: 'rt12333901', EventName: 'Enquiry date is due', Audience: 'All Enquiries', RulesCount: 0, IsSmsEnabled: true, IsEmailEnabled: true, IsVoiceEnabled: true, IsWhatsappEnabled: true, IsBotEnabled: true, IsSequenceEnabled: true, TotalReached: 0, ExecutionCount: 0, LastRun: 'Never Run', IsActive: true },
  { Id: 4, CampaignName: 'rt12333', EventName: 'AI bot Sent response to Enquiry', Audience: 'All Enquiries', RulesCount: 0, IsSmsEnabled: true, IsEmailEnabled: true, IsVoiceEnabled: true, IsWhatsappEnabled: true, IsBotEnabled: true, IsSequenceEnabled: true, TotalReached: 0, ExecutionCount: 0, LastRun: 'Never Run', IsActive: true },
  { Id: 5, CampaignName: 'rt1233', EventName: 'AI bot Sent response to Enquiry', Audience: 'All Enquiries', RulesCount: 0, IsSmsEnabled: true, IsEmailEnabled: true, IsVoiceEnabled: true, IsWhatsappEnabled: true, IsBotEnabled: true, IsSequenceEnabled: true, TotalReached: 1, ExecutionCount: 0, LastRun: 'Invalid Date', IsActive: true },
  { Id: 6, CampaignName: 'te32', EventName: 'AI bot Received response from Lead', Audience: 'Lead Call-Back', RulesCount: 0, IsSmsEnabled: true, IsEmailEnabled: true, IsVoiceEnabled: true, IsWhatsappEnabled: true, IsBotEnabled: true, IsSequenceEnabled: true, TotalReached: 1, ExecutionCount: 0, LastRun: 'Invalid Date', IsActive: true },
  { Id: 7, CampaignName: 'test', EventName: 'Enquiry added', Audience: 'All Enquiries', RulesCount: 0, IsSmsEnabled: true, IsEmailEnabled: true, IsVoiceEnabled: true, IsWhatsappEnabled: true, IsBotEnabled: true, IsSequenceEnabled: true, TotalReached: 0, ExecutionCount: 1, LastRun: 'Never Run', IsActive: true },
];

const modeIcons = {
  sms: { icon: MessageSquare, label: 'SMS', color: '#666' },
  email: { icon: Mail, label: 'Email', color: '#666' },
  voice: { icon: Phone, label: 'Voice', color: '#666' },
  whatsapp: { icon: MessageCircle, label: 'WhatsApp', color: '#666' },
  bot: { icon: Bot, label: 'Bot', color: '#666' },
  sequence: { icon: Repeat, label: 'Sequence', color: '#666' },
};

const columns = [
  { key: 'CampaignName', label: 'Name', width: '15%' },
  { key: 'EventName', label: 'Trigger', width: '18%' },
  { key: 'Audience', label: 'Audience', width: '14%' },
  { key: 'Rules', label: 'Rules', width: '70px' },
  { key: '_modes', label: 'Mode', width: '160px' },
  { key: 'TotalReached', label: 'Total Reached', width: '100px' },
  { key: 'ExecutionCount', label: 'ExecutionCount', width: '100px' },
  { key: 'LastRun', label: 'Last Run', width: '130px' },
  { key: 'IsActive', label: 'Status', width: '80px' },
];

export default function EngagementCenter() {
  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(false);
  const [statusFilter, setStatusFilter] = useState('active');
  const [searchText, setSearchText] = useState('');
  const [pagination, setPagination] = useState({ start: 0, length: 20, total: 0 });
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingCampaign, setEditingCampaign] = useState(null);
  const [sortKey, setSortKey] = useState('');
  const [sortDir, setSortDir] = useState('asc');
  const [showFilter, setShowFilter] = useState(false);
  const [events, setEvents] = useState([]);
  const [hideStats, setHideStats] = useState(false);
  const [hoverStatsToggle, setHoverStatsToggle] = useState(false);
  const [hoveredCard, setHoveredCard] = useState(null);
  const [modePopup, setModePopup] = useState({ mode: null, campaignId: null });

  const fetchCampaigns = useCallback(async () => {
    setLoading(true);
    try {
      const res = await getTriggerCampaignList({
        searchText,
        status: statusFilter,
        start: pagination.start,
        length: pagination.length,
      });
      if (res && res.Details && Array.isArray(res.Details) && res.Details.length > 0) {
        setCampaigns(res.Details);
        setPagination((prev) => ({ ...prev, total: res.TotalRecords || res.Details.length || 0 }));
      } else {
        setCampaigns(defaultCampaigns);
        setPagination((prev) => ({ ...prev, total: defaultCampaigns.length }));
      }
    } catch {
      setCampaigns(defaultCampaigns);
      setPagination((prev) => ({ ...prev, total: defaultCampaigns.length }));
    } finally {
      setLoading(false);
    }
  }, [searchText, statusFilter, pagination.start, pagination.length]);

  const fetchEvents = useCallback(async () => {
    try {
      const res = await getEventCollection();
      if (res && res.Details) {
        setEvents(Array.isArray(res.Details) ? res.Details : []);
      }
    } catch { /* ignore */ }
  }, []);

  useEffect(() => {
    fetchCampaigns();
  }, [fetchCampaigns]);

  useEffect(() => {
    fetchEvents();
  }, [fetchEvents]);

  const handleSearch = (e) => {
    setSearchText(e.target.value);
    setPagination((prev) => ({ ...prev, start: 0 }));
  };

  const handleSearchSubmit = () => {
    fetchCampaigns();
  };

  const handleStatusFilter = (val) => {
    setStatusFilter(val);
    setPagination((prev) => ({ ...prev, start: 0 }));
  };

  const handleSort = (key) => {
    if (key === '_modes') return;
    if (sortKey === key) {
      setSortDir((d) => d === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortDir('asc');
    }
  };

  const sortedCampaigns = [...campaigns].sort((a, b) => {
    if (!sortKey) return 0;
    const aVal = a[sortKey] ?? '';
    const bVal = b[sortKey] ?? '';
    const cmp = String(aVal).localeCompare(String(bVal), undefined, { numeric: true });
    return sortDir === 'asc' ? cmp : -cmp;
  });

  const renderSortIcon = (key) => {
    if (key === '_modes') return null;
    if (sortKey !== key) return <span style={{ color: '#bbb', marginLeft: '3px', fontSize: '10px' }}>{'↕'}</span>;
    return sortDir === 'asc'
      ? <span style={{ color: GREEN, marginLeft: '3px', fontSize: '10px' }}>{'↑'}</span>
      : <span style={{ color: GREEN, marginLeft: '3px', fontSize: '10px' }}>{'↓'}</span>;
  };

  const handleStatusToggle = async (camp) => {
    try {
      await updateTriggerCampaignStatus(camp.Id, !camp.IsActive);
      fetchCampaigns();
    } catch { /* ignore */ }
  };

  const handleAddNew = () => { setEditingCampaign(null); setShowAddModal(true); };
  const handleModalClose = () => { setShowAddModal(false); setEditingCampaign(null); };
  const handleSave = () => { handleModalClose(); fetchCampaigns(); };

  const start = pagination.total > 0 ? pagination.start + 1 : 0;
  const end = Math.min(pagination.start + pagination.length, pagination.total);

  const getModeIcons = (row) => {
    const modes = [];
    if (row.IsSmsEnabled) modes.push('sms');
    if (row.IsEmailEnabled) modes.push('email');
    if (row.IsVoiceEnabled) modes.push('voice');
    if (row.IsWhatsappEnabled) modes.push('whatsapp');
    if (row.IsBotEnabled) modes.push('bot');
    if (row.IsSequenceEnabled) modes.push('sequence');
    return modes;
  };

  return (
    <div style={{ padding: '0', background: '#f7f8fa', minHeight: 'calc(100vh - 52px)' }}>

      {/* Header */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '20px 28px', background: '#fff', borderBottom: '1px solid #e8e8e8',
      }}>
        <h1 style={{ fontSize: '18px', fontWeight: 600, color: '#1a1a1a', margin: 0 }}>Triggered Campaigns</h1>
        <button onClick={handleAddNew} style={{
          padding: '8px 12px', background: '#fff', color: '#666',
          border: '1px solid #d9d9d9', borderRadius: '8px', cursor: 'pointer',
          display: 'flex', alignItems: 'center', transition: 'all 0.2s ease',
        }}
          onMouseEnter={(e) => { e.currentTarget.style.borderColor = '#bbb'; e.currentTarget.style.boxShadow = '0 2px 6px rgba(0,0,0,0.06)'; }}
          onMouseLeave={(e) => { e.currentTarget.style.borderColor = '#d9d9d9'; e.currentTarget.style.boxShadow = 'none'; }}
        >
          <Plus size={18} />
        </button>
      </div>

      {/* Filter Info Bar */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'flex-end',
        padding: '12px 28px', background: '#fff', borderBottom: '1px solid #e8e8e8', gap: '10px',
      }}>
        <span style={{ fontSize: '13px', color: '#595959' }}>
          <b>Campaign Name:</b> {searchText || 'N/A'}
        </span>
        <span style={{ fontSize: '13px', color: '#595959', marginLeft: '12px' }}>
          <b>Status:</b> {statusFilter === 'active' ? 'Active' : statusFilter === 'inactive' ? 'Inactive' : 'All'}
        </span>
        <div
          onClick={() => setShowFilter(!showFilter)}
          style={{
            padding: '6px 10px', background: showFilter ? '#e6f7ff' : '#fff',
            border: `1px solid ${showFilter ? '#1890ff' : '#d9d9d9'}`,
            borderRadius: '6px', cursor: 'pointer', display: 'flex', alignItems: 'center',
            marginLeft: '12px', transition: 'all 0.2s ease',
          }}
        >
          <Filter size={14} style={{ color: showFilter ? '#1890ff' : '#666' }} />
        </div>
      </div>

      {/* Search and Radio Filters - Top when filter clicked */}
      {showFilter && (
        <div style={{
          display: 'flex', alignItems: 'center', gap: '16px', padding: '12px 24px',
          background: '#fff', borderBottom: '1px solid #e8e8e8',
        }}>
          <div style={{ position: 'relative', flex: '0 0 auto' }}>
            <Search size={14} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: '#999' }} />
            <input
              type="text" placeholder="Name" value={searchText} onChange={handleSearch}
              onKeyDown={(e) => e.key === 'Enter' && handleSearchSubmit()}
              style={{
                padding: '6px 10px 6px 30px', border: '1px solid #ddd', borderRadius: '6px',
                fontSize: '13px', width: '200px', outline: 'none',
              }}
              onFocus={(e) => { e.target.style.borderColor = GREEN; }}
              onBlur={(e) => { e.target.style.borderColor = '#ddd'; }}
            />
            <button onClick={handleSearchSubmit} style={{
              position: 'absolute', right: '0', top: '0', bottom: '0', width: '30px',
              background: '#fafafa', border: 'none', borderLeft: '1px solid #ddd',
              borderRadius: '0 6px 6px 0', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <Search size={13} style={{ color: '#666' }} />
            </button>
          </div>
          <div style={{ display: 'flex', gap: '16px' }}>
            {['all', 'active', 'inactive'].map((val) => (
              <label key={val} style={{
                display: 'flex', alignItems: 'center', gap: '5px', fontSize: '13px', color: '#555', cursor: 'pointer',
              }}>
                <input type="radio" name="statusFilter" value={val} checked={statusFilter === val} onChange={() => handleStatusFilter(val)}
                  style={{ accentColor: GREEN }} />
                {val.charAt(0).toUpperCase() + val.slice(1)}
              </label>
            ))}
          </div>
        </div>
      )}

      {/* Stats Cards */}
      {!hideStats && (
        <div style={{ display: 'flex', gap: '16px', padding: '16px 28px', background: '#fff', borderBottom: '1px solid #e8e8e8' }}>
          {[
            { key: 'total', label: 'Total Campaigns', value: pagination.total, icon: Megaphone, color: '#1890ff', bg: '#e6f7ff', iconBg: '#bae7ff', hoverBg: '#e6f7ff', hoverBorder: '#91d5ff' },
            { key: 'active', label: 'Active', value: campaigns.filter(c => c.IsActive).length, icon: CheckCircle, color: GREEN, bg: '#f6ffed', iconBg: '#b7eb8f', hoverBg: '#f6ffed', hoverBorder: '#95de64' },
            { key: 'inactive', label: 'Inactive', value: campaigns.filter(c => !c.IsActive).length, icon: AlertCircle, color: '#ff4d4f', bg: '#fff2f0', iconBg: '#ffccc7', hoverBg: '#fff2f0', hoverBorder: '#ff7875' },
            { key: 'reached', label: 'Total Reached', value: campaigns.reduce((sum, c) => sum + (c.TotalReached || 0), 0), icon: Send, color: '#faad14', bg: '#fffbe6', iconBg: '#ffe58f', hoverBg: '#fffbe6', hoverBorder: '#ffd591' },
            { key: 'neverRun', label: 'Never Run', value: campaigns.filter(c => !c.LastRun || c.LastRun === 'Never Run').length, icon: Clock, color: '#8c8c8c', bg: '#f5f5f5', iconBg: '#d9d9d9', hoverBg: '#f5f5f5', hoverBorder: '#bfbfbf' },
          ].map((card) => {
            const isHovered = hoveredCard === card.key;
            const Icon = card.icon;
            return (
              <div
                key={card.key}
                onMouseEnter={() => setHoveredCard(card.key)}
                onMouseLeave={() => setHoveredCard(null)}
                style={{
                  flex: 1, padding: '14px 16px', borderRadius: '10px',
                  display: 'flex', alignItems: 'center', gap: '12px',
                  cursor: 'default', position: 'relative',
                  background: isHovered ? card.hoverBg : 'transparent',
                  border: 'none', boxShadow: 'none',
                  transition: 'all 0.2s ease',
                }}
              >
                <div style={{
                  width: '40px', height: '40px', borderRadius: '10px',
                  background: isHovered ? card.color : card.bg,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  border: `1px solid ${card.iconBg}`,
                  transition: 'all 0.2s ease',
                }}>
                  <Icon size={18} style={{ color: isHovered ? '#fff' : card.color }} />
                </div>
                <div>
                  <div style={{ fontSize: '22px', fontWeight: 700, color: '#1a1a1a', lineHeight: 1.2 }}>{card.value}</div>
                  <div style={{ fontSize: '12px', color: '#8c8c8c', fontWeight: 500, marginTop: '2px' }}>{card.label}</div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Table Container */}
      <div style={{
        margin: '16px 24px 20px', background: '#fff', borderRadius: '8px',
        border: 'none', overflow: 'visible', boxShadow: 'none', position: 'relative',
      }}>
        {/* Hide/Show Stats Toggle - on table top border */}
        <div style={{
          position: 'absolute', top: '-12px', left: '50%', transform: 'translateX(-50%)',
          zIndex: 10,
        }}>
          <div
            onClick={() => setHideStats(!hideStats)}
            onMouseEnter={() => setHoverStatsToggle(true)}
            onMouseLeave={() => setHoverStatsToggle(false)}
            style={{
              cursor: 'pointer', padding: '2px 6px',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              transition: 'all 0.2s ease',
              color: hoverStatsToggle ? '#595959' : '#bfbfbf',
            }}
            title={hideStats ? 'Show Statistics' : 'Hide Statistics'}
          >
            {hideStats ? <ChevronDown size={16} /> : <ChevronUp size={16} />}
          </div>
        </div>
        {/* Entries Count Badge */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', padding: '12px 16px 0' }}>
          <span style={{
            padding: '4px 12px', background: '#1890ff', color: '#fff',
            borderRadius: '4px', fontSize: '12px', fontWeight: 500,
          }}>
            {pagination.total > 0 ? `${start} to ${end} of ${pagination.total} entries` : '0 entries'}
          </span>
        </div>

        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              {columns.map((col) => (
                <th key={col.key} onClick={() => handleSort(col.key)} style={{
                  padding: '14px 16px', textAlign: 'left', fontSize: '11px', fontWeight: 700,
                  color: '#8c8c8c', textTransform: 'uppercase', background: '#fafbfc',
                  borderBottom: '2px solid #f0f0f0', whiteSpace: 'nowrap', width: col.width,
                  cursor: col.key === '_modes' ? 'default' : 'pointer', userSelect: 'none',
                  letterSpacing: '0.5px',
                }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    {col.label}{renderSortIcon(col.key)}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={columns.length} style={{ padding: '60px', textAlign: 'center', color: '#999' }}>
                  <Loader2 size={24} style={{ animation: 'spin 1s linear infinite', marginRight: '8px', verticalAlign: 'middle' }} />
                  Loading...
                </td>
              </tr>
            ) : sortedCampaigns.length === 0 ? (
              <tr>
                <td colSpan={columns.length} style={{ padding: '60px', textAlign: 'center' }}>
                  <Inbox size={40} style={{ color: '#ddd', marginBottom: '12px' }} />
                  <div style={{ color: '#999', fontSize: '14px' }}>No campaigns found</div>
                  <div style={{ color: '#bbb', fontSize: '12px', marginTop: '4px' }}>Click + to create a new campaign</div>
                </td>
              </tr>
            ) : (
              sortedCampaigns.map((camp, idx) => (
                <tr key={camp.Id} style={{
                  background: idx % 2 === 0 ? '#fff' : '#fafbfc',
                }}
                  onMouseEnter={(e) => { e.currentTarget.style.background = '#f6ffed'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = idx % 2 === 0 ? '#fff' : '#fafbfc'; }}
                >
                  <td style={{ padding: '14px 16px', fontSize: '13px', fontWeight: 600, color: '#1a1a1a', borderBottom: '1px solid #f5f5f5' }}>
                    {camp.CampaignName || '-'}
                  </td>
                  <td style={{ padding: '14px 16px', fontSize: '13px', color: '#595959', borderBottom: '1px solid #f5f5f5' }}>
                    {camp.EventName || '-'}
                  </td>
                  <td style={{ padding: '14px 16px', fontSize: '13px', color: '#595959', borderBottom: '1px solid #f5f5f5' }}>
                    {camp.Audience || '-'}
                  </td>
                  <td style={{ padding: '14px 16px', fontSize: '13px', color: '#595959', borderBottom: '1px solid #f5f5f5', textAlign: 'center' }}>
                    {camp.RulesCount || 0}
                  </td>
                  <td style={{ padding: '14px 16px', fontSize: '13px', borderBottom: '1px solid #f5f5f5' }}>
                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                      {getModeIcons(camp).map((mode) => {
                        const modeConfig = modeIcons[mode];
                        if (!modeConfig) return null;
                        const Icon = modeConfig.icon;
                        const isEnabled = camp[`Is${mode.charAt(0).toUpperCase() + mode.slice(1)}Enabled`];
                        return (
                          <div key={mode} onClick={() => setModePopup({ mode, campaignId: camp.Id })}
                            style={{
                              width: '26px', height: '26px', borderRadius: '4px',
                              background: isEnabled ? '#f0f0f0' : '#fafafa',
                              display: 'flex', alignItems: 'center', justifyContent: 'center',
                              border: `1px solid ${isEnabled ? '#d9d9d9' : '#f0f0f0'}`,
                              cursor: 'pointer', transition: 'all 0.15s ease',
                            }}
                            onMouseEnter={(e) => { e.currentTarget.style.background = '#e6f7ff'; e.currentTarget.style.borderColor = '#91d5ff'; }}
                            onMouseLeave={(e) => { e.currentTarget.style.background = isEnabled ? '#f0f0f0' : '#fafafa'; e.currentTarget.style.borderColor = isEnabled ? '#d9d9d9' : '#f0f0f0'; }}
                            title={`Open ${modeConfig.label} Settings`}>
                            <Icon size={13} style={{ color: isEnabled ? '#333' : '#bbb' }} />
                          </div>
                        );
                      })}
                    </div>
                  </td>
                  <td style={{ padding: '14px 16px', fontSize: '13px', color: '#595959', borderBottom: '1px solid #f5f5f5' }}>
                    {camp.TotalReached || 0}
                  </td>
                  <td style={{ padding: '14px 16px', fontSize: '13px', color: '#595959', borderBottom: '1px solid #f5f5f5' }}>
                    {camp.ExecutionCount || 0}
                  </td>
                  <td style={{ padding: '14px 16px', fontSize: '13px', color: '#8c8c8c', borderBottom: '1px solid #f5f5f5' }}>
                    <span style={{ fontWeight: camp.LastRun === 'Never Run' ? 600 : 400, color: camp.LastRun === 'Never Run' ? '#1a1a1a' : '#8c8c8c' }}>
                      {camp.LastRun || 'Never Run'}
                    </span>
                  </td>
                  <td style={{ padding: '14px 16px', borderBottom: '1px solid #f5f5f5' }}>
                    <Toggle checked={!!camp.IsActive} onChange={() => handleStatusToggle(camp)} />
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>

        {/* Pagination */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'flex-end',
          padding: '12px 16px', borderTop: '1px solid #e8e8e8', fontSize: '12px', color: '#999',
          gap: '8px',
        }}>
          <button onClick={() => setPagination((prev) => ({ ...prev, start: Math.max(0, prev.start - prev.length) }))}
            disabled={pagination.start === 0}
            style={{
              background: '#fff', border: '1px solid #d9d9d9', borderRadius: '4px',
              padding: '4px 12px', cursor: pagination.start === 0 ? 'not-allowed' : 'pointer',
              color: pagination.start === 0 ? '#ccc' : '#666', fontSize: '12px',
            }}
          >Previous</button>
          <span style={{
            padding: '4px 10px', background: GREEN, color: '#fff',
            borderRadius: '4px', fontSize: '12px', fontWeight: 500,
          }}>
            {Math.floor(pagination.start / pagination.length) + 1}
          </span>
          <button onClick={() => setPagination((prev) => ({ ...prev, start: prev.start + prev.length }))}
            disabled={end >= pagination.total}
            style={{
              background: '#fff', border: '1px solid #d9d9d9', borderRadius: '4px',
              padding: '4px 12px', cursor: end >= pagination.total ? 'not-allowed' : 'pointer',
              color: end >= pagination.total ? '#ccc' : '#666', fontSize: '12px',
            }}
          >Next</button>
        </div>
      </div>

      {showAddModal && (
        <AddCampaign isOpen={showAddModal} onClose={handleModalClose} campaign={editingCampaign} onSave={handleSave} events={events} />
      )}

      {modePopup.mode && (
        <ModeSettingsPopup
          mode={modePopup.mode}
          campaignId={modePopup.campaignId}
          onClose={() => setModePopup({ mode: null, campaignId: null })}
          onSave={(data) => {
            console.log('Save mode settings:', modePopup.mode, data);
            setModePopup({ mode: null, campaignId: null });
          }}
        />
      )}
    </div>
  );
}
