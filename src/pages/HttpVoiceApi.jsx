import React, { useState } from "react";
import {
  Copy,
  Check,
  Phone,
  AlertTriangle,
  ExternalLink,
  Code,
  Server,
  FileJson,
  ArrowRight,
} from "lucide-react";

const HttpVoiceApi = () => {
  const [copiedUrl, setCopiedUrl] = useState(false);
  const [copiedJson, setCopiedJson] = useState(false);

  const apiUrl = "http://services.kit19.com/Sip/Voice";

  const requestBody = {
    details: {
      Username: "your username goes here",
      RouteName: "trans",
      ToNumber: "98######74",
      AppName: "KitAppFlow",
      CallerId: "73######32",
      Duration: 30,
      ScheduleTime: "17-Nov-2021 14:15:30",
      CallbackUrl: "callback url",
    },
  };

  const parameters = [
    {
      name: "Username",
      desc: "Your kit19 login username",
      type: "string",
      required: true,
      icon: "U",
      iconBg: "#2a9629",
    },
    {
      name: "RouteName",
      desc: "Route name may be trans or promo",
      type: "string",
      required: true,
      icon: "R",
      iconBg: "#7c3aed",
    },
    {
      name: "ToNumber",
      desc: "Destination contact number / Mobile number",
      type: "string",
      required: true,
      icon: "T",
      iconBg: "#2563eb",
    },
    {
      name: "AppName",
      desc: "Your kit19 voice app name",
      type: "string",
      required: true,
      icon: "A",
      iconBg: "#ea580c",
    },
    {
      name: "CallerId",
      desc: "Your kit19 callerid",
      type: "string",
      required: true,
      icon: "C",
      iconBg: "#0891b2",
    },
    {
      name: "Duration",
      desc: "Playback duration of audio in seconds (integer)",
      type: "integer",
      required: true,
      icon: "D",
      iconBg: "#e11d48",
    },
    {
      name: "ScheduleTime",
      desc: "Datetime must in dd-MMM-yyyy HH:mm:ss format",
      type: "datetime",
      required: false,
      icon: "S",
      iconBg: "#d97706",
    },
    {
      name: "CallbackUrl",
      desc: "We post status data asynchronously on provided Callback URL where the MIME media type is application/json",
      type: "string",
      required: false,
      icon: "Cb",
      iconBg: "#4f46e5",
    },
  ];

  const handleCopyUrl = () => {
    navigator.clipboard.writeText(apiUrl);
    setCopiedUrl(true);
    setTimeout(() => setCopiedUrl(false), 2000);
  };

  const handleCopyJson = () => {
    navigator.clipboard.writeText(JSON.stringify(requestBody, null, 2));
    setCopiedJson(true);
    setTimeout(() => setCopiedJson(false), 2000);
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
          <Phone style={{ width: "24px", height: "24px", color: "white" }} />
        </div>
        <div>
          <h1 style={{ fontSize: "24px", fontWeight: 700, color: "#1f2937", margin: 0 }}>
            HTTP Voice API
          </h1>
          <p style={{ fontSize: "14px", color: "#6b7280", margin: 0 }}>
            Send voice mail to mobile numbers via API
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
            TRAI requires DLT registration for all commercial voice communications.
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
              <ArrowRight style={{ width: "20px", height: "20px" }} />
            </div>
            <span style={{ fontSize: "14px", fontWeight: 700, opacity: 0.9 }}>Method</span>
          </div>
          <p style={{ fontSize: "24px", fontWeight: 700, margin: 0 }}>POST</p>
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
            <span style={{ fontSize: "14px", fontWeight: 700, opacity: 0.9 }}>Content-Type</span>
          </div>
          <p style={{ fontSize: "18px", fontWeight: 700, margin: 0 }}>application/json</p>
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
          <p style={{ fontSize: "18px", fontWeight: 700, margin: 0 }}>/Sip/Voice</p>
        </div>
      </div>

      {/* Send Voice Section */}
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
            <Phone style={{ width: "20px", height: "20px", color: "#2a9629" }} />
          </div>
          <div>
            <h3 style={{ fontSize: "18px", fontWeight: 700, color: "#1f2937", margin: 0 }}>
              Send Voice
            </h3>
            <p style={{ fontSize: "13px", color: "#6b7280", margin: 0 }}>
              Voice mail API endpoint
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
                fontSize: "14px",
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

          {/* Method & Content-Type */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "20px" }}>
            <div style={{
              backgroundColor: "#f9fafb",
              borderRadius: "10px",
              padding: "16px",
              border: "1px solid #f3f4f6",
            }}>
              <p style={{ fontSize: "12px", fontWeight: 700, color: "#6b7280", textTransform: "uppercase", margin: "0 0 4px 0" }}>
                Method
              </p>
              <p style={{ fontSize: "16px", fontWeight: 700, color: "#2a9629", margin: 0 }}>Post</p>
            </div>
            <div style={{
              backgroundColor: "#f9fafb",
              borderRadius: "10px",
              padding: "16px",
              border: "1px solid #f3f4f6",
            }}>
              <p style={{ fontSize: "12px", fontWeight: 700, color: "#6b7280", textTransform: "uppercase", margin: "0 0 4px 0" }}>
                Content-Type
              </p>
              <p style={{ fontSize: "16px", fontWeight: 700, color: "#2a9629", margin: 0 }}>application/json</p>
            </div>
          </div>

          {/* Description */}
          <div style={{
            backgroundColor: "#eff6ff",
            border: "1px solid #bfdbfe",
            borderRadius: "10px",
            padding: "16px",
            marginBottom: "20px",
          }}>
            <p style={{ fontSize: "14px", color: "#1e40af", margin: 0 }}>
              Use this API to send voice mail to mobile numbers
            </p>
          </div>

          {/* JSON Request Body */}
          <div style={{ marginBottom: "20px" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "8px" }}>
              <label style={{
                fontSize: "12px",
                fontWeight: 700,
                color: "#6b7280",
                textTransform: "uppercase",
                letterSpacing: "0.05em",
              }}>
                Request Body (JSON)
              </label>
              <button
                onClick={handleCopyJson}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  fontSize: "13px",
                  fontWeight: 600,
                  color: "#2a9629",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  padding: "4px 8px",
                  borderRadius: "4px",
                }}
              >
                {copiedJson ? (
                  <>
                    <Check style={{ width: "14px", height: "14px" }} />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy style={{ width: "14px", height: "14px" }} />
                    Copy JSON
                  </>
                )}
              </button>
            </div>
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
{`{
  "details": {
    "Username": "your username goes here",
    "RouteName": "trans",
    "ToNumber": "98######74",
    "AppName": "KitAppFlow",
    "CallerId": "73######32",
    "Duration": 30,
    "ScheduleTime": "17-Nov-2021 14:15:30",
    "CallbackUrl": "callback url"
  }
}`}
              </pre>
            </div>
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
                    fontSize: "12px",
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

                  {/* Type Badge */}
                  <span style={{
                    flexShrink: 0,
                    fontSize: "11px",
                    color: "#9ca3af",
                    fontFamily: "monospace",
                    backgroundColor: "#e5e7eb",
                    padding: "4px 8px",
                    borderRadius: "4px",
                  }}>
                    {param.type}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Notes Section */}
      <div style={{
        backgroundColor: "white",
        borderRadius: "12px",
        border: "1px solid #e5e7eb",
        overflow: "hidden",
        boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
      }}>
        <div style={{
          background: "linear-gradient(135deg, #fffbeb, #fef3c7)",
          borderBottom: "1px solid #fbbf24",
          padding: "16px 24px",
        }}>
          <h3 style={{ fontSize: "18px", fontWeight: 700, color: "#1f2937", margin: 0 }}>
            Notes
          </h3>
        </div>
        <div style={{ padding: "24px" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            {[
              { color: "#2a9629", label: "Username", text: "Your kit19 login username" },
              { color: "#7c3aed", label: "RouteName", text: "Route name may be trans or promo" },
              { color: "#2563eb", label: "ToNumber", text: "Destination contact number / Mobile number" },
              { color: "#ea580c", label: "AppName", text: "Your kit19 voice app name" },
              { color: "#0891b2", label: "CallerId", text: "Your kit19 callerid" },
              { color: "#e11d48", label: "Duration", text: "Playback duration of audio in seconds (integer)" },
              { color: "#d97706", label: "ScheduleTime", text: "Datetime must in dd-MMM-yyyy HH:mm:ss format" },
              { color: "#4f46e5", label: "CallbackUrl", text: "We post status data asynchronously on provided Callback URL where the MIME media type is application/json" },
            ].map((note, i) => (
              <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: "12px" }}>
                <div style={{
                  width: "8px",
                  height: "8px",
                  borderRadius: "50%",
                  backgroundColor: note.color,
                  marginTop: "6px",
                  flexShrink: 0,
                }} />
                <p style={{ fontSize: "14px", color: "#374151", margin: 0, lineHeight: 1.5 }}>
                  <strong style={{ color: "#1f2937" }}>{note.label}:</strong>{" "}
                  {note.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HttpVoiceApi;
