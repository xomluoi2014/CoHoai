/**
 * ============================================================================
 * MODULE 3: PHÂN HỆ GIÁO VIÊN & EXAM STUDIO WYSIWYG (KHÔNG HIỆN CODE TOÁN)
 * ============================================================================
 */
(function () {
  const U = window.AppUtils;

  Object.assign(window.App, {
    teacherData: { categories: [], classes: [], classMembers: [], questionBank: [], exams: [], courses: [], submissions: [] },
    bankSel: new Set(),
    activeExamId: "",
    activeCourseId: "",
    studio: null,
    pickState: { forStudio: false, selected: new Set() },
    _activeRichEl: null,
    _editingFracNode: null,
    _mathRange: null,
    _mathTab: 'ops',
    _mathBuilderTab: 'frac',
    _mathKeepOpen: false,

    // ========================================================================
    // XEM TRƯỚC CÂU HỎI Y NHƯ GÓC NHÌN HỌC SINH
    // ========================================================================
    previewQuestionAsStudent(q, headingTitle) {
      if (!q) return;
      const p = q.prompt || { text: "", img: "", audio: "" };
      const pl = q.payload || {};
      const ans = q.answer || {};
      let body = "";

      if (q.type === "mcq" || q.type === "tf") {
        const hasImg = (pl.options || []).some(function (o) { return o.img; });
        body = `<div class="mcq-grid ${hasImg ? '' : 'text-only'}">
          ${(pl.options || []).map(function (o) {
            const isCor = String(ans.correct) === String(o.id);
            return `<div class="mcq-opt ${isCor ? 'correct-preview' : ''}" style="cursor:default;">
              <span class="opt-id">${U.esc(o.id)}</span>
              ${isCor ? '<span class="badge b-green" style="position:absolute;top:8px;right:8px;">✔ Đúng</span>' : ''}
              ${o.img ? `<div class="mcq-opt-media"><img src="${U.esc(o.img)}" alt="" /></div>` : ''}
              ${o.text ? `<div class="opt-text">${U.renderMath(o.text)}</div>` : ''}
            </div>`;
          }).join("")}
        </div>`;
      } else if (q.type === "fill") {
        const htmlP = U.renderMath(p.text).replace(/\{\{(\d+)\}\}/g, function (_, k) {
          const vals = ans.blanks && ans.blanks[k] ? (Array.isArray(ans.blanks[k]) ? ans.blanks[k].join(" / ") : ans.blanks[k]) : "";
          return `<span class="wb-slot filled">${vals ? U.esc(vals) : '&nbsp;'}</span>`;
        });
        body = `<div style="font-size:1.08rem; font-weight:700; line-height:2.4; background:#fbfdf8; padding:14px; border-radius:14px; border:1.5px solid var(--line);">${htmlP}</div>`;
      } else if (q.type === "word_bank") {
        const htmlP = U.renderMath(p.text).replace(/\{\{(\d+)\}\}/g, function (_, k) {
          const v = (ans.blanks && ans.blanks[k]) || "";
          return `<span class="wb-slot filled">${v ? U.esc(v) : '&nbsp;'}</span>`;
        });
        body = `
          <div style="font-size:1.08rem; font-weight:700; line-height:2.4; background:#fbfdf8; padding:14px; border-radius:14px; border:1.5px solid var(--line);">${htmlP}</div>
          <div class="brand-sub" style="margin-top:8px;">Kho từ hiển thị cho học sinh:</div>
          <div class="chip-pool">${(pl.bank || []).map(function (w) { return `<span class="chip">${U.esc(w)}</span>`; }).join("")}</div>`;
      } else if (q.type === "match") {
        const rMap = {}; (pl.right || []).forEach(function (r) { rMap[r.id] = r; });
        body = `<div class="match-wrap">
          <div class="match-col">${(pl.left || []).map(function (l, i) {
            const col = U.PAIR_COLORS[i % U.PAIR_COLORS.length];
            return `<div class="match-card" style="border-color:${col}; background:${col}10; cursor:default;">
              <span class="pair-tag" style="background:${col};">Cặp ${i + 1}</span>
              ${l.img ? `<div class="match-img-frame"><img src="${U.esc(l.img)}" alt="" /></div>` : ''}
              ${l.text ? `<span>${U.renderMath(l.text)}</span>` : ''}
            </div>`;
          }).join("")}</div>
          <div class="match-col">${(pl.left || []).map(function (l, i) {
            const col = U.PAIR_COLORS[i % U.PAIR_COLORS.length];
            const r = rMap[ans.pairs && ans.pairs[l.id]] || { text: "", img: "" };
            return `<div class="match-card" style="border-color:${col}; background:${col}10; cursor:default;">
              <span class="pair-tag" style="background:${col};">Cặp ${i + 1}</span>
              ${r.img ? `<div class="match-img-frame"><img src="${U.esc(r.img)}" alt="" /></div>` : ''}
              ${r.text ? `<span>${U.renderMath(r.text)}</span>` : ''}
            </div>`;
          }).join("")}</div>
        </div>`;
      } else if (q.type === "order") {
        const byId = {}; (pl.items || []).forEach(function (it) { byId[it.id] = it; });
        const ordered = (ans.correct_ids || []).map(function (id) { return byId[id]; }).filter(Boolean);
        body = `<div class="brand-sub" style="margin-bottom:6px;">Thứ tự câu hoàn chỉnh chuẩn:</div>
          <div class="order-box">${ordered.map(function (it) { return `<span class="chip" style="border-color:var(--primary); cursor:default;">${U.esc(it.text)}</span>`; }).join("")}</div>`;
      } else if (q.type === "group") {
        body = `<div class="buckets">${(pl.groups || []).map(function (gr) {
          const placed = (pl.items || []).filter(function (it) { return ans.map && ans.map[it.id] === gr.id; });
          return `<div class="bucket" style="cursor:default;"><div class="bucket-head">${U.esc(gr.title)}</div>
            <div style="display:flex; flex-wrap:wrap; gap:6px;">${placed.map(function (it) { return `<span class="chip" style="cursor:default;">${U.esc(it.text)}</span>`; }).join("")}</div>
          </div>`;
        }).join("")}</div>`;
      } else if (q.type === "pair_grid") {
        const byId = {}; (pl.items || []).forEach(function (it) { byId[it.id] = it; });
        body = `<div class="vio-grid">${(ans.pairs || []).map(function (pair, i) {
          const col = U.PAIR_COLORS[i % U.PAIR_COLORS.length];
          return pair.map(function (id) {
            const it = byId[id] || { text: "" };
            return `<div class="vio-tile" style="border-color:${col}; background:${col}12; cursor:default;"><span class="pair-tag" style="background:${col};">Cặp ${i + 1}</span>${U.renderMath(it.text)}</div>`;
          }).join("");
        }).join("")}</div>`;
      } else if (q.type === "order_grid") {
        const byId = {}; (pl.items || []).forEach(function (it) { byId[it.id] = it; });
        body = `<div class="vio-grid cols-2">${(ans.correct_ids || []).map(function (id, i) {
          const it = byId[id] || { text: "" };
          return `<div class="vio-tile ordered" style="cursor:default;"><span class="order-badge">${i + 1}</span>${U.renderMath(it.text)}</div>`;
        }).join("")}</div>`;
      }

      document.getElementById("modal-preview-content").innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; margin-bottom:12px;">
          <div>
            <h3 style="margin:0; font-weight:800;">👁 ${U.esc(headingTitle || "Xem trước góc nhìn Học sinh")}</h3>
            <div class="brand-sub">${U.gradeName(q.grade_code)} • ${U.subjectName(q.subject_code)} • ${U.TYPE_LABEL[q.type] || q.type} • ${q.points || q.default_points || 10} điểm</div>
          </div>
          <button class="btn btn-ghost btn-sm" onclick="App.closePreviewModal()">Đóng</button>
        </div>
        <div class="q-stage" style="margin-bottom:0; box-shadow:none;">
          ${p.audio ? `<div class="audio-bar"><audio controls src="${U.esc(p.audio)}"></audio></div>` : ''}
          ${q.type !== "fill" && q.type !== "word_bank" ? `<div class="q-prompt">${U.renderMath(p.text || "(Chưa nhập nội dung đề bài)")}</div>` : ''}
          ${p.img ? `<div class="prompt-media-frame"><img src="${U.esc(p.img)}" alt="" /></div>` : ''}
          ${body}
          ${q.explain ? `<div class="explain-box"><b>Lời giải:</b> ${U.renderMath(q.explain)}</div>` : ''}
        </div>`;
      document.getElementById("modal-preview-root").classList.add("open");
    },
    previewQuestionById(qid) {
      const q = this.teacherData.questionBank.find(function (x) { return x.question_id === qid; });
      if (q) this.previewQuestionAsStudent(q, "Xem trước câu hỏi");
    },
    closePreviewModal() { document.getElementById("modal-preview-root").classList.remove("open"); },

    // ========================================================================
    // TẢI & QUẢN LÝ 3 KHO CỦA GIÁO VIÊN
    // ========================================================================
    async loadTeacherWorkspace() {
      U.showLoader("Đang tải dữ liệu chuyên môn...");
      const res = await U.apiCall("teacher.getWorkspace");
      U.hideLoader();
      if (!res.ok) return U.showToast(res.message, "error");
      this.teacherData = res.data;
      if (!this.activeExamId && this.teacherData.exams.length) this.activeExamId = this.teacherData.exams[0].exam_id;
      if (!this.activeCourseId && this.teacherData.courses.length) this.activeCourseId = this.teacherData.courses[0].course_id;
      this.updateTeacherCounts();
      this.populateTopicFilter("tbf-topic");
      this.renderTeacherExams();
      this.renderTeacherBank();
      this.renderTeacherCourses();
      this.renderTeacherClasses();
      this.renderTeacherScores();
    },

    updateTeacherCounts() {
      document.getElementById("tc-c-q").textContent = this.teacherData.questionBank.length;
      document.getElementById("tc-c-ex").textContent = this.teacherData.exams.length;
      document.getElementById("tc-c-crs").textContent = this.teacherData.courses.length;
      document.getElementById("tc-c-cls").textContent = this.teacherData.classes.length;
    },

    getAllTopicTags() {
      const set = new Set();
      this.teacherData.questionBank.forEach(function (q) { if (q.topic_tag) set.add(String(q.topic_tag).trim()); });
      return Array.from(set).sort();
    },
    populateTopicFilter(selectId) {
      const el = document.getElementById(selectId);
      if (!el) return;
      const cur = el.value;
      el.innerHTML = '<option value="">Tất cả Chủ đề</option>' + this.getAllTopicTags().map(function (t) {
        return `<option value="${U.esc(t)}" ${t === cur ? 'selected' : ''}>${U.esc(t)}</option>`;
      }).join("");
    },

    switchTeacherTab(tab) {
      ["exams", "bank", "courses", "classes", "scores"].forEach(function (t) {
        document.getElementById("tc-pane-" + t).classList.toggle("hidden", t !== tab);
        document.getElementById("tc-tab-" + t).classList.toggle("active", t === tab);
      });
      if (tab === "exams") this.renderTeacherExams();
      if (tab === "bank") { this.populateTopicFilter("tbf-topic"); this.renderTeacherBank(); }
      if (tab === "courses") this.renderTeacherCourses();
    },

    renderTeacherExams() {
      const kw = (document.getElementById("tex-kw").value || "").trim().toLowerCase();
      const gr = document.getElementById("tex-grade").value;
      const sub = document.getElementById("tex-sub").value;
      const list = this.teacherData.exams.filter(function (e) {
        if (gr && e.grade_code !== gr) return false;
        if (sub && e.subject_code !== sub) return false;
        if (kw && !e.title.toLowerCase().includes(kw)) return false;
        return true;
      });
      document.getElementById("tc-exam-list").innerHTML = list.map(function (e) {
        const pts = (e.items || []).reduce(function (s, it) { return s + Number(it.pts || 0); }, 0);
        return `<div class="rec-card ${e.exam_id === App.activeExamId ? 'selected' : ''}" onclick="App.activeExamId='${e.exam_id}'; App.renderTeacherExams();">
          <div class="rec-meta"><span class="badge b-green">${U.gradeName(e.grade_code)}</span><span class="badge b-info">${U.subjectName(e.subject_code)}</span></div>
          <div class="rec-title">${U.esc(e.title)}</div>
          <div class="rec-meta"><b>${(e.items || []).length} câu</b> • Tổng ${pts} điểm • ${e.duration_min} phút</div>
        </div>`;
      }).join("") || '<div class="brand-sub" style="padding:12px;">Chưa có đề thi phù hợp.</div>';
      this.renderTeacherExamDetail();
    },

    renderTeacherExamDetail() {
      const ex = this.teacherData.exams.find(function (e) { return e.exam_id === App.activeExamId; });
      const box = document.getElementById("tc-exam-detail");
      if (!ex) {
        box.innerHTML = `<div class="card" style="text-align:center; padding:36px;">
          <h3 class="card-title">Chưa chọn bộ đề nào</h3>
          <p class="brand-sub">Chọn một bộ đề ở cột bên trái hoặc tạo một bộ đề mới từ đầu.</p>
          <button class="btn btn-primary" onclick="App.openExamStudio(null)">✨ Soạn đề mới từ đầu</button>
        </div>`;
        return;
      }
      const pts = (ex.items || []).reduce(function (s, it) { return s + Number(it.pts || 0); }, 0);
      box.innerHTML = `
        <div class="card">
          <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:10px;">
            <div>
              <div style="display:flex; gap:6px; flex-wrap:wrap; margin-bottom:6px;">
                <span class="badge b-green">${U.gradeName(ex.grade_code)}</span>
                <span class="badge b-info">${U.subjectName(ex.subject_code)}</span>
                <span class="badge b-warn">${(ex.items || []).length} câu • Tổng ${pts} điểm • ${ex.duration_min} phút</span>
              </div>
              <h2 class="card-title" style="margin:0;">${U.esc(ex.title)}</h2>
            </div>
            <div style="display:flex; gap:8px; flex-wrap:wrap;">
              <button class="btn btn-blue-soft btn-sm" onclick="App.openExamStudio('${ex.exam_id}')">✏ Soạn / Sửa trực quan</button>
              <button class="btn btn-primary btn-sm" onclick="App.openPickBankModal(false)">📥 Nhặt câu từ Kho</button>
              <button class="btn btn-accent btn-sm" onclick="App.previewExam('${ex.exam_id}')">▶ Làm thử đề này</button>
            </div>
          </div>
        </div>
        <div class="card">
          <h3 class="card-title">Danh sách câu hỏi theo thứ tự (Câu 1 → Câu ${(ex.items || []).length})</h3>
          ${(ex.items || []).length ? ex.items.map(function (it, idx) {
            const q = App.teacherData.questionBank.find(function (x) { return x.question_id === it.qid; });
            if (!q) return "";
            const hasImg = Boolean(q.prompt && q.prompt.img) || JSON.stringify(q.payload || {}).includes('"img":"http');
            return `<div class="exam-q-row">
              <div class="q-order-num">Câu ${idx + 1}</div>
              <div style="flex:1 1 220px; min-width:0;">
                <div style="display:flex; gap:5px; flex-wrap:wrap; margin-bottom:4px;">
                  <span class="badge b-muted">${U.TYPE_LABEL[q.type] || q.type}</span>
                  <span class="badge b-warn">${U.diffName(q.difficulty)}</span>
                  ${q.topic_tag ? `<span class="badge b-info">${U.esc(q.topic_tag)}</span>` : ''}
                  ${hasImg ? '<span class="badge b-green">🖼 Hình ảnh</span>' : ''}
                </div>
                <div style="font-weight:700; font-size:0.92rem; line-height:1.75;">${U.renderRichPrompt((q.prompt && q.prompt.text) || "(Câu hỏi hình ảnh)")}</div>
              </div>
              <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                <button class="btn btn-blue-soft btn-sm" onclick="App.previewQuestionById('${q.question_id}')">👁 Xem</button>
                <input type="number" value="${it.pts}" min="1" style="width:62px; min-height:34px; padding:4px; text-align:center;" onchange="App.changeExamQPts(${idx}, this.value)" />
                <button class="btn btn-ghost btn-icon" ${idx === 0 ? 'disabled' : ''} onclick="App.moveExamQ(${idx}, -1)">↑</button>
                <button class="btn btn-ghost btn-icon" ${idx === ex.items.length - 1 ? 'disabled' : ''} onclick="App.moveExamQ(${idx}, 1)">↓</button>
                <button class="btn btn-danger-soft btn-sm" onclick="App.removeExamQ(${idx})">Gỡ</button>
              </div>
            </div>`;
          }).join("") : '<div class="brand-sub">Chưa có câu hỏi nào.</div>'}
        </div>`;
    },

    async saveCurrentExamItems(items, msg) {
      U.showLoader("Đang cập nhật đề thi...");
      const res = await U.apiCall("teacher.updateExamQuestions", { exam_id: this.activeExamId, items: items });
      U.hideLoader();
      if (!res.ok) return U.showToast(res.message, "error");
      await this.loadTeacherWorkspace(); U.showToast(msg);
    },
    moveExamQ(idx, delta) {
      const ex = this.teacherData.exams.find(function (e) { return e.exam_id === App.activeExamId; });
      const items = ex.items.slice(); const t = idx + delta; if (t < 0 || t >= items.length) return;
      [items[idx], items[t]] = [items[t], items[idx]];
      this.saveCurrentExamItems(items, "Đã đổi vị trí Câu " + (idx + 1) + " ⇄ Câu " + (t + 1) + "!");
    },
    changeExamQPts(idx, v) {
      const ex = this.teacherData.exams.find(function (e) { return e.exam_id === App.activeExamId; });
      const items = ex.items.slice(); items[idx].pts = Math.max(1, Number(v) || 10);
      this.saveCurrentExamItems(items, "Đã cập nhật điểm Câu " + (idx + 1) + "!");
    },
    removeExamQ(idx) {
      const ex = this.teacherData.exams.find(function (e) { return e.exam_id === App.activeExamId; });
      const items = ex.items.slice(); items.splice(idx, 1);
      this.saveCurrentExamItems(items, "Đã gỡ câu khỏi đề!");
    },
    previewExam(examId) {
      document.getElementById("scr-teacher").classList.add("hidden");
      document.getElementById("scr-student").classList.remove("hidden");
      this.startExam("PREVIEW", examId);
    },

    // MODAL NHẶT CÂU TỪ KHO (ĐỦ BỘ LỌC + SEARCH + XEM TRƯỚC)
    openPickBankModal(forStudio) {
      this.pickState = { forStudio: Boolean(forStudio), selected: new Set() };
      const titleText = forStudio ? "Nhặt thêm câu từ Kho vào đề đang soạn"
        : ("Nhặt câu từ Kho vào đề: " + (this.teacherData.exams.find(function (e) { return e.exam_id === App.activeExamId; }) || {}).title);
      const topicOpts = '<option value="">Tất cả Chủ đề</option>' + this.getAllTopicTags().map(function (t) {
        return `<option value="${U.esc(t)}">${U.esc(t)}</option>`;
      }).join("");

      this.openModal(`
        <h3 style="margin:0 0 8px; font-weight:800;">📥 ${U.esc(titleText)}</h3>
        <div class="filter-bar" style="margin-bottom:10px;">
          <select id="pk-grade" onchange="App.renderPickBankList()"><option value="">Tất cả Khối</option><option value="K1">Khối 1</option><option value="K2">Khối 2</option><option value="K3">Khối 3</option><option value="K4">Khối 4</option><option value="K5">Khối 5</option></select>
          <select id="pk-sub" onchange="App.renderPickBankList()"><option value="">Tất cả Môn</option><option value="TOAN">Toán</option><option value="TV">Tiếng Việt</option><option value="TA">Tiếng Anh</option><option value="KNS">Kỹ năng sống</option></select>
          <select id="pk-topic" onchange="App.renderPickBankList()">${topicOpts}</select>
          <select id="pk-type" onchange="App.renderPickBankList()"><option value="">Tất cả dạng</option>${Object.entries(U.TYPE_LABEL).map(function (kv) { return `<option value="${kv[0]}">${kv[1]}</option>`; }).join("")}</select>
        </div>
        <div style="display:flex; gap:8px; margin-bottom:12px;">
          <input type="text" id="pk-kw" placeholder="Nhập từ khóa nội dung câu hỏi hoặc chủ đề..." onkeydown="if(event.key==='Enter'){event.preventDefault();App.renderPickBankList();}" />
          <button type="button" class="btn btn-primary" onclick="App.renderPickBankList()">🔍 Tìm kiếm</button>
        </div>
        <div id="pk-list-box" style="max-height:380px; overflow-y:auto; padding-right:4px;"></div>
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-top:14px; padding-top:12px; border-top:1px solid var(--line);">
          <span class="brand-sub">Đã tích chọn: <b id="pk-sel-cnt">0</b> câu hỏi mới</span>
          <div style="display:flex; gap:8px;">
            <button class="btn btn-ghost" onclick="App.closeModal()">Đóng</button>
            <button class="btn btn-primary" onclick="App.confirmPickBank()">Thêm các câu đã tích</button>
          </div>
        </div>
      `);
      this.renderPickBankList();
    },

    renderPickBankList() {
      const gr = document.getElementById("pk-grade").value;
      const sub = document.getElementById("pk-sub").value;
      const top = document.getElementById("pk-topic").value;
      const typ = document.getElementById("pk-type").value;
      const kw = (document.getElementById("pk-kw").value || "").trim().toLowerCase();

      const existingIds = new Set();
      if (this.pickState.forStudio && this.studio) {
        this.studio.questions.forEach(function (q) { if (q.question_id) existingIds.add(q.question_id); });
      } else {
        const ex = this.teacherData.exams.find(function (e) { return e.exam_id === App.activeExamId; });
        if (ex) (ex.items || []).forEach(function (it) { existingIds.add(it.qid); });
      }

      const filtered = this.teacherData.questionBank.filter(function (q) {
        if (gr && q.grade_code !== gr) return false;
        if (sub && q.subject_code !== sub) return false;
        if (top && q.topic_tag !== top) return false;
        if (typ && q.type !== typ) return false;
        if (kw && !(String(q.prompt && q.prompt.text || "").toLowerCase().includes(kw) || String(q.topic_tag || "").toLowerCase().includes(kw))) return false;
        return true;
      });

      document.getElementById("pk-list-box").innerHTML = filtered.map(function (q) {
        const already = existingIds.has(q.question_id);
        const checked = already || App.pickState.selected.has(q.question_id);
        return `<div class="check-card" style="opacity:${already ? 0.62 : 1}; align-items:flex-start;">
          <label style="display:flex; gap:10px; align-items:flex-start; flex:1; cursor:pointer;">
            <input type="checkbox" ${already ? 'disabled' : ''} ${checked ? 'checked' : ''} onchange="App.togglePickItem('${q.question_id}', this.checked)" />
            <div style="min-width:0;">
              <div style="display:flex; gap:5px; flex-wrap:wrap; margin-bottom:4px;">
                <span class="badge b-green">${U.gradeName(q.grade_code)}</span>
                <span class="badge b-info">${U.subjectName(q.subject_code)}</span>
                <span class="badge b-muted">${U.TYPE_LABEL[q.type] || q.type}</span>
                ${q.topic_tag ? `<span class="badge b-warn">${U.esc(q.topic_tag)}</span>` : ''}
                ${already ? '<span class="badge b-green">Đã có trong đề</span>' : ''}
              </div>
              <div style="font-weight:700; font-size:0.9rem; line-height:1.75;">${U.renderRichPrompt((q.prompt && q.prompt.text) || "(Câu hỏi hình ảnh)")}</div>
            </div>
          </label>
          <button type="button" class="btn btn-blue-soft btn-sm" onclick="App.previewQuestionById('${q.question_id}')">👁 Xem trước</button>
        </div>`;
      }).join("") || '<div class="brand-sub" style="text-align:center; padding:24px;">Không tìm thấy câu hỏi nào khớp bộ lọc.</div>';
      document.getElementById("pk-sel-cnt").textContent = this.pickState.selected.size;
    },

    togglePickItem(qid, checked) {
      if (checked) this.pickState.selected.add(qid); else this.pickState.selected.delete(qid);
      document.getElementById("pk-sel-cnt").textContent = this.pickState.selected.size;
    },

    confirmPickBank() {
      const ids = Array.from(this.pickState.selected);
      if (!ids.length) return U.showToast("Hãy tích chọn ít nhất 1 câu hỏi.", "error");
      if (this.pickState.forStudio && this.studio) {
        ids.forEach(function (qid) {
          const orig = App.teacherData.questionBank.find(function (x) { return x.question_id === qid; });
          if (orig) {
            const copy = JSON.parse(JSON.stringify(orig));
            copy.points = orig.default_points || 10; copy._modified = false;
            App.studio.questions.push(copy);
          }
        });
        this.studio.activeIdx = this.studio.questions.length - 1;
        this.closeModal(); this.renderStudio();
        U.showToast("Đã thêm " + ids.length + " câu vào đề đang soạn!");
      } else {
        const ex = this.teacherData.exams.find(function (e) { return e.exam_id === App.activeExamId; });
        const items = (ex.items || []).slice();
        ids.forEach(function (qid) {
          const q = App.teacherData.questionBank.find(function (x) { return x.question_id === qid; });
          if (q) items.push({ qid: q.question_id, pts: q.default_points || 10 });
        });
        this.closeModal();
        this.saveCurrentExamItems(items, "Đã thêm " + ids.length + " câu vào bộ đề!");
      }
    },

    renderTeacherBank() {
      const kw = (document.getElementById("tbf-kw").value || "").trim().toLowerCase();
      const gr = document.getElementById("tbf-grade").value;
      const sub = document.getElementById("tbf-sub").value;
      const top = document.getElementById("tbf-topic").value;
      const tp = document.getElementById("tbf-type").value;

      const list = this.teacherData.questionBank.filter(function (q) {
        if (gr && q.grade_code !== gr) return false;
        if (sub && q.subject_code !== sub) return false;
        if (top && q.topic_tag !== top) return false;
        if (tp && q.type !== tp) return false;
        if (kw && !(String(q.prompt && q.prompt.text || "").toLowerCase().includes(kw) || String(q.topic_tag || "").toLowerCase().includes(kw))) return false;
        return true;
      });

      document.getElementById("tc-bank-tbody").innerHTML = list.map(function (q) {
        const used = App.teacherData.exams.filter(function (e) { return (e.items || []).some(function (it) { return it.qid === q.question_id; }); });
        const hasImg = Boolean(q.prompt && q.prompt.img) || JSON.stringify(q.payload || {}).includes('"img":"http');
        return `<tr>
          <td><input type="checkbox" ${App.bankSel.has(q.question_id) ? 'checked' : ''} onchange="App.toggleBankSel('${q.question_id}', this.checked)" /></td>
          <td><span class="badge b-green">${U.gradeName(q.grade_code)}</span> <span class="badge b-info">${U.subjectName(q.subject_code)}</span></td>
          <td><span class="badge b-muted">${U.TYPE_LABEL[q.type] || q.type}</span> <span class="badge b-warn">${U.diffName(q.difficulty)}</span></td>
          <td>
            <div style="font-weight:700; line-height:1.75;">${U.renderRichPrompt((q.prompt && q.prompt.text) || "(Câu hỏi hình ảnh)")}</div>
            <div class="brand-sub">Chủ đề: <b>${U.esc(q.topic_tag || "Tổng hợp")}</b> • ${q.default_points} điểm ${hasImg ? '• 🖼 Có ảnh' : ''}</div>
          </td>
          <td>${used.length ? used.map(function (e) { return `<span class="badge b-green badge-ellipsis" style="cursor:pointer; margin:2px;" title="${U.esc(e.title)}" onclick="App.activeExamId='${e.exam_id}'; App.switchTeacherTab('exams')">${U.esc(e.title)}</span>`; }).join("") : '<span class="brand-sub">Chưa gắn đề</span>'}</td>
          <td style="white-space:nowrap;">
            <button class="btn btn-blue-soft btn-sm" onclick="App.previewQuestionById('${q.question_id}')">👁 Xem</button>
            <button class="btn btn-ghost btn-sm" onclick="App.openSingleQuestionStudio('${q.question_id}')">Sửa</button>
            <button class="btn btn-danger-soft btn-sm" onclick="App.deleteQuestion('${q.question_id}')">Xóa</button>
          </td>
        </tr>`;
      }).join("") || '<tr><td colspan="6" style="text-align:center; padding:22px;" class="brand-sub">Không tìm thấy câu hỏi phù hợp.</td></tr>';

      document.getElementById("tc-bulk-bar").classList.toggle("hidden", this.bankSel.size === 0);
      document.getElementById("tc-sel-cnt").textContent = this.bankSel.size;
    },

    toggleBankSel(id, ck) { ck ? this.bankSel.add(id) : this.bankSel.delete(id); this.renderTeacherBank(); },
    toggleAllBankSel(ck) { this.teacherData.questionBank.forEach(function (q) { ck ? App.bankSel.add(q.question_id) : App.bankSel.delete(q.question_id); }); this.renderTeacherBank(); },
    clearBankSel() { this.bankSel.clear(); document.getElementById("tbf-all").checked = false; this.renderTeacherBank(); },

    async deleteQuestion(qid) {
      if (!confirm("Xóa câu hỏi này khỏi Ngân hàng?")) return;
      U.showLoader("Đang xóa...");
      const res = await U.apiCall("teacher.deleteQuestion", { question_id: qid });
      U.hideLoader();
      if (!res.ok) return U.showToast(res.message, "error");
      await this.loadTeacherWorkspace(); U.showToast("Đã xóa câu hỏi.");
    },

    openCreateExamModal(fromSelected) {
      this._createExFromSel = fromSelected;
      this.openModal(`
        <h3 style="margin:0 0 6px; font-weight:800;">✨ Ghép thành Bộ đề mới</h3>
        <div class="brand-sub">Tạo bộ đề mới gồm ${this.bankSel.size} câu hỏi bạn đã chọn theo thứ tự Câu 1 → Câu ${this.bankSel.size}.</div>
        <div class="form-grid-3">
          <div><label class="fl">Khối</label><select id="ce-g"><option value="K1">Khối 1</option><option value="K2">Khối 2</option><option value="K3" selected>Khối 3</option><option value="K4">Khối 4</option><option value="K5">Khối 5</option></select></div>
          <div><label class="fl">Môn</label><select id="ce-s"><option value="TOAN">Toán</option><option value="TV">Tiếng Việt</option><option value="TA">Tiếng Anh</option><option value="KNS">Kỹ năng sống</option></select></div>
          <div><label class="fl">Thời gian (phút)</label><input type="number" id="ce-d" value="20" min="0" /></div>
        </div>
        <label class="fl">Tên Đề thi</label><input type="text" id="ce-t" placeholder="Nhập tên bộ đề..." />
        <div style="display:flex; justify-content:flex-end; gap:8px; margin-top:16px;">
          <button class="btn btn-ghost" onclick="App.closeModal()">Hủy</button>
          <button class="btn btn-primary" onclick="App.confirmCreateExam()">✔ Tạo Đề</button>
        </div>
      `, true);
    },
    async confirmCreateExam() {
      const title = document.getElementById("ce-t").value.trim();
      if (!title) return U.showToast("Nhập tên đề thi!", "error");
      const items = this._createExFromSel ? Array.from(this.bankSel).map(function (qid) {
        const q = App.teacherData.questionBank.find(function (x) { return x.question_id === qid; });
        return { qid: qid, pts: q ? q.default_points : 10 };
      }) : [];
      U.showLoader("Đang tạo đề...");
      const res = await U.apiCall("teacher.saveExam", {
        grade_code: document.getElementById("ce-g").value, subject_code: document.getElementById("ce-s").value,
        duration_min: Number(document.getElementById("ce-d").value) || 15, title: title, items: items
      });
      U.hideLoader();
      if (!res.ok) return U.showToast(res.message, "error");
      this.activeExamId = res.data.exam_id; this.clearBankSel(); this.closeModal();
      await this.loadTeacherWorkspace(); this.switchTeacherTab("exams");
      U.showToast("Đã tạo bộ đề mới thành công!");
    },

    openAddSelToExamModal() {
      this.openModal(`
        <h3 style="margin:0 0 6px; font-weight:800;">➕ Thêm ${this.bankSel.size} câu vào Bộ đề đã có</h3>
        <label class="fl">Chọn Bộ đề</label>
        <select id="ase-id">${this.teacherData.exams.map(function (e) { return `<option value="${e.exam_id}">${U.esc(e.title)} (${(e.items || []).length} câu)</option>`; }).join("")}</select>
        <div style="display:flex; justify-content:flex-end; gap:8px; margin-top:16px;">
          <button class="btn btn-ghost" onclick="App.closeModal()">Hủy</button>
          <button class="btn btn-primary" onclick="App.confirmAddSelToExam()">Thêm vào cuối Đề</button>
        </div>
      `, true);
    },
    async confirmAddSelToExam() {
      const eid = document.getElementById("ase-id").value;
      const ex = this.teacherData.exams.find(function (e) { return e.exam_id === eid; });
      const items = (ex.items || []).slice();
      this.bankSel.forEach(function (qid) {
        if (!items.some(function (it) { return it.qid === qid; })) {
          const q = App.teacherData.questionBank.find(function (x) { return x.question_id === qid; });
          items.push({ qid: qid, pts: q ? q.default_points : 10 });
        }
      });
      U.showLoader("Đang thêm vào bộ đề...");
      const res = await U.apiCall("teacher.updateExamQuestions", { exam_id: eid, items: items });
      U.hideLoader();
      if (!res.ok) return U.showToast(res.message, "error");
      this.activeExamId = eid; this.clearBankSel(); this.closeModal();
      await this.loadTeacherWorkspace(); this.switchTeacherTab("exams");
      U.showToast("Đã thêm câu hỏi vào bộ đề!");
    },

    // ========================================================================
    // EXAM STUDIO WYSIWYG KIỂU WAYGROUND — HIỂN THỊ TRỰC TIẾP PHÂN SỐ & CM²/CM³/M³
    // ========================================================================
    openExamStudio(examId) {
      if (examId) {
        const ex = this.teacherData.exams.find(function (e) { return e.exam_id === examId; });
        if (!ex) return;
        const qs = (ex.items || []).map(function (it) {
          const q = App.teacherData.questionBank.find(function (x) { return x.question_id === it.qid; });
          if (!q) return null;
          const copy = JSON.parse(JSON.stringify(q));
          copy.points = Number(it.pts || q.default_points || 10);
          copy._modified = false;
          return copy;
        }).filter(Boolean);
        this.studio = {
          mode: "EXAM", examId: ex.exam_id, title: ex.title, grade: ex.grade_code,
          subject: ex.subject_code, duration: ex.duration_min || 20, grading: ex.grading_rule || "STRICT",
          questions: qs.length ? qs : [U.createBlankQuestion("mcq", ex.grade_code, ex.subject_code)], activeIdx: 0
        };
      } else {
        this.studio = {
          mode: "EXAM", examId: "", title: "", grade: "K3", subject: "TOAN", duration: 20, grading: "STRICT",
          questions: [U.createBlankQuestion("mcq", "K3", "TOAN")], activeIdx: 0
        };
      }
      this.showStudioScreen();
    },

    openSingleQuestionStudio(qid) {
      let q;
      if (qid) {
        const orig = this.teacherData.questionBank.find(function (x) { return x.question_id === qid; });
        q = JSON.parse(JSON.stringify(orig));
        q.points = orig.default_points || 10; q._modified = true;
      } else {
        q = U.createBlankQuestion("mcq", "K3", "TOAN");
      }
      this.studio = { mode: "SINGLE_Q", examId: "", title: "", grade: q.grade_code, subject: q.subject_code, duration: 20, grading: "STRICT", questions: [q], activeIdx: 0 };
      this.showStudioScreen();
    },

    showStudioScreen() {
      document.getElementById("scr-teacher").classList.add("hidden");
      document.getElementById("scr-studio").classList.remove("hidden");

      const isExam = this.studio.mode === "EXAM";
      document.getElementById("st-studio-mode-label").textContent = isExam
        ? (this.studio.examId ? "Chỉnh sửa Bộ đề" : "Tạo Đề mới từ đầu")
        : (this.studio.questions[0].question_id ? "Sửa câu hỏi" : "Soạn câu hỏi mới");
      document.getElementById("studio-exam-meta-bar").classList.toggle("hidden", !isExam);
      document.getElementById("studio-sidebar").classList.toggle("hidden", !isExam);
      document.getElementById("studio-body-grid").style.gridTemplateColumns = isExam ? "" : "minmax(0, 1fr)";
      document.getElementById("st-save-btn").textContent = isExam
        ? (this.studio.examId ? "💾 Lưu thay đổi Bộ đề" : "💾 Lưu thành Bộ đề mới")
        : "💾 Lưu vào Kho câu hỏi";

      if (isExam) {
        document.getElementById("st-ex-title").value = this.studio.title;
        document.getElementById("st-ex-grade").value = this.studio.grade;
        document.getElementById("st-ex-sub").value = this.studio.subject;
        document.getElementById("st-ex-dur").value = this.studio.duration;
      }
      this.renderStudio();
      window.scrollTo({ top: 0, behavior: "smooth" });
    },

    closeExamStudio() {
      document.getElementById("scr-studio").classList.add("hidden");
      document.getElementById("scr-teacher").classList.remove("hidden");
      this.studio = null;
    },

    studioAddBlankQuestion(type) {
      const gr = document.getElementById("st-ex-grade").value || this.studio.grade;
      const sub = document.getElementById("st-ex-sub").value || this.studio.subject;
      this.studio.questions.push(U.createBlankQuestion(type || "mcq", gr, sub));
      this.studio.activeIdx = this.studio.questions.length - 1;
      this.renderStudio();
    },
    studioSelectQuestion(idx) { this.studio.activeIdx = idx; this.renderStudio(); },
    studioMoveQuestion(idx, delta) {
      const t = idx + delta; if (t < 0 || t >= this.studio.questions.length) return;
      [this.studio.questions[idx], this.studio.questions[t]] = [this.studio.questions[t], this.studio.questions[idx]];
      this.studio.activeIdx = t; this.renderStudio();
    },
    studioDuplicateQuestion(idx) {
      const copy = JSON.parse(JSON.stringify(this.studio.questions[idx]));
      copy.question_id = ""; copy._modified = true;
      this.studio.questions.splice(idx + 1, 0, copy);
      this.studio.activeIdx = idx + 1; this.renderStudio(); U.showToast("Đã nhân bản câu hỏi!");
    },
    studioDeleteQuestion(idx) {
      if (this.studio.questions.length <= 1) return U.showToast("Bộ đề cần có ít nhất 1 câu hỏi.", "error");
      this.studio.questions.splice(idx, 1);
      this.studio.activeIdx = Math.max(0, Math.min(this.studio.activeIdx, this.studio.questions.length - 1));
      this.renderStudio();
    },

    renderStudio() {
      if (!this.studio) return;
      U.clearSavedRanges();
      if (this.studio.mode === "EXAM") {
        const totalPts = this.studio.questions.reduce(function (s, q) { return s + Number(q.points || 10); }, 0);
        document.getElementById("st-q-total").textContent = this.studio.questions.length;
        document.getElementById("st-pts-total").textContent = totalPts + " điểm";
        document.getElementById("studio-slide-list").innerHTML = this.studio.questions.map(function (q, i) {
          const active = i === App.studio.activeIdx;
          const previewText = (q.prompt && q.prompt.text) ? q.prompt.text : "(Chưa nhập nội dung...)";
          return `<div class="studio-slide-item ${active ? 'active' : ''}" onclick="App.studioSelectQuestion(${i})">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:4px;">
              <span class="badge ${active ? 'b-green' : 'b-muted'}">Câu ${i + 1} • ${q.points || 10}đ</span>
              <div style="display:flex; gap:3px;" onclick="event.stopPropagation();">
                <button class="btn btn-ghost btn-icon" style="width:24px;height:24px;min-height:24px;font-size:0.7rem;" ${i === 0 ? 'disabled' : ''} onclick="App.studioMoveQuestion(${i},-1)">↑</button>
                <button class="btn btn-ghost btn-icon" style="width:24px;height:24px;min-height:24px;font-size:0.7rem;" ${i === App.studio.questions.length - 1 ? 'disabled' : ''} onclick="App.studioMoveQuestion(${i},1)">↓</button>
                <button class="btn btn-ghost btn-icon" style="width:24px;height:24px;min-height:24px;font-size:0.7rem;" onclick="App.studioDuplicateQuestion(${i})">⧉</button>
                <button class="btn btn-danger-soft btn-icon" style="width:24px;height:24px;min-height:24px;font-size:0.7rem;" onclick="App.studioDeleteQuestion(${i})">✕</button>
              </div>
            </div>
            <div style="font-size:0.78rem; font-weight:700; color:var(--muted); margin-bottom:2px;">${U.TYPE_LABEL[q.type] || q.type}</div>
            <div style="font-size:0.82rem; font-weight:700; line-height:1.55; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden;">${U.renderRichPrompt(previewText)}</div>
          </div>`;
        }).join("");
      }

      const q = this.studio.questions[this.studio.activeIdx];
      const idx = this.studio.activeIdx;
      const p = q.prompt || { text: "", img: "", audio: "" };
      let answerStageHtml = "";

      if (q.type === "mcq") {
        const opts = q.payload.options || [];
        const cor = q.answer.correct || "A";
        answerStageHtml = `<div class="wz-mcq-grid">
          ${opts.map(function (o, oi) {
            const isCor = cor === o.id;
            return `<div class="wz-opt-card tone-${oi % 4} ${isCor ? 'is-correct' : ''}">
              <div class="wz-opt-top">
                <span class="badge b-muted" style="font-weight:800;">Phương án ${o.id}</span>
                <button type="button" class="wz-check-circle" onclick="App.studioSetMcqCorrect('${o.id}')">${isCor ? '✔ Đáp án đúng' : '○ Chọn đáp án đúng'}</button>
              </div>
              ${o.img ? `<div class="wz-opt-img-preview"><img src="${U.esc(o.img)}" alt="" /><button type="button" class="btn btn-danger-soft btn-icon" style="position:absolute;top:4px;right:4px;width:26px;height:26px;min-height:26px;" onclick="App.studioClearOptImg(${oi})">✕</button></div>` : ''}
              <!-- Ô đáp án WYSIWYG hiển thị phân số & đơn vị trực tiếp, KHÔNG hiện code -->
              <div class="rich-opt-editor" id="st-mcq-ed-${oi}" contenteditable="true"
                data-placeholder="Nhập đáp án ${o.id} (để trống nếu dùng toàn ảnh)..."
                onfocus="App._activeRichEl=this"
                onclick="App.handleRichWidgetClick(event, 'mcq', ${oi})"
                oninput="App.syncMcqRich(${oi}, this)">${U.deserializeToRichHtml(o.text || "")}</div>
              <div style="display:flex; gap:5px; align-items:center; flex-wrap:wrap;">
                <input type="file" accept="image/*" id="st-mcq-f-${oi}" class="hidden" onchange="App.studioUploadImg(this, 'mcq', ${oi})" />
                <button type="button" class="btn btn-ghost btn-sm" onclick="document.getElementById('st-mcq-f-${oi}').click()">🖼 Ảnh</button>
                <button type="button" class="btn btn-blue-soft btn-sm" onmousedown="event.preventDefault()" onclick="App.openMathPalette('mcq', ${oi})">∑ Công thức Toán</button>
                <input type="text" value="${U.esc(o.img)}" placeholder="Link ảnh..." style="flex:1 1 110px; min-height:34px; padding:5px 8px; font-size:0.78rem;" onchange="App.studioSetOptImg(${oi}, this.value)" />
              </div>
            </div>`;
          }).join("")}
        </div>`;
      } else if (q.type === "tf") {
        const cor = q.answer.correct || "T";
        answerStageHtml = `
          <div class="brand-sub" style="text-align:center; margin-bottom:10px;">Bấm chọn đáp án đúng cho nhận định phía trên:</div>
          <div class="wz-tf-grid">
            <div class="wz-tf-card ${cor === 'T' ? 'is-correct' : ''}" onclick="App.studioSetTfCorrect('T')">${cor === 'T' ? '✔ ' : ''}Đúng (Đ)</div>
            <div class="wz-tf-card ${cor === 'F' ? 'is-correct' : ''}" onclick="App.studioSetTfCorrect('F')">${cor === 'F' ? '✔ ' : ''}Sai (S)</div>
          </div>`;
      } else if (q.type === "fill") {
        const foundBlanks = [...(p.text || "").matchAll(/\{\{(\d+)\}\}/g)].map(function (m) { return m[1]; });
        const blankKeys = foundBlanks.length ? Array.from(new Set(foundBlanks)) : ["1"];
        const blanks = q.answer.blanks || {};
        answerStageHtml = `
          <div class="card" style="background:#f8fcf4; margin-bottom:0;" id="st-blanks-panel">
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:10px;">
              <strong>Đáp án đúng cho từng chỗ trống (theo thứ tự từ trái sang phải)</strong>
              <span class="brand-sub">Nhiều cách viết đúng ngăn cách bằng dấu <code>|</code></span>
            </div>
            ${blankKeys.map(function (k, bi) {
              const val = blanks[k] ? (Array.isArray(blanks[k]) ? blanks[k].join(" | ") : blanks[k]) : "";
              return `<div style="display:flex; align-items:center; gap:10px; margin-bottom:8px;">
                <span class="badge b-green" style="min-width:96px; justify-content:center;">Chỗ trống #${bi + 1}</span>
                <input type="text" value="${U.esc(val)}" placeholder="Nhập đáp án đúng..." oninput="App.studioUpdateFillAns('${k}', this.value)" />
              </div>`;
            }).join("")}
          </div>`;
      } else if (q.type === "word_bank") {
        const foundBlanks = [...(p.text || "").matchAll(/\{\{(\d+)\}\}/g)].map(function (m) { return m[1]; });
        const blankKeys = foundBlanks.length ? Array.from(new Set(foundBlanks)) : ["1"];
        const blanks = q.answer.blanks || {};
        const bank = q.payload.bank || [];
        answerStageHtml = `
          <div class="card" style="background:#f8fcf4; margin-bottom:0;" id="st-blanks-panel">
            <label class="fl" style="margin-top:0;">Kho từ cho học sinh chọn (ngăn bằng dấu phẩy, có thể thêm 1–2 từ gây nhiễu)</label>
            <input type="text" value="${U.esc(bank.join(', '))}" oninput="App.studioUpdateWordBank(this.value)" />
            <div class="chip-pool" style="margin-bottom:12px;">${bank.map(function (w) { return `<span class="chip" style="cursor:default;">${U.esc(w)}</span>`; }).join("")}</div>
            <strong style="font-size:0.86rem;">Đáp án đúng từng chỗ trống (từ trái sang phải):</strong>
            <div style="margin-top:8px;">
              ${blankKeys.map(function (k, bi) {
                return `<div style="display:flex; align-items:center; gap:10px; margin-bottom:8px;">
                  <span class="badge b-green" style="min-width:96px; justify-content:center;">Chỗ trống #${bi + 1}</span>
                  <input type="text" value="${U.esc(blanks[k] || '')}" placeholder="Nhập đúng từ cần điền..." oninput="App.studioUpdateWbAns('${k}', this.value)" />
                </div>`;
              }).join("")}
            </div>
          </div>`;
      } else if (q.type === "match") {
        const left = q.payload.left || [];
        const rightById = {}; (q.payload.right || []).forEach(function (r) { rightById[r.id] = r; });
        const pairs = q.answer.pairs || {};
        answerStageHtml = `
          <div class="card" style="background:#f8fcf4; margin-bottom:0;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
              <strong>Các cặp nối tương ứng (Hệ thống tự xáo trộn cột phải khi thi)</strong>
              <button type="button" class="btn btn-primary btn-sm" onclick="App.studioAddMatchPair()">+ Thêm cặp nối</button>
            </div>
            ${left.map(function (l, pi) {
              const r = rightById[pairs[l.id]] || { id: "R" + (pi + 1), text: "", img: "" };
              return `<div class="wz-pair-row">
                <div style="background:#fff; padding:8px; border-radius:12px; border:1.5px solid var(--line);">
                  ${l.img ? `<div class="wz-opt-img-preview" style="max-width:110px;margin-bottom:6px;"><img src="${U.esc(l.img)}" /></div>` : ''}
                  <div class="rich-opt-editor" id="st-ml-ed-${pi}" contenteditable="true" data-placeholder="Cột Trái (Cặp ${pi + 1})"
                    onclick="App.handleRichWidgetClick(event,'ml',${pi})" oninput="App.syncMatchRich(${pi},'l',this)">${U.deserializeToRichHtml(l.text || "")}</div>
                  <div style="display:flex; gap:5px; margin-top:5px;">
                    <input type="file" accept="image/*" id="st-ml-${pi}" class="hidden" onchange="App.studioUploadImg(this,'ml',${pi})" />
                    <button type="button" class="btn btn-ghost btn-sm" onclick="document.getElementById('st-ml-${pi}').click()">🖼 Ảnh</button>
                    <button type="button" class="btn btn-blue-soft btn-sm" title="Chèn công thức & ký hiệu Toán" onmousedown="event.preventDefault()" onclick="App.openMathPalette('ml', ${pi})">∑ Toán</button>
                    <input type="text" value="${U.esc(l.img)}" placeholder="Link ảnh..." style="min-height:32px;padding:4px 8px;font-size:0.78rem;" onchange="App.studioUpdateMatch(${pi},'l','img',this.value)" />
                  </div>
                </div>
                <div style="text-align:center; font-weight:800; color:var(--primary);">⇄</div>
                <div style="background:#fff; padding:8px; border-radius:12px; border:1.5px solid var(--line);">
                  ${r.img ? `<div class="wz-opt-img-preview" style="max-width:110px;margin-bottom:6px;"><img src="${U.esc(r.img)}" /></div>` : ''}
                  <div class="rich-opt-editor" id="st-mr-ed-${pi}" contenteditable="true" data-placeholder="Cột Phải (Cặp ${pi + 1})"
                    onclick="App.handleRichWidgetClick(event,'mr',${pi})" oninput="App.syncMatchRich(${pi},'r',this)">${U.deserializeToRichHtml(r.text || "")}</div>
                  <div style="display:flex; gap:5px; margin-top:5px;">
                    <input type="file" accept="image/*" id="st-mr-${pi}" class="hidden" onchange="App.studioUploadImg(this,'mr',${pi})" />
                    <button type="button" class="btn btn-ghost btn-sm" onclick="document.getElementById('st-mr-${pi}').click()">🖼 Ảnh</button>
                    <button type="button" class="btn btn-blue-soft btn-sm" title="Chèn công thức & ký hiệu Toán" onmousedown="event.preventDefault()" onclick="App.openMathPalette('mr', ${pi})">∑ Toán</button>
                    <input type="text" value="${U.esc(r.img)}" placeholder="Link ảnh..." style="min-height:32px;padding:4px 8px;font-size:0.78rem;" onchange="App.studioUpdateMatch(${pi},'r','img',this.value)" />
                  </div>
                </div>
                <button type="button" class="btn btn-danger-soft btn-icon" onclick="App.studioRemoveMatchPair(${pi})">✕</button>
              </div>`;
            }).join("")}
          </div>`;
      } else if (q.type === "order") {
        const items = q.payload.items || [];
        const txt = items.map(function (it) { return it.text; }).join(" | ");
        answerStageHtml = `
          <div class="card" style="background:#f8fcf4; margin-bottom:0;">
            <label class="fl" style="margin-top:0;">Nhập các thẻ từ theo ĐÚNG THỨ TỰ CHUẨN (ngăn cách bằng dấu <code>|</code>)</label>
            <input type="text" value="${U.esc(txt)}" placeholder="VD: Em | rất | thích | đọc | sách" oninput="App.studioUpdateOrder(this.value)" />
            <div class="order-box" style="margin-top:10px;">${items.map(function (it) { return `<span class="chip" style="border-color:var(--primary); cursor:default;">${U.esc(it.text)}</span>`; }).join("")}</div>
          </div>`;
      } else if (q.type === "group") {
        const groups = q.payload.groups || [];
        const items = q.payload.items || [];
        const map = q.answer.map || {};
        answerStageHtml = `<div class="buckets" style="margin-top:0;">
          ${groups.map(function (gr, gi) {
            const gItems = items.filter(function (it) { return map[it.id] === gr.id; });
            return `<div class="bucket" style="cursor:default; background:#fff;">
              <input type="text" value="${U.esc(gr.title)}" style="text-align:center; font-weight:800; color:var(--primary-dark); margin-bottom:8px;" placeholder="Tên giỏ nhóm..." oninput="App.studioUpdateGroupTitle(${gi}, this.value)" />
              <label class="fl" style="margin-top:4px;">Các thẻ thuộc nhóm này (ngăn bằng dấu phẩy)</label>
              <input type="text" value="${U.esc(gItems.map(function (x) { return x.text; }).join(', '))}" onchange="App.studioUpdateGroupItems('${gr.id}', this.value)" />
              <div class="chip-pool" style="margin-top:8px;">${gItems.map(function (it) { return `<span class="chip" style="cursor:default;">${U.esc(it.text)}</span>`; }).join("")}</div>
            </div>`;
          }).join("")}
        </div>`;
      } else if (q.type === "pair_grid") {
        const byId = {}; (q.payload.items || []).forEach(function (it) { byId[it.id] = it; });
        const pairs = q.answer.pairs || [];
        answerStageHtml = `
          <div class="card" style="background:#f8fcf4; margin-bottom:0;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
              <strong>Các cặp ô bằng nhau (Violympic — tự trộn lưới khi thi)</strong>
              <button type="button" class="btn btn-primary btn-sm" onclick="App.studioAddPairGrid()">+ Thêm cặp</button>
            </div>
            ${pairs.map(function (pair, pi) {
              const a = byId[pair[0]] || { text: "" }, b = byId[pair[1]] || { text: "" };
              return `<div class="wz-pair-row">
                <div style="display:flex; gap:4px; align-items:center;">
                  <div class="rich-opt-editor" id="st-pg-${pi}-0" contenteditable="true" data-placeholder="Biểu thức / Số 1"
                    onclick="App.handleRichWidgetClick(event,'pg0',${pi})" oninput="App.syncPairGridRich(${pi},0,this)">${U.deserializeToRichHtml(a.text)}</div>
                  <button type="button" class="btn btn-blue-soft btn-icon" title="Công thức & ký hiệu Toán" onmousedown="event.preventDefault()" onclick="App.openMathPalette('pg0',${pi})">∑</button>
                </div>
                <div style="text-align:center; font-weight:800; color:var(--primary);">=</div>
                <div style="display:flex; gap:4px; align-items:center;">
                  <div class="rich-opt-editor" id="st-pg-${pi}-1" contenteditable="true" data-placeholder="Biểu thức / Số 2"
                    onclick="App.handleRichWidgetClick(event,'pg1',${pi})" oninput="App.syncPairGridRich(${pi},1,this)">${U.deserializeToRichHtml(b.text)}</div>
                  <button type="button" class="btn btn-blue-soft btn-icon" title="Công thức & ký hiệu Toán" onmousedown="event.preventDefault()" onclick="App.openMathPalette('pg1',${pi})">∑</button>
                </div>
                <button type="button" class="btn btn-danger-soft btn-icon" onclick="App.studioRemovePairGrid(${pi})">✕</button>
              </div>`;
            }).join("")}
          </div>`;
      } else if (q.type === "order_grid") {
        const byId = {}; (q.payload.items || []).forEach(function (it) { byId[it.id] = it; });
        const ids = q.answer.correct_ids || [];
        answerStageHtml = `
          <div class="card" style="background:#f8fcf4; margin-bottom:0;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
              <strong>Nhập các ô theo đúng thứ tự TĂNG DẦN (từ bé đến lớn)</strong>
              <button type="button" class="btn btn-primary btn-sm" onclick="App.studioAddOrderGrid()">+ Thêm ô</button>
            </div>
            <div class="vio-grid cols-2">
              ${ids.map(function (id, oi) {
                const it = byId[id] || { text: "" };
                return `<div style="background:#fff; border:2px solid var(--primary); border-radius:14px; padding:10px; position:relative;">
                  <span class="order-badge">${oi + 1}</span>
                  <div class="rich-opt-editor" id="st-og-${oi}" contenteditable="true" style="margin-top:12px;" data-placeholder="Giá trị thứ ${oi + 1}"
                    onclick="App.handleRichWidgetClick(event,'og',${oi})" oninput="App.syncOrderGridRich(${oi},this)">${U.deserializeToRichHtml(it.text)}</div>
                  <div style="display:flex; justify-content:space-between; align-items:center; margin-top:6px;">
                    <button type="button" class="btn btn-blue-soft btn-sm" onmousedown="event.preventDefault()" onclick="App.openMathPalette('og',${oi})">∑ Công thức Toán</button>
                    <button type="button" class="btn btn-danger-soft btn-sm" onclick="App.studioRemoveOrderGrid(${oi})">Xóa</button>
                  </div>
                </div>`;
              }).join("")}
            </div>
          </div>`;
      }

      document.getElementById("studio-canvas").innerHTML = `
        <div class="studio-toolbar">
          <div style="display:flex; flex-wrap:wrap; align-items:center; gap:8px;">
            <span class="badge b-green" style="font-size:0.84rem; padding:5px 11px;">${this.studio.mode === "EXAM" ? "Câu " + (idx + 1) : "Soạn câu hỏi"}</span>
            <select style="width:auto; min-height:36px; padding:5px 10px; font-size:0.84rem;" onchange="App.studioChangeType(this.value)">
              ${Object.entries(U.TYPE_LABEL).map(function (kv) { return `<option value="${kv[0]}" ${q.type === kv[0] ? 'selected' : ''}>${kv[1]}</option>`; }).join("")}
            </select>
            ${this.studio.mode === "SINGLE_Q" ? `
              <select style="width:auto; min-height:36px; padding:5px 8px; font-size:0.82rem;" onchange="App.studioSetField('grade_code',this.value)">
                ${["K1","K2","K3","K4","K5"].map(function(g){return `<option value="${g}" ${q.grade_code===g?'selected':''}>${U.gradeName(g)}</option>`;}).join("")}
              </select>
              <select style="width:auto; min-height:36px; padding:5px 8px; font-size:0.82rem;" onchange="App.studioSetField('subject_code',this.value)">
                ${Object.entries(U.SUBJECT_LABEL).map(function(kv){return `<option value="${kv[0]}" ${q.subject_code===kv[0]?'selected':''}>${kv[1]}</option>`;}).join("")}
              </select>
            ` : ''}
            <select style="width:auto; min-height:36px; padding:5px 8px; font-size:0.82rem;" onchange="App.studioSetField('difficulty',this.value)">
              ${Object.entries(U.DIFF_LABEL).map(function(kv){return `<option value="${kv[0]}" ${q.difficulty===kv[0]?'selected':''}>${kv[1]}</option>`;}).join("")}
            </select>
          </div>
          <div style="display:flex; flex-wrap:wrap; align-items:center; gap:8px;">
            <input type="text" value="${U.esc(q.topic_tag || '')}" placeholder="Chủ đề kiến thức..." style="width:165px; min-height:36px; padding:5px 10px; font-size:0.82rem;" oninput="App.studioSetField('topic_tag',this.value)" />
            <div style="display:flex; align-items:center; gap:4px;">
              <input type="number" value="${q.points || 10}" min="1" style="width:66px; min-height:36px; padding:5px; text-align:center;" oninput="App.studioSetField('points',Number(this.value)||10)" />
              <span class="brand-sub">điểm</span>
            </div>
          </div>
        </div>

        <div class="studio-stage-card anim-enter">
          <div class="wz-prompt-box">
            ${p.img ? `<div class="prompt-media-frame" style="position:relative; margin-top:0;"><img src="${U.esc(p.img)}" alt="" /><button type="button" class="btn btn-danger-soft btn-sm" style="position:absolute;top:8px;right:8px;" onclick="App.studioSetPrompt('img','')">✕ Xóa ảnh</button></div>` : ''}
            ${p.audio ? `<div class="audio-bar"><audio controls src="${U.esc(p.audio)}"></audio><button type="button" class="btn btn-danger-soft btn-sm" onclick="App.studioSetPrompt('audio','')">✕</button></div>` : ''}

            <!-- Ô SOẠN ĐỀ BÀI TRỰC QUAN WYSIWYG — HIỆN THẲNG PHÂN SỐ, Ô TRỐNG & ĐƠN VỊ MŨ -->
            <div id="st-prompt-ed" class="rich-editor" contenteditable="true"
              data-placeholder="Nhập nội dung câu hỏi của bạn tại đây..."
              onfocus="App._activeRichEl=this"
              onclick="App.handleRichWidgetClick(event, 'prompt', 0)"
              oninput="App.syncPromptRich(this)">${U.deserializeToRichHtml(p.text || "")}</div>

            <div class="wz-format-bar">
              <input type="file" accept="image/*" id="st-prompt-file" class="hidden" onchange="App.studioUploadImg(this,'prompt',0)" />
              <button type="button" class="btn btn-ghost btn-sm" onclick="document.getElementById('st-prompt-file').click()">🖼 Thêm ảnh</button>
              <button type="button" class="btn btn-ghost btn-sm" onclick="App.studioPromptLinkImg()">🔗 Link ảnh</button>
              <button type="button" class="btn btn-ghost btn-sm" onclick="App.studioPromptAudio()">🔊 Audio</button>
              <button type="button" class="btn btn-blue-soft btn-sm" onmousedown="event.preventDefault()" onclick="App.openMathPalette('prompt', 0)">∑ Công thức Toán</button>
              ${(q.type === 'fill' || q.type === 'word_bank') ? `<button type="button" class="btn btn-accent btn-sm" onmousedown="event.preventDefault()" onclick="App.insertBlankIntoPrompt()">+ Chèn ô trống</button>` : ''}
            </div>
          </div>

          ${answerStageHtml}

          <div style="margin-top:16px; padding-top:14px; border-top:1.5px dashed var(--line);">
            <label class="fl" style="margin-top:0;">💡 Lời giải thích cho học sinh (Hiện sau khi nộp bài nếu được bật)</label>
            <input type="text" value="${U.esc(q.explain || '')}" placeholder="Nhập hướng dẫn giải ngắn gọn..." oninput="App.studioSetField('explain', this.value)" />
          </div>
        </div>`;
    },

    // ========================================================================
    // ĐỒNG BỘ WYSIWYG RICH EDITOR -> DATA CHUẨN
    // ========================================================================
    studioCurQ() { return this.studio.questions[this.studio.activeIdx]; },
    studioMarkDirty() { this.studioCurQ()._modified = true; },
    studioSetField(k, v) {
      const q = this.studioCurQ(); q[k] = v; q._modified = true;
      if (k === "points" && this.studio.mode === "EXAM") {
        const totalPts = this.studio.questions.reduce(function (s, x) { return s + Number(x.points || 10); }, 0);
        document.getElementById("st-pts-total").textContent = totalPts + " điểm";
      }
    },
    studioSetPrompt(k, v) { this.studioCurQ().prompt[k] = v; this.studioMarkDirty(); this.renderStudio(); },

    syncPromptRich(el) {
      const q = this.studioCurQ();
      const val = U.serializeRichEditor(el);
      q.prompt.text = val; q._modified = true;
      if (q.type === "fill" || q.type === "word_bank") {
        clearTimeout(this._blankSyncT);
        this._blankSyncT = setTimeout(function () {
          const curKeys = [...val.matchAll(/\{\{(\d+)\}\}/g)].map(function (m) { return m[1]; }).join(",");
          if (curKeys !== q._lastBlankKeys) { q._lastBlankKeys = curKeys; App.renderStudio(); }
        }, 450);
      }
    },
    syncMcqRich(oi, el) { this.studioCurQ().payload.options[oi].text = U.serializeRichEditor(el); this.studioMarkDirty(); },
    syncMatchRich(pi, side, el) { this.studioUpdateMatch(pi, side, "text", U.serializeRichEditor(el)); },
    syncPairGridRich(pi, sideIdx, el) { this.studioUpdatePairGrid(pi, sideIdx, U.serializeRichEditor(el)); },
    syncOrderGridRich(oi, el) { this.studioUpdateOrderGrid(oi, U.serializeRichEditor(el)); },

    syncTargetByKey(target, idx, editorEl) {
      if (target === "prompt") this.syncPromptRich(editorEl);
      else if (target === "mcq") this.syncMcqRich(idx, editorEl);
      else if (target === "ml") this.syncMatchRich(idx, "l", editorEl);
      else if (target === "mr") this.syncMatchRich(idx, "r", editorEl);
      else if (target === "pg0") this.syncPairGridRich(idx, 0, editorEl);
      else if (target === "pg1") this.syncPairGridRich(idx, 1, editorEl);
      else if (target === "og") this.syncOrderGridRich(idx, editorEl);
    },

    getRichElByTarget(target, idx) {
      if (target === "prompt") return document.getElementById("st-prompt-ed");
      if (target === "mcq") return document.getElementById("st-mcq-ed-" + idx);
      if (target === "ml") return document.getElementById("st-ml-ed-" + idx);
      if (target === "mr") return document.getElementById("st-mr-ed-" + idx);
      if (target === "pg0") return document.getElementById("st-pg-" + idx + "-0");
      if (target === "pg1") return document.getElementById("st-pg-" + idx + "-1");
      if (target === "og") return document.getElementById("st-og-" + idx);
      return null;
    },

    // Danh mục đầy đủ ký hiệu & đơn vị Toán Tiểu học (Lớp 1 -> Lớp 5)
    MATH_GROUPS: {
      ops: {
        label: "Phép tính & So sánh",
        items: ["+", "−", "×", "÷", "=", "≠", "<", ">", "≤", "≥", "±", "≈", "…", "(", ")", "⋮"]
      },
      area_vol: {
        label: "Diện tích & Thể tích",
        items: ["mm²", "cm²", "dm²", "m²", "dam²", "hm²", "km²", "ha", "mm³", "cm³", "dm³", "m³", "l", "ml"]
      },
      measure: {
        label: "Độ dài • Khối lượng • Thời gian",
        items: ["mm", "cm", "dm", "m", "dam", "hm", "km", "g", "dag", "hg", "kg", "yến", "tạ", "tấn", "giờ", "phút", "giây", "thế kỉ"]
      },
      geo: {
        label: "Hình học • Góc • %",
        items: ["°", "°C", "%", "∠", "⊥", "∥", "△", "□", "○", "π", "R", "d", "S", "P", "V"]
      },
      power_roman: {
        label: "Số mũ & Số La Mã",
        items: ["⁰", "¹", "²", "³", "⁴", "⁵", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII", "XV", "XX"]
      }
    },

    // Chèn ô trống trực quan NGAY TẠI VỊ TRÍ CON TRỎ CHUỘT (không bao giờ nhảy lên đầu câu)
    insertBlankIntoPrompt() {
      const el = document.getElementById("st-prompt-ed");
      if (!el) return;
      const saved = U.saveCaret(el) || U.getSavedRange(el);
      U.insertNodeAtCaret(el, '<span class="blank-widget" contenteditable="false" title="Vị trí chỗ trống"></span>', saved, true);
      this.syncPromptRich(el);
      this.renderStudio();
    },

    // Mở Bảng Công thức & Ký hiệu Toán Tiểu học (lưu cứng vị trí con trỏ trước khi mở modal!)
    openMathPalette(target, idx) {
      const editorEl = this.getRichElByTarget(target, idx);
      this._fracTarget = { target: target, idx: idx };
      this._editingFracNode = null;
      this._mathRange = editorEl ? (U.saveCaret(editorEl) || U.getSavedRange(editorEl)) : null;
      this.renderMathPaletteModal();
    },

    renderMathPaletteModal() {
      const bTab = this._mathBuilderTab || "frac";
      const cTab = this._mathTab || "ops";
      const groups = this.MATH_GROUPS;
      const activeGroup = groups[cTab] || groups.ops;

      this.openModal(`
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:10px;">
          <div>
            <h3 style="margin:0; font-weight:800;">∑ Công thức &amp; Ký hiệu Toán Tiểu học</h3>
            <div class="brand-sub">Tự động chèn ngay đúng vị trí bạn vừa đặt con trỏ chuột</div>
          </div>
          <button type="button" class="btn btn-ghost btn-sm" onclick="App.closeModal()">Đóng</button>
        </div>

        <div class="math-builder-box">
          <div class="math-builder-tabs">
            <button type="button" class="math-tab-btn ${bTab === 'frac' ? 'active' : ''}" onclick="App._mathBuilderTab='frac'; App.renderMathPaletteModal();">➗ Phân số (a/b)</button>
            <button type="button" class="math-tab-btn ${bTab === 'mixed' ? 'active' : ''}" onclick="App._mathBuilderTab='mixed'; App.renderMathPaletteModal();">🔢 Hỗn số (c a/b)</button>
          </div>
          <div class="math-frac-inline-form">
            ${bTab === 'mixed' ? `
              <div>
                <div class="brand-sub" style="text-align:center; margin-bottom:4px;">Phần nguyên</div>
                <input type="text" id="mp-whole" class="math-whole-input" value="1" placeholder="1" onkeydown="if(event.key==='Enter'){event.preventDefault();App.insertMathBuilderValue();}" />
              </div>` : ''}
            <div class="math-frac-stack">
              <input type="text" id="mp-num" value="1" placeholder="Tử số" onkeydown="if(event.key==='Enter'){event.preventDefault();App.insertMathBuilderValue();}" />
              <div class="math-frac-bar"></div>
              <input type="text" id="mp-den" value="4" placeholder="Mẫu số" onkeydown="if(event.key==='Enter'){event.preventDefault();App.insertMathBuilderValue();}" />
            </div>
            <button type="button" class="btn btn-primary" onclick="App.insertMathBuilderValue()">+ Chèn ${bTab === 'mixed' ? 'hỗn số' : 'phân số'}</button>
          </div>
        </div>

        <div class="math-cat-tabs">
          ${Object.entries(groups).map(function (kv) {
            return `<button type="button" class="math-tab-btn ${cTab === kv[0] ? 'active' : ''}" onclick="App._mathTab='${kv[0]}'; App.renderMathPaletteModal();">${U.esc(kv[1].label)}</button>`;
          }).join("")}
        </div>

        <div class="math-sym-grid">
          ${activeGroup.items.map(function (sym) {
            return `<button type="button" class="math-sym-btn" onclick="App.insertMathSymbol('${U.esc(sym)}')">${U.esc(sym)}</button>`;
          }).join("")}
        </div>

        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-top:14px; padding-top:10px; border-top:1px solid var(--line);">
          <label class="remember-label" style="font-size:0.84rem;">
            <input type="checkbox" ${this._mathKeepOpen ? 'checked' : ''} onchange="App._mathKeepOpen=this.checked" />
            <span>Giữ mở bảng để chèn liên tiếp nhiều ký hiệu</span>
          </label>
          <button type="button" class="btn btn-ghost btn-sm" onclick="App.closeModal()">Xong</button>
        </div>
      `, false);
    },

    insertMathBuilderValue() {
      const n = (document.getElementById("mp-num") && document.getElementById("mp-num").value || "").trim();
      const d = (document.getElementById("mp-den") && document.getElementById("mp-den").value || "").trim();
      if (!n || !d) return U.showToast("Vui lòng nhập đủ tử số và mẫu số!", "error");
      const isMixed = this._mathBuilderTab === "mixed";
      const w = isMixed ? (document.getElementById("mp-whole") && document.getElementById("mp-whole").value || "").trim() : "";
      if (isMixed && !w) return U.showToast("Vui lòng nhập phần nguyên của hỗn số!", "error");

      const editorEl = this.getRichElByTarget(this._fracTarget.target, this._fracTarget.idx);
      if (!editorEl) return;

      const fracHtml = '<span class="math-frac-widget" contenteditable="false" data-num="' + U.esc(n) + '" data-den="' + U.esc(d) + '" title="Nháy vào để sửa phân số"><span class="num">' + U.esc(n) + '</span><span class="den">' + U.esc(d) + '</span></span>';
      const html = isMixed ? (U.esc(w) + fracHtml) : fracHtml;

      U.insertNodeAtCaret(editorEl, html, this._mathRange, true);
      this._mathRange = U.getSavedRange(editorEl);
      this.syncTargetByKey(this._fracTarget.target, this._fracTarget.idx, editorEl);

      if (!this._mathKeepOpen) this.closeModal();
      else U.showToast("Đã chèn " + (isMixed ? w + " " : "") + n + "/" + d + " tại vị trí con trỏ!");
    },

    insertMathSymbol(sym) {
      const editorEl = this.getRichElByTarget(this._fracTarget.target, this._fracTarget.idx);
      if (!editorEl) return;
      const noSpaceAfter = ["(", "⁰", "¹", "²", "³", "⁴", "⁵", "°"].includes(sym);
      U.insertNodeAtCaret(editorEl, U.esc(sym), this._mathRange, !noSpaceAfter);
      this._mathRange = U.getSavedRange(editorEl);
      this.syncTargetByKey(this._fracTarget.target, this._fracTarget.idx, editorEl);

      if (!this._mathKeepOpen) this.closeModal();
      else U.showToast("Đã chèn ký hiệu: " + sym);
    },

    // Nháy trực tiếp vào 1 phân số đã chèn -> mở popup sửa Tử số / Mẫu số nhanh!
    handleRichWidgetClick(e, target, idx) {
      const fracEl = e.target.closest ? e.target.closest(".math-frac-widget") : null;
      if (!fracEl) return;
      e.preventDefault();
      e.stopPropagation();
      this._editingFracNode = fracEl;
      this.openFractionPopup(target, idx, fracEl.getAttribute("data-num") || "1", fracEl.getAttribute("data-den") || "4");
    },

    openFractionPopup(target, idx, initNum, initDen) {
      this._fracTarget = { target: target, idx: idx };
      if (initNum === undefined) this._editingFracNode = null;
      this.openModal(`
        <h3 style="margin:0 0 8px; font-weight:800;">➗ Sửa phân số</h3>
        <div style="display:flex; align-items:center; justify-content:center; padding:12px 0;">
          <div style="width:120px; display:flex; flex-direction:column; gap:8px; align-items:center;">
            <input type="text" id="fr-num" value="${U.esc(initNum !== undefined ? initNum : '1')}" style="text-align:center; font-size:1.2rem;" placeholder="Tử số" onkeydown="if(event.key==='Enter'){event.preventDefault();App.confirmInsertFraction();}" />
            <div style="width:100%; height:3px; background:var(--ink); border-radius:2px;"></div>
            <input type="text" id="fr-den" value="${U.esc(initDen !== undefined ? initDen : '4')}" style="text-align:center; font-size:1.2rem;" placeholder="Mẫu số" onkeydown="if(event.key==='Enter'){event.preventDefault();App.confirmInsertFraction();}" />
          </div>
        </div>
        <div style="display:flex; justify-content:flex-end; gap:8px; margin-top:12px;">
          ${this._editingFracNode ? '<button class="btn btn-danger-soft" onclick="App.deleteEditingFraction()">Xóa phân số</button>' : ''}
          <button class="btn btn-ghost" onclick="App.closeModal()">Hủy</button>
          <button class="btn btn-primary" onclick="App.confirmInsertFraction()">Cập nhật</button>
        </div>
      `, true);
      setTimeout(function () { const inp = document.getElementById("fr-num"); if (inp) { inp.focus(); inp.select(); } }, 60);
    },

    confirmInsertFraction() {
      const n = document.getElementById("fr-num").value.trim();
      const d = document.getElementById("fr-den").value.trim();
      if (!n || !d) return U.showToast("Nhập đủ tử số và mẫu số!", "error");
      const editorEl = this.getRichElByTarget(this._fracTarget.target, this._fracTarget.idx);
      if (this._editingFracNode) {
        this._editingFracNode.setAttribute("data-num", n);
        this._editingFracNode.setAttribute("data-den", d);
        this._editingFracNode.innerHTML = '<span class="num">' + U.esc(n) + '</span><span class="den">' + U.esc(d) + '</span>';
        this._editingFracNode = null;
      } else if (editorEl) {
        const html = '<span class="math-frac-widget" contenteditable="false" data-num="' + U.esc(n) + '" data-den="' + U.esc(d) + '" title="Nháy vào để sửa phân số"><span class="num">' + U.esc(n) + '</span><span class="den">' + U.esc(d) + '</span></span>';
        U.insertNodeAtCaret(editorEl, html, this._mathRange, true);
      }
      if (editorEl) this.syncTargetByKey(this._fracTarget.target, this._fracTarget.idx, editorEl);
      this.closeModal();
    },

    deleteEditingFraction() {
      const editorEl = this.getRichElByTarget(this._fracTarget.target, this._fracTarget.idx);
      if (this._editingFracNode) { this._editingFracNode.remove(); this._editingFracNode = null; }
      if (editorEl) this.syncTargetByKey(this._fracTarget.target, this._fracTarget.idx, editorEl);
      this.closeModal();
    },

    studioChangeType(newType) {
      const old = this.studioCurQ();
      const fresh = U.createBlankQuestion(newType, old.grade_code, old.subject_code);
      fresh.question_id = old.question_id; fresh.topic_tag = old.topic_tag;
      fresh.difficulty = old.difficulty; fresh.points = old.points;
      fresh.prompt = old.prompt; fresh.explain = old.explain; fresh._modified = true;
      if ((newType === "fill" || newType === "word_bank") && !/\{\{\d+\}\}/.test(fresh.prompt.text || "")) {
        fresh.prompt.text = (fresh.prompt.text ? fresh.prompt.text + " " : "") + "{{1}}";
      }
      this.studio.questions[this.studio.activeIdx] = fresh;
      this.renderStudio();
    },
    studioPromptLinkImg() { const url = prompt("Dán đường dẫn ảnh trực tiếp (Direct link):"); if (url && url.trim()) this.studioSetPrompt("img", url.trim()); },
    studioPromptAudio() { const url = prompt("Dán đường dẫn file âm thanh (MP3 / Google Drive):"); if (url && url.trim()) this.studioSetPrompt("audio", url.trim()); },
    async studioUploadImg(inp, target, idx) {
      const file = inp.files && inp.files[0]; if (!file) return;
      try {
        const url = await U.compressAndUploadImage(file, target === "prompt" ? 1200 : 600);
        const q = this.studioCurQ(); q._modified = true;
        if (target === "prompt") q.prompt.img = url;
        else if (target === "mcq") q.payload.options[idx].img = url;
        else if (target === "ml") q.payload.left[idx].img = url;
        else if (target === "mr") {
          const rid = q.answer.pairs[q.payload.left[idx].id];
          const r = q.payload.right.find(function (x) { return x.id === rid; });
          if (r) r.img = url;
        }
        this.renderStudio(); U.showToast("Đã nén & gắn ảnh thành công!");
      } catch (e) { U.showToast(e.message, "error"); }
      inp.value = "";
    },

    studioSetMcqCorrect(id) { this.studioCurQ().answer.correct = id; this.studioMarkDirty(); this.renderStudio(); },
    studioSetOptImg(i, v) { this.studioCurQ().payload.options[i].img = v.trim(); this.studioMarkDirty(); this.renderStudio(); },
    studioClearOptImg(i) { this.studioCurQ().payload.options[i].img = ""; this.studioMarkDirty(); this.renderStudio(); },
    studioSetTfCorrect(v) { this.studioCurQ().answer.correct = v; this.studioMarkDirty(); this.renderStudio(); },
    studioUpdateFillAns(k, v) {
      const q = this.studioCurQ(); if (!q.answer.blanks) q.answer.blanks = {};
      q.answer.blanks[k] = v.split("|").map(function (x) { return x.trim(); }).filter(Boolean);
      q.payload.blank_count = Object.keys(q.answer.blanks).length; q._modified = true;
    },
    studioUpdateWordBank(v) { this.studioCurQ().payload.bank = v.split(",").map(function (x) { return x.trim(); }).filter(Boolean); this.studioMarkDirty(); },
    studioUpdateWbAns(k, v) { const q = this.studioCurQ(); if (!q.answer.blanks) q.answer.blanks = {}; q.answer.blanks[k] = v.trim(); q._modified = true; },
    studioAddMatchPair() {
      const q = this.studioCurQ(); const n = q.payload.left.length + 1;
      const lid = "L" + Date.now().toString(36).slice(-3) + n, rid = "R" + Date.now().toString(36).slice(-3) + n;
      q.payload.left.push({ id: lid, text: "", img: "" }); q.payload.right.push({ id: rid, text: "", img: "" });
      q.answer.pairs[lid] = rid; q._modified = true; this.renderStudio();
    },
    studioRemoveMatchPair(pi) {
      const q = this.studioCurQ(); if (q.payload.left.length <= 2) return U.showToast("Cần ít nhất 2 cặp nối.", "error");
      const lid = q.payload.left[pi].id; const rid = q.answer.pairs[lid];
      q.payload.left.splice(pi, 1); q.payload.right = q.payload.right.filter(function (r) { return r.id !== rid; });
      delete q.answer.pairs[lid]; q._modified = true; this.renderStudio();
    },
    studioUpdateMatch(pi, side, field, v) {
      const q = this.studioCurQ(); const lid = q.payload.left[pi].id;
      if (side === "l") q.payload.left[pi][field] = v;
      else {
        const rid = q.answer.pairs[lid];
        const r = q.payload.right.find(function (x) { return x.id === rid; });
        if (r) r[field] = v;
      }
      q._modified = true; if (field === "img") this.renderStudio();
    },
    studioUpdateOrder(v) {
      const q = this.studioCurQ();
      const toks = v.split("|").map(function (x) { return x.trim(); }).filter(Boolean);
      q.payload.items = toks.map(function (t, i) { return { id: "w" + (i + 1), text: t, img: "" }; });
      q.answer = { correct_ids: q.payload.items.map(function (x) { return x.id; }), correct_text: toks.join(" ") };
      q._modified = true;
    },
    studioUpdateGroupTitle(gi, v) { this.studioCurQ().payload.groups[gi].title = v; this.studioMarkDirty(); },
    studioUpdateGroupItems(gid, v) {
      const q = this.studioCurQ();
      const keep = (q.payload.items || []).filter(function (it) { return q.answer.map[it.id] !== gid; });
      const newMap = {}; keep.forEach(function (it) { newMap[it.id] = q.answer.map[it.id]; });
      v.split(",").map(function (x) { return x.trim(); }).filter(Boolean).forEach(function (t, i) {
        const id = gid + "_t" + Date.now().toString(36).slice(-3) + i;
        keep.push({ id: id, text: t, img: "" }); newMap[id] = gid;
      });
      q.payload.items = keep; q.answer.map = newMap; q._modified = true; this.renderStudio();
    },
    studioAddPairGrid() {
      const q = this.studioCurQ(); const s = Date.now().toString(36).slice(-3);
      const a = "c" + s + "a", b = "c" + s + "b";
      q.payload.items.push({ id: a, text: "", img: "" }, { id: b, text: "", img: "" });
      q.answer.pairs.push([a, b]); q._modified = true; this.renderStudio();
    },
    studioRemovePairGrid(pi) {
      const q = this.studioCurQ(); if (q.answer.pairs.length <= 2) return U.showToast("Cần ít nhất 2 cặp.", "error");
      const pair = q.answer.pairs[pi]; q.answer.pairs.splice(pi, 1);
      q.payload.items = q.payload.items.filter(function (it) { return it.id !== pair[0] && it.id !== pair[1]; });
      q._modified = true; this.renderStudio();
    },
    studioUpdatePairGrid(pi, sideIdx, v) {
      const q = this.studioCurQ(); const id = q.answer.pairs[pi][sideIdx];
      const it = q.payload.items.find(function (x) { return x.id === id; });
      if (it) it.text = v; q._modified = true;
    },
    studioAddOrderGrid() {
      const q = this.studioCurQ(); const id = "v" + Date.now().toString(36).slice(-4);
      q.payload.items.push({ id: id, text: "", img: "" }); q.answer.correct_ids.push(id);
      q._modified = true; this.renderStudio();
    },
    studioRemoveOrderGrid(oi) {
      const q = this.studioCurQ(); if (q.answer.correct_ids.length <= 2) return U.showToast("Cần ít nhất 2 ô.", "error");
      const id = q.answer.correct_ids[oi]; q.answer.correct_ids.splice(oi, 1);
      q.payload.items = q.payload.items.filter(function (x) { return x.id !== id; });
      q._modified = true; this.renderStudio();
    },
    studioUpdateOrderGrid(oi, v) {
      const q = this.studioCurQ(); const id = q.answer.correct_ids[oi];
      const it = q.payload.items.find(function (x) { return x.id === id; });
      if (it) it.text = v; q._modified = true;
    },

    previewCurrentStudioQuestion() {
      this.previewQuestionAsStudent(this.studioCurQ(), "Xem trước câu đang soạn (Góc nhìn Học sinh)");
    },

    async saveStudioWork() {
      if (!this.studio) return;
      if (this.studio.mode === "SINGLE_Q") {
        const q = this.studio.questions[0];
        if (!q.prompt.text.trim() && !q.prompt.img) return U.showToast("Vui lòng nhập nội dung hoặc ảnh đề bài.", "error");
        U.showLoader("Đang lưu câu hỏi...");
        const res = await U.apiCall("teacher.saveQuestion", Object.assign({}, q, { default_points: q.points || 10 }));
        U.hideLoader();
        if (!res.ok) return U.showToast(res.message, "error");
        this.closeExamStudio(); await this.loadTeacherWorkspace(); this.switchTeacherTab("bank");
        U.showToast("Đã lưu câu hỏi vào Ngân hàng!");
        return;
      }

      const title = document.getElementById("st-ex-title").value.trim();
      const grade = document.getElementById("st-ex-grade").value;
      const subject = document.getElementById("st-ex-sub").value;
      const duration = Number(document.getElementById("st-ex-dur").value) || 20;
      if (!title) { document.getElementById("st-ex-title").focus(); return U.showToast("Vui lòng nhập Tên đề thi ở thanh trên cùng!", "error"); }

      const emptyIdx = this.studio.questions.findIndex(function (q) { return !((q.prompt && q.prompt.text && q.prompt.text.trim()) || (q.prompt && q.prompt.img)); });
      if (emptyIdx >= 0) {
        this.studio.activeIdx = emptyIdx; this.renderStudio();
        return U.showToast("Câu " + (emptyIdx + 1) + " chưa có nội dung đề bài!", "error");
      }

      U.showLoader("Đang lưu trọn bộ đề (" + this.studio.questions.length + " câu)...");
      const res = await U.apiCall("teacher.saveFullExam", {
        exam_id: this.studio.examId, title: title, grade_code: grade, subject_code: subject,
        duration_min: duration, grading_rule: this.studio.grading,
        questions: this.studio.questions.map(function (q) {
          return Object.assign({}, q, { grade_code: q.grade_code || grade, subject_code: q.subject_code || subject });
        })
      });
      U.hideLoader();
      if (!res.ok) return U.showToast(res.message, "error");
      this.activeExamId = res.data.exam_id; this.closeExamStudio();
      await this.loadTeacherWorkspace(); this.switchTeacherTab("exams");
      U.showToast("Đã lưu hoàn chỉnh bộ đề \"" + title + "\" (" + res.data.total_questions + " câu)!");
    },

    // NHẬP EXCEL, KHÓA HỌC, LỚP HỌC, BẢNG ĐIỂM
    downloadImportTemplate() {
      if (typeof XLSX === "undefined") return U.showToast("Không tải được thư viện xuất Excel.", "error");
      const sample = [
        { Khoi: "K3", Mon: "TOAN", ChuyenDe: "Phép cộng", MucDo: "M1", Dang: "mcq", Diem: 10, DeBai: "25 + 35 bằng bao nhiêu?", A: "50", B: "60", C: "70", D: "55", DapAnDung: "B", LoiGiai: "25 + 35 = 60" },
        { Khoi: "K3", Mon: "TOAN", ChuyenDe: "Điền số", MucDo: "M1", Dang: "fill", Diem: 10, DeBai: "Số liền sau của 99 là {{1}}.", A: "", B: "", C: "", D: "", DapAnDung: "100", LoiGiai: "99 + 1 = 100" }
      ];
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(sample), "Mau_Nhap_CauHoi");
      XLSX.writeFile(wb, "Mau_Nhap_CauHoi_Nhanh.xlsx");
      U.showToast("Đã tải file mẫu nhập Excel!");
    },
    async handleImportExcel(inp) {
      const file = inp.files && inp.files[0]; if (!file) return;
      if (typeof XLSX === "undefined") return U.showToast("Thiếu thư viện đọc Excel.", "error");
      try {
        const buf = await file.arrayBuffer();
        const wb = XLSX.read(buf);
        const rows = XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]]);
        const parsed = rows.map(function (r) {
          const type = String(r.Dang || "mcq").toLowerCase();
          if (type === "fill") {
            return {
              grade_code: String(r.Khoi || "K3"), subject_code: String(r.Mon || "TOAN"), topic_tag: String(r.ChuyenDe || "Nhập Excel"),
              difficulty: String(r.MucDo || "M1"), type: "fill", default_points: Number(r.Diem || 10),
              prompt: { text: String(r.DeBai || ""), img: "", audio: "" }, payload: { blank_count: 1 },
              answer: { blanks: { "1": String(r.DapAnDung || "").split("|").map(function (x) { return x.trim(); }) }, case_sensitive: false, trim_spaces: true },
              explain: String(r.LoiGiai || "")
            };
          }
          return {
            grade_code: String(r.Khoi || "K3"), subject_code: String(r.Mon || "TOAN"), topic_tag: String(r.ChuyenDe || "Nhập Excel"),
            difficulty: String(r.MucDo || "M1"), type: "mcq", default_points: Number(r.Diem || 10),
            prompt: { text: String(r.DeBai || ""), img: "", audio: "" },
            payload: { options: [{id:"A",text:String(r.A||""),img:""},{id:"B",text:String(r.B||""),img:""},{id:"C",text:String(r.C||""),img:""},{id:"D",text:String(r.D||""),img:""}] },
            answer: { correct: String(r.DapAnDung || "A").trim().toUpperCase() }, explain: String(r.LoiGiai || "")
          };
        }).filter(function (q) { return q.prompt.text; });
        U.showLoader("Đang nhập " + parsed.length + " câu hỏi...");
        const res = await U.apiCall("teacher.bulkImportQuestions", { questions: parsed });
        U.hideLoader();
        if (!res.ok) return U.showToast(res.message, "error");
        await this.loadTeacherWorkspace(); U.showToast("Đã nhập thành công " + res.data.imported + " câu hỏi!");
      } catch (e) { U.showToast("Lỗi đọc file Excel: " + e.message, "error"); }
      inp.value = "";
    },

    openCreateCourseModal() {
      this.openModal(`
        <h3 style="margin:0 0 6px; font-weight:800;">+ Tạo Khóa học / Bộ bài tập mới</h3>
        <label class="fl">Tên Khóa học</label><input type="text" id="nc-t" placeholder="VD: Luyện Violympic Toán Lớp 3" />
        <div class="form-grid-2">
          <div><label class="fl">Khối</label><select id="nc-g"><option value="K1">Khối 1</option><option value="K2">Khối 2</option><option value="K3" selected>Khối 3</option><option value="K4">Khối 4</option><option value="K5">Khối 5</option></select></div>
          <div><label class="fl">Môn</label><select id="nc-s"><option value="TOAN">Toán</option><option value="TV">Tiếng Việt</option><option value="TA">Tiếng Anh</option><option value="KNS">Kỹ năng sống</option></select></div>
        </div>
        <div class="form-grid-2">
          <div><label class="fl">Phạm vi truy cập</label><select id="nc-acc"><option value="PAID_COURSE">Khóa trả phí</option><option value="CLASS_ONLY">Nội bộ Lớp học</option><option value="PUBLIC_FREE">Mở miễn phí</option></select></div>
          <div><label class="fl">Học phí hiển thị</label><input type="text" id="nc-pr" value="199.000đ / 6 tháng" /></div>
        </div>
        <label class="fl">Gắn Lớp (nếu chọn Nội bộ Lớp học)</label>
        <select id="nc-cls"><option value="">— Không gắn lớp —</option>${this.teacherData.classes.map(function (c) { return `<option value="${c.class_id}">${U.esc(c.class_name)}</option>`; }).join("")}</select>
        <div style="display:flex; justify-content:flex-end; gap:8px; margin-top:16px;">
          <button class="btn btn-ghost" onclick="App.closeModal()">Hủy</button>
          <button class="btn btn-primary" onclick="App.confirmCreateCourse()">Tạo Khóa học</button>
        </div>
      `, true);
    },
    async confirmCreateCourse() {
      const title = document.getElementById("nc-t").value.trim();
      if (!title) return U.showToast("Nhập tên khóa học!", "error");
      U.showLoader("Đang tạo khóa học...");
      const res = await U.apiCall("teacher.saveCourse", {
        title: title, grade_code: document.getElementById("nc-g").value, subject_code: document.getElementById("nc-s").value,
        access_type: document.getElementById("nc-acc").value, price_display: document.getElementById("nc-pr").value,
        assigned_class_ids: document.getElementById("nc-cls").value
      });
      U.hideLoader();
      if (!res.ok) return U.showToast(res.message, "error");
      this.activeCourseId = res.data.course_id; this.closeModal();
      await this.loadTeacherWorkspace(); U.showToast("Đã tạo khóa học mới!");
    },

    renderTeacherCourses() {
      document.getElementById("tc-course-list").innerHTML = this.teacherData.courses.map(function (c) {
        const cnt = (c.topics || []).reduce(function (s, t) { return s + (t.attachedExams || []).length; }, 0);
        return `<div class="rec-card ${c.course_id === App.activeCourseId ? 'selected' : ''}" onclick="App.activeCourseId='${c.course_id}'; App.renderTeacherCourses();">
          <div class="rec-meta">
            <span class="badge ${c.access_type === 'PAID_COURSE' ? 'b-warn' : 'b-info'}">${c.access_type === 'PAID_COURSE' ? 'Khóa bán' : (c.access_type === 'CLASS_ONLY' ? 'Nội bộ lớp' : 'Miễn phí')}</span>
            <span class="badge b-green">${U.gradeName(c.grade_code)}</span>
          </div>
          <div class="rec-title">${U.esc(c.title)}</div>
          <div class="rec-meta">${(c.topics || []).length} Chủ đề • <b>${cnt} Bộ đề</b></div>
        </div>`;
      }).join("");
      this.renderTeacherCourseDetail();
    },

    renderTeacherCourseDetail() {
      const c = this.teacherData.courses.find(function (x) { return x.course_id === App.activeCourseId; });
      const box = document.getElementById("tc-course-detail");
      if (!c) { box.innerHTML = '<div class="card">Chọn 1 khóa học ở cột trái.</div>'; return; }
      box.innerHTML = `
        <div class="card">
          <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:10px;">
            <div>
              <span class="badge b-green">${U.gradeName(c.grade_code)}</span>
              <span class="badge ${c.access_type === 'PAID_COURSE' ? 'b-warn' : 'b-info'}">${U.esc(c.price_display || c.access_type)}</span>
              <h2 class="card-title" style="margin:6px 0 0;">${U.esc(c.title)}</h2>
            </div>
            <button class="btn btn-primary btn-sm" onclick="App.addTopicPrompt('${c.course_id}')">+ Thêm Chủ đề</button>
          </div>
        </div>
        ${(c.topics || []).map(function (t) {
          return `<div class="topic-box">
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
              <h3 style="margin:0; font-size:1rem; font-weight:800; color:var(--primary-dark);">📁 ${U.esc(t.title)}</h3>
              <button class="btn btn-accent btn-sm" onclick="App.openAttachExamModal('${c.course_id}','${t.topic_id}','${U.esc(t.title)}')">+ Gắn Bộ đề vào Chủ đề</button>
            </div>
            ${(t.attachedExams || []).map(function (ae, i) {
              const ex = App.teacherData.exams.find(function (e) { return e.exam_id === ae.exam_id; }) || { title: "Bộ đề", items: [] };
              return `<div class="attached-exam">
                <div>
                  <span class="badge b-green">Bài ${i + 1}</span>
                  <span class="badge b-info">${U.MODE_LABEL[ae.mode] || ae.mode}</span>
                  ${ae.is_trial ? '<span class="badge b-warn">⭐ Học thử</span>' : ''}
                  <div style="font-weight:800; margin-top:3px;">${U.esc(ex.title)} (${(ex.items || []).length} câu)</div>
                  <div class="brand-sub">Xem đáp án: <b>${U.REV_LABEL[ae.review_policy] || ae.review_policy}</b></div>
                </div>
                <button class="btn btn-danger-soft btn-sm" onclick="App.detachCourseExam('${ae.ce_id}')">Gỡ</button>
              </div>`;
            }).join("") || '<div class="brand-sub" style="margin-top:8px;">Chưa gắn bộ đề nào.</div>'}
          </div>`;
        }).join("")}`;
    },

    async addTopicPrompt(cid) {
      const title = prompt("Nhập tên Chủ đề mới:"); if (!title || !title.trim()) return;
      U.showLoader("Đang thêm chủ đề...");
      const res = await U.apiCall("teacher.saveTopic", { course_id: cid, title: title.trim() });
      U.hideLoader();
      if (!res.ok) return U.showToast(res.message, "error");
      await this.loadTeacherWorkspace(); U.showToast("Đã thêm Chủ đề mới!");
    },

    openAttachExamModal(cid, tid, ttitle) {
      this._attTarget = { cid: cid, tid: tid };
      this.openModal(`
        <h3 style="margin:0 0 6px; font-weight:800;">🔗 Gắn Bộ đề vào Chủ đề</h3>
        <div class="brand-sub">Chủ đề: <b>${U.esc(ttitle)}</b></div>
        <label class="fl">Chọn Bộ đề</label>
        <select id="att-ex">${this.teacherData.exams.map(function (e) { return `<option value="${e.exam_id}">${U.esc(e.title)} (${(e.items || []).length} câu)</option>`; }).join("")}</select>
        <div class="form-grid-2">
          <div><label class="fl">Chế độ giao bài</label><select id="att-mode"><option value="PRACTICE">Ôn luyện</option><option value="EXAM">Thi online (bấm giờ)</option><option value="HOMEWORK">Bài tập về nhà</option></select></div>
          <div><label class="fl">Quy tắc chấm câu nhiều ý</label><select id="att-rule"><option value="STRICT">Chấm chặt kiểu thi</option><option value="PARTIAL">Chấm điểm thành phần</option></select></div>
        </div>
        <div class="form-grid-2">
          <div><label class="fl">Quyền xem đáp án sau nộp</label><select id="att-rev"><option value="IMMEDIATE_FULL">Hiện ngay đáp án & lời giải</option><option value="AFTER_CLOSE">Mở sau khi hết đợt thi</option><option value="SCORE_AND_WRONG_ONLY">Chỉ báo điểm & câu sai</option></select></div>
          <div><label class="fl">Kiểu hiển thị</label><select id="att-disp"><option value="ONE_BY_ONE">Từng câu một</option><option value="SCROLL_LIST">Cuộn danh sách</option></select></div>
        </div>
        <label class="check-card" style="margin-top:10px;"><span>Mở làm <b>Đề học thử miễn phí</b></span><input type="checkbox" id="att-trial" /></label>
        <div style="display:flex; justify-content:flex-end; gap:8px; margin-top:14px;">
          <button class="btn btn-ghost" onclick="App.closeModal()">Hủy</button>
          <button class="btn btn-primary" onclick="App.confirmAttachExam()">Gắn vào Chủ đề</button>
        </div>
      `, true);
    },
    async confirmAttachExam() {
      U.showLoader("Đang gắn bộ đề...");
      const res = await U.apiCall("teacher.attachExamToTopic", {
        course_id: this._attTarget.cid, topic_id: this._attTarget.tid,
        exam_id: document.getElementById("att-ex").value, mode: document.getElementById("att-mode").value,
        grading_rule: document.getElementById("att-rule").value, review_policy: document.getElementById("att-rev").value,
        display_mode: document.getElementById("att-disp").value, is_trial: document.getElementById("att-trial").checked
      });
      U.hideLoader();
      if (!res.ok) return U.showToast(res.message, "error");
      this.closeModal(); await this.loadTeacherWorkspace(); U.showToast("Đã gắn Bộ đề vào Chủ đề!");
    },
    async detachCourseExam(ceId) {
      if (!confirm("Gỡ bộ đề này khỏi chủ đề?")) return;
      U.showLoader("Đang gỡ..."); await U.apiCall("teacher.detachCourseExam", { ce_id: ceId }); U.hideLoader();
      await this.loadTeacherWorkspace(); U.showToast("Đã gỡ khỏi chủ đề!");
    },

    renderTeacherClasses() {
      document.getElementById("tc-classes-table").innerHTML = `
        <table>
          <thead><tr><th>Tên Lớp</th><th>Khối</th><th>Năm học</th><th>Số học sinh</th></tr></thead>
          <tbody>${this.teacherData.classes.map(function (c) {
            const cnt = App.teacherData.classMembers.filter(function (m) { return m.class_id === c.class_id; }).length;
            return `<tr><td><b>${U.esc(c.class_name)}</b></td><td><span class="badge b-green">${U.gradeName(c.grade_code)}</span></td><td>${U.esc(c.academic_year || "")}</td><td><b>${cnt} học sinh</b></td></tr>`;
          }).join("")}</tbody>
        </table>`;
    },
    async createClassPrompt() {
      const name = prompt("Nhập tên Lớp mới:"); if (!name || !name.trim()) return;
      U.showLoader("Đang tạo lớp...");
      const res = await U.apiCall("teacher.saveClass", { class_name: name.trim(), grade_code: "K3" });
      U.hideLoader();
      if (!res.ok) return U.showToast(res.message, "error");
      await this.loadTeacherWorkspace(); U.showToast("Đã tạo lớp mới!");
    },
    openClassStudentModal() {
      if (!this.teacherData.classes.length) return U.showToast("Hãy tạo ít nhất 1 lớp trước!", "error");
      this.openModal(`
        <h3 style="margin:0 0 6px; font-weight:800;">+ Tạo tài khoản Học sinh vào Lớp</h3>
        <label class="fl">Chọn Lớp</label>
        <select id="cs-cls">${this.teacherData.classes.map(function (c) { return `<option value="${c.class_id}">${U.esc(c.class_name)}</option>`; }).join("")}</select>
        <label class="fl">Tên đăng nhập học sinh</label><input type="text" id="cs-u" placeholder="VD: hs_minhanh" />
        <label class="fl">Họ và tên học sinh</label><input type="text" id="cs-n" placeholder="VD: Phạm Minh Anh" />
        <div class="form-grid-2">
          <div><label class="fl">Mật khẩu ban đầu</label><input type="text" id="cs-p" value="123456" /></div>
          <div><label class="fl">Hạn tài khoản</label><input type="date" id="cs-e" value="${U.esc(this.user.expires_at || '2027-06-30')}" /></div>
        </div>
        <div style="display:flex; justify-content:flex-end; gap:8px; margin-top:16px;">
          <button class="btn btn-ghost" onclick="App.closeModal()">Hủy</button>
          <button class="btn btn-primary" onclick="App.confirmCreateClassStudent()">Tạo &amp; Thêm vào lớp</button>
        </div>
      `, true);
    },
    async confirmCreateClassStudent() {
      U.showLoader("Đang tạo tài khoản...");
      const res = await U.apiCall("teacher.createClassStudent", {
        class_id: document.getElementById("cs-cls").value, username: document.getElementById("cs-u").value.trim(),
        full_name: document.getElementById("cs-n").value.trim(), password: document.getElementById("cs-p").value.trim(),
        expires_at: document.getElementById("cs-e").value
      });
      U.hideLoader();
      if (!res.ok) return U.showToast(res.message, "error");
      this.closeModal(); await this.loadTeacherWorkspace(); U.showToast("Đã thêm học sinh vào lớp!");
    },

    renderTeacherScores() {
      const subs = this.teacherData.submissions || [];
      document.getElementById("tc-scores-table").innerHTML = subs.length ? `
        <table>
          <thead><tr><th>Học sinh</th><th>Tên bài thi / bài tập</th><th>Điểm số</th><th>Số câu đúng</th><th>Thời gian</th><th>Nộp lúc</th></tr></thead>
          <tbody>${subs.map(function (s) {
            return `<tr><td><b>${U.esc(s.student_name)}</b></td><td>${U.esc(s.exam_title || s.exam_code)}</td><td><b style="color:var(--primary);">${s.score}/${s.max_score}</b></td><td>${U.esc(s.correct_count)}</td><td>${s.duration_sec} giây</td><td>${U.esc(s.submitted_at)}</td></tr>`;
          }).join("")}</tbody>
        </table>` : '<div style="padding:18px; text-align:center;" class="brand-sub">Chưa có bài nộp nào.</div>';
    },
    exportTeacherScoresExcel() {
      if (typeof XLSX === "undefined") return U.showToast("Không tải được thư viện xuất Excel.", "error");
      const clean = (this.teacherData.submissions || []).map(function (s) {
        return { HocSinh: s.student_name, TenBai: s.exam_title || s.exam_code, Diem: s.score, TongDiem: s.max_score, SoCauDung: s.correct_count, ThoiGianGiay: s.duration_sec, NopLuc: s.submitted_at };
      });
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(clean), "Bang_Diem");
      XLSX.writeFile(wb, "Bang_Diem_Lop.xlsx");
      U.showToast("Đã xuất bảng điểm ra Excel!");
    }
  });
})();
