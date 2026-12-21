(function () {
  "use strict";

  /* Tab Switching + URL Hash Routing */
  var tabs = document.querySelectorAll(".toolkit-tab");
  var panes = document.querySelectorAll(".toolkit-pane");

  function activateTab(targetId) {
    tabs.forEach(function (btn) {
      var match = btn.getAttribute("data-target") === targetId;
      btn.setAttribute("aria-selected", match ? "true" : "false");
    });
    panes.forEach(function (pane) {
      if (pane.id === targetId) {
        pane.removeAttribute("hidden");
      } else {
        pane.setAttribute("hidden", "");
      }
    });
  }

  tabs.forEach(function (btn) {
    btn.addEventListener("click", function () {
      activateTab(btn.getAttribute("data-target"));
    });
  });

  function checkUrlHash() {
    var h = window.location.hash;
    if (h === "#breathing-grounding") activateTab("pane-breath");
    else if (h === "#thought-record") activateTab("pane-thought");
    else if (h === "#incident-ledger") activateTab("pane-ledger");
  }
  window.addEventListener("hashchange", checkUrlHash);
  checkUrlHash();

  /* =========================================================================
     TOOL 1: C.Y.A. INCIDENT LEDGER & NON-ADVERSARIAL ALIGNMENT EMAIL BUILDER
     ========================================================================= */
  var STORAGE_CYA = "whs_work_cya_builder_v1";
  var elType = document.getElementById("cya-type");
  var elMgr = document.getElementById("cya-manager");
  var elChan = document.getElementById("cya-channel");
  var elProj = document.getElementById("cya-project");
  var elFacts = document.getElementById("cya-facts");
  var elTrade = document.getElementById("cya-tradeoff");
  var elEmailOut = document.getElementById("cya-email-out");
  var elLedgerOut = document.getElementById("cya-ledger-out");

  function updateCyaBuilder() {
    if (!elType) return;
    var t = elType.value;
    var mgr = elMgr.value.trim() || "[Manager Name]";
    var chan = elChan.value.trim() || "1:1 check-in";
    var proj = elProj.value.trim() || "[Project Name]";
    var facts = elFacts.value.trim() || "[specific verbal instruction or scope direction discussed]";
    var trade = elTrade.value.trim() || "[impacted timeline / deferred deliverable]";
    var nowIso = new Date().toISOString().slice(0, 16).replace("T", " ");

    var emailLines = [];
    if (t === "scope") {
      emailLines = [
        "Subject: Quick recap — " + proj + " priorities from our chat",
        "",
        "Hi " + mgr + ",",
        "",
        "Thanks for walking through " + proj + " during our " + chan + " today. To make sure I execute cleanly along the lines we discussed, here is my plan:",
        "  • Direction locked: " + facts,
        "  • Scope / schedule adjustment: " + trade,
        "",
        "Let me know by tomorrow morning if I missed any nuance—otherwise I'll move ahead on this track."
      ];
    } else if (t === "overload") {
      emailLines = [
        "Subject: Priority check — " + proj + " vs. active sprint commitments",
        "",
        "Hi " + mgr + ",",
        "",
        "Received the new request on " + proj + " (" + facts + ").",
        "Right now my remaining build blocks this week are committed to: " + trade,
        "",
        "I can jump onto " + proj + " immediately if we push those existing items to early next week, or keep current deadlines intact and start " + proj + " Monday morning. Which priority order works best from your side?"
      ];
    } else if (t === "goalpost") {
      emailLines = [
        "Subject: Capturing measurable Q2 milestones — " + proj,
        "",
        "Hi " + mgr + ",",
        "",
        "Appreciate the feedback in our " + chan + " regarding " + proj + " (" + facts + ").",
        "So I can track progress objectively between reviews, I've captured our target success criteria as: " + trade,
        "",
        "Please let me know if you'd adjust any of those benchmarks—otherwise I'll report against them in our monthly check-ins."
      ];
    } else {
      emailLines = [
        "Subject: Operational follow-up & next steps — " + proj,
        "",
        "Hi " + mgr + ",",
        "",
        "Following up on our discussion in " + chan + " regarding " + proj + " (" + facts + ").",
        "To keep resolution objective and predictable, here is the factual baseline and next step I am executing now: " + trade,
        "",
        "I'll post the updated status in the shared project channel once complete."
      ];
    }

    elEmailOut.textContent = emailLines.join("\n");

    var ledgerLines = [
      "### Workplace Fact-Ledger Entry (" + nowIso + ")",
      "- **Stakeholder & Channel:** " + mgr + " (" + chan + ")",
      "- **Project / Context:** " + proj,
      "- **Camera-Level Verbal Facts:** " + facts,
      "- **Operational Trade-Off / Impact:** " + trade,
      "- **Written Recap Sent?** [ ] Yes (record timestamp once sent)"
    ];
    elLedgerOut.textContent = ledgerLines.join("\n");

    try {
      localStorage.setItem(STORAGE_CYA, JSON.stringify({
        t: t, m: elMgr.value, c: elChan.value, p: elProj.value, f: elFacts.value, tr: elTrade.value
      }));
    } catch (e) {}
  }

  function loadCyaSaved() {
    if (!elType) return;
    try {
      var raw = localStorage.getItem(STORAGE_CYA);
      if (raw) {
        var d = JSON.parse(raw);
        if (d.t) elType.value = d.t;
        elMgr.value = d.m || "";
        elChan.value = d.c || "";
        elProj.value = d.p || "";
        elFacts.value = d.f || "";
        elTrade.value = d.tr || "";
      }
    } catch (e) {}
    updateCyaBuilder();
  }

  [elType, elMgr, elChan, elProj, elFacts, elTrade].forEach(function (el) {
    if (el) el.addEventListener("input", updateCyaBuilder);
  });

  var btnCyaSample = document.getElementById("cya-load-sample");
  if (btnCyaSample) {
    btnCyaSample.addEventListener("click", function () {
      elType.value = "scope";
      elMgr.value = "Victor";
      elChan.value = "Unrecorded 1:1 desk sync (Wed 11:10 AM)";
      elProj.value = "Q1 Enterprise Billing Release";
      elFacts.value = "Focus 100% on shipping core Stripe webhook retry logic by Friday 3 PM and skip multi-currency refund UI for Phase 1.";
      elTrade.value = "Multi-currency refund UI moves to Phase 2 (target Jan 14), and weekly analytics triage pauses until Monday.";
      updateCyaBuilder();
    });
  }

  function bindCopy(btnId, preEl, label) {
    var b = document.getElementById(btnId);
    if (b && preEl) {
      b.addEventListener("click", function () {
        if (navigator.clipboard) {
          navigator.clipboard.writeText(preEl.textContent).then(function () {
            b.textContent = "Copied!";
            setTimeout(function () { b.textContent = label; }, 1600);
          });
        }
      });
    }
  }
  bindCopy("cya-copy-email", elEmailOut, "Copy Alignment Email");
  bindCopy("cya-copy-ledger", elLedgerOut, "Copy Private Ledger Entry");

  var btnCyaClear = document.getElementById("cya-clear");
  if (btnCyaClear) {
    btnCyaClear.addEventListener("click", function () {
      elMgr.value = "";
      elChan.value = "";
      elProj.value = "";
      elFacts.value = "";
      elTrade.value = "";
      updateCyaBuilder();
    });
  }
  loadCyaSaved();

  /* =========================================================================
     TOOL 2: WORKPLACE CBT 7-COLUMN THOUGHT RECORD
     ========================================================================= */
  var STORAGE_TR = "whs_psych_thought_record_v2";
  var elSit = document.getElementById("tr-situation");
  var elThought = document.getElementById("tr-thought");
  var elEmotion = document.getElementById("tr-emotion");
  var elBefore = document.getElementById("tr-before");
  var elBeforeLbl = document.getElementById("tr-before-label");
  var elEvAgainst = document.getElementById("tr-evidence-against");
  var elBalanced = document.getElementById("tr-balanced");
  var elAfter = document.getElementById("tr-after");
  var elAfterLbl = document.getElementById("tr-after-label");
  var elDistBox = document.getElementById("tr-distortions");
  var elDeltaNum = document.getElementById("tr-delta-num");
  var elDeltaNote = document.getElementById("tr-delta-note");
  var elStatBefore = document.getElementById("tr-stat-before");
  var elStatAfter = document.getElementById("tr-stat-after");
  var elStatDist = document.getElementById("tr-stat-dist");
  var elMdOut = document.getElementById("tr-markdown-out");

  function getSelectedDistortions() {
    if (!elDistBox) return [];
    var list = [];
    elDistBox.querySelectorAll("input[type='checkbox']:checked").forEach(function (c) { list.push(c.value); });
    return list;
  }

  function setSelectedDistortions(values) {
    if (!elDistBox) return;
    elDistBox.querySelectorAll("input[type='checkbox']").forEach(function (b) {
      b.checked = values.indexOf(b.value) !== -1;
    });
  }

  function updateThoughtRecord() {
    if (!elSit) return;
    var before = parseInt(elBefore.value, 10) || 0;
    var after = parseInt(elAfter.value, 10) || 0;
    var diff = after - before;
    var emotion = elEmotion.value;
    var dists = getSelectedDistortions();

    elBeforeLbl.textContent = before + "%";
    elAfterLbl.textContent = after + "%";
    elStatBefore.textContent = before + "%";
    elStatAfter.textContent = after + "%";
    elStatDist.textContent = String(dists.length);

    var sign = diff > 0 ? "+" : "";
    elDeltaNum.textContent = sign + diff + " pts";
    elDeltaNote.textContent = diff < 0
      ? (emotion + " decreased from " + before + "% → " + after + "%")
      : (emotion + " at " + after + "% — check factual track-record counter-evidence");

    var today = new Date().toISOString().slice(0, 10);
    elMdOut.textContent = [
      "### Workplace CBT Thought Record (" + today + ")",
      "- **Work Event:** " + (elSit.value.trim() || "(Not entered yet)"),
      "- **Automatic Prediction:** " + (elThought.value.trim() || "(Not entered yet)"),
      "- **Emotion (Before):** " + emotion + " — " + before + "%",
      "- **Distortions Flagged:** " + (dists.length ? dists.join(", ") : "None flagged yet"),
      "- **Objective Counter-Evidence:** " + (elEvAgainst.value.trim() || "(Not entered yet)"),
      "- **Grounded Appraisal:** " + (elBalanced.value.trim() || "(Not entered yet)"),
      "- **Emotion (After):** " + emotion + " — " + after + "% (" + sign + diff + " pts)"
    ].join("\n");

    try {
      localStorage.setItem(STORAGE_TR, JSON.stringify({
        s: elSit.value, t: elThought.value, e: emotion, b: before, d: dists, ea: elEvAgainst.value, bal: elBalanced.value, a: after
      }));
    } catch (e) {}
  }

  function loadSavedThoughtRecord() {
    if (!elSit) return;
    try {
      var raw = localStorage.getItem(STORAGE_TR);
      if (raw) {
        var data = JSON.parse(raw);
        elSit.value = data.s || "";
        elThought.value = data.t || "";
        if (data.e) elEmotion.value = data.e;
        if (typeof data.b === "number") elBefore.value = data.b;
        if (Array.isArray(data.d)) setSelectedDistortions(data.d);
        elEvAgainst.value = data.ea || "";
        elBalanced.value = data.bal || "";
        if (typeof data.a === "number") elAfter.value = data.a;
      }
    } catch (e) {}
    updateThoughtRecord();
  }

  [elSit, elThought, elEmotion, elBefore, elEvAgainst, elBalanced, elAfter].forEach(function (el) {
    if (el) el.addEventListener("input", updateThoughtRecord);
  });
  if (elDistBox) elDistBox.addEventListener("change", updateThoughtRecord);

  var btnSample = document.getElementById("tr-load-sample");
  if (btnSample) {
    btnSample.addEventListener("click", function () {
      elSit.value = "4:45 PM Friday: Director DM'd 'Do you have 10 minutes Monday at 9:30 AM?' with no topic attached.";
      elThought.value = "She found a flaw in my Q4 rollout, regrets promoting me, and is setting up a formal warning with HR.";
      elEmotion.value = "Anxiety / Dread";
      elBefore.value = 85;
      setSelectedDistortions(["Catastrophizing", "Mind Reading", "Discounting Track Record"]);
      elEvAgainst.value = "1) Q4 rollout passed all staging checks cleanly. 2) She was in back-to-back executive planning all afternoon. 3) Last month an identical 7-word DM turned out to be a 5-minute headcount question.";
      elBalanced.value = "Executives send short DMs between meetings to grab calendar slots, not to drop cryptic clues. Even if there's an operational change on Monday, I have clean documentation and strong delivery metrics.";
      elAfter.value = 25;
      updateThoughtRecord();
    });
  }

  bindCopy("tr-copy-btn", elMdOut, "Copy Thought Record");

  var btnClear = document.getElementById("tr-clear-btn");
  if (btnClear) {
    btnClear.addEventListener("click", function () {
      elSit.value = "";
      elThought.value = "";
      elEvAgainst.value = "";
      elBalanced.value = "";
      elBefore.value = 80;
      elAfter.value = 30;
      setSelectedDistortions([]);
      updateThoughtRecord();
    });
  }
  loadSavedThoughtRecord();

  /* =========================================================================
     TOOL 3: PRE-MEETING BREATHING PACER & 5-4-3-2-1 DESK ANCHOR
     ========================================================================= */
  var PROTOCOLS = {
    sigh: {
      hint: "Double nasal inhale pops open alveoli; long slow exhale engages vagal heart-rate braking before you unmute.",
      steps: [
        { label: "Inhale (Nose)", dur: 3.0, scale: 1.18 },
        { label: "Top-Up Sip In", dur: 1.5, scale: 1.28 },
        { label: "Long Slow Exhale", dur: 7.0, scale: 0.92 }
      ]
    },
    box: {
      hint: "Equal 4-second phases steady vocal pitch and prefrontal working memory before executive Q&A.",
      steps: [
        { label: "Inhale Slowly", dur: 4.0, scale: 1.24 },
        { label: "Hold Gently", dur: 4.0, scale: 1.24 },
        { label: "Exhale Evenly", dur: 4.0, scale: 0.92 },
        { label: "Hold Empty", dur: 4.0, scale: 0.92 }
      ]
    },
    "478": {
      hint: "Extended 8-second exhale shifts autonomic tone away from Sunday-night / 2 A.M. work rumination.",
      steps: [
        { label: "Quiet Inhale", dur: 4.0, scale: 1.24 },
        { label: "Soft Hold", dur: 7.0, scale: 1.24 },
        { label: "Slow Exhale", dur: 8.0, scale: 0.90 }
      ]
    }
  };

  var elPattern = document.getElementById("breath-pattern");
  var elOrb = document.getElementById("breath-orb");
  var elPhase = document.getElementById("breath-phase");
  var elSecs = document.getElementById("breath-seconds");
  var elCycle = document.getElementById("breath-cycle-count");
  var elHint = document.getElementById("breath-hint");
  var btnBreathToggle = document.getElementById("breath-toggle-btn");
  var btnBreathReset = document.getElementById("breath-reset-btn");

  var breathTimer = null, running = false, stepIdx = 0, cycleNum = 1, remaining = 0;

  function stopBreathing(resetAll) {
    if (breathTimer) { clearInterval(breathTimer); breathTimer = null; }
    running = false;
    if (btnBreathToggle) btnBreathToggle.textContent = "Start 60s Calm Pacer";
    if (resetAll && elOrb) {
      stepIdx = 0; cycleNum = 1;
      elOrb.style.transform = "scale(1)";
      elPhase.textContent = "Press Start";
      elSecs.textContent = "0.0s";
      elCycle.textContent = "Ready · Cycle 0 of 6";
    }
  }

  function startStep() {
    var proto = PROTOCOLS[elPattern.value] || PROTOCOLS.sigh;
    var step = proto.steps[stepIdx];
    remaining = step.dur;
    elPhase.textContent = step.label;
    elSecs.textContent = remaining.toFixed(1) + "s";
    elCycle.textContent = "Active · Cycle " + cycleNum + " of 6";
    elOrb.style.transition = "transform " + step.dur + "s ease-in-out";
    elOrb.style.transform = "scale(" + step.scale + ")";
  }

  if (elPattern) {
    elPattern.addEventListener("change", function () {
      var proto = PROTOCOLS[elPattern.value] || PROTOCOLS.sigh;
      if (elHint) elHint.textContent = proto.hint;
      stopBreathing(true);
    });
  }

  if (btnBreathToggle) {
    btnBreathToggle.addEventListener("click", function () {
      if (running) { stopBreathing(false); elPhase.textContent = "Paused"; return; }
      running = true;
      btnBreathToggle.textContent = "Pause Pacer";
      startStep();
      breathTimer = setInterval(function () {
        remaining = Math.max(0, remaining - 0.1);
        elSecs.textContent = remaining.toFixed(1) + "s";
        if (remaining <= 0.02) {
          var proto = PROTOCOLS[elPattern.value] || PROTOCOLS.sigh;
          stepIdx += 1;
          if (stepIdx >= proto.steps.length) {
            stepIdx = 0; cycleNum += 1;
            if (cycleNum > 6) {
              stopBreathing(false);
              elOrb.style.transform = "scale(1)";
              elPhase.textContent = "6 Cycles Done";
              elSecs.textContent = "Steady";
              elCycle.textContent = "Ready to Speak Calmly";
              cycleNum = 1;
              return;
            }
          }
          startStep();
        }
      }, 100);
    });
  }

  if (btnBreathReset) btnBreathReset.addEventListener("click", function () { stopBreathing(true); });

  var elGroundList = document.getElementById("grounding-checklist");
  var elGroundProg = document.getElementById("grounding-progress");
  var btnGroundReset = document.getElementById("grounding-reset-btn");

  function updateGrounding() {
    if (!elGroundList) return;
    var total = elGroundList.querySelectorAll("input[type='checkbox']").length;
    var done = elGroundList.querySelectorAll("input[type='checkbox']:checked").length;
    elGroundProg.textContent = done + " / " + total + " Anchored";
  }
  if (elGroundList) elGroundList.addEventListener("change", updateGrounding);
  if (btnGroundReset) {
    btnGroundReset.addEventListener("click", function () {
      elGroundList.querySelectorAll("input[type='checkbox']").forEach(function (c) { c.checked = false; });
      updateGrounding();
    });
  }
})();
