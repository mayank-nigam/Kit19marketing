import React, { useState, useMemo } from 'react';

const initialTemplates = [
  {
    id: 1,
    templateId: 'DLT001',
    templateName: 'Welcome Message',
    category: 'Promotional',
    message: 'Dear {#var#}, Welcome to Kit19! Your account has been created successfully. Explore our services now.',
    status: 'Active',
    senderId: 'KIT19M',
    variables: ['{#var#}'],
    createdDate: '2025-01-15',
  },
  {
    id: 2,
    templateId: 'DLT002',
    templateName: 'OTP Verification',
    category: 'Service Implicit',
    message: 'Your OTP is {#var#}. It will expire in 5 minutes. Do not share this with anyone.',
    status: 'Active',
    senderId: 'KIT19S',
    variables: ['{#var#}'],
    createdDate: '2025-02-10',
  },
  {
    id: 3,
    templateId: 'DLT003',
    templateName: 'Order Confirmation',
    category: 'Transactional',
    message: 'Hi {#var#}, your order #{#var#} has been confirmed. Total amount: Rs. {#var#}. Expected delivery: {#var#}.',
    status: 'Active',
    senderId: 'KIT19T',
    variables: ['{#var#}', '{#var#}', '{#var#}', '{#var#}'],
    createdDate: '2025-03-05',
  },
  {
    id: 4,
    templateId: 'DLT004',
    templateName: 'Payment Reminder',
    category: 'Service Explicit',
    message: 'Dear {#var#}, your payment of Rs. {#var#} is due on {#var#}. Please make the payment to avoid late fees.',
    status: 'Inactive',
    senderId: 'KIT19M',
    variables: ['{#var#}', '{#var#}', '{#var#}'],
    createdDate: '2025-04-12',
  },
  {
    id: 5,
    templateId: 'DLT005',
    templateName: 'Festival Offer',
    category: 'Promotional',
    message: 'Celebrate {#var#} with Kit19! Get up to {#var#}% off on all products. Use code {#var#}. Offer valid till {#var#}.',
    status: 'Active',
    senderId: 'KIT19P',
    variables: ['{#var#}', '{#var#}', '{#var#}', '{#var#}'],
    createdDate: '2025-05-20',
  },
  {
    id: 6,
    templateId: 'DLT006',
    templateName: 'Shipping Update',
    category: 'Transactional',
    message: 'Hello {#var#}, your order #{#var#} has been shipped via {#var#}. Tracking ID: {#var#}.',
    status: 'Active',
    senderId: 'KIT19T',
    variables: ['{#var#}', '{#var#}', '{#var#}', '{#var#}'],
    createdDate: '2025-06-08',
  },
  {
    id: 7,
    templateId: 'DLT007',
    templateName: 'Account Suspension Alert',
    category: 'Service Implicit',
    message: 'Dear {#var#}, your account has been suspended due to {#var#}. Please contact support at {#var#}.',
    status: 'Inactive',
    senderId: 'KIT19S',
    variables: ['{#var#}', '{#var#}', '{#var#}'],
    createdDate: '2025-07-01',
  },
  {
    id: 8,
    templateId: 'DLT008',
    templateName: 'Feedback Request',
    category: 'Service Explicit',
    message: 'Hi {#var#}, thank you for using our service. Please rate your experience at {#var#}. Your feedback matters!',
    status: 'Active',
    senderId: 'KIT19M',
    variables: ['{#var#}', '{#var#}'],
    createdDate: '2025-07-18',
  },
];

const categories = ['All', 'Promotional', 'Transactional', 'Service Implicit', 'Service Explicit'];

const senderIds = [
  { id: 1, name: 'KIT19M', type: 'Promotional', status: 'Active', createdDate: '2024-12-01' },
  { id: 2, name: 'KIT19S', type: 'Service Implicit', status: 'Active', createdDate: '2024-12-01' },
  { id: 3, name: 'KIT19T', type: 'Transactional', status: 'Active', createdDate: '2025-01-10' },
  { id: 4, name: 'KIT19P', type: 'Promotional', status: 'Active', createdDate: '2025-03-22' },
];

