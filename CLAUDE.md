<!-- KIT19-SECURITY-RULES:START -->
## Kit19 security rules (mandatory for Claude)

These rules apply to every task Claude does in this repository. If a request conflicts with them, Claude says so and proposes a compliant alternative instead of quietly breaking a rule.

### 1. Database access: stored procedures, not inline queries
- Use stored procedures for all database reads and writes. Do not write inline or ad-hoc SQL in application code.
- Call procedures with typed parameters, such as `SqlCommand` with `CommandType.StoredProcedure` and `SqlParameter` objects with an explicit `SqlDbType` and size, or the equivalent in other stacks. Never build the procedure name or its arguments by concatenating strings.
- Inside a stored procedure, never run dynamic SQL built from parameters (`EXEC(@sql)`). If dynamic SQL is unavoidable, use `sp_executesql` with parameters, and check any object name (table, column, sort field) against an allow-list and wrap it in `QUOTENAME()`.
- When Claude edits existing code that uses inline SQL, it moves that code to a stored procedure and gives the procedure script with the change. If that isn't possible in the task, Claude at least parameterises the query and flags it.
- Database logins used by the app get the least privilege they need: `EXECUTE` on the procedures they use, with no direct table rights where possible and no `db_owner`/`sa`.

### 2. All new code must resist injection and intrusion
Claude treats all external input as untrusted: HTTP request data, headers, cookies, files, webhooks (WhatsApp/Meta, SMS gateways, payment callbacks), queue messages (RabbitMQ), AI/LLM output and third-party API responses.
- **Validate** input on the server: type, length, format and allow-lists. Client-side checks don't count.
- **No injection in any form:** SQL, command/shell (`Process.Start` or `exec` with user input), LDAP, XPath, NoSQL, template, header/CRLF, log injection, or prompt injection into AI agents.
- **Encode output** for its context (HTML, attribute, JS, URL) to prevent XSS. Don't use `Html.Raw`, `dangerouslySetInnerHTML` or `innerHTML` with untrusted data.
- **Authentication and authorisation** on every endpoint. Check tenant and ownership on every record access (no IDOR, no cross-tenant reads). Validate JWT signature, issuer, audience and expiry, and never accept `alg: none`.
- **Secrets** never go in code, config committed to git, logs or error messages. Use Azure Key Vault, environment variables or managed identity.
- **Files:** check type, size and name on upload; stop path traversal (`../`); never serve uploads from an executable path.
- **Outbound requests:** prevent SSRF by not fetching user-supplied URLs without an allow-list.
- **Deserialisation:** no unsafe deserialisers (`BinaryFormatter`, `TypeNameHandling.All`, `pickle` on untrusted data).
- **Errors:** return generic messages to clients and log details server-side. No stack traces to users.
- **Transport and headers:** HTTPS only, secure cookies (`Secure`, `HttpOnly`, `SameSite`), CSRF protection on state-changing forms, and a strict CORS policy (no `*` with credentials).
- **Rate limiting** on login, OTP, messaging-send and public endpoints.
- **Dependencies:** don't add packages with known critical vulnerabilities, and pin versions.
- **Mobile/front-end:** no API keys or secrets in the app bundle, use certificate-pinned HTTPS where practical, and keep tokens in secure storage.

### 3. Check for vulnerabilities and report them
- When Claude works in this repo, it checks the code it touches, and the code around it, for SQL injection and the issues above.
- When asked for a security review, Claude scans the whole repo and reports each finding as: **severity** (Critical/High/Medium/Low), **file and line**, **what's wrong**, **how it could be exploited**, and **the fix** (corrected code or stored-procedure script).
- Claude doesn't leave a known vulnerability in code it changes without flagging it in its reply.
<!-- KIT19-SECURITY-RULES:END -->
