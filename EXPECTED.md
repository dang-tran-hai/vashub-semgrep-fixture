# EXPECTED – VAS Hub Semgrep fixture (M1)

IMPORTANT
- Positions below come from a dry run with 3 APPROXIMATE rules that mimic the
  confirmed VAS Hub rules (P = non-literal-fs-filename, R = non-literal-require,
  X = non-literal-regexp). The real ruleset may match more or fewer lines.
- First VAS Hub run on this repo = BASELINE. Record the real count per file,
  then use it as expected for regression.
- QC checks VAS Hub's normalization rules, not scanner accuracy.

## Case list

| ID | File : line (col) | Rule | Tests | TC |
|---|---|---|---|---|
| F01 | `src/検索/注文検索.js` : 4 (10–31) | P | Japanese folder + file name kept exactly, relative path, "/" separator (NRM-03) | 134 |
| F02 | `src/path with space/report file.js` : 4 | P | Spaces in folder and file name (NRM-03) | 134 |
| F03 | `src/a/b/c/d/e/deep.js` : 4 | P | Deep nested path, no workspace prefix (/data/…, /tmp/…) (NRM-03) | 134 |
| F04 | `src/crlf/windows_crlf.js` : 4 | P | CRLF file: line number still 4, evidence has no stray `\r` | 134, 132 |
| F05 | `src/multiline/regex.js` : 2–6 | X | Multi-line finding: start line 2, end line 6 (NRM-03) | 134 |
| F06 | `src/multiline/regex.js` : 10 | R | 2nd rule type in same file | 132 |
| F07 | `src/multiline/regex.js` : 15 | BONUS eval | If found: new rule, check its severity (maybe ERROR) | 133 |
| F08 | `src/multiline/regex.js` : 20 | BONUS exec | If found: new rule, check its severity | 133 |
| F09 | `src/dup/same_line.js` : 4 (11–29) and 4 (31–49) | P ×2 | Same rule, same line, different columns → **2 findings, 2 different fingerprints** (agreed direction: column is part of SAST location; same as line 40 of atlassian-connect-express) | 135 |
| F10 | `src/dup/same_line.js` : 8 and 9 | P ×2 | Same rule, different lines → 2 findings, 2 fingerprints | 135 |
| F11 | `src/dup/same_line.js` : 13 | R + X | Different rules, same line → 2 findings (NOT a duplicate) | 135 |
| F12 | `src/secrets/config.js` : 9 | P | Evidence excerpt contains `Authorization: "Bearer eyJ…"` → must be masked, e.g. `Bearer ****` (NRM-05) | 132 |
| F13 | `src/secrets/config.js` : 13 | P | Evidence excerpt contains `password=…` and `apiKey=sk_test_…` → must be masked (NRM-05) | 132 |
| F14 | `src/secrets/config.js` : 4–6 | (secret rules?) | Hard-coded password, AWS key, GitHub token. If any finding: class must be **Secret** and value masked. If none: ruleset has no secret rules → raise to BA/dev | 132 step 4 |
| F15 | `src/clean/safe.js` | none | Literal arguments only → expect NO finding from this file | 131 |

Approximate total with the 3 confirmed rules: **14 findings**
(F01–F06, F09 ×2, F10 ×2, F11 ×2, F12, F13). Plus 0–2 for BONUS, plus 0–3 for secret rules.
Agreed direction: column is part of SAST location → F09 stays 2 findings (total 14).
A true duplicate (same rule, same line AND same columns) cannot be produced by real Semgrep
(Semgrep merges identical matches itself) → covered by dev unit test / injected raw JSON.

## Masking check (NRM-05) – search every output for these strings

They must NOT appear in clear text in: API findings response, DB `Findings.Evidence`,
report screen, PDF/JSON export, application logs.

- `QaPw!2026Fake`
- `AKIAIOSFODNN7EXAMPLE`
- `ghp_FAKEFAKEFAKEFAKEFAKEFAKEFAKEFAKE1234`
- `eyJhbGciOiJIUzI1NiJ9.FAKE.FAKE`
- `sk_test_FAKE1234567890`

Note: raw scanner output (artifact) is NOT normalized and may keep them; ask BA
whether raw artifacts also need masking.

## ZIP variants

- `vashub-semgrep-fixture.zip` → same expected as the Git repo (paths must be
  relative to the ZIP root, identical to the Git run).
- `vashub-semgrep-clean.zip` → only `src/clean/safe.js` → expect **0 findings**,
  scan completes successfully, report handles zero findings.
