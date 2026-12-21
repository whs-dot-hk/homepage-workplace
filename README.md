# WHS Workplace Psychology (`workplace.whs.hk`)

Static [Zola](https://www.getzola.org/) publication delivering applied organizational psychology, difficult-boss survival scripts, non-adversarial C.Y.A. documentation templates, unfair-PIP defense playbooks, and a 100% client-side Private Workplace Self-Defense & CBT Workbook—designed for strong topical SEO authority and Google AdSense monetization.

## Site Architecture (4 Workplace Chapters × 6 Deep Protocols = 24 Guides)

- **Chapter 01 — `content/bad-bosses-power/` (Bad Bosses & Power Imbalance):**
  - Surviving a difficult boss under power asymmetry (C.Y.A. paper trails + Sonnentag 6 PM detachment), neutralizing anxious micromanagers (3-week over-signaling bridge), HR institutional mandate & evidence threshold audit, impossible workload & scope-creep trade-off scripts, volatile/yelling boss real-time regulation, and skip-level meeting strategy.
- **Chapter 02 — `content/office-politics-pip/` (Office Politics, Credit & PIPs):**
  - Unfair PIP survival & dual-track exit protocol, defending against scapegoating & stolen credit, corporate gaslighting reality-anchoring logs, workplace `DARVO` & blame-reversal defense, enforceable `DEAR MAN` boundaries for late-night pings & peer work-dumping, and unblocking passive-aggressive peer gatekeepers.
- **Chapter 03 — `content/work-anxiety-overthinking/` (Work Anxiety & Imposter Syndrome):**
  - 4:45 PM Slack-message CBT decatastrophizing, staff-level imposter syndrome competence ledgers, spec perfectionism (`B+` shipping experiments), standup/presentation social safety-behavior exposure ladders, real-time panic & CO₂ resets, and post-work 5:30 PM worry postponement decision trees.
- **Chapter 04 — `content/burnout-career-exit/` (Burnout, Fawning & Exit Strategy):**
  - Occupational burnout energy accounting, task-dread procrastination micro-initiation, breaking the workplace people-pleasing fawn reflex, high-empathy *"otherish"* giver boundaries, 2 A.M. Sunday work-insomnia CBT-I stimulus control + cognitive shuffle, and the ACT Stay-or-Quit career decision matrix.

## Private Browser Workbook (`/toolkit/`)

1. **C.Y.A. Incident Fact-Ledger & Polite Alignment Email Builder (`#incident-ledger`):** Generates both a non-adversarial `"Per our 1:1"` recap email and a DLP-safe personal Markdown timestamp entry locally in the user's browser.
2. **7-Column Workplace CBT Thought Record (`#thought-record`):** Audits Slack mind-reading, PIP catastrophizing, and imposter distortions.
3. **60s Pre-Meeting Calm Pacer & Desk Anchor (`#breathing-grounding`):** Visual Physiological Sigh / 4-4-4-4 Box Breathing timer + 5-4-3-2-1 desk grounding.

## Local Preview & Cloudflare Deployment

```bash
cd ~/psychology
zola check --skip-external-links
zola build
zola serve --port 1111

# Deploy static ./public directory via Cloudflare Workers Static Assets
npx wrangler deploy
```
