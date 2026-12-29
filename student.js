/**
 * ============================================================================
 * MODULE 2: PHÂN HỆ HỌC SINH — SVG DÂY NỐI, KÉO THẢ + CHẠM CHỌN HYBRID & HIỆU ỨNG
 * ============================================================================
 */
(function () {
  const U = window.AppUtils;

  Object.assign(window.App, {
    studentData: { courses: [], history: [] },
    quiz: null,
    matchPick: {}, // qid -> { side: 'left'|'right', id }
    groupPick: {}, // qid -> itemId

    async switchStudentTab(tab) {
      ["hub", "quiz", "history"].forEach(function (t) {
        document.getElementById("st-pane-" + t).classList.toggle("hidden", t !== tab);
        document.getElementById("st-tab-" + t).classList.toggle("active", t === tab);
      });
      if (tab === "hub") await this.loadStudentDashboard();
      if (tab === "history") await this.loadStudentHistory();
      if (tab === "quiz") requestAnimationFrame(function () { App.redrawAllMatchWires(); });
    },

    async loadStudentDashboard() {
      U.showLoader("Đang tải khóa học...");
      const res = await U.apiCall("student.getDashboard");
      U.hideLoader();
      if (!res.ok) return U.showToast(res.message, "error");
      this.studentData.courses = res.data.courses || [];
      document.getElementById("st-hist-cnt").textContent = res.data.historyCount || 0;
      this.renderStudentCourses();
    },

    renderStudentCourses() {
      const grid = document.getElementById("st-course-grid");
      if (!this.studentData.courses.length) {
        grid.innerHTML = '<div class="card">Hiện chưa có khóa học hoặc bài tập nào dành cho bạn.</div>';
        return;
      }
      grid.innerHTML = this.studentData.courses.map(function (c) {
        const badge = c.access_type === "CLASS_ONLY"
          ? '<span class="badge b-info">🏫 Lớp nội bộ</span>'
          : (c.enrolled
              ? '<span class="badge b-green">✔ Đã kích hoạt' + (c.enrolled_expires_at ? ' • Hạn ' + c.enrolled_expires_at : '') + '</span>'
              : '<span class="badge b-warn">🔒 Khóa trả phí • Chưa đăng ký</span>');
        return `
          <div class="card anim-enter" style="margin-bottom:0; display:flex; flex-direction:column; gap:10px;">
            <div>
              <div style="display:flex; gap:6px; flex-wrap:wrap; margin-bottom:6px;">${badge}</div>
              <h2 class="card-title" style="margin:0;">${U.esc(c.title)}</h2>
              <div class="brand-sub">${U.esc(c.owner_name || "")}${c.price_display ? " • " + U.esc(c.price_display) : ""}</div>
            </div>
            ${(c.topics || []).map(function (t) {
              return `
                <div>
                  <div style="font-family:var(--font-num); font-size:0.76rem; font-weight:800; color:var(--primary-dark); text-transform:uppercase;">📁 ${U.esc(t.title)}</div>
                  ${(t.attachedExams || []).map(function (ae) {
                    return `
                      <div class="exam-row ${ae.can_open ? '' : 'locked'}">
                        <div style="min-width:0;">
                          <div style="display:flex; gap:5px; flex-wrap:wrap; margin-bottom:3px;">
                            <span class="badge b-info" style="font-size:0.69rem;">${U.MODE_LABEL[ae.mode] || ae.mode}</span>
                            ${ae.is_trial ? '<span class="badge b-green" style="font-size:0.69rem;">Học thử</span>' : ''}
                          </div>
                          <div style="font-weight:800; font-size:0.93rem;">${ae.can_open ? '' : '🔒 '}${U.esc(ae.title)}</div>
                          <div class="brand-sub">${ae.question_count} câu • ${ae.duration_min ? ae.duration_min + ' phút' : 'Tự do thời gian'}</div>
                        </div>
                        ${ae.can_open
                          ? `<button class="btn ${ae.mode === 'EXAM' ? 'btn-accent' : 'btn-primary'} btn-sm" onclick="App.startExam('${U.esc(ae.ce_id)}','')">${ae.mode === 'EXAM' ? 'Vào thi' : 'Làm bài'}</button>`
                          : `<button class="btn btn-accent btn-sm" onclick="App.openBuyModal('${U.esc(c.title)}','${U.esc(c.price_display)}')">Mua khóa</button>`}
                      </div>`;
                  }).join("")}
                </div>`;
            }).join("")}
          </div>`;
      }).join("");
    },

    openBuyModal(title, price) {
      this.openModal(`
        <h3 style="margin:0 0 6px; font-weight:800;">🔒 Đăng ký mở khóa học</h3>
        <p style="margin-top:0;">Khóa học: <b>${U.esc(title)}</b></p>
        <div style="background:#f8fcf4; border:1.5px solid var(--line); border-radius:14px; padding:13px; font-family:var(--font-num); font-size:0.88rem;">
          <div><b>Học phí:</b> ${U.esc(price || "Liên hệ")}</div>
          <div style="margin-top:6px;"><b>Hướng dẫn đăng ký:</b> ${U.esc(this.pubConfig.contactBuy)}</div>
          <div style="margin-top:6px;"><b>Tài khoản của bạn:</b> <code>${U.esc(this.user.username)}</code></div>
        </div>
        <div style="display:flex; justify-content:flex-end; margin-top:16px;">
          <button class="btn btn-primary" onclick="App.closeModal()">Đã hiểu</button>
        </div>
      `, true);
    },

    async startExam(ceId, directExamId) {
      U.showLoader("Đang tải bài làm...");
      const res = await U.apiCall("student.startExam", { ce_id: ceId, exam_id: directExamId });
      U.hideLoader();
      if (!res.ok) return U.showToast(res.message || "Không mở được bài thi.", "error");

      clearInterval(this.quiz && this.quiz.timerInt);
      const ce = res.data.ce;
      const ex = res.data.exam;
      const draftKey = "WTH_DRAFT_" + this.user.user_id + "_" + ce.ce_id + "_" + ex.exam_id;
      let savedAnswers = {};
      try { savedAnswers = JSON.parse(localStorage.getItem(draftKey) || "{}"); } catch (e) {}

      this.quiz = {
        ce: ce, exam: ex, answers: savedAnswers, review: null, draftKey: draftKey,
        startTime: Date.now(), currentIdx: 0, displayMode: ce.display_mode || "ONE_BY_ONE",
        locked: false, remainSec: (ce.duration_min || 0) * 60, timerInt: null
      };
      this.matchPick = {}; this.groupPick = {};

      document.getElementById("qz-title").textContent = ex.title;
      document.getElementById("qz-mode").textContent = U.MODE_LABEL[ce.mode] || ce.mode;
      document.getElementById("qz-rev").textContent = U.REV_LABEL[ce.review_policy] || "";
      document.getElementById("qz-result-card").classList.add("hidden");
      document.getElementById("qz-submit-top").disabled = false;
      document.getElementById("qz-submit-side").disabled = false;
      document.getElementById("qz-mode-btn").textContent = this.quiz.displayMode === "ONE_BY_ONE" ? "Từng câu 1" : "Cuộn danh sách";
      const sfxBtn = document.getElementById("qz-sfx-btn");
      if (sfxBtn) sfxBtn.textContent = U.isSfxEnabled() ? "🔊 Âm thanh" : "🔇 Tắt tiếng";

      const timerEl = document.getElementById("qz-timer");
      if (this.quiz.remainSec > 0) {
        this.updateTimerUI();
        this.quiz.timerInt = setInterval(function () {
          if (!App.quiz || App.quiz.locked) return;
          App.quiz.remainSec--;
          App.updateTimerUI();
          if (App.quiz.remainSec <= 0) {
            clearInterval(App.quiz.timerInt);
            App.submitQuiz(true);
          }
        }, 1000);
      } else {
        timerEl.textContent = "∞ Tự do";
        timerEl.className = "pill pill-green";
      }

      this.switchStudentTab("quiz");
      this.renderQuizStage(true);
    },

    toggleSfx() { U.toggleSfx(); },

    updateTimerUI() {
      const s = Math.max(0, this.quiz.remainSec);
      const mm = String(Math.floor(s / 60)).padStart(2, "0");
      const ss = String(s % 60).padStart(2, "0");
      const el = document.getElementById("qz-timer");
      el.textContent = "⏱ " + mm + ":" + ss;
      el.className = "pill " + (s <= 60 ? "pill-danger" : "pill-warn");
    },

    saveQuizDraft() {
      if (this.quiz && !this.quiz.locked) {
        try { localStorage.setItem(this.quiz.draftKey, JSON.stringify(this.quiz.answers)); } catch (e) {}
      }
    },
    toggleQuizDisplay() {
      if (!this.quiz) return;
      this.quiz.displayMode = this.quiz.displayMode === "ONE_BY_ONE" ? "SCROLL_LIST" : "ONE_BY_ONE";
      document.getElementById("qz-mode-btn").textContent = this.quiz.displayMode === "ONE_BY_ONE" ? "Từng câu 1" : "Cuộn danh sách";
      this.renderQuizStage(true);
    },
    stepQuiz(delta) {
      if (!this.quiz) return;
      const next = Math.max(0, Math.min(this.quiz.exam.questions.length - 1, this.quiz.currentIdx + delta));
      if (next !== this.quiz.currentIdx) {
        this.quiz.currentIdx = next;
        U.playSfx("pop");
        this.renderQuizStage(true);
      }
    },
    jumpQuiz(i) {
      if (!this.quiz) return;
      this.quiz.currentIdx = i;
      U.playSfx("pop");
      if (this.quiz.displayMode === "SCROLL_LIST") {
        const el = document.getElementById("qz-card-" + i);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
        this.renderQuizNav();
      } else {
        this.renderQuizStage(true);
      }
    },
    exitQuizToHub() {
      if ((this.user.role === "TEACHER" || this.user.role === "ADMIN") && this.quiz && this.quiz.ce.ce_id === "PREVIEW") {
        return this.enterRoleScreen("TEACHER");
      }
      this.switchStudentTab("hub");
    },

    isQDone(q) {
      const a = this.quiz.answers[q.question_id];
      if (!a) return false;
      if (q.type === "mcq" || q.type === "tf") return Boolean(a);
      if (q.type === "fill" || q.type === "word_bank") return Object.values(a).some(function (v) { return String(v || "").trim() !== ""; });
      if (q.type === "match") return Object.keys(a).length === (q.payload.left || []).length;
      if (q.type === "order" || q.type === "order_grid") return Array.isArray(a) && a.length === (q.payload.items || []).length;
      if (q.type === "group") return Object.keys(a).length === (q.payload.items || []).length;
      if (q.type === "pair_grid") return a.pairs && a.pairs.length * 2 === (q.payload.items || []).length;
      return false;
    },

    renderQuizCard(q, idx, animate) {
      const a = this.quiz.answers[q.question_id];
      const g = this.quiz.review ? this.quiz.review[q.question_id] : null;
      const revPol = this.quiz.ce.review_policy;
      const showFlag = Boolean(g) && (revPol === "IMMEDIATE_FULL" || revPol === "SCORE_AND_WRONG_ONLY");
      const cls = (showFlag ? (g.ok ? "graded-ok" : "graded-no") : "") + (animate ? " anim-enter" : "");
      const dis = this.quiz.locked ? 'style="pointer-events:none; opacity:.92;"' : "";
      let body = "";

      if (q.type === "mcq" || q.type === "tf") {
        const hasImg = (q.payload.options || []).some(function (o) { return o.img; });
        body = `<div class="mcq-grid ${hasImg ? '' : 'text-only'}" ${dis}>
          ${(q.payload.options || []).map(function (o) {
            return `<div class="mcq-opt ${a === o.id ? 'selected anim-pop' : ''}" onclick="App.ansMcq('${q.question_id}','${o.id}')">
              <span class="opt-id">${U.esc(o.id)}</span>
              ${o.img ? `<div class="mcq-opt-media"><img src="${U.esc(o.img)}" alt="" loading="lazy" /></div>` : ''}
              ${o.text ? `<div class="opt-text">${U.renderMath(o.text)}</div>` : ''}
            </div>`;
          }).join("")}
        </div>`;
      } else if (q.type === "fill") {
        const obj = a || {};
        // KHÔNG có chữ "Ô 1", "Ô 2" — ô nhập trống hoàn toàn sạch đẹp!
        const htmlP = U.renderMath(q.prompt.text).replace(/\{\{(\d+)\}\}/g, function (_, k) {
          return `<input class="inline-input" type="text" ${App.quiz.locked ? 'disabled' : ''} value="${U.esc(obj[k] || '')}" aria-label="Chỗ trống" oninput="App.ansFill('${q.question_id}','${k}',this.value)" />`;
        });
        body = `<div style="font-size:1.1rem; font-weight:700; line-height:2.5; background:#fbfdf8; padding:16px 18px; border-radius:16px; border:1.5px solid var(--line);">${htmlP}</div>`;
      } else if (q.type === "word_bank") {
        const obj = a || {};
        const used = Object.values(obj);
        // Ô thả sạch KHÔNG chữ "Ô 1", hỗ trợ cả KÉO THẢ vào ô đích lẫn NHÁY CHỌN!
        const htmlP = U.renderMath(q.prompt.text).replace(/\{\{(\d+)\}\}/g, function (_, k) {
          const val = obj[k];
          return `<span class="wb-slot ${val ? 'filled anim-pop' : ''}" data-drop-wb="${q.question_id}" data-blank-key="${k}" onclick="App.clearWb('${q.question_id}','${k}')" title="${val ? 'Chạm để rút từ ra' : 'Kéo thả hoặc chạm chọn từ'}">${val ? U.esc(val) + ' ✕' : '&nbsp;'}</span>`;
        });
        body = `<div ${dis}>
          <div style="font-size:1.1rem; font-weight:700; line-height:2.5; background:#fbfdf8; padding:16px 18px; border-radius:16px; border:1.5px solid var(--line);">${htmlP}</div>
          <div class="brand-sub" style="margin-top:8px;">Kéo thả từ vào ô trống hoặc chạm nhanh vào từ để điền:</div>
          <div class="chip-pool">${(q.payload.bank || []).map(function (w) {
            return `<span class="chip ${used.includes(w) ? 'used' : ''}" data-drag-kind="word_bank" data-qid="${q.question_id}" data-val="${U.esc(w)}" onpointerdown="App.startHybridChipPointer(event, this)">${U.esc(w)}</span>`;
          }).join("")}</div>
        </div>`;
      } else if (q.type === "match") {
        const obj = a || {};
        const pick = this.matchPick[q.question_id];
        const lIds = (q.payload.left || []).map(function (x) { return x.id; });
        const r2l = {}; Object.entries(obj).forEach(function (kv) { r2l[kv[1]] = kv[0]; });
        body = `<div ${dis}>
          <div class="brand-sub">Kéo thả để nối dây giữa hai cột hoặc nháy chọn lần lượt 2 ô tương ứng:</div>
          <div class="match-stage" id="match-stage-${q.question_id}" data-match-qid="${q.question_id}">
            <svg class="match-wire-svg" id="match-svg-${q.question_id}"></svg>
            <div class="match-col match-col-left">
              ${(q.payload.left || []).map(function (l, i) {
                const col = U.PAIR_COLORS[i % U.PAIR_COLORS.length];
                const paired = Boolean(obj[l.id]);
                const isPicking = pick && pick.side === "left" && pick.id === l.id;
                return `<div class="match-card ${isPicking ? 'picking' : ''}" data-match-card="${q.question_id}" data-side="left" data-id="${l.id}"
                    style="${paired ? 'border-color:' + col + ';background:' + col + '14;' : ''}"
                    onpointerdown="App.startMatchPointer(event, '${q.question_id}', 'left', '${l.id}')">
                  ${paired ? `<button type="button" class="match-unlink-btn" title="Gỡ dây nối" onpointerdown="event.stopPropagation();" onclick="event.stopPropagation(); App.unlinkMatch('${q.question_id}','${l.id}')">✕</button>` : ''}
                  ${l.img ? `<div class="match-img-frame"><img src="${U.esc(l.img)}" alt="" /></div>` : ''}
                  ${l.text ? `<span>${U.renderMath(l.text)}</span>` : ''}
                  <span class="match-dot" style="${paired ? 'border-color:' + col + ';background:' + col + ';' : ''}"></span>
                </div>`;
              }).join("")}
            </div>
            <div></div>
            <div class="match-col match-col-right">
              ${(q.payload.right || []).map(function (r) {
                const li = r2l[r.id] ? lIds.indexOf(r2l[r.id]) : -1;
                const col = li >= 0 ? U.PAIR_COLORS[li % U.PAIR_COLORS.length] : "";
                const isPicking = pick && pick.side === "right" && pick.id === r.id;
                return `<div class="match-card ${isPicking ? 'picking' : ''}" data-match-card="${q.question_id}" data-side="right" data-id="${r.id}"
                    style="${li >= 0 ? 'border-color:' + col + ';background:' + col + '14;' : ''}"
                    onpointerdown="App.startMatchPointer(event, '${q.question_id}', 'right', '${r.id}')">
                  <span class="match-dot" style="${li >= 0 ? 'border-color:' + col + ';background:' + col + ';' : ''}"></span>
                  ${r.img ? `<div class="match-img-frame"><img src="${U.esc(r.img)}" alt="" /></div>` : ''}
                  ${r.text ? `<span>${U.renderMath(r.text)}</span>` : ''}
                </div>`;
              }).join("")}
            </div>
          </div>
        </div>`;
      } else if (q.type === "order") {
        const seq = Array.isArray(a) ? a : [];
        const byId = {}; (q.payload.items || []).forEach(function (it) { byId[it.id] = it; });
        body = `<div ${dis}>
          <div class="brand-sub" style="margin-bottom:6px;">Kéo thẻ từ vào khung xanh hoặc chạm lần lượt từng thẻ để xếp thành câu:</div>
          <div class="order-box" data-drop-order="${q.question_id}">
            ${seq.length ? seq.map(function (id) {
              return `<span class="chip anim-pop" style="border-color:var(--primary);" onclick="App.remOrder('${q.question_id}','${id}')">${U.esc(byId[id] ? byId[id].text : '')} ✕</span>`;
            }).join("") : '<span class="brand-sub">Kéo hoặc chạm thẻ từ để xếp câu tại đây...</span>'}
          </div>
          <div class="chip-pool">${(q.payload.items || []).map(function (it) {
            return `<span class="chip ${seq.includes(it.id) ? 'used' : ''}" data-drag-kind="order" data-qid="${q.question_id}" data-val="${it.id}" onpointerdown="App.startHybridChipPointer(event, this)">${U.esc(it.text)}</span>`;
          }).join("")}</div>
        </div>`;
      } else if (q.type === "group") {
        const obj = a || {};
        const pk = this.groupPick[q.question_id];
        const pool = (q.payload.items || []).filter(function (it) { return !obj[it.id]; });
        body = `<div ${dis}>
          <div class="brand-sub">Kéo thả từng thẻ vào giỏ tương ứng, hoặc chạm chọn thẻ rồi chạm vào giỏ:</div>
          <div class="chip-pool" data-drop-group-pool="${q.question_id}">
            ${pool.length ? pool.map(function (it) {
              return `<span class="chip ${pk === it.id ? 'picked' : ''}" data-drag-kind="group" data-qid="${q.question_id}" data-val="${it.id}" onpointerdown="App.startHybridChipPointer(event, this)">${U.esc(it.text)}</span>`;
            }).join("") : '<span class="brand-sub">✔ Đã phân loại hết các thẻ!</span>'}
          </div>
          <div class="buckets">${(q.payload.groups || []).map(function (gr) {
            const placed = (q.payload.items || []).filter(function (it) { return obj[it.id] === gr.id; });
            return `<div class="bucket ${pk ? 'ready' : ''}" data-drop-group="${q.question_id}" data-gid="${gr.id}" onclick="App.dropGrp('${q.question_id}','${gr.id}')">
              <div class="bucket-head">${U.esc(gr.title)}</div>
              <div style="display:flex; flex-wrap:wrap; gap:6px;">${placed.map(function (it) {
                return `<span class="chip anim-pop" data-drag-kind="group" data-qid="${q.question_id}" data-val="${it.id}" data-from-bucket="1" onpointerdown="App.startHybridChipPointer(event, this)">${U.esc(it.text)} ✕</span>`;
              }).join("")}</div>
            </div>`;
          }).join("")}</div>
        </div>`;
      } else if (q.type === "pair_grid") {
        const st = a || { first: null, pairs: [] };
        const flat = st.pairs.flat();
        body = `<div ${dis}>
          <div class="vio-grid">${(q.payload.items || []).map(function (it) {
            const isM = flat.includes(it.id);
            const isS = st.first === it.id;
            return `<div class="vio-tile ${isM ? 'matched' : ''} ${isS ? 'selected' : ''}" onclick="App.tapPairGrid('${q.question_id}','${it.id}')">${U.renderMath(it.text)}</div>`;
          }).join("")}</div>
          <div style="margin-top:8px; display:flex; justify-content:space-between; align-items:center;">
            <span class="brand-sub">Đã ghép: <b>${st.pairs.length} / ${Math.floor((q.payload.items || []).length / 2)} cặp</b></span>
            <button class="btn btn-ghost btn-sm" onclick="App.resetPairGrid('${q.question_id}')">↺ Ghép lại</button>
          </div>
        </div>`;
      } else if (q.type === "order_grid") {
        const seq = Array.isArray(a) ? a : [];
        body = `<div class="vio-grid cols-2" ${dis}>${(q.payload.items || []).map(function (it) {
          const pos = seq.indexOf(it.id);
          return `<div class="vio-tile ${pos >= 0 ? 'ordered anim-pop' : ''}" onclick="App.tapOrderGrid('${q.question_id}','${it.id}')">
            ${pos >= 0 ? `<span class="order-badge">${pos + 1}</span>` : ''}
            ${U.renderMath(it.text)}
          </div>`;
        }).join("")}</div>`;
      }

      const audioHtml = q.prompt.audio ? `<div class="audio-bar"><audio controls src="${U.esc(q.prompt.audio)}"></audio></div>` : "";
      return `
        <div class="q-stage ${cls}" id="qz-card-${idx}">
          <div class="q-kicker">
            <span>Câu ${q.orderNo} / ${this.quiz.exam.questions.length} • ${U.TYPE_LABEL[q.type] || q.type}</span>
            <div>
              <span class="badge b-green">${q.points} điểm</span>
              ${showFlag ? `<span class="badge ${g.ok ? 'b-green' : 'b-danger'}" style="margin-left:4px;">${g.ok ? '✔ ĐÚNG (+' + g.pts + 'đ)' : '✘ CHƯA ĐÚNG'}</span>` : ''}
            </div>
          </div>
          ${audioHtml}
          ${q.type !== "fill" && q.type !== "word_bank" ? `<div class="q-prompt">${U.renderMath(q.prompt.text)}</div>` : ''}
          ${q.prompt.img ? `<div class="prompt-media-frame"><img src="${U.esc(q.prompt.img)}" alt="" loading="lazy" /></div>` : ''}
          ${body}
          ${g && revPol === "IMMEDIATE_FULL" && g.explain ? `<div class="explain-box"><b>Lời giải:</b> ${U.renderMath(g.explain)}</div>` : ''}
        </div>`;
    },

    renderQuizStage(animate) {
      if (!this.quiz) return;
      const isOne = this.quiz.displayMode === "ONE_BY_ONE";
      document.getElementById("qz-step-bar").style.display = isOne ? "flex" : "none";
      const stage = document.getElementById("qz-stage");
      stage.innerHTML = isOne
        ? this.renderQuizCard(this.quiz.exam.questions[this.quiz.currentIdx], this.quiz.currentIdx, animate)
        : this.quiz.exam.questions.map(function (q, i) { return App.renderQuizCard(q, i, false); }).join("");
      this.renderQuizNav();
      requestAnimationFrame(function () { App.redrawAllMatchWires(); });
    },

    renderQuizNav() {
      const qs = this.quiz.exam.questions;
      const done = qs.filter(function (q) { return App.isQDone(q); }).length;
      document.getElementById("qz-done-badge").textContent = done + "/" + qs.length;
      const pct = qs.length ? Math.round((done / qs.length) * 100) : 0;
      const fill = document.getElementById("qz-progress-fill");
      if (fill) fill.style.width = pct + "%";

      document.getElementById("qz-nav-grid").innerHTML = qs.map(function (q, i) {
        const cls = (App.quiz.displayMode === "ONE_BY_ONE" && i === App.quiz.currentIdx) ? "current" : (App.isQDone(q) ? "done" : "");
        return `<button class="nav-num ${cls}" onclick="App.jumpQuiz(${i})">${q.orderNo}</button>`;
      }).join("");
    },

    // ========================================================================
    // ENGINE VẼ SỢI DÂY NỐI SVG + KÉO THẢ & NHÁY CHỌN CHO CÂU NỐI 2 CỘT
    // ========================================================================
    makeBezierPath(x1, y1, x2, y2) {
      const dx = Math.max(40, Math.abs(x2 - x1) * 0.48);
      return "M " + x1 + " " + y1 + " C " + (x1 + (x2 >= x1 ? dx : -dx)) + " " + y1 + ", " + (x2 - (x2 >= x1 ? dx : -dx)) + " " + y2 + ", " + x2 + " " + y2;
    },

    redrawMatchWiresFor(qid, liveLine) {
      const stage = document.getElementById("match-stage-" + qid);
      const svg = document.getElementById("match-svg-" + qid);
      if (!stage || !svg || !this.quiz) return;
      const q = this.quiz.exam.questions.find(function (x) { return x.question_id === qid; });
      if (!q) return;

      const sRect = stage.getBoundingClientRect();
      if (!sRect.width) return;
      const ans = this.quiz.answers[qid] || {};
      const leftIds = (q.payload.left || []).map(function (x) { return x.id; });
      let html = "";

      Object.entries(ans).forEach(function (kv) {
        const lid = kv[0], rid = kv[1];
        const lEl = stage.querySelector('[data-side="left"][data-id="' + lid + '"] .match-dot');
        const rEl = stage.querySelector('[data-side="right"][data-id="' + rid + '"] .match-dot');
        if (!lEl || !rEl) return;
        const lr = lEl.getBoundingClientRect(), rr = rEl.getBoundingClientRect();
        const x1 = lr.left + lr.width / 2 - sRect.left;
        const y1 = lr.top + lr.height / 2 - sRect.top;
        const x2 = rr.left + rr.width / 2 - sRect.left;
        const y2 = rr.top + rr.height / 2 - sRect.top;
        const col = U.PAIR_COLORS[Math.max(0, leftIds.indexOf(lid)) % U.PAIR_COLORS.length];
        html += '<path class="match-wire-path" d="' + App.makeBezierPath(x1, y1, x2, y2) + '" stroke="' + col + '"></path>';
      });

      if (liveLine) {
        html += '<path class="match-wire-live" d="' + App.makeBezierPath(liveLine.x1, liveLine.y1, liveLine.x2, liveLine.y2) + '"></path>';
      }
      svg.innerHTML = html;
    },

    redrawAllMatchWires() {
      document.querySelectorAll("[data-match-qid]").forEach(function (el) {
        App.redrawMatchWiresFor(el.getAttribute("data-match-qid"));
      });
    },

    connectMatchPair(qid, lid, rid) {
      if (!this.quiz.answers[qid]) this.quiz.answers[qid] = {};
      Object.keys(this.quiz.answers[qid]).forEach(function (k) {
        if (App.quiz.answers[qid][k] === rid) delete App.quiz.answers[qid][k];
      });
      this.quiz.answers[qid][lid] = rid;
      this.matchPick[qid] = null;
      U.playSfx("connect");
      this.saveQuizDraft();
      this.renderQuizStage(false);
    },

    unlinkMatch(qid, lid) {
      if (this.quiz.answers[qid]) delete this.quiz.answers[qid][lid];
      U.playSfx("pop");
      this.saveQuizDraft();
      this.renderQuizStage(false);
    },

    startMatchPointer(e, qid, side, id) {
      if (this.quiz && this.quiz.locked) return;
      if (e.button && e.button !== 0) return;
      e.preventDefault();

      const stage = document.getElementById("match-stage-" + qid);
      const srcCard = e.currentTarget;
      const dot = srcCard.querySelector(".match-dot");
      const startX = e.clientX, startY = e.clientY;
      let isDragging = false;
      let hoveredTarget = null;
      const oppSide = side === "left" ? "right" : "left";

      function clearHover() {
        if (hoveredTarget) { hoveredTarget.classList.remove("drop-hover"); hoveredTarget = null; }
      }
      function onMove(ev) {
        const dist = Math.hypot(ev.clientX - startX, ev.clientY - startY);
        if (!isDragging && dist > 8) isDragging = true;
        if (!isDragging || !stage || !dot) return;

        const sRect = stage.getBoundingClientRect();
        const dRect = dot.getBoundingClientRect();
        App.redrawMatchWiresFor(qid, {
          x1: dRect.left + dRect.width / 2 - sRect.left,
          y1: dRect.top + dRect.height / 2 - sRect.top,
          x2: ev.clientX - sRect.left,
          y2: ev.clientY - sRect.top
        });

        clearHover();
        const els = document.elementsFromPoint(ev.clientX, ev.clientY);
        const hit = els.find(function (el) {
          return el.classList && el.classList.contains("match-card") &&
            el.getAttribute("data-match-card") === qid && el.getAttribute("data-side") === oppSide;
        });
        if (hit) { hoveredTarget = hit; hit.classList.add("drop-hover"); }
      }

      function onUp() {
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerup", onUp);
        window.removeEventListener("pointercancel", onUp);

        if (isDragging) {
          const hit = hoveredTarget;
          clearHover();
          if (hit) {
            const targetId = hit.getAttribute("data-id");
            if (side === "left") App.connectMatchPair(qid, id, targetId);
            else App.connectMatchPair(qid, targetId, id);
          } else {
            App.redrawMatchWiresFor(qid);
          }
          return;
        }

        // Nháy nhanh (< 8px) -> Chế độ bấm chọn 2 ô nối dây
        const cur = App.matchPick[qid];
        if (!cur) {
          App.matchPick[qid] = { side: side, id: id };
          U.playSfx("pop");
          App.renderQuizStage(false);
        } else if (cur.side === side && cur.id === id) {
          App.matchPick[qid] = null;
          App.renderQuizStage(false);
        } else if (cur.side === side) {
          App.matchPick[qid] = { side: side, id: id };
          U.playSfx("pop");
          App.renderQuizStage(false);
        } else {
          if (side === "left") App.connectMatchPair(qid, id, cur.id);
          else App.connectMatchPair(qid, cur.id, id);
        }
      }

      window.addEventListener("pointermove", onMove);
      window.addEventListener("pointerup", onUp);
      window.addEventListener("pointercancel", onUp);
    },

    // ========================================================================
    // ENGINE HYBRID KÉO THẢ + NHÁY CHỌN CHO: PHÂN LOẠI, CHỌN TỪ, SẮP XẾP CÂU
    // ========================================================================
    startHybridChipPointer(e, chipEl) {
      if (this.quiz && this.quiz.locked) return;
      if (e.button && e.button !== 0) return;
      e.preventDefault();
      e.stopPropagation();

      const kind = chipEl.getAttribute("data-drag-kind");
      const qid = chipEl.getAttribute("data-qid");
      const val = chipEl.getAttribute("data-val");
      const fromBucket = chipEl.getAttribute("data-from-bucket") === "1";
      const labelText = chipEl.textContent.replace(/\s*✕\s*$/, "").trim();

      const startX = e.clientX, startY = e.clientY;
      let isDragging = false;
      let ghost = null;
      let hoveredEl = null;

      function clearDropHover() {
        if (hoveredEl) { hoveredEl.classList.remove("drop-hover"); hoveredEl = null; }
      }
      function findDropTarget(x, y) {
        const els = document.elementsFromPoint(x, y);
        if (kind === "group") {
          return els.find(function (el) {
            return el.getAttribute && (el.getAttribute("data-drop-group") === qid || el.getAttribute("data-drop-group-pool") === qid);
          });
        }
        if (kind === "word_bank") {
          return els.find(function (el) { return el.getAttribute && el.getAttribute("data-drop-wb") === qid; });
        }
        if (kind === "order") {
          return els.find(function (el) { return el.getAttribute && el.getAttribute("data-drop-order") === qid; });
        }
        return null;
      }

      function onMove(ev) {
        const dist = Math.hypot(ev.clientX - startX, ev.clientY - startY);
        if (!isDragging && dist > 8) {
          isDragging = true;
          chipEl.classList.add("dragging-src");
          ghost = document.createElement("div");
          ghost.className = "drag-ghost";
          ghost.textContent = labelText;
          document.body.appendChild(ghost);
        }
        if (!isDragging || !ghost) return;
        ghost.style.left = ev.clientX + "px";
        ghost.style.top = ev.clientY + "px";

        clearDropHover();
        const tgt = findDropTarget(ev.clientX, ev.clientY);
        if (tgt) { hoveredEl = tgt; tgt.classList.add("drop-hover"); }
      }

      function onUp() {
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerup", onUp);
        window.removeEventListener("pointercancel", onUp);
        chipEl.classList.remove("dragging-src");
        if (ghost) { ghost.remove(); ghost = null; }

        if (isDragging) {
          const tgt = hoveredEl;
          clearDropHover();
          if (!tgt) return;

          if (kind === "group") {
            if (tgt.getAttribute("data-drop-group") === qid) {
              const gid = tgt.getAttribute("data-gid");
              if (!App.quiz.answers[qid]) App.quiz.answers[qid] = {};
              App.quiz.answers[qid][val] = gid;
              App.groupPick[qid] = null;
              U.playSfx("connect");
              App.saveQuizDraft(); App.renderQuizStage(false);
            } else if (tgt.getAttribute("data-drop-group-pool") === qid) {
              if (App.quiz.answers[qid]) delete App.quiz.answers[qid][val];
              U.playSfx("pop");
              App.saveQuizDraft(); App.renderQuizStage(false);
            }
          } else if (kind === "word_bank") {
            const bKey = tgt.getAttribute("data-blank-key");
            if (!App.quiz.answers[qid]) App.quiz.answers[qid] = {};
            App.quiz.answers[qid][bKey] = val;
            U.playSfx("connect");
            App.saveQuizDraft(); App.renderQuizStage(false);
          } else if (kind === "order") {
            App.addOrder(qid, val);
          }
          return;
        }

        // Không kéo (nháy nhanh < 8px) -> Chế độ chạm/nháy chọn như cũ!
        if (kind === "group") {
          if (fromBucket) App.remGrp(qid, val);
          else App.tapGrpItem(qid, val);
        } else if (kind === "word_bank") {
          App.pickWb(qid, val);
        } else if (kind === "order") {
          App.addOrder(qid, val);
        }
      }

      window.addEventListener("pointermove", onMove);
      window.addEventListener("pointerup", onUp);
      window.addEventListener("pointercancel", onUp);
    },

    // Handlers nháy chọn chuẩn
    ansMcq(qid, oid) { this.quiz.answers[qid] = oid; U.playSfx("pop"); this.saveQuizDraft(); this.renderQuizStage(false); },
    ansFill(qid, k, v) { if (!this.quiz.answers[qid]) this.quiz.answers[qid] = {}; this.quiz.answers[qid][k] = v; this.saveQuizDraft(); this.renderQuizNav(); },
    pickWb(qid, w) {
      const q = this.quiz.exam.questions.find(function (x) { return x.question_id === qid; });
      const ks = [...q.prompt.text.matchAll(/\{\{(\d+)\}\}/g)].map(function (m) { return m[1]; });
      if (!this.quiz.answers[qid]) this.quiz.answers[qid] = {};
      const next = ks.find(function (k) { return !App.quiz.answers[qid][k]; });
      if (!next) return U.showToast("Các chỗ trống đã điền hết. Chạm vào ô đã điền để rút ra.");
      this.quiz.answers[qid][next] = w; U.playSfx("connect"); this.saveQuizDraft(); this.renderQuizStage(false);
    },
    clearWb(qid, k) { if (this.quiz.answers[qid] && this.quiz.answers[qid][k]) { delete this.quiz.answers[qid][k]; U.playSfx("pop"); this.saveQuizDraft(); this.renderQuizStage(false); } },
    addOrder(qid, id) { if (!Array.isArray(this.quiz.answers[qid])) this.quiz.answers[qid] = []; if (!this.quiz.answers[qid].includes(id)) { this.quiz.answers[qid].push(id); U.playSfx("connect"); } this.saveQuizDraft(); this.renderQuizStage(false); },
    remOrder(qid, id) { this.quiz.answers[qid] = (this.quiz.answers[qid] || []).filter(function (x) { return x !== id; }); U.playSfx("pop"); this.saveQuizDraft(); this.renderQuizStage(false); },
    tapGrpItem(qid, id) { this.groupPick[qid] = this.groupPick[qid] === id ? null : id; U.playSfx("pop"); this.renderQuizStage(false); },
    dropGrp(qid, gid) { const id = this.groupPick[qid]; if (!id) return; if (!this.quiz.answers[qid]) this.quiz.answers[qid] = {}; this.quiz.answers[qid][id] = gid; this.groupPick[qid] = null; U.playSfx("connect"); this.saveQuizDraft(); this.renderQuizStage(false); },
    remGrp(qid, id) { if (this.quiz.answers[qid]) delete this.quiz.answers[qid][id]; U.playSfx("pop"); this.saveQuizDraft(); this.renderQuizStage(false); },
    tapPairGrid(qid, id) {
      if (!this.quiz.answers[qid]) this.quiz.answers[qid] = { first: null, pairs: [] };
      const st = this.quiz.answers[qid]; if (st.pairs.flat().includes(id)) return;
      if (!st.first) { st.first = id; U.playSfx("pop"); this.renderQuizStage(false); return; }
      if (st.first === id) { st.first = null; this.renderQuizStage(false); return; }
      st.pairs.push([st.first, id]); st.first = null; U.playSfx("connect"); this.saveQuizDraft(); this.renderQuizStage(false);
    },
    resetPairGrid(qid) { this.quiz.answers[qid] = { first: null, pairs: [] }; U.playSfx("pop"); this.saveQuizDraft(); this.renderQuizStage(false); },
    tapOrderGrid(qid, id) {
      if (!Array.isArray(this.quiz.answers[qid])) this.quiz.answers[qid] = [];
      const arr = this.quiz.answers[qid]; const i = arr.indexOf(id);
      if (i >= 0) arr.splice(i, 1); else arr.push(id);
      U.playSfx("pop"); this.saveQuizDraft(); this.renderQuizStage(false);
    },

    async submitQuiz(isAutoTimeout) {
      if (!this.quiz || this.quiz.locked) return;
      if (!isAutoTimeout && !confirm("Bạn chắc chắn muốn nộp bài ngay bây giờ?")) return;

      this.quiz.locked = true;
      clearInterval(this.quiz.timerInt);
      document.getElementById("qz-submit-top").disabled = true;
      document.getElementById("qz-submit-side").disabled = true;

      if (isAutoTimeout) {
        const jitter = Math.floor(Math.random() * ((window.APP_CONFIG && window.APP_CONFIG.MAX_SUBMIT_JITTER_MS) || 5000));
        U.showLoader("Hết giờ! Đang nộp bài của bạn...");
        await new Promise(function (r) { setTimeout(r, jitter); });
      } else {
        U.showLoader("Đang chấm điểm & lưu kết quả...");
      }

      const durSec = Math.max(1, Math.round((Date.now() - this.quiz.startTime) / 1000));
      const res = await U.apiCall("student.submitExam", {
        ce_id: this.quiz.ce.ce_id, exam_id: this.quiz.exam.exam_id, answers: this.quiz.answers, duration_sec: durSec
      }, { retries: (window.APP_CONFIG && window.APP_CONFIG.MAX_RETRY_SUBMIT) || 4 });
      U.hideLoader();

      if (!res.ok) {
        this.quiz.locked = false;
        document.getElementById("qz-submit-top").disabled = false;
        document.getElementById("qz-submit-side").disabled = false;
        return U.showToast("Chưa nộp được bài: " + res.message + ". Vui lòng bấm Nộp lại!", "error");
      }

      localStorage.removeItem(this.quiz.draftKey);
      const d = res.data;
      this.quiz.review = d.review || {};
      const rCard = document.getElementById("qz-result-card");
      rCard.classList.remove("hidden");
      rCard.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
          <div>
            <h2 style="margin:0; color:var(--primary-dark);">🎉 Kết quả: ${d.score} / ${d.max_score} điểm (Đúng ${d.correct_count}/${d.total_questions} câu • ${d.duration_sec} giây)</h2>
            <div class="brand-sub">${U.REV_LABEL[d.review_policy] || ''}</div>
          </div>
          <button class="btn btn-ghost btn-sm" onclick="App.exitQuizToHub()">← Quay lại</button>
        </div>`;

      if (d.max_score > 0 && (d.score / d.max_score) >= 0.7) {
        U.playSfx("win");
        U.launchConfetti();
      } else {
        U.playSfx("connect");
      }

      this.renderQuizStage(false);
      window.scrollTo({ top: 0, behavior: "smooth" });
      U.showToast("Đã nộp bài & lưu điểm thành công!");
    },

    async loadStudentHistory() {
      U.showLoader("Đang tải lịch sử điểm...");
      const res = await U.apiCall("student.getHistory");
      U.hideLoader();
      if (!res.ok) return U.showToast(res.message, "error");
      const rows = res.data || [];
      document.getElementById("st-hist-cnt").textContent = rows.length;
      document.getElementById("st-history-table").innerHTML = rows.length ? `
        <table>
          <thead><tr><th>Tên bài làm</th><th>Điểm số</th><th>Số câu đúng</th><th>Thời gian</th><th>Nộp lúc</th></tr></thead>
          <tbody>${rows.map(function (r) {
            return `<tr><td><b>${U.esc(r.exam_title || r.exam_code)}</b></td><td><b style="color:var(--primary);">${r.score}/${r.max_score}</b></td><td>${U.esc(r.correct_count)}</td><td>${r.duration_sec} giây</td><td>${U.esc(r.submitted_at)}</td></tr>`;
          }).join("")}</tbody>
        </table>` : '<div style="padding:18px; text-align:center;" class="brand-sub">Bạn chưa hoàn thành bài làm nào.</div>';
    }
  });

  window.addEventListener("resize", function () {
    if (window.App && window.App.redrawAllMatchWires) window.App.redrawAllMatchWires();
  });
})();
