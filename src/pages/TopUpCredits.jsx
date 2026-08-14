import React, { useState } from "react";
import {
  Search,
  Download,
  Wallet,
  Users,
  UserCheck,
  UserX,
  CreditCard,
  Edit,
  ShoppingCart,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Filter,
  RefreshCw,
} from "lucide-react";

const staticUsers = [
  { id: 1, type: "SuperReseller", userName: "admin@kit19.com", name: "Kit19 Admin", mobile: "9876543210", website: "kit19.com", location: "Noida", acType: "MTIX_TR", credit: 50000, mailCredit: 10000, validity: "31-Dec-2026", status: "Active" },
  { id: 2, type: "Reseller", userName: "rahul@kit19.com", name: "Rahul Sharma", mobile: "9876543211", website: "rahultech.com", location: "Delhi", acType: "MTIX_PRO", credit: 25000, mailCredit: 5000, validity: "15-Jun-2026", status: "Active" },
  { id: 3, type: "SubReseller", userName: "priya@newera.com", name: "Priya Gupta", mobile: "9876543212", website: "newera.com", location: "Mumbai", acType: "CRITICAL", credit: 12000, mailCredit: 3000, validity: "20-Aug-2026", status: "Active" },
  { id: 4, type: "User", userName: "amit@gmail.com", name: "Amit Kumar", mobile: "9876543213", website: "-", location: "Bangalore", acType: "MTIX_TRC", credit: 8500, mailCredit: 1500, validity: "10-Sep-2026", status: "Active" },
  { id: 5, type: "Reseller", userName: "neha@yahoo.com", name: "Neha Singh", mobile: "9876543214", website: "nehasolutions.com", location: "Pune", acType: "MTIX_PRO", credit: 3200, mailCredit: 800, validity: "05-Jul-2026", status: "Inactive" },
  { id: 6, type: "User", userName: "vikram@outlook.com", name: "Vikram Patel", mobile: "9876543215", website: "-", location: "Chennai", acType: "MTIX_TR", credit: 450, mailCredit: 100, validity: "22-Nov-2026", status: "Active" },
  { id: 7, type: "SubReseller", userName: "sonia@techcorp.com", name: "Sonia Verma", mobile: "9876543216", website: "techcorp.com", location: "Hyderabad", acType: "CRITICAL", credit: 18000, mailCredit: 4500, validity: "30-Mar-2027", status: "Active" },
  { id: 8, type: "User", userName: "rajesh@rediffmail.com", name: "Rajesh Nair", mobile: "9876543217", website: "-", location: "Kochi", acType: "MTIX_TRC", credit: 200, mailCredit: 50, validity: "12-Oct-2026", status: "Active" },
  { id: 9, type: "Reseller", userName: "manish@infotech.com", name: "Manish Joshi", mobile: "9876543218", website: "infotech.com", location: "Jaipur", acType: "MTIX_PRO", credit: 9800, mailCredit: 2200, validity: "18-Jan-2027", status: "Active" },
  { id: 10, type: "User", userName: "pooja@gmail.com", name: "Pooja Mehta", mobile: "9876543219", website: "-", location: "Ahmedabad", acType: "MTIX_TR", credit: 6500, mailCredit: 1200, validity: "25-Dec-2026", status: "Inactive" },
];

