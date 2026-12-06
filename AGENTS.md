# AGENTS.md — Uniminute_new_App

Fresh standalone workspace, created 2026-12-06. Separate from
`App_UIs/apps/Uniminute/` — do not mix the two, and do not copy code
between them without the user explicitly asking.

## Scope

- No Flutter app scaffolded yet. That comes next, on the user's word.
- Repo: https://github.com/GeltraxGT/uniminute_New.git (account: `GeltraxGT`, public)
- Push only when the user says push in that run.
- Plain `git push` does NOT work for GT repos — the GT token surrogate
  is only swapped for `api.github.com`, not `github.com`, and the SSH
  key belongs to Geltrax69, which has no access to this GT repo.
  Push with the API instead: `python3 scripts/push-to-github.py "message"`.
  It builds blobs + tree + commit on top of remote main and moves main.
  For an empty remote it creates main instead of patching it.
  Commits use the noreply address `144154602+Geltrax69@users.noreply.github.com`.
- Reference repo `~/workspace/Uniminute_Web_Only/` is read-only study
  material — nothing is changed there.
- Spec in `specs/spec-uniminute.md` is the 21-screen shopper flow.
  Mock data for now, a few generated images later, per the original
  Uniminute brief.