const styles = {
  container: {
    minHeight: '100vh',
    background: 'linear-gradient(180deg, #eef6ef 0%, #f7f8fa 220px)',
    padding: '24px',
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  },
  headerRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '24px',
  },
  title: {
    fontSize: '24px',
    fontWeight: 700,
    color: '#000',
    margin: 0,
  },
  addButton: {
    backgroundColor: '#2a9629',
    color: '#fff',
    border: 'none',
    padding: '10px 24px',
    borderRadius: '8px',
    fontSize: '14px',
    fontWeight: 600,
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    transition: 'background-color 0.2s',
  },
  controlsRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '20px',
    flexWrap: 'wrap',
    gap: '12px',
  },
  filterButtons: {
    display: 'flex',
    gap: '8px',
    flexWrap: 'wrap',
  },
  filterBtn: (isActive) => ({
    padding: '8px 20px',
    borderRadius: '20px',
    border: '2px solid #2a9629',
    backgroundColor: isActive ? '#2a9629' : '#fff',
    color: isActive ? '#fff' : '#000',
    fontSize: '13px',
    fontWeight: 500,
    cursor: 'pointer',
    transition: 'all 0.2s',
  }),
  searchExport: {
    display: 'flex',
    gap: '12px',
    alignItems: 'center',
  },
  searchInput: {
    padding: '10px 16px',
    borderRadius: '8px',
    border: '1px solid #ccc',
    fontSize: '14px',
    width: '280px',
    outline: 'none',
    color: '#000',
    backgroundColor: '#fff',
  },
  exportBtn: {
    backgroundColor: '#43a047',
    color: '#fff',
    border: 'none',
    padding: '10px 20px',
    borderRadius: '8px',
    fontSize: '14px',
    fontWeight: 600,
    cursor: 'pointer',
    transition: 'background-color 0.2s',
  },
  tableContainer: {
    backgroundColor: '#fff',
    borderRadius: '12px',
    boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
    overflow: 'hidden',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
  },
  th: {
    backgroundColor: '#2a9629',
    color: '#fff',
    padding: '14px 16px',
    textAlign: 'left',
    fontSize: '14px',
    fontWeight: 600,
    whiteSpace: 'nowrap',
  },
  td: {
    padding: '12px 16px',
    fontSize: '14px',
    color: '#000',
    borderBottom: '1px solid #f0f0f0',
    verticalAlign: 'top',
  },
  messageCell: {
    maxWidth: '300px',
    lineHeight: 1.5,
    wordBreak: 'break-word',
  },
  statusBadge: (status) => ({
    display: 'inline-block',
    padding: '4px 12px',
    borderRadius: '12px',
    fontSize: '12px',
    fontWeight: 600,
    backgroundColor: status === 'Active' ? '#e8f5e9' : '#ffebee',
    color: status === 'Active' ? '#2a9629' : '#d32f2f',
    border: `1px solid ${status === 'Active' ? '#2a9629' : '#d32f2f'}`,
  }),
  categoryBadge: (cat) => ({
    display: 'inline-block',
    padding: '4px 10px',
    borderRadius: '12px',
    fontSize: '12px',
    fontWeight: 500,
    backgroundColor: '#f1f8e9',
    color: '#000',
    border: '1px solid #c5e1a5',
  }),
  actionBtns: {
    display: 'flex',
    gap: '8px',
    alignItems: 'center',
  },
  editBtn: {
    backgroundColor: '#43a047',
    color: '#fff',
    border: 'none',
    padding: '6px 14px',
    borderRadius: '6px',
    fontSize: '12px',
    fontWeight: 600,
    cursor: 'pointer',
    transition: 'background-color 0.2s',
  },
  deleteBtn: {
    backgroundColor: '#d32f2f',
    color: '#fff',
    border: 'none',
    padding: '6px 14px',
    borderRadius: '6px',
    fontSize: '12px',
    fontWeight: 600,
    cursor: 'pointer',
    transition: 'background-color 0.2s',
  },
  viewBtn: {
    backgroundColor: '#2a9629',
    color: '#fff',
    border: 'none',
    padding: '6px 14px',
    borderRadius: '6px',
    fontSize: '12px',
    fontWeight: 600,
    cursor: 'pointer',
    transition: 'background-color 0.2s',
  },
  pagination: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '16px 20px',
    borderTop: '1px solid #f0f0f0',
    color: '#000',
    fontSize: '14px',
  },
  paginationBtns: {
    display: 'flex',
    gap: '8px',
  },
  pageBtn: (isActive) => ({
    padding: '6px 14px',
    borderRadius: '6px',
    border: '1px solid #ccc',
    backgroundColor: isActive ? '#2a9629' : '#fff',
    color: isActive ? '#fff' : '#000',
    fontSize: '13px',
    fontWeight: 500,
    cursor: 'pointer',
  }),
  modalOverlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.5)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
  },
  modal: {
    backgroundColor: '#fff',
    borderRadius: '16px',
    padding: '32px',
    width: '600px',
    maxWidth: '90vw',
    maxHeight: '85vh',
    overflow: 'auto',
    boxShadow: '0 8px 32px rgba(0,0,0,0.2)',
  },
  senderModal: {
    backgroundColor: '#fff',
    borderRadius: '16px',
    padding: '32px',
    width: '500px',
    maxWidth: '90vw',
    boxShadow: '0 8px 32px rgba(0,0,0,0.2)',
  },
  modalTitle: {
    fontSize: '20px',
    fontWeight: 700,
    color: '#000',
    marginBottom: '24px',
    paddingBottom: '12px',
    borderBottom: '2px solid #2a9629',
  },
  formGroup: {
    marginBottom: '18px',
  },
  label: {
    display: 'block',
    fontSize: '14px',
    fontWeight: 600,
    color: '#000',
    marginBottom: '6px',
  },
  input: {
    width: '100%',
    padding: '10px 14px',
    borderRadius: '8px',
    border: '1px solid #ccc',
    fontSize: '14px',
    outline: 'none',
    color: '#000',
    boxSizing: 'border-box',
  },
  textarea: {
    width: '100%',
    padding: '10px 14px',
    borderRadius: '8px',
    border: '1px solid #ccc',
    fontSize: '14px',
    outline: 'none',
    color: '#000',
    minHeight: '100px',
    resize: 'vertical',
    boxSizing: 'border-box',
  },
  select: {
    width: '100%',
    padding: '10px 14px',
    borderRadius: '8px',
    border: '1px solid #ccc',
    fontSize: '14px',
    outline: 'none',
    color: '#000',
    backgroundColor: '#fff',
    boxSizing: 'border-box',
  },
  modalActions: {
    display: 'flex',
    justifyContent: 'flex-end',
    gap: '12px',
    marginTop: '24px',
  },
  cancelBtn: {
    backgroundColor: '#eee',
    color: '#000',
    border: 'none',
    padding: '10px 24px',
    borderRadius: '8px',
    fontSize: '14px',
    fontWeight: 600,
    cursor: 'pointer',
  },
  saveBtn: {
    backgroundColor: '#2a9629',
    color: '#fff',
    border: 'none',
    padding: '10px 24px',
    borderRadius: '8px',
    fontSize: '14px',
    fontWeight: 600,
    cursor: 'pointer',
  },
  senderTable: {
    width: '100%',
    borderCollapse: 'collapse',
    marginTop: '16px',
  },
  senderTh: {
    backgroundColor: '#2a9629',
    color: '#fff',
    padding: '10px 14px',
    textAlign: 'left',
    fontSize: '13px',
    fontWeight: 600,
  },
  senderTd: {
    padding: '10px 14px',
    fontSize: '14px',
    color: '#000',
    borderBottom: '1px solid #f0f0f0',
  },
  variablesContainer: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '6px',
  },
  variableTag: {
    backgroundColor: '#e8f5e9',
    color: '#2a9629',
    padding: '2px 8px',
    borderRadius: '4px',
    fontSize: '12px',
    fontWeight: 500,
    border: '1px solid #c8e6c9',
  },
  noData: {
    textAlign: 'center',
    padding: '40px 20px',
    color: '#000',
    fontSize: '16px',
  },
};

