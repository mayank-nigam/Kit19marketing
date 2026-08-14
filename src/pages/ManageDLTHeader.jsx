import React, { useState } from "react";

const styles = {
  container: {
    minHeight: "100vh",
    background: "linear-gradient(180deg, #eef6ef 0%, #f7f8fa 220px)",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    color: "#000",
  },
  header: {
    background: "linear-gradient(135deg, #2a9629 0%, #43a047 100%)",
    padding: "24px 32px",
    color: "#fff",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    boxShadow: "0 2px 8px rgba(42,150,41,0.3)",
  },
  headerTitle: {
    fontSize: "22px",
    fontWeight: 700,
    color: "#fff",
    margin: 0,
  },
  headerSubtitle: {
    fontSize: "13px",
    color: "rgba(255,255,255,0.9)",
    marginTop: "4px",
  },
  addBtn: {
    background: "#fff",
    color: "#2a9629",
    border: "none",
    padding: "10px 22px",
    borderRadius: "8px",
    fontSize: "14px",
    fontWeight: 600,
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    gap: "6px",
    transition: "all 0.2s",
  },
  body: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "24px",
  },
  entityCard: {
    background: "#fff",
    borderRadius: "12px",
    padding: "24px",
    marginBottom: "24px",
    boxShadow: "0 1px 4px rgba(0,0,0,0.08)",
    border: "1px solid #e0e0e0",
  },
  entityTitle: {
    fontSize: "18px",
    fontWeight: 700,
    color: "#000",
    marginBottom: "16px",
    paddingBottom: "12px",
    borderBottom: "2px solid #2a9629",
    display: "flex",
    alignItems: "center",
    gap: "8px",
  },
  entityGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "16px",
  },
  entityField: {
    display: "flex",
    flexDirection: "column",
  },
  entityLabel: {
    fontSize: "12px",
    color: "#000",
    fontWeight: 600,
    textTransform: "uppercase",
    letterSpacing: "0.5px",
    marginBottom: "4px",
  },
  entityValue: {
    fontSize: "14px",
    color: "#000",
    fontWeight: 500,
  },
  statsRow: {
    display: "flex",
    gap: "16px",
    marginTop: "16px",
    paddingTop: "16px",
    borderTop: "1px solid #e8e8e8",
  },
  statBadge: {
    padding: "6px 14px",
    borderRadius: "20px",
    fontSize: "13px",
    fontWeight: 600,
    color: "#000",
  },
  controlsRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "20px",
    flexWrap: "wrap",
    gap: "12px",
  },
  filterGroup: {
    display: "flex",
    gap: "8px",
  },
  filterBtn: {
    padding: "8px 20px",
    borderRadius: "8px",
    border: "2px solid #2a9629",
    background: "#fff",
    color: "#000",
    fontSize: "13px",
    fontWeight: 600,
    cursor: "pointer",
    transition: "all 0.2s",
  },
  filterBtnActive: {
    background: "#2a9629",
    color: "#fff",
    border: "2px solid #2a9629",
  },
  searchBox: {
    padding: "10px 16px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    fontSize: "14px",
    width: "260px",
    outline: "none",
    color: "#000",
    transition: "border-color 0.2s",
  },
  senderGrid: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  senderCard: {
    background: "#fff",
    borderRadius: "10px",
    padding: "18px 22px",
    boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
    border: "1px solid #e8e8e8",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    transition: "box-shadow 0.2s",
  },
  senderInfo: {
    flex: 1,
  },
  senderIdRow: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    marginBottom: "6px",
  },
  senderIdText: {
    fontSize: "16px",
    fontWeight: 700,
    color: "#000",
    letterSpacing: "0.5px",
  },
  statusBadge: {
    padding: "3px 10px",
    borderRadius: "12px",
    fontSize: "11px",
    fontWeight: 700,
    textTransform: "uppercase",
  },
  statusApproved: {
    background: "#e8f5e9",
    color: "#2a9629",
  },
  statusPending: {
    background: "#fff3e0",
    color: "#e65100",
  },
  entityTypeBadge: {
    padding: "3px 10px",
    borderRadius: "12px",
    fontSize: "11px",
    fontWeight: 600,
    background: "#e3f2fd",
    color: "#1565c0",
  },
  senderDesc: {
    fontSize: "13px",
    color: "#000",
    marginBottom: "4px",
  },
  senderDate: {
    fontSize: "12px",
    color: "#000",
  },
  senderActions: {
    display: "flex",
    gap: "8px",
    alignItems: "center",
  },
  actionBtn: {
    padding: "7px 14px",
    borderRadius: "6px",
    border: "none",
    fontSize: "12px",
    fontWeight: 600,
    cursor: "pointer",
    transition: "all 0.2s",
  },
  editBtn: {
    background: "#e8f5e9",
    color: "#2a9629",
  },
  deleteBtn: {
    background: "#ffebee",
    color: "#c62828",
  },
  associateBtn: {
    background: "#2a9629",
    color: "#fff",
  },
  dissociateBtn: {
    background: "#ffcdd2",
    color: "#c62828",
  },
  associatedLabel: {
    fontSize: "11px",
    fontWeight: 600,
    color: "#2a9629",
    background: "#e8f5e9",
    padding: "3px 10px",
    borderRadius: "12px",
  },
  modalOverlay: {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: "rgba(0,0,0,0.5)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1000,
  },
  modal: {
    background: "#fff",
    borderRadius: "12px",
    padding: "28px",
    width: "440px",
    maxWidth: "90vw",
    boxShadow: "0 8px 32px rgba(0,0,0,0.2)",
  },
  modalTitle: {
    fontSize: "18px",
    fontWeight: 700,
    color: "#000",
    marginBottom: "20px",
    paddingBottom: "12px",
    borderBottom: "2px solid #2a9629",
  },
  formGroup: {
    marginBottom: "16px",
  },
  formLabel: {
    display: "block",
    fontSize: "13px",
    fontWeight: 600,
    color: "#000",
    marginBottom: "6px",
  },
  formInput: {
    width: "100%",
    padding: "10px 14px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    fontSize: "14px",
    color: "#000",
    outline: "none",
    boxSizing: "border-box",
  },
  formSelect: {
    width: "100%",
    padding: "10px 14px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    fontSize: "14px",
    color: "#000",
    outline: "none",
    background: "#fff",
    boxSizing: "border-box",
  },
  modalActions: {
    display: "flex",
    justifyContent: "flex-end",
    gap: "10px",
    marginTop: "20px",
  },
  modalBtnCancel: {
    padding: "9px 20px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    background: "#fff",
    color: "#000",
    fontSize: "14px",
    fontWeight: 600,
    cursor: "pointer",
  },
  modalBtnSave: {
    padding: "9px 20px",
    borderRadius: "8px",
    border: "none",
    background: "#2a9629",
    color: "#fff",
    fontSize: "14px",
    fontWeight: 600,
    cursor: "pointer",
  },
  emptyState: {
    textAlign: "center",
    padding: "48px 24px",
    color: "#000",
  },
  emptyIcon: {
    fontSize: "48px",
    marginBottom: "12px",
  },
  emptyText: {
    fontSize: "16px",
    fontWeight: 600,
    color: "#000",
  },
  emptySubtext: {
    fontSize: "13px",
    color: "#000",
    marginTop: "4px",
  },
};

