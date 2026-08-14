import React, { useState } from "react";
import {
  Copy,
  Check,
  MessageSquare,
  Clock,
  Trash2,
  Wallet,
  PlusCircle,
  FileText,
  AlertTriangle,
  Code,
  ExternalLink,
  Server,
} from "lucide-react";

const apiEndpoints = [
  {
    id: 1,
    title: "Compose SMS",
    description: "Send an SMS to mobile numbers",
    method: "GET / POST",
    icon: MessageSquare,
    iconBg: "#2a9629",
    params: [
      { name: "username", desc: "Your Username" },
      { name: "password", desc: "Your Password" },
      { name: "sender", desc: "Alphanumeric/Number SenderID for GSM Recipients" },
      { name: "to", desc: "Mobile Numbers (comma separated)" },
      { name: "message", desc: "Actual Message to be sent" },
      { name: "priority", desc: "Message Priority (1 = High, 0 = Low)" },
      { name: "dnd", desc: "DND Permission (1 = Yes, 0 = No)" },
      { name: "unicode", desc: "Unicode Support (1 = Yes, 0 = No)" },
      { name: "dlttemplateid", desc: "DLT Template ID" },
    ],
    url: "https://services.kit19.com/ComposeSMS.aspx?username=username&password=password&sender=senderid&to=MobileNo&message=Message&priority=1&dnd=1&unicode=0&dlttemplateid=dlttemplateid",
  },
  {
    id: 2,
    title: "Schedule SMS",
    description: "Schedule an SMS for future delivery",
    method: "GET / POST",
    icon: Clock,
    iconBg: "#2563eb",
    params: [
      { name: "username", desc: "Your Username" },
      { name: "password", desc: "Your Password" },
      { name: "sender", desc: "SenderID" },
      { name: "To", desc: "Mobile Numbers (comma separated)" },
      { name: "ScheduleDate", desc: "Schedule Date (YYYY-MM-DD)" },
      { name: "Scheduletime", desc: "Schedule Time (HH:MM PM)" },
      { name: "message", desc: "Actual Message to be sent" },
      { name: "priority", desc: "Message Priority" },
      { name: "dnd", desc: "DND Permission" },
      { name: "unicode", desc: "Unicode Support" },
    ],
    url: "https://services.kit19.com/ScheduleSms.aspx?username=username&password=password&sender=senderid&To=MobileNo&ScheduleDate=YYYY-MM-DD&Scheduletime=HH:MM PM&message=Message&priority=1&dnd=1&unicode=0",
  },
  {
    id: 3,
    title: "Delete Schedule",
    description: "Delete a scheduled SMS",
    method: "GET / POST",
    icon: Trash2,
    iconBg: "#dc2626",
    params: [
      { name: "username", desc: "Your Username" },
      { name: "password", desc: "Your Password" },
      { name: "ScheduleDate", desc: "Schedule Date (YYYY-MM-DD)" },
      { name: "Scheduletime", desc: "Schedule Time (HH:MM PM)" },
    ],
    url: "https://services.kit19.com/SchdDelete.aspx?username=username&password=Pwd&ScheduleDate=YYYY-MM-DD&Scheduletime=HH:MM PM",
  },
  {
    id: 4,
    title: "Balance Check",
    description: "Check your SMS balance",
    method: "GET / POST",
    icon: Wallet,
    iconBg: "#d97706",
    params: [
      { name: "username", desc: "Your Username" },
      { name: "password", desc: "Your Password" },
    ],
    url: "https://services.kit19.com/BalanceCheck.aspx?username=username&password=password",
  },
  {
    id: 5,
    title: "Create New SenderID",
    description: "Create a new SenderID for your account",
    method: "GET / POST",
    icon: PlusCircle,
    iconBg: "#7c3aed",
    params: [
      { name: "username", desc: "Your Username" },
      { name: "password", desc: "Your Password" },
      { name: "SenderId", desc: "SenderID to create" },
      { name: "SenderIdType", desc: "SenderID Type (GSM)" },
    ],
    url: "https://services.kit19.com/AddSenderId.aspx?username=username&password=password&SenderId=SenderId&SenderIdType=GSM",
  },
  {
    id: 6,
    title: "Delivery Report (30 Days)",
    description: "Get delivery report for last 30 days",
    method: "GET / POST",
    icon: FileText,
    iconBg: "#0891b2",
    params: [
      { name: "username", desc: "Your Username" },
      { name: "password", desc: "Your Password" },
      { name: "fromdate", desc: "From Date" },
      { name: "todate", desc: "To Date" },
    ],
    url: "https://services.kit19.com/TodayDeliveryReport.aspx?username=UserLoginName&password=UserPassword&fromdate=FromSubmitDate&todate=ToSubmitDate",
  },
  {
    id: 7,
    title: "Delivery Report (JSON)",
    description: "Get delivery report in JSON format",
    method: "GET / POST",
    icon: Code,
    iconBg: "#059669",
    params: [
      { name: "username", desc: "Your Username" },
      { name: "password", desc: "Your Password" },
      { name: "fromdate", desc: "From Date" },
      { name: "todate", desc: "To Date" },
      { name: "JSON", desc: "Set to 1 for JSON response" },
    ],
    url: "https://services.kit19.com/TodayDeliveryReport.aspx?username=UserLoginName&password=UserPassword&fromdate=FromSubmitDate&todate=ToSubmitDate&JSON=1",
  },
];

