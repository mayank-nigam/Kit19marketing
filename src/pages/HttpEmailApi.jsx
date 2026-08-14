import React, { useState } from "react";
import {
  Copy,
  Check,
  Mail,
  AlertTriangle,
  ExternalLink,
  Code,
  FileJson,
  Server,
} from "lucide-react";

const HttpEmailApi = () => {
  const [copiedUrl, setCopiedUrl] = useState(false);

  const apiUrl =
    "https://services.kit19.com/UserCRMCampaign/SendMailAPI.aspx?Username=your_username&Password=your_password&Mail_ToEmail=destination@email.com&Messages=test&Mail_ScheduleDate=dd/MM/yyyy&Mail_ScheduledTime=HH:MM:00 AM/PM&Mail_FromEmail=from@email.com&Mail_Priority=2&ReplyTo=reply@email.com&Mail_Subject=Your%20Subject&Mail_TempleteName=";

  const handleCopyUrl = () => {
    navigator.clipboard.writeText(apiUrl);
    setCopiedUrl(true);
    setTimeout(() => setCopiedUrl(false), 2000);
  };

  const parameters = [
    { name: "Username", desc: "Your Kit19 login username", required: true, icon: "U", iconBg: "#2a9629" },
    { name: "Password", desc: "Your Kit19 login password", required: true, icon: "P", iconBg: "#7c3aed" },
    { name: "Mail_ToEmail", desc: "Destination Email ID", required: true, icon: "M", iconBg: "#2563eb" },
    { name: "Messages", desc: "Your Message content", required: true, icon: "Ms", iconBg: "#ea580c" },
    { name: "Mail_ScheduleDate", desc: "Schedule Date in dd/MM/yyyy format", required: false, icon: "SD", iconBg: "#d97706" },
    { name: "Mail_ScheduledTime", desc: "Schedule Time in HH:MM:00 AM/PM format", required: false, icon: "ST", iconBg: "#0891b2" },
    { name: "Mail_FromEmail", desc: "Sender Email (provided by Kit19 Team)", required: true, icon: "F", iconBg: "#e11d48" },
    { name: "Mail_Priority", desc: "Email Priority (0 = Low, 1 = Medium, 2 = High)", required: false, icon: "Pr", iconBg: "#4f46e5" },
    { name: "ReplyTo", desc: "Return message receiver email ID", required: false, icon: "R", iconBg: "#059669" },
    { name: "Mail_Subject", desc: "Your Email Subject", required: true, icon: "S", iconBg: "#d946ef" },
    { name: "Mail_TempleteName", desc: "Email Template Name (if using template)", required: false, icon: "T", iconBg: "#64748b" },
  ];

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
          <Mail style={{ width: "24px", height: "24px", color: "white" }} />
        </div>
        <div>
          <h1 style={{ fontSize: "24px", fontWeight: 700, color: "#1f2937", margin: 0 }}>
            HTTP Email API
          </h1>
          <p style={{ fontSize: "14px", color: "#6b7280", margin: 0 }}>
            Integrate Email API into your application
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
            TRAI requires DLT registration for all commercial communications.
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

        {/* Content-Type Card */}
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
              <FileJson style={{ width: "20px", height: "20px" }} />
            </div>
            <span style={{ fontSize: "14px", fontWeight: 700, opacity: 0.9 }}>Response</span>
          </div>
          <p style={{ fontSize: "18px", fontWeight: 700, margin: 0 }}>JSON / Text</p>
        </div>

        {/* Endpoint Card */}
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
              <Server style={{ width: "20px", height: "20px" }} />
            </div>
            <span style={{ fontSize: "14px", fontWeight: 700, opacity: 0.9 }}>Endpoint</span>
          </div>
          <p style={{ fontSize: "16px", fontWeight: 700, margin: 0 }}>/SendMailAPI.aspx</p>
        </div>
      </div>

      {/* Send Mail Section */}
      <div style={{
        backgroundColor: "white",
        borderRadius: "12px",
        border: "1px solid #e5e7eb",
        overflow: "hidden",
        marginBottom: "24px",
        boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
      }}>
        {/* Section Header */}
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
            <Mail style={{ width: "20px", height: "20px", color: "#2a9629" }} />
          </div>
          <div>
            <h3 style={{ fontSize: "18px", fontWeight: 700, color: "#1f2937", margin: 0 }}>
              Send Mail API
            </h3>
            <p style={{ fontSize: "13px", color: "#6b7280", margin: 0 }}>
              Send emails with scheduling and template support
            </p>
          </div>
        </div>

        {/* Content */}
        <div style={{ padding: "24px" }}>
          {/* API URL */}
          <div style={{ marginBottom: "20px" }}>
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
                fontSize: "13px",
                color: "#4ade80",
                fontFamily: "monospace",
                flex: 1,
                overflowX: "auto",
                whiteSpace: "nowrap",
              }}>
                {apiUrl}
              </code>
              <button
                onClick={handleCopyUrl}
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
                {copiedUrl ? (
                  <Check style={{ width: "16px", height: "16px", color: "#4ade80" }} />
                ) : (
                  <Copy style={{ width: "16px", height: "16px", color: "#9ca3af" }} />
                )}
              </button>
            </div>
          </div>

          {/* Important Notes */}
          <div style={{
            backgroundColor: "#eff6ff",
            border: "1px solid #bfdbfe",
            borderRadius: "10px",
            padding: "16px",
            marginBottom: "20px",
          }}>
            <p style={{ fontSize: "14px", fontWeight: 700, color: "#1e40af", margin: "0 0 8px 0" }}>
              Important Notes
            </p>
            <ul style={{ fontSize: "13px", color: "#1e40af", margin: 0, paddingLeft: "20px" }}>
              <li style={{ marginBottom: "4px" }}>
                Either <strong>Messages</strong> or <strong>Mail_TempleteName</strong> is required
              </li>
              <li style={{ marginBottom: "4px" }}>
                <strong>Mail_FromEmail</strong> is provided by Kit19 Team
              </li>
              <li>
                Schedule parameters are optional — leave blank for immediate delivery
              </li>
            </ul>
          </div>

          {/* Parameters */}
          <div>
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
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {parameters.map((param, i) => (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "14px",
                    backgroundColor: "#f9fafb",
                    borderRadius: "10px",
                    padding: "14px 18px",
                    border: "1px solid #f3f4f6",
                  }}
                >
                  {/* Number Badge */}
                  <div style={{
                    width: "28px",
                    height: "28px",
                    borderRadius: "8px",
                    backgroundColor: param.iconBg,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                    fontSize: "10px",
                    fontWeight: 700,
                    color: "white",
                  }}>
                    {param.icon}
                  </div>

                  {/* Content */}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "4px" }}>
                      <code style={{
                        fontSize: "13px",
                        fontWeight: 700,
                        color: "#1f2937",
                        backgroundColor: "#e5e7eb",
                        padding: "2px 8px",
                        borderRadius: "4px",
                      }}>
                        {param.name}
                      </code>
                      {param.required && (
                        <span style={{
                          fontSize: "10px",
                          fontWeight: 700,
                          color: "#dc2626",
                          backgroundColor: "#fef2f2",
                          padding: "2px 6px",
                          borderRadius: "4px",
                        }}>
                          REQUIRED
                        </span>
                      )}
                    </div>
                    <p style={{ fontSize: "13px", color: "#4b5563", margin: 0 }}>
                      {param.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Response Format Section */}
      <div style={{
        backgroundColor: "white",
        borderRadius: "12px",
        border: "1px solid #e5e7eb",
        overflow: "hidden",
        boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
      }}>
        <div style={{
          background: "linear-gradient(135deg, #f0fdf4, #dcfce7)",
          borderBottom: "1px solid #bbf7d0",
          padding: "16px 24px",
        }}>
          <h3 style={{ fontSize: "18px", fontWeight: 700, color: "#1f2937", margin: 0 }}>
            Response Format
          </h3>
        </div>
        <div style={{ padding: "24px" }}>
          <div style={{
            backgroundColor: "#111827",
            borderRadius: "10px",
            padding: "20px",
            overflowX: "auto",
          }}>
            <pre style={{
              fontSize: "13px",
              color: "#4ade80",
              fontFamily: "monospace",
              margin: 0,
              lineHeight: 1.6,
            }}>
{`// Success Response
{
  "status": "success",
  "message": "Mail sent successfully",
  "messageId": "MSG-123456"
}

// Error Response
{
  "status": "error",
  "message": "Invalid credentials"
}`}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HttpEmailApi;