function ManageDLTTemplate() {
  const [templates, setTemplates] = useState(initialTemplates);
  const [activeFilter, setActiveFilter] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [showSenderModal, setShowSenderModal] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [formData, setFormData] = useState({
    templateName: '',
    category: 'Promotional',
    message: '',
    senderId: 'KIT19M',
  });
  const itemsPerPage = 5;

  const filteredTemplates = useMemo(() => {
    return templates.filter((t) => {
      const matchCategory = activeFilter === 'All' || t.category === activeFilter;
      const matchSearch =
        t.templateName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        t.templateId.toLowerCase().includes(searchTerm.toLowerCase()) ||
        t.message.toLowerCase().includes(searchTerm.toLowerCase()) ||
        t.senderId.toLowerCase().includes(searchTerm.toLowerCase());
      return matchCategory && matchSearch;
    });
  }, [templates, activeFilter, searchTerm]);

  const totalPages = Math.ceil(filteredTemplates.length / itemsPerPage);
  const paginatedTemplates = filteredTemplates.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleFilterChange = (cat) => {
    setActiveFilter(cat);
    setCurrentPage(1);
  };

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  };

  const handleAddTemplate = () => {
    setFormData({
      templateName: '',
      category: 'Promotional',
      message: '',
      senderId: 'KIT19M',
    });
    setShowAddModal(true);
  };

  const handleEditTemplate = (template) => {
    setSelectedTemplate(template);
    setFormData({
      templateName: template.templateName,
      category: template.category,
      message: template.message,
      senderId: template.senderId,
    });
    setShowEditModal(true);
  };

  const handleDeleteTemplate = (template) => {
    setSelectedTemplate(template);
    setShowDeleteConfirm(true);
  };

  const handleViewSenderIds = () => {
    setShowSenderModal(true);
  };

  const extractVariables = (message) => {
    const regex = /\{#var#\}/g;
    const matches = [];
    let match;
    let index = 1;
    while ((match = regex.exec(message)) !== null) {
      matches.push(`{#var${index}#}`);
      index++;
    }
    return matches;
  };

  const handleSaveNewTemplate = () => {
    if (!formData.templateName.trim() || !formData.message.trim()) return;
    const newTemplate = {
      id: templates.length + 1,
      templateId: `DLT${String(templates.length + 1).padStart(3, '0')}`,
      templateName: formData.templateName,
      category: formData.category,
      message: formData.message,
      status: 'Active',
      senderId: formData.senderId,
      variables: extractVariables(formData.message),
      createdDate: new Date().toISOString().split('T')[0],
    };
    setTemplates([...templates, newTemplate]);
    setShowAddModal(false);
  };

  const handleUpdateTemplate = () => {
    if (!formData.templateName.trim() || !formData.message.trim()) return;
    const updated = templates.map((t) =>
      t.id === selectedTemplate.id
        ? {
            ...t,
            templateName: formData.templateName,
            category: formData.category,
            message: formData.message,
            senderId: formData.senderId,
            variables: extractVariables(formData.message),
          }
        : t
    );
    setTemplates(updated);
    setShowEditModal(false);
    setSelectedTemplate(null);
  };

  const handleConfirmDelete = () => {
    setTemplates(templates.filter((t) => t.id !== selectedTemplate.id));
    setShowDeleteConfirm(false);
    setSelectedTemplate(null);
  };

  const handleExport = () => {
    const headers = ['Template ID', 'Template Name', 'Category', 'Message', 'Status', 'Sender ID', 'Created Date'];
    const rows = filteredTemplates.map((t) => [
      t.templateId,
      t.templateName,
      t.category,
      `"${t.message}"`,
      t.status,
      t.senderId,
      t.createdDate,
    ]);
    const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'dlt-templates.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const renderTemplateForm = (isEdit) => (
    <div style={styles.modal}>
      <h2 style={styles.modalTitle}>{isEdit ? 'Edit Template' : 'Add New Template'}</h2>
      <div style={styles.formGroup}>
        <label style={styles.label}>Template Name</label>
        <input
          style={styles.input}
          type="text"
          placeholder="Enter template name"
          value={formData.templateName}
          onChange={(e) => setFormData({ ...formData, templateName: e.target.value })}
        />
      </div>
      <div style={styles.formGroup}>
        <label style={styles.label}>Category</label>
        <select
          style={styles.select}
          value={formData.category}
          onChange={(e) => setFormData({ ...formData, category: e.target.value })}
        >
          <option value="Promotional">Promotional</option>
          <option value="Transactional">Transactional</option>
          <option value="Service Implicit">Service Implicit</option>
          <option value="Service Explicit">Service Explicit</option>
        </select>
      </div>
      <div style={styles.formGroup}>
        <label style={styles.label}>Sender ID</label>
        <select
          style={styles.select}
          value={formData.senderId}
          onChange={(e) => setFormData({ ...formData, senderId: e.target.value })}
        >
          {senderIds.map((s) => (
            <option key={s.id} value={s.name}>
              {s.name} ({s.type})
            </option>
          ))}
        </select>
      </div>
      <div style={styles.formGroup}>
        <label style={styles.label}>Message</label>
        <textarea
          style={styles.textarea}
          placeholder="Enter message content. Use {#var#} for variables."
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
        />
        <p style={{ fontSize: '12px', color: '#000', marginTop: '4px', fontWeight: 500 }}>
          Use {'{#var#}'} placeholder for dynamic variables.
        </p>
      </div>
      <div style={styles.modalActions}>
        <button
          style={styles.cancelBtn}
          onClick={() => (isEdit ? setShowEditModal(false) : setShowAddModal(false))}
        >
          Cancel
        </button>
        <button
          style={styles.saveBtn}
          onClick={isEdit ? handleUpdateTemplate : handleSaveNewTemplate}
        >
          {isEdit ? 'Update' : 'Create'}
        </button>
      </div>
    </div>
  );

  return (
    <div style={styles.container}>
      <div style={styles.headerRow}>
        <h1 style={styles.title}>Manage DLT Templates</h1>
        <div style={{ display: 'flex', gap: '12px' }}>
          <button style={styles.viewBtn} onClick={handleViewSenderIds}>
            View Sender IDs
          </button>
          <button style={styles.addButton} onClick={handleAddTemplate}>
            <span style={{ fontSize: '18px', fontWeight: 700 }}>+</span> Add Template
          </button>
        </div>
      </div>

      <div style={styles.controlsRow}>
        <div style={styles.filterButtons}>
          {categories.map((cat) => (
            <button
              key={cat}
              style={styles.filterBtn(activeFilter === cat)}
              onClick={() => handleFilterChange(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
        <div style={styles.searchExport}>
          <input
            style={styles.searchInput}
            type="text"
            placeholder="Search templates..."
            value={searchTerm}
            onChange={handleSearch}
          />
          <button style={styles.exportBtn} onClick={handleExport}>
            Export CSV
          </button>
        </div>
      </div>

      <div style={styles.tableContainer}>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Template ID</th>
              <th style={styles.th}>Template Name</th>
              <th style={styles.th}>Category</th>
              <th style={styles.th}>Message</th>
              <th style={styles.th}>Variables</th>
              <th style={styles.th}>Sender ID</th>
              <th style={styles.th}>Status</th>
              <th style={styles.th}>Created Date</th>
              <th style={styles.th}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {paginatedTemplates.length > 0 ? (
              paginatedTemplates.map((template) => (
                <tr key={template.id}>
                  <td style={styles.td}>{template.templateId}</td>
                  <td style={{ ...styles.td, fontWeight: 600 }}>{template.templateName}</td>
                  <td style={styles.td}>
                    <span style={styles.categoryBadge(template.category)}>{template.category}</span>
                  </td>
                  <td style={{ ...styles.td, ...styles.messageCell }}>{template.message}</td>
                  <td style={styles.td}>
                    <div style={styles.variablesContainer}>
                      {template.variables.map((v, i) => (
                        <span key={i} style={styles.variableTag}>{`var${i + 1}`}</span>
                      ))}
                    </div>
                  </td>
                  <td style={styles.td}>{template.senderId}</td>
                  <td style={styles.td}>
                    <span style={styles.statusBadge(template.status)}>{template.status}</span>
                  </td>
                  <td style={styles.td}>{template.createdDate}</td>
                  <td style={styles.td}>
                    <div style={styles.actionBtns}>
                      <button
                        style={styles.editBtn}
                        onClick={() => handleEditTemplate(template)}
                      >
                        Edit
                      </button>
                      <button
                        style={styles.deleteBtn}
                        onClick={() => handleDeleteTemplate(template)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="9" style={styles.noData}>No templates found</td>
              </tr>
            )}
          </tbody>
        </table>
        <div style={styles.pagination}>
          <span style={{ color: '#000' }}>
            Showing {paginatedTemplates.length} of {filteredTemplates.length} templates
          </span>
          <div style={styles.paginationBtns}>
            <button
              style={styles.pageBtn(currentPage === 1)}
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
            >
              Prev
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                style={styles.pageBtn(currentPage === page)}
                onClick={() => setCurrentPage(page)}
              >
                {page}
              </button>
            ))}
            <button
              style={styles.pageBtn(currentPage === totalPages || totalPages === 0)}
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages || totalPages === 0}
            >
              Next
            </button>
          </div>
        </div>
      </div>

      {showAddModal && (
        <div style={styles.modalOverlay} onClick={() => setShowAddModal(false)}>
          <div onClick={(e) => e.stopPropagation()}>{renderTemplateForm(false)}</div>
        </div>
      )}

      {showEditModal && (
        <div style={styles.modalOverlay} onClick={() => setShowEditModal(false)}>
          <div onClick={(e) => e.stopPropagation()}>{renderTemplateForm(true)}</div>
        </div>
      )}

      {showDeleteConfirm && (
        <div style={styles.modalOverlay} onClick={() => setShowDeleteConfirm(false)}>
          <div style={styles.modal} onClick={(e) => e.stopPropagation()}>
            <h2 style={styles.modalTitle}>Confirm Delete</h2>
            <p style={{ color: '#000', fontSize: '15px', lineHeight: 1.6, marginBottom: '24px' }}>
              Are you sure you want to delete the template{' '}
              <strong>{selectedTemplate?.templateName}</strong> ({selectedTemplate?.templateId})?
              This action cannot be undone.
            </p>
            <div style={styles.modalActions}>
              <button style={styles.cancelBtn} onClick={() => setShowDeleteConfirm(false)}>
                Cancel
              </button>
              <button
                style={{ ...styles.saveBtn, backgroundColor: '#d32f2f' }}
                onClick={handleConfirmDelete}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {showSenderModal && (
        <div style={styles.modalOverlay} onClick={() => setShowSenderModal(false)}>
          <div style={styles.senderModal} onClick={(e) => e.stopPropagation()}>
            <h2 style={styles.modalTitle}>Registered Sender IDs</h2>
            <table style={styles.senderTable}>
              <thead>
                <tr>
                  <th style={styles.senderTh}>Sender ID</th>
                  <th style={styles.senderTh}>Type</th>
                  <th style={styles.senderTh}>Status</th>
                  <th style={styles.senderTh}>Registered Date</th>
                </tr>
              </thead>
              <tbody>
                {senderIds.map((sender) => (
                  <tr key={sender.id}>
                    <td style={{ ...styles.senderTd, fontWeight: 600 }}>{sender.name}</td>
                    <td style={styles.senderTd}>{sender.type}</td>
                    <td style={styles.senderTd}>
                      <span style={styles.statusBadge(sender.status)}>{sender.status}</span>
                    </td>
                    <td style={styles.senderTd}>{sender.createdDate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div style={{ ...styles.modalActions, justifyContent: 'center' }}>
              <button style={styles.cancelBtn} onClick={() => setShowSenderModal(false)}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ManageDLTTemplate;
