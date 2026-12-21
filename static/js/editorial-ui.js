(function () {
  "use strict";

  /* 1. Top Reading Progress Bar on Articles */
  var bar = document.getElementById("reading-progress");
  if (bar) {
    window.addEventListener("scroll", function () {
      var doc = document.documentElement;
      var total = doc.scrollHeight - doc.clientHeight;
      var pct = total > 0 ? Math.min(100, Math.max(0, (doc.scrollTop / total) * 100)) : 0;
      bar.style.width = pct.toFixed(1) + "%";
    }, { passive: true });
  }

  /* 2. Upgrade Article <pre> Blocks into Interactive Copyable & Printable Paper Worksheets */
  var pres = document.querySelectorAll(".reading-sheet .prose pre");
  pres.forEach(function (pre, index) {
    var wrapper = document.createElement("div");
    wrapper.className = "worksheet-frame";
    if (index === 0) wrapper.id = "practice-worksheet";

    var toolbar = document.createElement("div");
    toolbar.className = "worksheet-toolbar";

    var label = document.createElement("span");
    label.textContent = "Practice Worksheet / Dialogue Script #" + (index + 1);

    var btnGroup = document.createElement("div");
    btnGroup.className = "worksheet-toolbar-btns";

    var copyBtn = document.createElement("button");
    copyBtn.type = "button";
    copyBtn.className = "ws-btn";
    copyBtn.textContent = "Copy Template";
    copyBtn.addEventListener("click", function () {
      if (navigator.clipboard) {
        navigator.clipboard.writeText(pre.innerText).then(function () {
          copyBtn.textContent = "Copied!";
          setTimeout(function () { copyBtn.textContent = "Copy Template"; }, 1600);
        });
      }
    });

    var printBtn = document.createElement("button");
    printBtn.type = "button";
    printBtn.className = "ws-btn";
    printBtn.textContent = "Print / Save PDF";
    printBtn.addEventListener("click", function () {
      window.print();
    });

    btnGroup.appendChild(copyBtn);
    btnGroup.appendChild(printBtn);
    toolbar.appendChild(label);
    toolbar.appendChild(btnGroup);

    pre.parentNode.insertBefore(wrapper, pre);
    wrapper.appendChild(toolbar);
    wrapper.appendChild(pre);
  });

  /* 3. Instant Client-Side Protocol Finder on Homepage */
  var searchInput = document.getElementById("protocol-finder-input");
  var searchResults = document.getElementById("protocol-finder-results");
  var indexNode = document.getElementById("protocol-index-data");

  if (searchInput && searchResults && indexNode) {
    var guides = [];
    try {
      guides = JSON.parse(indexNode.textContent);
    } catch (e) {}

    searchInput.addEventListener("input", function () {
      var q = searchInput.value.trim().toLowerCase();
      searchResults.innerHTML = "";
      if (q.length < 2) return;

      var terms = q.split(/\s+/);
      var matches = guides.filter(function (g) {
        var hay = (g.t + " " + g.d + " " + g.m + " " + g.w + " " + g.c).toLowerCase();
        return terms.every(function (term) { return hay.indexOf(term) !== -1; });
      }).slice(0, 5);

      if (!matches.length) {
        var empty = document.createElement("div");
        empty.style.fontSize = "0.86rem";
        empty.style.color = "var(--ink-muted)";
        empty.textContent = "No exact protocol match — try terms like panic, worry, burnout, DARVO, gaslighting, sleep, or imposter.";
        searchResults.appendChild(empty);
        return;
      }

      matches.forEach(function (g) {
        var a = document.createElement("a");
        a.className = "finder-hit";
        a.href = g.u;
        var st = document.createElement("strong");
        st.textContent = g.t;
        var sp = document.createElement("span");
        sp.textContent = g.c + " · " + g.m + " · Worksheet: " + g.w;
        a.appendChild(st);
        a.appendChild(sp);
        searchResults.appendChild(a);
      });
    });
  }
})();