const HttpSmsApi = () => {
  const [copiedId, setCopiedId] = useState(null);

  const handleCopy = (url, id) => {
    navigator.clipboard.writeText(url);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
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
          <MessageSquare style={{ width: "24px", height: "24px", color: "white" }} />
        </div>
        <div>
          <h1 style={{ fontSize: "24px", fontWeight: 700, color: "#1f2937", margin: 0 }}>
            HTTP SMS API
          </h1>
          <p style={{ fontSize: "14px", color: "#6b7280", margin: 0 }}>
            Integrate SMS API into your application
          </p>
        </div>
      </div>

      {/* DLT Notice */}
      <div style={{
        background: "linear-gradient(135deg, #fffbeb, #fef3c7)",
        border: "1px solid #fbbf24",
        borderRadius: "12px",
        padding: "20px",
        marginBottom: "24px",
        display: "flex",
        alignItems: "flex-start",
        gap: "16px",
      }}>
        <div style={{
          width: "40px",
          height: "40px",
          borderRadius: "10px",
          backgroundColor: "#fef3c7",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}>
          <AlertTriangle style={{ width: "20px", height: "20px", color: "#d97706" }} />
        </div>
        <div>
          <p style={{ fontSize: "14px", fontWeight: 700, color: "#92400e", margin: 0 }}>
            DLT Registration is Mandatory
          </p>
          <p style={{ fontSize: "14px", color: "#b45309", margin: "4px 0 0 0" }}>
            TRAI requires DLT registration for all commercial SMS communications.
            <a
              href="https://kit19.com/CompanyDetails.aspx?cname=traiupdate01062020&CampaignName="
              target="_blank"
              rel="noopener noreferrer"
              style={{
                marginLeft: "8px",
                color: "#2a9629",
                fontWeight: 700,
                textDecoration: "underline",
                display: "inline-flex",
                alignItems: "center",
                gap: "4px",
              }}
            >
              Click here to know more
              <ExternalLink style={{ width: "14px", height: "14px" }} />
            </a>
          </p>
        </div>
      </div>

      {/* API Info Cards */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap: "16px",
        marginBottom: "24px",
      }}>
        {/* Method Card */}
        <div style={{
          backgroundColor: "#2a9629",
          borderRadius: "12px",
          padding: "20px",
          color: "white",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "12px" }}>
            <div style={{
              width: "40px",
              height: "40px",
              borderRadius: "10px",
              backgroundColor: "rgba(255,255,255,0.2)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}>
              <Code style={{ width: "20px", height: "20px" }} />
            </div>
            <span style={{ fontSize: "14px", fontWeight: 700, opacity: 0.9 }}>Method</span>
          </div>
          <p style={{ fontSize: "24px", fontWeight: 700, margin: 0 }}>GET / POST</p>
        </div>

        {/* Response Card */}
        <div style={{
          backgroundColor: "#2563eb",
          borderRadius: "12px",
          padding: "20px",
          color: "white",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "12px" }}>
            <div style={{
              width: "40px",
              height: "40px",
              borderRadius: "10px",
              backgroundColor: "rgba(255,255,255,0.2)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}>
              <Server style={{ width: "20px", height: "20px" }} />
            </div>
            <span style={{ fontSize: "14px", fontWeight: 700, opacity: 0.9 }}>Response</span>
          </div>
          <p style={{ fontSize: "18px", fontWeight: 700, margin: 0 }}>Text / JSON</p>
        </div>

        {/* Endpoints Card */}
        <div style={{
          backgroundColor: "#7c3aed",
          borderRadius: "12px",
          padding: "20px",
          color: "white",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "12px" }}>
            <div style={{
              width: "40px",
              height: "40px",
              borderRadius: "10px",
              backgroundColor: "rgba(255,255,255,0.2)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}>
              <FileText style={{ width: "20px", height: "20px" }} />
            </div>
            <span style={{ fontSize: "14px", fontWeight: 700, opacity: 0.9 }}>Endpoints</span>
          </div>
          <p style={{ fontSize: "24px", fontWeight: 700, margin: 0 }}>7 APIs</p>
        </div>
      </div>

      {/* Authentication Info */}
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
            <Wallet style={{ width: "20px", height: "20px", color: "#2a9629" }} />
          </div>
          <div>
            <h3 style={{ fontSize: "18px", fontWeight: 700, color: "#1f2937", margin: 0 }}>
              Authentication Variables
            </h3>
            <p style={{ fontSize: "13px", color: "#6b7280", margin: 0 }}>
              Required for all API endpoints
            </p>
          </div>
        </div>
        <div style={{ padding: "24px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
            <div style={{
              display: "flex",
              alignItems: "center",
              gap: "14px",
              backgroundColor: "#f9fafb",
              borderRadius: "10px",
              padding: "14px 18px",
              border: "1px solid #f3f4f6",
            }}>
              <div style={{
                width: "28px",
                height: "28px",
                borderRadius: "8px",
                backgroundColor: "#2a9629",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
                fontSize: "10px",
                fontWeight: 700,
                color: "white",
              }}>
                U
              </div>
              <div>
                <p style={{ fontSize: "14px", fontWeight: 700, color: "#1f2937", margin: "0 0 2px 0" }}>Username</p>
                <p style={{ fontSize: "12px", color: "#6b7280", margin: 0 }}>Your Login Username</p>
              </div>
            </div>
            <div style={{
              display: "flex",
              alignItems: "center",
              gap: "14px",
              backgroundColor: "#f9fafb",
              borderRadius: "10px",
              padding: "14px 18px",
              border: "1px solid #f3f4f6",
            }}>
              <div style={{
                width: "28px",
                height: "28px",
                borderRadius: "8px",
                backgroundColor: "#7c3aed",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
                fontSize: "10px",
                fontWeight: 700,
                color: "white",
              }}>
                P
              </div>
              <div>
                <p style={{ fontSize: "14px", fontWeight: 700, color: "#1f2937", margin: "0 0 2px 0" }}>Password</p>
                <p style={{ fontSize: "12px", color: "#6b7280", margin: 0 }}>Your Login Password</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Endpoints */}
      <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        {apiEndpoints.map((endpoint) => (
          <div
            key={endpoint.id}
            style={{
              backgroundColor: "white",
              borderRadius: "12px",
              border: "1px solid #e5e7eb",
              overflow: "hidden",
              boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
            }}
          >
            {/* Endpoint Header */}
            <div style={{
              background: "linear-gradient(135deg, #f9fafb, #f3f4f6)",
              borderBottom: "1px solid #e5e7eb",
              padding: "16px 24px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <div style={{
                  width: "40px",
                  height: "40px",
                  borderRadius: "10px",
                  backgroundColor: endpoint.iconBg,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}>
                  <endpoint.icon style={{ width: "20px", height: "20px", color: "white" }} />
                </div>
                <div>
                  <h4 style={{ fontSize: "16px", fontWeight: 700, color: "#1f2937", margin: 0 }}>
                    {endpoint.title}
                  </h4>
                  <p style={{ fontSize: "12px", color: "#6b7280", margin: 0 }}>
                    {endpoint.description}
                  </p>
                </div>
              </div>
              <span style={{
                backgroundColor: endpoint.iconBg,
                color: "white",
                fontSize: "12px",
                fontWeight: 700,
                padding: "4px 12px",
                borderRadius: "20px",
              }}>
                {endpoint.method}
              </span>
            </div>

            {/* Content */}
            <div style={{ padding: "24px" }}>
              {/* Parameters */}
              <div style={{ marginBottom: "16px" }}>
                <label style={{
                  display: "block",
                  fontSize: "12px",
                  fontWeight: 700,
                  color: "#6b7280",
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                  marginBottom: "12px",
                }}>
                  Parameters
                </label>
                <div style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
                  gap: "8px",
                }}>
                  {endpoint.params.map((param, i) => (
                    <div
                      key={i}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "10px",
                        backgroundColor: "#f9fafb",
                        borderRadius: "8px",
                        padding: "10px 14px",
                        border: "1px solid #f3f4f6",
                      }}
                    >
                      <code style={{
                        fontSize: "12px",
                        fontWeight: 700,
                        color: "#2a9629",
                        backgroundColor: "#dcfce7",
                        padding: "2px 8px",
                        borderRadius: "4px",
                      }}>
                        {param.name}
                      </code>
                      <span style={{ fontSize: "12px", color: "#6b7280" }}>
                        {param.desc}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* URL */}
              <label style={{
                display: "block",
                fontSize: "12px",
                fontWeight: 700,
                color: "#6b7280",
                textTransform: "uppercase",
                letterSpacing: "0.05em",
                marginBottom: "8px",
              }}>
                API URL
              </label>
              <div style={{
                backgroundColor: "#111827",
                borderRadius: "10px",
                padding: "14px 16px",
                display: "flex",
                alignItems: "center",
                gap: "12px",
              }}>
                <Code style={{ width: "20px", height: "20px", color: "#4ade80", flexShrink: 0 }} />
                <code style={{
                  fontSize: "12px",
                  color: "#4ade80",
                  fontFamily: "monospace",
                  flex: 1,
                  overflowX: "auto",
                  whiteSpace: "nowrap",
                }}>
                  {endpoint.url}
                </code>
                <button
                  onClick={() => handleCopy(endpoint.url, endpoint.id)}
                  style={{
                    flexShrink: 0,
                    padding: "8px",
                    borderRadius: "6px",
                    backgroundColor: "#374151",
                    border: "none",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                  title="Copy URL"
                >
                  {copiedId === endpoint.id ? (
                    <Check style={{ width: "16px", height: "16px", color: "#4ade80" }} />
                  ) : (
                    <Copy style={{ width: "16px", height: "16px", color: "#9ca3af" }} />
                  )}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* PHP Code Notice */}
      <div style={{
        marginTop: "24px",
        backgroundColor: "#f0fdf4",
        border: "1px solid #bbf7d0",
        borderRadius: "12px",
        padding: "20px",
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
          flexShrink: 0,
        }}>
          <Code style={{ width: "20px", height: "20px", color: "#2a9629" }} />
        </div>
        <p style={{ fontSize: "14px", color: "#166534", margin: 0 }}>
          <strong>Need PHP Code?</strong> Download the sample PHP code for API integration.
        </p>
      </div>
    </div>
  );
};

export default HttpSmsApi;
