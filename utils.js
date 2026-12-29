/**
 * ============================================================================
 * MODULE 1: TIỆN ÍCH CHUNG, WYSIWYG MATH, ÂM THANH SFX, PHÁO GIẤY & API CLIENT
 * ============================================================================
 */
window.AppUtils = (function () {
  const TYPE_LABEL = {
    mcq: "Trắc nghiệm 4 đáp án", tf: "Đúng – Sai", fill: "Điền khuyết", word_bank: "Chọn từ điền",
    match: "Nối 2 cột", order: "Sắp xếp câu", group: "Phân loại nhóm",
    pair_grid: "Violympic: Tìm cặp", order_grid: "Violympic: Tăng dần"
  };
  const GRADE_LABEL = { K1: "Khối 1", K2: "Khối 2", K3: "Khối 3", K4: "Khối 4", K5: "Khối 5" };
  const SUBJECT_LABEL = { TOAN: "Toán", TV: "Tiếng Việt", TA: "Tiếng Anh", KNS: "Kỹ năng sống" };
  const DIFF_LABEL = { M1: "Nhận biết", M2: "Thông hiểu", M3: "Vận dụng" };
  const MODE_LABEL = { PRACTICE: "Ôn luyện", EXAM: "Thi online", HOMEWORK: "Bài tập về nhà" };
  const REV_LABEL = {
    IMMEDIATE_FULL: "Hiện đáp án ngay sau nộp",
    AFTER_CLOSE: "Mở đáp án sau đợt thi",
    SCORE_AND_WRONG_ONLY: "Báo điểm & câu sai"
  };
  const PAIR_COLORS = ["#4e972e", "#1756a9", "#d9822b", "#9333ea", "#e74c3c"];
  const SUP_MAP = { "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹" };

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (m) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m];
    });
  }

  // Chuẩn hóa mọi dạng [[unit:cm^2]] thành ký tự mũ thật cm², m³...
  function normalizeUnits(s) {
    return String(s == null ? "" : s).replace(/\[\[unit:([a-zA-Z]+)\^(\d+)\]\]/g, function (_, unit, exp) {
      const sup = String(exp).split("").map(function (ch) { return SUP_MAP[ch] || ch; }).join("");
      return unit + sup;
    });
  }

  // Hiển thị Toán đẹp (Phân số ngang + đơn vị mũ thật)
  function renderMath(s) {
    const clean = normalizeUnits(s);
    return esc(clean).replace(/\[\[frac:([^\/]+)\/([^\]]+)\]\]/g, function (_, n, d) {
      return '<span class="math-frac"><span class="num">' + n + '</span><span class="den">' + d + '</span></span>';
    });
  }

  // Hiển thị câu hỏi cho Giáo viên (ô trống sạch KHÔNG chữ "Ô 1")
  function renderRichPrompt(s) {
    return renderMath(s).replace(/\{\{(\d+)\}\}/g, '<span class="blank-visual-box" title="Vị trí điền đáp án"></span>');
  }

  // Chuyển chuỗi CSDL -> HTML trực quan trong ô soạn contenteditable (KHÔNG hiện code!)
  function deserializeToRichHtml(raw) {
    const clean = normalizeUnits(raw);
    return esc(clean)
      .replace(/\[\[frac:([^\/]+)\/([^\]]+)\]\]/g, function (_, n, d) {
        return '<span class="math-frac-widget" contenteditable="false" data-num="' + n + '" data-den="' + d + '" title="Nháy vào để sửa phân số">' +
          '<span class="num">' + n + '</span><span class="den">' + d + '</span></span>';
      })
      .replace(/\{\{(\d+)\}\}/g, function (_, idx) {
        return '<span class="blank-widget" contenteditable="false" data-blank="' + idx + '" title="Vị trí chỗ trống"></span>';
      });
  }

  // Chuyển ngược DOM trong contenteditable -> chuỗi chuẩn lưu CSDL (tự đánh số {{1}}, {{2}}...)
  function serializeRichEditor(el) {
    if (!el) return "";
    let out = "";
    let blankIdx = 0;
    function walk(node) {
      if (node.nodeType === 3) {
        out += node.nodeValue.replace(/\u200B/g, "");
      } else if (node.nodeType === 1) {
        if (node.classList && node.classList.contains("math-frac-widget")) {
          const n = (node.getAttribute("data-num") || "").trim();
          const d = (node.getAttribute("data-den") || "").trim();
          out += "[[frac:" + n + "/" + d + "]]";
        } else if (node.classList && node.classList.contains("blank-widget")) {
          blankIdx++;
          node.setAttribute("data-blank", String(blankIdx));
          out += "{{" + blankIdx + "}}";
        } else if (node.tagName === "BR") {
          out += "\n";
        } else {
          const isBlock = node.tagName === "DIV" || node.tagName === "P";
          if (isBlock && out && !out.endsWith("\n")) out += "\n";
          Array.from(node.childNodes).forEach(walk);
        }
      }
    }
    Array.from(el.childNodes).forEach(walk);
    return out.replace(/\u00A0/g, " ").replace(/[ \t]+/g, " ").trim();
  }

  // Lưu vết chính xác vị trí con trỏ chuột theo từng ô contenteditable
  const _savedRanges = {};

  function saveCaret(editorEl) {
    if (!editorEl || !editorEl.id) return null;
    const sel = window.getSelection();
    if (sel && sel.rangeCount > 0) {
      const r = sel.getRangeAt(0);
      if (editorEl.contains(r.commonAncestorContainer)) {
        _savedRanges[editorEl.id] = r.cloneRange();
        return _savedRanges[editorEl.id];
      }
    }
    return _savedRanges[editorEl.id] || null;
  }

  function getSavedRange(editorEl) {
    if (!editorEl || !editorEl.id) return null;
    const r = _savedRanges[editorEl.id];
    if (r && editorEl.contains(r.commonAncestorContainer)) {
      return r.cloneRange();
    }
    return null;
  }

  function clearSavedRanges() {
    Object.keys(_savedRanges).forEach(function (k) { delete _savedRanges[k]; });
  }

  // Tự động theo dõi mọi di chuyển con trỏ bên trong các ô soạn WYSIWYG
  document.addEventListener("selectionchange", function () {
    const sel = window.getSelection();
    if (!sel || sel.rangeCount === 0) return;
    const r = sel.getRangeAt(0);
    let node = r.commonAncestorContainer;
    if (node && node.nodeType === 3) node = node.parentNode;
    const ed = node && node.closest ? node.closest(".rich-editor, .rich-opt-editor") : null;
    if (ed && ed.id && ed.contains(r.commonAncestorContainer)) {
      _savedRanges[ed.id] = r.cloneRange();
    }
  });

  // Chèn 1 phần tử HTML hoặc ký hiệu ngay TẠI ĐÚNG VỊ TRÍ CON TRỎ (không bao giờ nhảy lên đầu câu)
  function insertNodeAtCaret(editorEl, htmlSnippet, explicitRange, addTrailingSpace) {
    if (!editorEl) return;
    if (addTrailingSpace === undefined) addTrailingSpace = true;

    // Chọn Range hợp lệ theo thứ tự ưu tiên: explicitRange -> selection hiện tại -> range đã lưu -> cuối ô
    let targetRange = null;
    if (explicitRange && editorEl.contains(explicitRange.commonAncestorContainer)) {
      targetRange = explicitRange.cloneRange();
    } else {
      const curSel = window.getSelection();
      if (curSel && curSel.rangeCount > 0 && editorEl.contains(curSel.getRangeAt(0).commonAncestorContainer)) {
        targetRange = curSel.getRangeAt(0).cloneRange();
      } else {
        targetRange = getSavedRange(editorEl);
      }
    }

    editorEl.focus({ preventScroll: true });
    const sel = window.getSelection();

    if (!targetRange || !editorEl.contains(targetRange.commonAncestorContainer)) {
      targetRange = document.createRange();
      targetRange.selectNodeContents(editorEl);
      targetRange.collapse(false); // Nếu chưa từng đặt con trỏ -> chèn ở cuối, không chèn ở đầu
    }

    sel.removeAllRanges();
    sel.addRange(targetRange);

    const range = sel.getRangeAt(0);
    range.deleteContents();
    const temp = document.createElement("span");
    temp.innerHTML = htmlSnippet;
    const frag = document.createDocumentFragment();
    let lastNode = null;
    while (temp.firstChild) {
      lastNode = frag.appendChild(temp.firstChild);
    }
    if (addTrailingSpace) {
      lastNode = frag.appendChild(document.createTextNode("\u00A0"));
    }
    range.insertNode(frag);

    if (lastNode) {
      const newRange = document.createRange();
      newRange.setStartAfter(lastNode);
      newRange.collapse(true);
      sel.removeAllRanges();
      sel.addRange(newRange);
      if (editorEl.id) _savedRanges[editorEl.id] = newRange.cloneRange();
    }
  }

  function gradeName(c) { return GRADE_LABEL[c] || c || ""; }
  function subjectName(c) { return SUBJECT_LABEL[c] || c || ""; }
  function diffName(c) { return DIFF_LABEL[c] || c || ""; }

  function showLoader(msg) {
    document.getElementById("loader-text").textContent = msg || "Đang xử lý...";
    document.getElementById("loader-overlay").classList.add("show");
  }
  function hideLoader() { document.getElementById("loader-overlay").classList.remove("show"); }

  function showToast(msg, type) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.className = "toast show " + (type || "success");
    clearTimeout(window._toastT);
    window._toastT = setTimeout(function () { el.classList.remove("show"); }, 3200);
  }

  // Hiệu ứng âm thanh nhẹ nhàng bằng Web Audio API (không cần file MP3 ngoài)
  let sfxEnabled = localStorage.getItem("WTH_SFX") !== "0";
  function isSfxEnabled() { return sfxEnabled; }
  function toggleSfx() {
    sfxEnabled = !sfxEnabled;
    localStorage.setItem("WTH_SFX", sfxEnabled ? "1" : "0");
    const btn = document.getElementById("qz-sfx-btn");
    if (btn) btn.textContent = sfxEnabled ? "🔊 Âm thanh" : "🔇 Tắt tiếng";
    if (sfxEnabled) playSfx("pop");
  }
  function playSfx(kind) {
    if (!sfxEnabled) return;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!window._audioCtx) window._audioCtx = new Ctx();
      const ctx = window._audioCtx;
      if (ctx.state === "suspended") ctx.resume();
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain); gain.connect(ctx.destination);

      if (kind === "connect") {
        osc.type = "triangle";
        osc.frequency.setValueAtTime(520, now);
        osc.frequency.exponentialRampToValueAtTime(780, now + 0.11);
        gain.gain.setValueAtTime(0.09, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
        osc.start(now); osc.stop(now + 0.17);
      } else if (kind === "win") {
        const notes = [523.25, 659.25, 783.99, 1046.5];
        notes.forEach(function (f, i) {
          const o = ctx.createOscillator(), g = ctx.createGain();
          o.type = "sine"; o.frequency.setValueAtTime(f, now + i * 0.09);
          g.gain.setValueAtTime(0.08, now + i * 0.09);
          g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.09 + 0.22);
          o.connect(g); g.connect(ctx.destination);
          o.start(now + i * 0.09); o.stop(now + i * 0.09 + 0.24);
        });
      } else {
        osc.type = "sine";
        osc.frequency.setValueAtTime(600, now);
        osc.frequency.exponentialRampToValueAtTime(720, now + 0.06);
        gain.gain.setValueAtTime(0.06, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
        osc.start(now); osc.stop(now + 0.09);
      }
    } catch (e) {}
  }

  // Hiệu ứng Pháo giấy chúc mừng khi nộp bài đạt điểm cao
  function launchConfetti() {
    const cv = document.getElementById("confetti-canvas");
    if (!cv) return;
    cv.width = window.innerWidth; cv.height = window.innerHeight;
    const ctx = cv.getContext("2d");
    const colors = ["#4e972e", "#8bc83a", "#f4c43f", "#1756a9", "#e74c3c", "#9333ea"];
    const parts = [];
    for (let i = 0; i < 90; i++) {
      parts.push({
        x: Math.random() * cv.width, y: -20 - Math.random() * 140,
        vx: (Math.random() - 0.5) * 4, vy: 2.8 + Math.random() * 3.8,
        w: 7 + Math.random() * 6, h: 4 + Math.random() * 5,
        rot: Math.random() * 360, vr: (Math.random() - 0.5) * 10,
        col: colors[i % colors.length], life: 1
      });
    }
    let frames = 0;
    function tick() {
      ctx.clearRect(0, 0, cv.width, cv.height);
      frames++;
      let alive = false;
      parts.forEach(function (p) {
        p.x += p.vx; p.y += p.vy; p.vy += 0.05; p.rot += p.vr;
        if (frames > 75) p.life -= 0.025;
        if (p.life > 0 && p.y < cv.height + 30) {
          alive = true;
          ctx.save();
          ctx.globalAlpha = Math.max(0, p.life);
          ctx.translate(p.x, p.y);
          ctx.rotate((p.rot * Math.PI) / 180);
          ctx.fillStyle = p.col;
          ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
          ctx.restore();
        }
      });
      if (alive && frames < 160) requestAnimationFrame(tick);
      else ctx.clearRect(0, 0, cv.width, cv.height);
    }
    requestAnimationFrame(tick);
  }

  // API Client (kết nối Google Apps Script trong config.js, có auto-retry)
  function getApiUrl() {
    return String((window.APP_CONFIG && window.APP_CONFIG.API_URL) || "").trim();
  }
  function getStoredToken() {
    return localStorage.getItem("WTH_TOKEN") || sessionStorage.getItem("WTH_TOKEN") || "";
  }
  function setStoredToken(token, remember) {
    localStorage.removeItem("WTH_TOKEN");
    sessionStorage.removeItem("WTH_TOKEN");
    if (!token) return;
    if (remember) localStorage.setItem("WTH_TOKEN", token);
    else sessionStorage.setItem("WTH_TOKEN", token);
  }

  async function apiCall(action, payload, opts) {
    opts = opts || {};
    const url = getApiUrl();
    if (!url) {
      return { ok: false, message: "Chưa cấu hình đường dẫn Google Apps Script trong file config.js." };
    }
    const token = getStoredToken();
    const maxRetries = opts.retries || 1;
    let lastErr = null;

    for (let attempt = 1; attempt <= maxRetries; attempt++) {
      try {
        const res = await fetch(url, {
          method: "POST",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify({ action: action, token: token, payload: payload || {} })
        });
        const data = await res.json();
        if (!data.ok && ["UNAUTHORIZED", "SESSION_REVOKED", "SESSION_EXPIRED", "ACCOUNT_LOCKED", "ACCOUNT_EXPIRED"].includes(data.code)) {
          setStoredToken("", false);
          if (window.App && window.App.showLoginScreen) window.App.showLoginScreen();
          showToast(data.message || "Phiên đăng nhập đã hết hiệu lực.", "error");
        }
        return data;
      } catch (err) {
        lastErr = err;
        if (attempt < maxRetries) await new Promise(function (r) { setTimeout(r, 800 * attempt); });
      }
    }
    return { ok: false, message: "Không kết nối được máy chủ: " + (lastErr ? lastErr.message : "") };
  }

  // Nén ảnh WebP tự động trước khi đẩy lên Google Drive
  async function compressAndUploadImage(file, maxSide) {
    const origKb = Math.max(1, Math.round(file.size / 1024));
    const bmp = await createImageBitmap(file);
    let w = bmp.width, h = bmp.height;
    if (Math.max(w, h) > maxSide) {
      const r = maxSide / Math.max(w, h);
      w = Math.round(w * r); h = Math.round(h * r);
    }
    const cv = document.createElement("canvas");
    cv.width = w; cv.height = h;
    cv.getContext("2d").drawImage(bmp, 0, 0, w, h);
    let mime = "image/webp";
    let b64 = cv.toDataURL(mime, 0.82);
    if (!b64.startsWith("data:image/webp")) { mime = "image/jpeg"; b64 = cv.toDataURL(mime, 0.82); }
    const savedKb = Math.max(1, Math.round((b64.length - b64.indexOf(",") - 1) * 0.75 / 1024));

    showLoader("Đang tối ưu & tải ảnh (" + savedKb + " KB)...");
    const up = await apiCall("media.upload", {
      base64: b64, mimeType: mime, fileName: "img_" + Date.now() + (mime === "image/webp" ? ".webp" : ".jpg"),
      origKb: origKb, savedKb: savedKb, dimensions: w + "x" + h
    });
    hideLoader();
    if (!up.ok) throw new Error(up.message || "Tải ảnh thất bại");
    return up.data.public_url;
  }

  function createBlankQuestion(type, grade, subject) {
    type = type || "mcq";
    const base = {
      question_id: "", _modified: true,
      grade_code: grade || "K3", subject_code: subject || "TOAN",
      topic_tag: "Tổng hợp", difficulty: "M1", type: type, points: 10,
      prompt: { text: "", img: "", audio: "" },
      payload: {}, answer: {}, explain: ""
    };
    if (type === "mcq") {
      base.payload = { options: [{id:"A",text:"",img:""},{id:"B",text:"",img:""},{id:"C",text:"",img:""},{id:"D",text:"",img:""}] };
      base.answer = { correct: "A" };
    } else if (type === "tf") {
      base.payload = { options: [{id:"T",text:"Đúng (Đ)",img:""},{id:"F",text:"Sai (S)",img:""}] };
      base.answer = { correct: "T" };
    } else if (type === "fill") {
      base.prompt.text = "Điền số thích hợp vào chỗ trống: {{1}}";
      base.payload = { blank_count: 1 };
      base.answer = { blanks: { "1": [""] }, case_sensitive: false, trim_spaces: true };
    } else if (type === "word_bank") {
      base.prompt.text = "Chọn từ thích hợp điền vào chỗ trống: {{1}}";
      base.payload = { bank: ["từ đúng", "từ gây nhiễu"] };
      base.answer = { blanks: { "1": "từ đúng" } };
    } else if (type === "match") {
      base.payload = {
        left: [{id:"L1",text:"",img:""},{id:"L2",text:"",img:""},{id:"L3",text:"",img:""}],
        right: [{id:"R1",text:"",img:""},{id:"R2",text:"",img:""},{id:"R3",text:"",img:""}]
      };
      base.answer = { pairs: { L1: "R1", L2: "R2", L3: "R3" } };
    } else if (type === "order") {
      base.payload = { items: [{id:"w1",text:"Em",img:""},{id:"w2",text:"yêu",img:""},{id:"w3",text:"trường",img:""},{id:"w4",text:"em",img:""}] };
      base.answer = { correct_ids: ["w1","w2","w3","w4"], correct_text: "Em yêu trường em" };
    } else if (type === "group") {
      base.payload = {
        groups: [{id:"g1",title:"Nhóm 1"},{id:"g2",title:"Nhóm 2"}],
        items: [{id:"t1",text:"Thẻ 1",img:""},{id:"t2",text:"Thẻ 2",img:""}]
      };
      base.answer = { map: { t1: "g1", t2: "g2" } };
    } else if (type === "pair_grid") {
      base.payload = { items: [{id:"c1",text:"10 + 5",img:""},{id:"c2",text:"15",img:""},{id:"c3",text:"20 - 4",img:""},{id:"c4",text:"16",img:""}] };
      base.answer = { pairs: [["c1","c2"],["c3","c4"]] };
    } else if (type === "order_grid") {
      base.payload = { items: [{id:"v1",text:"12",img:""},{id:"v2",text:"25",img:""},{id:"v3",text:"38",img:""},{id:"v4",text:"50",img:""}] };
      base.answer = { correct_ids: ["v1","v2","v3","v4"] };
    }
    return base;
  }

  return {
    TYPE_LABEL: TYPE_LABEL, GRADE_LABEL: GRADE_LABEL, SUBJECT_LABEL: SUBJECT_LABEL,
    DIFF_LABEL: DIFF_LABEL, MODE_LABEL: MODE_LABEL, REV_LABEL: REV_LABEL, PAIR_COLORS: PAIR_COLORS,
    esc: esc, normalizeUnits: normalizeUnits, renderMath: renderMath, renderRichPrompt: renderRichPrompt,
    deserializeToRichHtml: deserializeToRichHtml, serializeRichEditor: serializeRichEditor,
    saveCaret: saveCaret, getSavedRange: getSavedRange, clearSavedRanges: clearSavedRanges, insertNodeAtCaret: insertNodeAtCaret, gradeName: gradeName, subjectName: subjectName, diffName: diffName,
    showLoader: showLoader, hideLoader: hideLoader, showToast: showToast,
    isSfxEnabled: isSfxEnabled, toggleSfx: toggleSfx, playSfx: playSfx, launchConfetti: launchConfetti,
    getApiUrl: getApiUrl, getStoredToken: getStoredToken, setStoredToken: setStoredToken,
    apiCall: apiCall, compressAndUploadImage: compressAndUploadImage, createBlankQuestion: createBlankQuestion
  };
})();

window.App = window.App || {};
