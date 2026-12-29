/**
 * ============================================================================
 * MODULE 4: XÁC THỰC, GHI NHỚ ĐĂNG NHẬP, PHÂN HỆ QUẢN TRỊ (ADMIN) & KHỞI CHẠY
 * ============================================================================
 */
(function () {
  const U = window.AppUtils;

  Object.assign(window.App, {
    user: null,
    pubConfig: {
      siteName: (window.APP_CONFIG && window.APP_CONFIG.DEFAULT_SITE_NAME) || "Học Vui Tiểu Học Online",
      siteLogoUrl: "",
      contactBuy: ""
    },
    adminData: null,

    async init() {
      // Khôi phục tên đăng nhập đã ghi nhớ (trình quản lý mật khẩu trình duyệt tự điền mật khẩu an toàn)
      const savedUser = localStorage.getItem("WTH_LAST_USER") || "";
      const userInp = document.getElementById("lg-user");
      if (savedUser && userInp) userInp.value = savedUser;

      if (U.getApiUrl()) {
        const cfgRes = await U.apiCall("getPublicConfig");
        if (cfgRes.ok && cfgRes.data) this.applyPublicConfig(cfgRes.data);

        const savedToken = U.getStoredToken();
        if (savedToken) {
          U.showLoader("Đang tải thông tin tài khoản...");
          const me = await U.apiCall("me");
          U.hideLoader();
          if (me.ok && me.data && me.data.user) {
            this.user = me.data.user;
            if (me.data.config) this.applyPublicConfig(me.data.config);
            this.enterRoleScreen(this.user.role);
            return;
          }
        }
      }
      this.showLoginScreen();
    },

    applyPublicConfig(cfg) {
      this.pubConfig = Object.assign(this.pubConfig, cfg);
      document.title = this.pubConfig.siteName;
      document.getElementById("login-site-name").textContent = this.pubConfig.siteName;
      document.getElementById("st-site-name").textContent = this.pubConfig.siteName;
      if (this.pubConfig.siteLogoUrl) {
        const imgTag = '<img src="' + U.esc(this.pubConfig.siteLogoUrl) + '" alt="logo" />';
        document.getElementById("login-logo-box").innerHTML = imgTag;
        document.getElementById("st-logo").innerHTML = imgTag;
      }
    },

    showLoginScreen() {
      ["scr-login", "scr-student", "scr-teacher", "scr-studio", "scr-admin"].forEach(function (id) {
        document.getElementById(id).classList.toggle("hidden", id !== "scr-login");
      });
    },

    toggleLoginPw() {
      const inp = document.getElementById("lg-pass");
      const btn = document.getElementById("lg-eye-btn");
      if (!inp) return;
      const showing = inp.type === "text";
      inp.type = showing ? "password" : "text";
      if (btn) btn.textContent = showing ? "👁" : "🙈";
    },

    async login() {
      const username = document.getElementById("lg-user").value.trim();
      const password = document.getElementById("lg-pass").value;
      const remember = Boolean(document.getElementById("lg-remember") && document.getElementById("lg-remember").checked);

      U.showLoader("Đang đăng nhập...");
      const res = await U.apiCall("login", {
        username: username,
        password: password,
        deviceInfo: navigator.userAgent.slice(0, 100)
      });
      U.hideLoader();
      if (!res.ok) return U.showToast(res.message || "Đăng nhập thất bại.", "error");

      U.setStoredToken(res.data.token, remember);
      if (remember) localStorage.setItem("WTH_LAST_USER", username);
      else localStorage.removeItem("WTH_LAST_USER");

      // Gợi ý trình duyệt lưu mật khẩu vào trình quản lý mật khẩu chuẩn bảo mật (Credential Management API)
      try {
        if (remember && window.PasswordCredential && navigator.credentials) {
          const cred = new PasswordCredential({ id: username, password: password, name: res.data.user.full_name || username });
          navigator.credentials.store(cred).catch(function () {});
        }
      } catch (e) {}

      this.user = res.data.user;
      if (res.data.config) this.applyPublicConfig(res.data.config);
      U.showToast("Xin chào " + this.user.full_name + "!");
      this.enterRoleScreen(this.user.role);
    },

    async logout() {
      U.showLoader("Đang đăng xuất...");
      await U.apiCall("logout");
      U.hideLoader();
      clearInterval(this.quiz && this.quiz.timerInt);
      this.quiz = null; this.user = null; this.studio = null;
      U.setStoredToken("", false);
      this.showLoginScreen();
      U.showToast("Đã đăng xuất an toàn.");
    },

    openChangePwModal() {
      this.openModal(`
        <h3 style="margin:0 0 6px; font-weight:800;">🔑 Đổi mật khẩu</h3>
        <label class="fl">Mật khẩu hiện tại</label><input type="password" id="cpw-old" autocomplete="current-password" />
        <label class="fl">Mật khẩu mới (tối thiểu 6 ký tự)</label><input type="password" id="cpw-new" autocomplete="new-password" />
        <div style="display:flex; justify-content:flex-end; gap:8px; margin-top:16px;">
          <button class="btn btn-ghost" onclick="App.closeModal()">Hủy</button>
          <button class="btn btn-primary" onclick="App.confirmChangePw()">Lưu mật khẩu</button>
        </div>
      `, true);
    },
    async confirmChangePw() {
      const o = document.getElementById("cpw-old").value;
      const n = document.getElementById("cpw-new").value;
      if (n.length < 6) return U.showToast("Mật khẩu mới phải từ 6 ký tự trở lên.", "error");
      U.showLoader("Đang cập nhật...");
      const res = await U.apiCall("changePassword", { oldPassword: o, newPassword: n });
      U.hideLoader();
      if (!res.ok) return U.showToast(res.message, "error");
      this.closeModal();
      U.showToast("Đã đổi mật khẩu thành công!");
    },

    enterRoleScreen(role) {
      ["scr-login", "scr-student", "scr-teacher", "scr-studio", "scr-admin"].forEach(function (id) {
        document.getElementById(id).classList.add("hidden");
      });
      if (role === "ADMIN") {
        document.getElementById("scr-admin").classList.remove("hidden");
        document.getElementById("ad-user-meta").textContent = this.user.full_name;
        this.loadAdminDashboard();
      } else if (role === "TEACHER") {
        document.getElementById("scr-teacher").classList.remove("hidden");
        document.getElementById("tc-user-meta").textContent = this.user.full_name + (this.user.expires_at ? " • Hạn TK: " + this.user.expires_at : "");
        document.getElementById("tc-back-admin-btn").classList.toggle("hidden", this.user.role !== "ADMIN");
        this.loadTeacherWorkspace();
      } else {
        document.getElementById("scr-student").classList.remove("hidden");
        document.getElementById("st-user-meta").textContent = this.user.full_name;
        document.getElementById("st-hero-greet").textContent = "Góc học tập của " + this.user.full_name;
        document.getElementById("st-exp-pill").textContent = "● Hạn TK: " + (this.user.expires_at || "Đang hoạt động");
        this.switchStudentTab("hub");
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
    },

    // ========================================================================
    // PHÂN HỆ QUẢN TRỊ VIÊN (ADMIN)
    // ========================================================================
    switchAdminTab(tab) {
      ["users", "config", "audit"].forEach(function (t) {
        document.getElementById("ad-pane-" + t).classList.toggle("hidden", t !== tab);
        document.getElementById("ad-tab-" + t).classList.toggle("active", t === tab);
      });
    },

    async loadAdminDashboard() {
      U.showLoader("Đang tải dữ liệu quản trị...");
      const res = await U.apiCall("admin.getDashboard");
      U.hideLoader();
      if (!res.ok) return U.showToast(res.message, "error");
      this.adminData = res.data;
      this.renderAdminUI();
    },

    renderAdminUI() {
      const d = this.adminData; const k = d.kpi;
      document.getElementById("ad-kpi-grid").innerHTML = `
        <div class="kpi-card" style="--kpi-color:var(--primary);"><div class="kpi-label">Tài khoản hoạt động</div><div class="kpi-val">${k.activeUsers} / ${k.totalUsers}</div><div class="kpi-sub">Admin • Giáo viên • Học sinh</div></div>
        <div class="kpi-card" style="--kpi-color:var(--info);"><div class="kpi-label">Học liệu hệ thống</div><div class="kpi-val">${k.qCount} / ${k.exCount}</div><div class="kpi-sub">${k.qCount} Câu hỏi • ${k.exCount} Bộ đề • ${k.courseCount} Khóa</div></div>
        <div class="kpi-card" style="--kpi-color:var(--warn);"><div class="kpi-label">Lượt làm bài &amp; Khóa bán</div><div class="kpi-val">${k.subCount} / ${k.enrollmentCount}</div><div class="kpi-sub">${k.subCount} Bài nộp • ${k.enrollmentCount} Kích hoạt khóa</div></div>
        <div class="kpi-card" style="--kpi-color:var(--danger);"><div class="kpi-label">Nhật ký hoạt động</div><div class="kpi-val">${(d.auditLogs || []).length}</div><div class="kpi-sub">Giám sát thiết bị &amp; bảo mật</div></div>
      `;

      document.getElementById("ad-users-table").innerHTML = `
        <table>
          <thead><tr><th>Tài khoản</th><th>Họ tên</th><th>Vai trò</th><th>Trạng thái</th><th>Hạn TK</th><th>Khóa học đã mở</th><th>Thao tác</th></tr></thead>
          <tbody>${d.users.map(function (u) {
            const enrs = d.enrollments.filter(function (e) { return e.user_id === u.user_id && e.status === "ACTIVE"; });
            return `<tr>
              <td><code>${U.esc(u.username)}</code></td>
              <td><b>${U.esc(u.full_name)}</b><div class="brand-sub">${U.esc(u.note || "")}</div></td>
              <td><span class="badge ${u.role === 'ADMIN' ? 'b-warn' : (u.role === 'TEACHER' ? 'b-info' : 'b-muted')}">${U.esc(u.role)}</span></td>
              <td><span class="badge ${u.status === 'ACTIVE' ? 'b-green' : 'b-danger'}">${u.status === 'ACTIVE' ? 'Hoạt động' : 'Đã khóa'}</span></td>
              <td>${U.esc(u.expires_at)}</td>
              <td>${enrs.length ? enrs.map(function (e) {
                const c = d.courses.find(function (x) { return x.course_id === e.course_id; });
                return `<span class="badge b-green" style="margin:2px;">${U.esc(c ? c.title : e.course_id)} (${U.esc(e.expires_at)})</span>`;
              }).join("") : '<span class="brand-sub">—</span>'}</td>
              <td style="white-space:nowrap;">${u.role !== 'ADMIN' ? `<button class="btn ${u.status === 'ACTIVE' ? 'btn-danger-soft' : 'btn-primary'} btn-sm" onclick="App.toggleUserStatus('${u.user_id}')">${u.status === 'ACTIVE' ? 'Khóa' : 'Mở khóa'}</button>` : ''}</td>
            </tr>`;
          }).join("")}</tbody>
        </table>`;

      document.getElementById("cfg-site-name").value = d.config.SITE_NAME || "";
      document.getElementById("cfg-logo-url").value = d.config.SITE_LOGO_URL || "";
      document.getElementById("cfg-buy-contact").value = d.config.BUY_COURSE_CONTACT || "";
      document.getElementById("cfg-switch-warn").value = d.config.MAX_DEVICE_SWITCH_WARN || "4";
      document.getElementById("cfg-ttl-hours").value = d.config.SESSION_TTL_HOURS || "12";

      document.getElementById("ad-cat-table").innerHTML = `
        <table><thead><tr><th>Phân loại</th><th>Tên danh mục</th><th>Trạng thái</th></tr></thead>
        <tbody>${(d.categories || []).map(function (c) {
          return `<tr><td><span class="badge b-info">${c.category_type === 'GRADE' ? 'Khối lớp' : 'Môn học'}</span></td><td><b>${U.esc(c.name)}</b></td><td><span class="badge b-green">Hoạt động</span></td></tr>`;
        }).join("")}</tbody></table>`;

      document.getElementById("ad-audit-table").innerHTML = `
        <table><thead><tr><th>Sự kiện</th><th>Đối tượng</th><th>Chi tiết</th><th>Thời gian</th></tr></thead>
        <tbody>${(d.auditLogs || []).map(function (l) {
          return `<tr><td><span class="badge b-warn">${U.esc(l.event_type)}</span></td><td><code>${U.esc(l.target_id)}</code></td><td>${U.esc(l.detail)}</td><td>${U.esc(l.created_at)}</td></tr>`;
        }).join("")}</tbody></table>`;
    },

    openUserModal() {
      this.openModal(`
        <h3 style="margin:0 0 6px; font-weight:800;">+ Tạo tài khoản mới</h3>
        <div class="form-grid-2">
          <div><label class="fl">Tên đăng nhập</label><input type="text" id="au-u" placeholder="VD: gv_hoa" /></div>
          <div><label class="fl">Mật khẩu ban đầu</label><input type="text" id="au-p" value="123456" /></div>
        </div>
        <label class="fl">Họ và tên</label><input type="text" id="au-n" placeholder="VD: Cô Nguyễn Thị Hoa" />
        <div class="form-grid-2">
          <div><label class="fl">Vai trò</label><select id="au-r"><option value="USER">Học sinh (USER)</option><option value="TEACHER">Giáo viên (TEACHER)</option><option value="ADMIN">Quản trị (ADMIN)</option></select></div>
          <div><label class="fl">Ngày hết hạn</label><input type="date" id="au-e" value="2027-06-30" /></div>
        </div>
        <label class="fl">Ghi chú</label><input type="text" id="au-nt" placeholder="VD: Giáo viên Khối 4" />
        <div style="display:flex; justify-content:flex-end; gap:8px; margin-top:16px;">
          <button class="btn btn-ghost" onclick="App.closeModal()">Hủy</button>
          <button class="btn btn-primary" onclick="App.confirmSaveUser()">Tạo tài khoản</button>
        </div>
      `, true);
    },
    async confirmSaveUser() {
      U.showLoader("Đang tạo tài khoản...");
      const res = await U.apiCall("admin.saveUser", {
        username: document.getElementById("au-u").value.trim(), password: document.getElementById("au-p").value.trim(),
        full_name: document.getElementById("au-n").value.trim(), role: document.getElementById("au-r").value,
        expires_at: document.getElementById("au-e").value, note: document.getElementById("au-nt").value.trim()
      });
      U.hideLoader();
      if (!res.ok) return U.showToast(res.message, "error");
      this.closeModal(); await this.loadAdminDashboard(); U.showToast("Đã tạo tài khoản thành công!");
    },
    async toggleUserStatus(uid) {
      U.showLoader("Đang cập nhật...");
      const res = await U.apiCall("admin.toggleUserStatus", { user_id: uid });
      U.hideLoader();
      if (!res.ok) return U.showToast(res.message, "error");
      await this.loadAdminDashboard(); U.showToast("Đã cập nhật trạng thái tài khoản!");
    },
    openGrantCourseModal() {
      const students = this.adminData.users.filter(function (u) { return u.role === "USER"; });
      this.openModal(`
        <h3 style="margin:0 0 6px; font-weight:800;">🎓 Kích hoạt Khóa học cho Học sinh</h3>
        <label class="fl">Chọn Học sinh</label>
        <select id="gc-u">${students.map(function (u) { return `<option value="${u.user_id}">${U.esc(u.full_name)} (${U.esc(u.username)})</option>`; }).join("")}</select>
        <label class="fl">Chọn Khóa học</label>
        <select id="gc-c">${this.adminData.courses.map(function (c) { return `<option value="${c.course_id}">${U.esc(c.title)}</option>`; }).join("")}</select>
        <div class="form-grid-2">
          <div><label class="fl">Hết hạn ngày</label><input type="date" id="gc-e" value="2027-06-30" /></div>
          <div><label class="fl">Ghi chú</label><input type="text" id="gc-n" value="Đã thanh toán" /></div>
        </div>
        <div style="display:flex; justify-content:flex-end; gap:8px; margin-top:16px;">
          <button class="btn btn-ghost" onclick="App.closeModal()">Hủy</button>
          <button class="btn btn-primary" onclick="App.confirmGrantCourse()">Kích hoạt ngay</button>
        </div>
      `, true);
    },
    async confirmGrantCourse() {
      U.showLoader("Đang kích hoạt...");
      const res = await U.apiCall("admin.grantEnrollment", {
        user_id: document.getElementById("gc-u").value, course_id: document.getElementById("gc-c").value,
        expires_at: document.getElementById("gc-e").value, order_note: document.getElementById("gc-n").value
      });
      U.hideLoader();
      if (!res.ok) return U.showToast(res.message, "error");
      this.closeModal(); await this.loadAdminDashboard(); U.showToast("Đã kích hoạt khóa học!");
    },
    openBatchModal() {
      this.openModal(`
        <h3 style="margin:0 0 6px; font-weight:800;">⚡ Tạo Lô Tài Khoản Bán Khóa Học</h3>
        <div class="brand-sub">Sinh hàng loạt tài khoản kèm mật khẩu gắn sẵn vào khóa học và tải ngay file Excel.</div>
        <label class="fl">Chọn Khóa học</label>
        <select id="bm-c">${this.adminData.courses.map(function (c) { return `<option value="${c.course_id}">${U.esc(c.title)}</option>`; }).join("")}</select>
        <div class="form-grid-3">
          <div><label class="fl">Tiền tố TK</label><input type="text" id="bm-p" value="khoa3_" /></div>
          <div><label class="fl">Số lượng</label><input type="number" id="bm-q" value="10" min="1" max="100" /></div>
          <div><label class="fl">Hạn (ngày)</label><input type="number" id="bm-d" value="180" min="7" /></div>
        </div>
        <div style="display:flex; justify-content:flex-end; gap:8px; margin-top:16px;">
          <button class="btn btn-ghost" onclick="App.closeModal()">Hủy</button>
          <button class="btn btn-primary" onclick="App.confirmBatchCreate()">⚡ Tạo lô &amp; Tải Excel</button>
        </div>
      `, true);
    },
    async confirmBatchCreate() {
      U.showLoader("Đang tạo lô tài khoản...");
      const res = await U.apiCall("admin.batchCreateEnroll", {
        course_id: document.getElementById("bm-c").value, prefix: document.getElementById("bm-p").value.trim(),
        quantity: Number(document.getElementById("bm-q").value) || 5, days: Number(document.getElementById("bm-d").value) || 180
      });
      U.hideLoader();
      if (!res.ok) return U.showToast(res.message, "error");
      this.closeModal(); await this.loadAdminDashboard();
      if (typeof XLSX !== "undefined" && res.data.accounts) {
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(res.data.accounts), "Lo_TaiKhoan");
        XLSX.writeFile(wb, res.data.batch_code + "_MatKhau.xlsx");
      }
      U.showToast("Đã tạo lô " + res.data.accounts.length + " tài khoản & tải file Excel!");
    },
    async saveAdminConfig() {
      U.showLoader("Đang lưu cấu hình...");
      const res = await U.apiCall("admin.saveConfig", {
        SITE_NAME: document.getElementById("cfg-site-name").value.trim(),
        SITE_LOGO_URL: document.getElementById("cfg-logo-url").value.trim(),
        BUY_COURSE_CONTACT: document.getElementById("cfg-buy-contact").value.trim(),
        MAX_DEVICE_SWITCH_WARN: document.getElementById("cfg-switch-warn").value,
        SESSION_TTL_HOURS: document.getElementById("cfg-ttl-hours").value
      });
      U.hideLoader();
      if (!res.ok) return U.showToast(res.message, "error");
      this.applyPublicConfig({ siteName: res.data.SITE_NAME, siteLogoUrl: res.data.SITE_LOGO_URL, contactBuy: res.data.BUY_COURSE_CONTACT });
      U.showToast("Đã lưu cấu hình!");
    },
    async addCategoryPrompt() {
      const code = prompt("Nhập mã ngắn môn học (VD: TIN, KHTN):"); if (!code || !code.trim()) return;
      const name = prompt("Nhập tên hiển thị (VD: Tin học tiểu học):"); if (!name || !name.trim()) return;
      U.showLoader("Đang thêm danh mục...");
      await U.apiCall("admin.saveCategory", { category_type: "SUBJECT", code: code.trim(), name: name.trim() });
      U.hideLoader();
      await this.loadAdminDashboard(); U.showToast("Đã thêm danh mục!");
    },

    openModal(html, small) {
      const box = document.getElementById("modal-content");
      box.className = "modal-box" + (small ? " sm" : "");
      box.innerHTML = html;
      document.getElementById("modal-root").classList.add("open");
    },
    closeModal() { document.getElementById("modal-root").classList.remove("open"); }
  });

  document.addEventListener("DOMContentLoaded", function () { window.App.init(); });
})();
