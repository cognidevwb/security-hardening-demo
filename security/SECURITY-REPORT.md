# Security Report

_CogniDev security-hardening · deterministic OSS toolchain + SI-grounded ranking · 2026-07-21_

## Summary

- **Findings:** 16 (1 critical, 6 high, 8 medium, 1 low)
- **On the attack surface:** 0 — reachable from an HTTP route
- **Grounding:** SI-grounded (ranked by reachability + attack surface)
- **Tools run:** semgrep, npm-cve, owasp-scan, sbom-gen
- **Not installed (skipped):** kingfisher, osv-scanner, njsscan

## Findings — ranked by attack surface

| # | Severity | Exposure | Location | Category | Detail |
|---|----------|----------|----------|----------|--------|
| 1 | critical | internal | `package.json:0` | vuln-dep | minimist 1.2.0: GHSA-xvch-5gv4-984h — Prototype Pollution in minimist |
| 2 | high | internal | `src/auth.js:9` | injection | A03/CWE-95: eval() executes arbitrary code [js-eval] |
| 3 | high | internal | `src/db.js:7` | injection | A03/CWE-89: SQL built by string concat/interpolation (SQL injection) [js-sql-concat] |
| 4 | high | internal | `package.json:0` | vuln-dep | lodash 4.17.15: GHSA-35jh-r3h4-6jhm — Command Injection in lodash |
| 5 | high | internal | `package.json:0` | vuln-dep | lodash 4.17.15: GHSA-p6mc-m468-83gw — Prototype Pollution in lodash |
| 6 | high | internal | `package.json:0` | vuln-dep | lodash 4.17.15: GHSA-r5fr-rjxr-66jc — lodash vulnerable to Code Injection via `_.template` imports key names |
| 7 | high | internal | `package.json:0` | vuln-dep | jsonwebtoken 8.3.0: GHSA-8cf7-32gw-wr33 — jsonwebtoken unrestricted key type could lead to legacy keys usage  |
| 8 | medium | internal | `package.json:0` | vuln-dep | lodash 4.17.15: GHSA-29mw-wpgm-hmr9 — Regular Expression Denial of Service (ReDoS) in lodash |
| 9 | medium | internal | `package.json:0` | vuln-dep | lodash 4.17.15: GHSA-f23m-r3pf-42rh — lodash vulnerable to Prototype Pollution via array path bypass in `_.unset` and `_… |
| 10 | medium | internal | `package.json:0` | vuln-dep | lodash 4.17.15: GHSA-xxjr-mmjv-4gpg — Lodash has Prototype Pollution Vulnerability in `_.unset` and `_.omit` functions |
| 11 | medium | internal | `package.json:0` | vuln-dep | minimist 1.2.0: GHSA-vh95-rmgr-6w4m — Prototype Pollution in minimist |
| 12 | medium | internal | `package.json:0` | vuln-dep | express 4.16.0: GHSA-rv95-896h-c2vc — Express.js Open Redirect in malformed URLs |
| 13 | medium | internal | `package.json:0` | vuln-dep | jsonwebtoken 8.3.0: GHSA-hjrf-2m68-5959 — jsonwebtoken's insecure implementation of key retrieval function could lead to… |
| 14 | medium | internal | `package.json:0` | vuln-dep | jsonwebtoken 8.3.0: GHSA-qwph-4952-7xr6 — jsonwebtoken vulnerable to signature validation bypass due to insecure default… |
| 15 | medium | internal | `src/auth.js:6` | weak-crypto | A02/CWE-327: weak hash (MD5/SHA-1) [js-weak-hash] |
| 16 | low | internal | `package.json:0` | vuln-dep | express 4.16.0: GHSA-qw6h-vgh9-j6wx — express vulnerable to XSS via response.redirect() |

Full interactive report: [`security-report.html`](./security-report.html)

> Engineering security hygiene + evidence — NOT a SOC 2 / ISO 27001 / PCI-DSS certification.