const ManageDLTHeader = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [editModal, setEditModal] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [newSenderId, setNewSenderId] = useState("");
  const [newDescription, setNewDescription] = useState("");
  const [newEntityType, setNewEntityType] = useState("Promotional");
  const [editSenderId, setEditSenderId] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [editEntityType, setEditEntityType] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  const [senderIds, setSenderIds] = useState([
    { id: 1, senderId: "KIT19MKT", description: "Marketing communications", status: "Approved", registeredDate: "2025-01-15", entityType: "Promotional" },
    { id: 2, senderId: "KIT19OTP", description: "One-time password messages", status: "Approved", registeredDate: "2025-01-15", entityType: "Transactional" },
    { id: 3, senderId: "KIT19ALR", description: "Alert notifications", status: "Pending", registeredDate: "2025-02-20", entityType: "Service" },
    { id: 4, senderId: "KIT19TXN", description: "Transaction updates and confirmations", status: "Approved", registeredDate: "2025-03-10", entityType: "Transactional" },
    { id: 5, senderId: "KIT19PRM", description: "Promotional campaign messages", status: "Pending", registeredDate: "2025-04-05", entityType: "Promotional" },
    { id: 6, senderId: "KIT19SRV", description: "Service related notifications", status: "Approved", registeredDate: "2025-05-12", entityType: "Service" },
    { id: 7, senderId: "KIT19UPD", description: "Product update notifications", status: "Pending", registeredDate: "2025-06-01", entityType: "Service" },
    { id: 8, senderId: "KIT19FTS", description: "Festive season offers", status: "Approved", registeredDate: "2025-06-15", entityType: "Promotional" },
  ]);

  const [associatedIds, setAssociatedIds] = useState([1, 2, 4, 6, 8]);

  const entityInfo = {
    entityName: "Kit19 Technologies Pvt Ltd",
    entityId: "ENT-2025-KIT19",
    registrationDate: "January 15, 2025",
    dltPlatform: "Distributed Ledger Technology",
    telecomOperator: "All India Operators (Jio, Airtel, Vi, BSNL)",
    totalRegistered: senderIds.length,
    approvedCount: senderIds.filter((s) => s.status === "Approved").length,
    pendingCount: senderIds.filter((s) => s.status === "Pending").length,
  };

  const filteredSenderIds = senderIds.filter((item) => {
    const matchesFilter = activeFilter === "All" || item.status === activeFilter;
    const matchesSearch =
      item.senderId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const handleAddSenderId = () => {
    if (!newSenderId.trim() || !newDescription.trim()) return;
    const newItem = {
      id: Date.now(),
      senderId: newSenderId.toUpperCase().trim(),
      description: newDescription.trim(),
      status: "Pending",
      registeredDate: new Date().toISOString().split("T")[0],
      entityType: newEntityType,
    };
    setSenderIds([...senderIds, newItem]);
    setNewSenderId("");
    setNewDescription("");
    setNewEntityType("Promotional");
    setShowModal(false);
  };

  const handleEdit = (item) => {
    setEditItem(item);
    setEditSenderId(item.senderId);
    setEditDescription(item.description);
    setEditEntityType(item.entityType);
    setEditModal(true);
  };

  const handleSaveEdit = () => {
    if (!editSenderId.trim() || !editDescription.trim()) return;
    setSenderIds(
      senderIds.map((item) =>
        item.id === editItem.id
          ? { ...item, senderId: editSenderId.toUpperCase().trim(), description: editDescription.trim(), entityType: editEntityType }
          : item
      )
    );
    setEditModal(false);
    setEditItem(null);
  };

  const handleDelete = (id) => {
    setSenderIds(senderIds.filter((item) => item.id !== id));
    setAssociatedIds(associatedIds.filter((assocId) => assocId !== id));
    setDeleteConfirm(null);
  };

  const handleAssociate = (id) => {
    if (!associatedIds.includes(id)) {
      setAssociatedIds([...associatedIds, id]);
    }
  };

  const handleDissociate = (id) => {
    setAssociatedIds(associatedIds.filter((assocId) => assocId !== id));
  };

  return (
    <div style={styles.container}>
      {/* Header */}
      <div style={styles.header}>
        <div>
          <h1 style={styles.headerTitle}>Manage DLT Header / Sender IDs</h1>
          <p style={styles.headerSubtitle}>Register and manage your sender headers on the DLT platform</p>
        </div>
        <button
          style={styles.addBtn}
          onClick={() => setShowModal(true)}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "#f0f0f0";
            e.currentTarget.style.transform = "translateY(-1px)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "#fff";
            e.currentTarget.style.transform = "translateY(0)";
          }}
        >
          + Add Sender ID
        </button>
      </div>

      <div style={styles.body}>
        {/* Entity Info */}
        <div style={styles.entityCard}>
          <h2 style={styles.entityTitle}>
            <span style={{ color: "#2a9629" }}>&#127970;</span> Entity Information
          </h2>
          <div style={styles.entityGrid}>
            <div style={styles.entityField}>
              <span style={styles.entityLabel}>Entity Name</span>
              <span style={styles.entityValue}>{entityInfo.entityName}</span>
            </div>
            <div style={styles.entityField}>
              <span style={styles.entityLabel}>Entity ID</span>
              <span style={styles.entityValue}>{entityInfo.entityId}</span>
            </div>
            <div style={styles.entityField}>
              <span style={styles.entityLabel}>Registration Date</span>
              <span style={styles.entityValue}>{entityInfo.registrationDate}</span>
            </div>
            <div style={styles.entityField}>
              <span style={styles.entityLabel}>DLT Platform</span>
              <span style={styles.entityValue}>{entityInfo.dltPlatform}</span>
            </div>
            <div style={styles.entityField}>
              <span style={styles.entityLabel}>Telecom Operator</span>
              <span style={styles.entityValue}>{entityInfo.telecomOperator}</span>
            </div>
          </div>
          <div style={styles.statsRow}>
            <span style={{ ...styles.statBadge, background: "#e3f2fd" }}>
              Total Registered: <strong>{entityInfo.totalRegistered}</strong>
            </span>
            <span style={{ ...styles.statBadge, background: "#e8f5e9" }}>
              Approved: <strong>{entityInfo.approvedCount}</strong>
            </span>
            <span style={{ ...styles.statBadge, background: "#fff3e0" }}>
              Pending: <strong>{entityInfo.pendingCount}</strong>
            </span>
          </div>
        </div>

        {/* Controls */}
        <div style={styles.controlsRow}>
          <div style={styles.filterGroup}>
            {["All", "Approved", "Pending"].map((filter) => (
              <button
                key={filter}
                style={{
                  ...styles.filterBtn,
                  ...(activeFilter === filter ? styles.filterBtnActive : {}),
                }}
                onClick={() => setActiveFilter(filter)}
                onMouseEnter={(e) => {
                  if (activeFilter !== filter) {
                    e.currentTarget.style.background = "#e8f5e9";
                  }
                }}
                onMouseLeave={(e) => {
                  if (activeFilter !== filter) {
                    e.currentTarget.style.background = "#fff";
                  }
                }}
              >
                {filter} {filter === "All" ? `(${senderIds.length})` : filter === "Approved" ? `(${entityInfo.approvedCount})` : `(${entityInfo.pendingCount})`}
              </button>
            ))}
          </div>
          <input
            type="text"
            placeholder="Search sender IDs..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={styles.searchBox}
            onFocus={(e) => (e.currentTarget.style.borderColor = "#2a9629")}
            onBlur={(e) => (e.currentTarget.style.borderColor = "#ccc")}
          />
        </div>

        {/* Sender ID List */}
        <div style={styles.senderGrid}>
          {filteredSenderIds.length === 0 ? (
            <div style={styles.emptyState}>
              <div style={styles.emptyIcon}>&#128269;</div>
              <p style={styles.emptyText}>No sender IDs found</p>
              <p style={styles.emptySubtext}>Try adjusting your search or filter criteria</p>
            </div>
          ) : (
            filteredSenderIds.map((item) => {
              const isAssociated = associatedIds.includes(item.id);
              return (
                <div
                  key={item.id}
                  style={styles.senderCard}
                  onMouseEnter={(e) => (e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.1)")}
                  onMouseLeave={(e) => (e.currentTarget.style.boxShadow = "0 1px 3px rgba(0,0,0,0.06)")}
                >
                  <div style={styles.senderInfo}>
                    <div style={styles.senderIdRow}>
                      <span style={styles.senderIdText}>{item.senderId}</span>
                      <span
                        style={{
                          ...styles.statusBadge,
                          ...(item.status === "Approved" ? styles.statusApproved : styles.statusPending),
                        }}
                      >
                        {item.status}
                      </span>
                      <span style={styles.entityTypeBadge}>{item.entityType}</span>
                      {isAssociated && <span style={styles.associatedLabel}>Associated</span>}
                    </div>
                    <p style={styles.senderDesc}>{item.description}</p>
                    <span style={styles.senderDate}>Registered: {item.registeredDate}</span>
                  </div>
                  <div style={styles.senderActions}>
                    <button
                      style={{ ...styles.actionBtn, ...styles.editBtn }}
                      onClick={() => handleEdit(item)}
                      onMouseEnter={(e) => (e.currentTarget.style.background = "#2a9629")}
                      onMouseLeave={(e) => (e.currentTarget.style.background = "#e8f5e9")}
                    >
                      Edit
                    </button>
                    <button
                      style={{ ...styles.actionBtn, ...styles.deleteBtn }}
                      onClick={() => setDeleteConfirm(item.id)}
                      onMouseEnter={(e) => (e.currentTarget.style.background = "#ffcdd2")}
                      onMouseLeave={(e) => (e.currentTarget.style.background = "#ffebee")}
                    >
                      Delete
                    </button>
                    {isAssociated ? (
                      <button
                        style={{ ...styles.actionBtn, ...styles.dissociateBtn }}
                        onClick={() => handleDissociate(item.id)}
                        onMouseEnter={(e) => (e.currentTarget.style.background = "#ffcdd2")}
                        onMouseLeave={(e) => (e.currentTarget.style.background = "#ffcdd2")}
                      >
                        Dissociate
                      </button>
                    ) : (
                      <button
                        style={{ ...styles.actionBtn, ...styles.associateBtn }}
                        onClick={() => handleAssociate(item.id)}
                        onMouseEnter={(e) => (e.currentTarget.style.background = "#1e7e1e")}
                        onMouseLeave={(e) => (e.currentTarget.style.background = "#2a9629")}
                      >
                        Associate
                      </button>
                    )}
                  </div>

                  {/* Inline Delete Confirmation */}
                  {deleteConfirm === item.id && (
                    <div
                      style={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        background: "rgba(255,255,255,0.95)",
                        borderRadius: "10px",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "center",
                        alignItems: "center",
                        gap: "12px",
                        zIndex: 10,
                      }}
                    >
                      <p style={{ fontSize: "14px", fontWeight: 600, color: "#000", margin: 0 }}>
                        Delete &quot;{item.senderId}&quot;?
                      </p>
                      <div style={{ display: "flex", gap: "8px" }}>
                        <button
                          style={{ ...styles.actionBtn, background: "#c62828", color: "#fff", padding: "8px 16px" }}
                          onClick={() => handleDelete(item.id)}
                        >
                          Confirm
                        </button>
                        <button
                          style={{ ...styles.actionBtn, background: "#eee", color: "#000", padding: "8px 16px" }}
                          onClick={() => setDeleteConfirm(null)}
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Add Sender ID Modal */}
      {showModal && (
        <div style={styles.modalOverlay} onClick={() => setShowModal(false)}>
          <div style={styles.modal} onClick={(e) => e.stopPropagation()}>
            <h3 style={styles.modalTitle}>+ Add New Sender ID</h3>
            <div style={styles.formGroup}>
              <label style={styles.formLabel}>Sender ID</label>
              <input
                type="text"
                placeholder="e.g. KIT19NEW"
                value={newSenderId}
                onChange={(e) => setNewSenderId(e.target.value)}
                style={styles.formInput}
                onFocus={(e) => (e.currentTarget.style.borderColor = "#2a9629")}
                onBlur={(e) => (e.currentTarget.style.borderColor = "#ccc")}
                maxLength={7}
              />
            </div>
            <div style={styles.formGroup}>
              <label style={styles.formLabel}>Description</label>
              <input
                type="text"
                placeholder="e.g. New promotional messages"
                value={newDescription}
                onChange={(e) => setNewDescription(e.target.value)}
                style={styles.formInput}
                onFocus={(e) => (e.currentTarget.style.borderColor = "#2a9629")}
                onBlur={(e) => (e.currentTarget.style.borderColor = "#ccc")}
              />
            </div>
            <div style={styles.formGroup}>
              <label style={styles.formLabel}>Entity Type</label>
              <select
                value={newEntityType}
                onChange={(e) => setNewEntityType(e.target.value)}
                style={styles.formSelect}
              >
                <option value="Promotional">Promotional</option>
                <option value="Transactional">Transactional</option>
                <option value="Service">Service</option>
              </select>
            </div>
            <div style={styles.modalActions}>
              <button style={styles.modalBtnCancel} onClick={() => setShowModal(false)}>
                Cancel
              </button>
              <button
                style={{
                  ...styles.modalBtnSave,
                  opacity: !newSenderId.trim() || !newDescription.trim() ? 0.6 : 1,
                }}
                onClick={handleAddSenderId}
                disabled={!newSenderId.trim() || !newDescription.trim()}
              >
                Add Sender ID
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Sender ID Modal */}
      {editModal && (
        <div style={styles.modalOverlay} onClick={() => setEditModal(false)}>
          <div style={styles.modal} onClick={(e) => e.stopPropagation()}>
            <h3 style={styles.modalTitle}>Edit Sender ID</h3>
            <div style={styles.formGroup}>
              <label style={styles.formLabel}>Sender ID</label>
              <input
                type="text"
                value={editSenderId}
                onChange={(e) => setEditSenderId(e.target.value)}
                style={styles.formInput}
                onFocus={(e) => (e.currentTarget.style.borderColor = "#2a9629")}
                onBlur={(e) => (e.currentTarget.style.borderColor = "#ccc")}
                maxLength={7}
              />
            </div>
            <div style={styles.formGroup}>
              <label style={styles.formLabel}>Description</label>
              <input
                type="text"
                value={editDescription}
                onChange={(e) => setEditDescription(e.target.value)}
                style={styles.formInput}
                onFocus={(e) => (e.currentTarget.style.borderColor = "#2a9629")}
                onBlur={(e) => (e.currentTarget.style.borderColor = "#ccc")}
              />
            </div>
            <div style={styles.formGroup}>
              <label style={styles.formLabel}>Entity Type</label>
              <select
                value={editEntityType}
                onChange={(e) => setEditEntityType(e.target.value)}
                style={styles.formSelect}
              >
                <option value="Promotional">Promotional</option>
                <option value="Transactional">Transactional</option>
                <option value="Service">Service</option>
              </select>
            </div>
            <div style={styles.modalActions}>
              <button style={styles.modalBtnCancel} onClick={() => setEditModal(false)}>
                Cancel
              </button>
              <button
                style={{
                  ...styles.modalBtnSave,
                  opacity: !editSenderId.trim() || !editDescription.trim() ? 0.6 : 1,
                }}
                onClick={handleSaveEdit}
                disabled={!editSenderId.trim() || !editDescription.trim()}
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageDLTHeader;
