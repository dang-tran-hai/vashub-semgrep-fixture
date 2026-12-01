# VAS Hub – Semgrep fixture (M1)

Small test repo for VAS Hub normalization tests (Semgrep only).
All code is intentionally insecure test code. All secrets are FAKE.

Built around the 3 rules confirmed in VAS Hub raw output (run 0e04360c):
- javascript_pathtraversal_rule-non-literal-fs-filename  (P)
- javascript_require_rule-non-literal-require            (R)
- javascript_dos_rule-non-literal-regexp                 (X)
Lines marked "BONUS" use other patterns (eval, child_process) that may or may
not be in the ruleset.

See EXPECTED.md for what each file is meant to test.