const TopUpCredits = () => {
  const [filterType, setFilterType] = useState("All");
  const [searchName, setSearchName] = useState("");
  const [searchMobile, setSearchMobile] = useState("");
  const [searchEmail, setSearchEmail] = useState("");
  const [acType, setAcType] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const [showTopUpModal, setShowTopUpModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [topUpAmount, setTopUpAmount] = useState("");
  const itemsPerPage = 8;

  const filteredUsers = staticUsers.filter((user) => {
    const matchType = filterType === "All" || user.type === filterType;
    const matchName = user.name.toLowerCase().includes(searchName.toLowerCase());
    const matchMobile = user.mobile.includes(searchMobile);
    const matchEmail = user.userName.toLowerCase().includes(searchEmail.toLowerCase());
    const matchAcType = acType === "All" || user.acType === acType;
    const matchStatus = statusFilter === "All" || user.status === statusFilter;
    return matchType && matchName && matchMobile && matchEmail && matchAcType && matchStatus;
  });

  const totalPages = Math.ceil(filteredUsers.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedUsers = filteredUsers.slice(startIndex, startIndex + itemsPerPage);

  const handleTopUp = (user) => {
    setSelectedUser(user);
    setShowTopUpModal(true);
  };

  const getTypeColor = (type) => {
    switch (type) {
      case "SuperReseller": return { bg: "#fef3c7", text: "#92400e", border: "#fbbf24" };
      case "Reseller": return { bg: "#dbeafe", text: "#1e40af", border: "#3b82f6" };
      case "SubReseller": return { bg: "#e0e7ff", text: "#3730a3", border: "#6366f1" };
      case "User": return { bg: "#dcfce7", text: "#166534", border: "#22c55e" };
      default: return { bg: "#f3f4f6", text: "#374151", border: "#9ca3af" };
    }
  };

  const getStatusColor = (status) => {
    return status === "Active"
      ? { bg: "#dcfce7", text: "#166534", border: "#22c55e" }
      : { bg: "#fee2e2", text: "#991b1b", border: "#ef4444" };
  };

  return (
    <div style={{ padding: "24px", maxWidth: "100%", boxSizing: "border-box" }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "24px" }}>
        <div style={{
          width: "48px",
          height: "48px",
          borderRadius: "12px",
          backgroundColor: "#2a9629",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}>
          <CreditCard style={{ width: "24px", height: "24px", color: "white" }} />
        </div>
        <div>
          <h1 style={{ fontSize: "24px", fontWeight: 700, color: "#1f2937", margin: 0 }}>
            TopUp (Credits)
          </h1>
          <p style={{ fontSize: "14px", color: "#6b7280", margin: 0 }}>
            Manage user credits and top-ups
          </p>
        </div>
      </div>

      {/* Summary Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px", marginBottom: "24px" }}>
        <div style={{
          backgroundColor: "white",
          borderRadius: "12px",
          border: "1px solid #e5e7eb",
          padding: "20px",
          boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <div style={{ width: "44px", height: "44px", borderRadius: "10px", backgroundColor: "#dcfce7", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Users style={{ width: "22px", height: "22px", color: "#2a9629" }} />
            </div>
            <div>
              <p style={{ fontSize: "12px", color: "#6b7280", margin: 0 }}>Total Users</p>
              <p style={{ fontSize: "22px", fontWeight: 700, color: "#1f2937", margin: 0 }}>{staticUsers.length}</p>
            </div>
          </div>
        </div>
        <div style={{
          backgroundColor: "white",
          borderRadius: "12px",
          border: "1px solid #e5e7eb",
          padding: "20px",
          boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <div style={{ width: "44px", height: "44px", borderRadius: "10px", backgroundColor: "#dcfce7", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <UserCheck style={{ width: "22px", height: "22px", color: "#16a34a" }} />
            </div>
            <div>
              <p style={{ fontSize: "12px", color: "#6b7280", margin: 0 }}>Active</p>
              <p style={{ fontSize: "22px", fontWeight: 700, color: "#16a34a", margin: 0 }}>{staticUsers.filter(u => u.status === "Active").length}</p>
            </div>
          </div>
        </div>
        <div style={{
          backgroundColor: "white",
          borderRadius: "12px",
          border: "1px solid #e5e7eb",
          padding: "20px",
          boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <div style={{ width: "44px", height: "44px", borderRadius: "10px", backgroundColor: "#fee2e2", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <UserX style={{ width: "22px", height: "22px", color: "#dc2626" }} />
            </div>
            <div>
              <p style={{ fontSize: "12px", color: "#6b7280", margin: 0 }}>Inactive</p>
              <p style={{ fontSize: "22px", fontWeight: 700, color: "#dc2626", margin: 0 }}>{staticUsers.filter(u => u.status === "Inactive").length}</p>
            </div>
          </div>
        </div>
        <div style={{
          backgroundColor: "white",
          borderRadius: "12px",
          border: "1px solid #e5e7eb",
          padding: "20px",
          boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <div style={{ width: "44px", height: "44px", borderRadius: "10px", backgroundColor: "#dbeafe", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Wallet style={{ width: "22px", height: "22px", color: "#2563eb" }} />
            </div>
            <div>
              <p style={{ fontSize: "12px", color: "#6b7280", margin: 0 }}>Total Credits</p>
              <p style={{ fontSize: "22px", fontWeight: 700, color: "#2563eb", margin: 0 }}>{staticUsers.reduce((sum, u) => sum + u.credit, 0).toLocaleString()}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filter Section */}
      <div style={{
        backgroundColor: "white",
        borderRadius: "12px",
        border: "1px solid #e5e7eb",
        overflow: "hidden",
        marginBottom: "24px",
        boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
      }}>
        <div style={{
          background: "linear-gradient(135deg, #f9fafb, #f3f4f6)",
          borderBottom: "1px solid #e5e7eb",
          padding: "16px 24px",
          display: "flex",
          alignItems: "center",
          gap: "12px",
        }}>
          <div style={{
            width: "40px",
            height: "40px",
            borderRadius: "10px",
            backgroundColor: "#dcfce7",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}>
            <Filter style={{ width: "20px", height: "20px", color: "#2a9629" }} />
          </div>
          <h3 style={{ fontSize: "18px", fontWeight: 700, color: "#1f2937", margin: 0 }}>
            Filter Users
          </h3>
        </div>
        <div style={{ padding: "24px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: "16px", marginBottom: "16px" }}>
            {/* User Type */}
            <div>
              <label style={{ display: "block", fontSize: "12px", fontWeight: 700, color: "#6b7280", textTransform: "uppercase", marginBottom: "6px" }}>
                User Type
              </label>
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                style={{
                  width: "100%",
                  padding: "10px 12px",
                  borderRadius: "8px",
                  border: "1px solid #d1d5db",
                  fontSize: "14px",
                  color: "#374151",
                  backgroundColor: "white",
                  outline: "none",
                }}
              >
                <option value="All">All Types</option>
                <option value="User">Users</option>
                <option value="Reseller">Resellers</option>
                <option value="SubReseller">Sub-Resellers</option>
                <option value="SuperReseller">Super-Resellers</option>
              </select>
            </div>

            {/* Name */}
            <div>
              <label style={{ display: "block", fontSize: "12px", fontWeight: 700, color: "#6b7280", textTransform: "uppercase", marginBottom: "6px" }}>
                Name
              </label>
              <input
                type="text"
                placeholder="Search by name"
                value={searchName}
                onChange={(e) => setSearchName(e.target.value)}
                style={{
                  width: "100%",
                  padding: "10px 12px",
                  borderRadius: "8px",
                  border: "1px solid #d1d5db",
                  fontSize: "14px",
                  color: "#374151",
                  outline: "none",
                }}
              />
            </div>

            {/* Mobile */}
            <div>
              <label style={{ display: "block", fontSize: "12px", fontWeight: 700, color: "#6b7280", textTransform: "uppercase", marginBottom: "6px" }}>
                Mobile
              </label>
              <input
                type="text"
                placeholder="Search by mobile"
                value={searchMobile}
                onChange={(e) => setSearchMobile(e.target.value)}
                style={{
                  width: "100%",
                  padding: "10px 12px",
                  borderRadius: "8px",
                  border: "1px solid #d1d5db",
                  fontSize: "14px",
                  color: "#374151",
                  outline: "none",
                }}
              />
            </div>

            {/* Email */}
            <div>
              <label style={{ display: "block", fontSize: "12px", fontWeight: 700, color: "#6b7280", textTransform: "uppercase", marginBottom: "6px" }}>
                Email
              </label>
              <input
                type="text"
                placeholder="Search by email"
                value={searchEmail}
                onChange={(e) => setSearchEmail(e.target.value)}
                style={{
                  width: "100%",
                  padding: "10px 12px",
                  borderRadius: "8px",
                  border: "1px solid #d1d5db",
                  fontSize: "14px",
                  color: "#374151",
                  outline: "none",
                }}
              />
            </div>

            {/* A/C Type */}
            <div>
              <label style={{ display: "block", fontSize: "12px", fontWeight: 700, color: "#6b7280", textTransform: "uppercase", marginBottom: "6px" }}>
                A/C Type
              </label>
              <select
                value={acType}
                onChange={(e) => setAcType(e.target.value)}
                style={{
                  width: "100%",
                  padding: "10px 12px",
                  borderRadius: "8px",
                  border: "1px solid #d1d5db",
                  fontSize: "14px",
                  color: "#374151",
                  backgroundColor: "white",
                  outline: "none",
                }}
              >
                <option value="All">All Types</option>
                <option value="MTIX_PRO">MTIX_PRO</option>
                <option value="MTIX_TR">MTIX_TR</option>
                <option value="MTIX_TRC">MTIX_TRC</option>
                <option value="CRITICAL">CRITICAL</option>
              </select>
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            {/* Status Radio */}
            <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
              {["All", "Active", "Inactive"].map((status) => (
                <label key={status} style={{ display: "flex", alignItems: "center", gap: "6px", cursor: "pointer" }}>
                  <input
                    type="radio"
                    name="status"
                    checked={statusFilter === status}
                    onChange={() => setStatusFilter(status)}
                    style={{ accentColor: "#2a9629" }}
                  />
                  <span style={{ fontSize: "14px", color: "#374151" }}>{status}</span>
                </label>
              ))}
            </div>

            <div style={{ flex: 1 }} />

            {/* Buttons */}
            <button
              onClick={() => { setFilterType("All"); setSearchName(""); setSearchMobile(""); setSearchEmail(""); setAcType("All"); setStatusFilter("All"); }}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "6px",
                padding: "10px 16px",
                borderRadius: "8px",
                border: "1px solid #d1d5db",
                backgroundColor: "white",
                color: "#374151",
                fontSize: "14px",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              <RefreshCw style={{ width: "16px", height: "16px" }} />
              Reset
            </button>
            <button
              style={{
                display: "flex",
                alignItems: "center",
                gap: "6px",
                padding: "10px 16px",
                borderRadius: "8px",
                border: "none",
                backgroundColor: "#2a9629",
                color: "white",
                fontSize: "14px",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              <Search style={{ width: "16px", height: "16px" }} />
              Find
            </button>
            <button
              style={{
                display: "flex",
                alignItems: "center",
                gap: "6px",
                padding: "10px 16px",
                borderRadius: "8px",
                border: "none",
                backgroundColor: "#16a34a",
                color: "white",
                fontSize: "14px",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              <Download style={{ width: "16px", height: "16px" }} />
              Export
            </button>
          </div>
        </div>
      </div>

      {/* Legend */}
      <div style={{
        backgroundColor: "white",
        borderRadius: "12px",
        border: "1px solid #e5e7eb",
        padding: "16px 24px",
        marginBottom: "24px",
        boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
      }}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "20px", alignItems: "center" }}>
          {[
            { type: "User", color: "#22c55e" },
            { type: "SuperReseller", color: "#f59e0b" },
            { type: "Reseller", color: "#3b82f6" },
            { type: "SubReseller", color: "#6366f1" },
          ].map((item) => (
            <div key={item.type} style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <div style={{
                width: "32px",
                height: "32px",
                borderRadius: "8px",
                backgroundColor: item.color,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}>
                <Users style={{ width: "16px", height: "16px", color: "white" }} />
              </div>
              <span style={{ fontSize: "13px", color: "#374151", fontWeight: 500 }}>{item.type}</span>
            </div>
          ))}
          <div style={{ width: "1px", height: "32px", backgroundColor: "#e5e7eb" }} />
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <div style={{ width: "10px", height: "10px", borderRadius: "50%", backgroundColor: "#22c55e" }} />
            <span style={{ fontSize: "13px", color: "#374151" }}>Active</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <div style={{ width: "10px", height: "10px", borderRadius: "50%", backgroundColor: "#ef4444" }} />
            <span style={{ fontSize: "13px", color: "#374151" }}>Inactive</span>
          </div>
        </div>
      </div>

      {/* Users Table */}
      <div style={{
        backgroundColor: "white",
        borderRadius: "12px",
        border: "1px solid #e5e7eb",
        overflow: "hidden",
        boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
      }}>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ backgroundColor: "#f9fafb" }}>
                {["User", "User Name", "Mobile", "Website", "Location", "A/C Type", "Credit", "Mail Credit", "Validity", "Status", "Actions"].map((header) => (
                  <th key={header} style={{
                    padding: "14px 16px",
                    textAlign: "left",
                    fontSize: "12px",
                    fontWeight: 700,
                    color: "#6b7280",
                    textTransform: "uppercase",
                    borderBottom: "2px solid #e5e7eb",
                    whiteSpace: "nowrap",
                  }}>
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {paginatedUsers.map((user) => {
                const typeColor = getTypeColor(user.type);
                const statusColor = getStatusColor(user.status);
                return (
                  <tr key={user.id} style={{ borderBottom: "1px solid #f3f4f6" }}>
                    <td style={{ padding: "14px 16px" }}>
                      <div style={{
                        width: "32px",
                        height: "32px",
                        borderRadius: "8px",
                        backgroundColor: typeColor.bg,
                        border: `1px solid ${typeColor.border}`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}>
                        <Users style={{ width: "16px", height: "16px", color: typeColor.text }} />
                      </div>
                    </td>
                    <td style={{ padding: "14px 16px", fontSize: "14px", fontWeight: 600, color: "#2a9629" }}>
                      {user.userName}
                    </td>
                    <td style={{ padding: "14px 16px", fontSize: "14px", color: "#374151" }}>
                      {user.name}
                    </td>
                    <td style={{ padding: "14px 16px", fontSize: "14px", color: "#374151" }}>
                      {user.mobile}
                    </td>
                    <td style={{ padding: "14px 16px", fontSize: "14px", color: "#6b7280" }}>
                      {user.website}
                    </td>
                    <td style={{ padding: "14px 16px", fontSize: "14px", color: "#374151" }}>
                      {user.location}
                    </td>
                    <td style={{ padding: "14px 16px" }}>
                      <span style={{
                        fontSize: "12px",
                        fontWeight: 700,
                        padding: "4px 8px",
                        borderRadius: "6px",
                        backgroundColor: "#dbeafe",
                        color: "#1e40af",
                      }}>
                        {user.acType}
                      </span>
                    </td>
                    <td style={{ padding: "14px 16px", fontSize: "14px", fontWeight: 700, color: "#166534" }}>
                      {user.credit.toLocaleString()}
                    </td>
                    <td style={{ padding: "14px 16px", fontSize: "14px", color: "#6b7280" }}>
                      {user.mailCredit.toLocaleString()}
                    </td>
                    <td style={{ padding: "14px 16px", fontSize: "13px", color: "#6b7280" }}>
                      {user.validity}
                    </td>
                    <td style={{ padding: "14px 16px" }}>
                      <span style={{
                        fontSize: "12px",
                        fontWeight: 700,
                        padding: "4px 10px",
                        borderRadius: "20px",
                        backgroundColor: statusColor.bg,
                        color: statusColor.text,
                        border: `1px solid ${statusColor.border}`,
                      }}>
                        {user.status}
                      </span>
                    </td>
                    <td style={{ padding: "14px 16px" }}>
                      <div style={{ display: "flex", gap: "8px" }}>
                        <button
                          title="Edit"
                          style={{
                            width: "32px",
                            height: "32px",
                            borderRadius: "8px",
                            border: "1px solid #e5e7eb",
                            backgroundColor: "white",
                            cursor: "pointer",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <Edit style={{ width: "14px", height: "14px", color: "#6b7280" }} />
                        </button>
                        <button
                          title="Add Credit"
                          onClick={() => handleTopUp(user)}
                          style={{
                            width: "32px",
                            height: "32px",
                            borderRadius: "8px",
                            border: "1px solid #2a9629",
                            backgroundColor: "#dcfce7",
                            cursor: "pointer",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <ShoppingCart style={{ width: "14px", height: "14px", color: "#2a9629" }} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div style={{
          padding: "16px 24px",
          borderTop: "1px solid #e5e7eb",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}>
          <p style={{ fontSize: "13px", color: "#6b7280", margin: 0 }}>
            Showing {startIndex + 1} to {Math.min(startIndex + itemsPerPage, filteredUsers.length)} of {filteredUsers.length} users
          </p>
          <div style={{ display: "flex", gap: "4px" }}>
            <button
              onClick={() => setCurrentPage(1)}
              disabled={currentPage === 1}
              style={{
                width: "36px",
                height: "36px",
                borderRadius: "8px",
                border: "1px solid #e5e7eb",
                backgroundColor: currentPage === 1 ? "#f9fafb" : "white",
                cursor: currentPage === 1 ? "default" : "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                opacity: currentPage === 1 ? 0.5 : 1,
              }}
            >
              <ChevronsLeft style={{ width: "16px", height: "16px", color: "#374151" }} />
            </button>
            <button
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              style={{
                width: "36px",
                height: "36px",
                borderRadius: "8px",
                border: "1px solid #e5e7eb",
                backgroundColor: currentPage === 1 ? "#f9fafb" : "white",
                cursor: currentPage === 1 ? "default" : "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                opacity: currentPage === 1 ? 0.5 : 1,
              }}
            >
              <ChevronLeft style={{ width: "16px", height: "16px", color: "#374151" }} />
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                style={{
                  width: "36px",
                  height: "36px",
                  borderRadius: "8px",
                  border: page === currentPage ? "1px solid #2a9629" : "1px solid #e5e7eb",
                  backgroundColor: page === currentPage ? "#2a9629" : "white",
                  color: page === currentPage ? "white" : "#374151",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "14px",
                  fontWeight: 600,
                }}
              >
                {page}
              </button>
            ))}
            <button
              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              style={{
                width: "36px",
                height: "36px",
                borderRadius: "8px",
                border: "1px solid #e5e7eb",
                backgroundColor: currentPage === totalPages ? "#f9fafb" : "white",
                cursor: currentPage === totalPages ? "default" : "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                opacity: currentPage === totalPages ? 0.5 : 1,
              }}
            >
              <ChevronRight style={{ width: "16px", height: "16px", color: "#374151" }} />
            </button>
            <button
              onClick={() => setCurrentPage(totalPages)}
              disabled={currentPage === totalPages}
              style={{
                width: "36px",
                height: "36px",
                borderRadius: "8px",
                border: "1px solid #e5e7eb",
                backgroundColor: currentPage === totalPages ? "#f9fafb" : "white",
                cursor: currentPage === totalPages ? "default" : "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                opacity: currentPage === totalPages ? 0.5 : 1,
              }}
            >
              <ChevronsRight style={{ width: "16px", height: "16px", color: "#374151" }} />
            </button>
          </div>
        </div>
      </div>

      {/* TopUp Modal */}
      {showTopUpModal && selectedUser && (
        <div style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: "rgba(0,0,0,0.5)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 1000,
        }}>
          <div style={{
            backgroundColor: "white",
            borderRadius: "16px",
            width: "480px",
            maxHeight: "90vh",
            overflow: "auto",
            boxShadow: "0 20px 60px rgba(0,0,0,0.3)",
          }}>
            <div style={{
              background: "linear-gradient(135deg, #2a9629, #16a34a)",
              padding: "20px 24px",
              borderRadius: "16px 16px 0 0",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <div style={{
                  width: "40px",
                  height: "40px",
                  borderRadius: "10px",
                  backgroundColor: "rgba(255,255,255,0.2)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}>
                  <CreditCard style={{ width: "20px", height: "20px", color: "white" }} />
                </div>
                <h3 style={{ fontSize: "18px", fontWeight: 700, color: "white", margin: 0 }}>
                  Add Credit
                </h3>
              </div>
              <button
                onClick={() => setShowTopUpModal(false)}
                style={{
                  width: "32px",
                  height: "32px",
                  borderRadius: "8px",
                  border: "none",
                  backgroundColor: "rgba(255,255,255,0.2)",
                  color: "white",
                  fontSize: "18px",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                ×
              </button>
            </div>
            <div style={{ padding: "24px" }}>
              <div style={{ marginBottom: "20px" }}>
                <label style={{ display: "block", fontSize: "12px", fontWeight: 700, color: "#6b7280", textTransform: "uppercase", marginBottom: "6px" }}>
                  User
                </label>
                <div style={{
                  padding: "12px",
                  backgroundColor: "#f9fafb",
                  borderRadius: "8px",
                  border: "1px solid #e5e7eb",
                }}>
                  <p style={{ fontSize: "14px", fontWeight: 600, color: "#1f2937", margin: "0 0 4px 0" }}>{selectedUser.name}</p>
                  <p style={{ fontSize: "13px", color: "#6b7280", margin: 0 }}>{selectedUser.userName}</p>
                </div>
              </div>
              <div style={{ marginBottom: "20px" }}>
                <label style={{ display: "block", fontSize: "12px", fontWeight: 700, color: "#6b7280", textTransform: "uppercase", marginBottom: "6px" }}>
                  Current Balance
                </label>
                <div style={{
                  padding: "12px",
                  backgroundColor: "#dcfce7",
                  borderRadius: "8px",
                  border: "1px solid #bbf7d0",
                }}>
                  <p style={{ fontSize: "20px", fontWeight: 700, color: "#166534", margin: 0 }}>{selectedUser.credit.toLocaleString()} Credits</p>
                </div>
              </div>
              <div style={{ marginBottom: "24px" }}>
                <label style={{ display: "block", fontSize: "12px", fontWeight: 700, color: "#6b7280", textTransform: "uppercase", marginBottom: "6px" }}>
                  TopUp Amount
                </label>
                <input
                  type="number"
                  placeholder="Enter credit amount"
                  value={topUpAmount}
                  onChange={(e) => setTopUpAmount(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "12px",
                    borderRadius: "8px",
                    border: "1px solid #d1d5db",
                    fontSize: "14px",
                    color: "#374151",
                    outline: "none",
                    boxSizing: "border-box",
                  }}
                />
              </div>
              <div style={{ display: "flex", gap: "12px" }}>
                <button
                  onClick={() => setShowTopUpModal(false)}
                  style={{
                    flex: 1,
                    padding: "12px",
                    borderRadius: "8px",
                    border: "1px solid #d1d5db",
                    backgroundColor: "white",
                    color: "#374151",
                    fontSize: "14px",
                    fontWeight: 600,
                    cursor: "pointer",
                  }}
                >
                  Cancel
                </button>
                <button
                  onClick={() => { setShowTopUpModal(false); setTopUpAmount(""); }}
                  style={{
                    flex: 1,
                    padding: "12px",
                    borderRadius: "8px",
                    border: "none",
                    backgroundColor: "#2a9629",
                    color: "white",
                    fontSize: "14px",
                    fontWeight: 600,
                    cursor: "pointer",
                  }}
                >
                  Add Credit
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TopUpCredits;
