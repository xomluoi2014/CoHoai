/**
 * ============================================================================
 * FRONTEND APPLICATION — HỆ THỐNG THI & HỌC TẬP TIỂU HỌC (GITHUB PAGES)
 * Hỗ trợ song song:
 *   1. Chế độ KẾT NỐI THẬT Google Apps Script (khi đã điền API_URL trong config.js)
 *   2. Chế độ DEMO CỤC BỘ (khi API_URL trống — mở file index.html là trải nghiệm được ngay!)
 * ============================================================================
 */
(function () {
  const MOCK_SEED = {"config": {"SITE_NAME": "Học Vui Tiểu Học Online", "SITE_LOGO_URL": "", "BUY_COURSE_CONTACT": "Liên hệ Admin qua Zalo: 09xx.xxx.xxx (Gửi kèm tên đăng nhập để mở khóa ngay)", "MAX_DEVICE_SWITCH_WARN": "4", "SESSION_TTL_HOURS": "12"}, "categories": [{"category_id": "GR_1", "category_type": "GRADE", "code": "K1", "name": "Khối 1", "sort_order": 1, "status": "ACTIVE"}, {"category_id": "GR_2", "category_type": "GRADE", "code": "K2", "name": "Khối 2", "sort_order": 2, "status": "ACTIVE"}, {"category_id": "GR_3", "category_type": "GRADE", "code": "K3", "name": "Khối 3", "sort_order": 3, "status": "ACTIVE"}, {"category_id": "GR_4", "category_type": "GRADE", "code": "K4", "name": "Khối 4", "sort_order": 4, "status": "ACTIVE"}, {"category_id": "GR_5", "category_type": "GRADE", "code": "K5", "name": "Khối 5", "sort_order": 5, "status": "ACTIVE"}, {"category_id": "SUB_TOAN", "category_type": "SUBJECT", "code": "TOAN", "name": "Toán Tiếng Việt", "sort_order": 1, "status": "ACTIVE"}, {"category_id": "SUB_TV", "category_type": "SUBJECT", "code": "TV", "name": "Tiếng Việt / Trạng Nguyên", "sort_order": 2, "status": "ACTIVE"}, {"category_id": "SUB_TA", "category_type": "SUBJECT", "code": "TA", "name": "Tiếng Anh / IOE", "sort_order": 3, "status": "ACTIVE"}, {"category_id": "SUB_KNS", "category_type": "SUBJECT", "code": "KNS", "name": "Kỹ năng sống & TNXH", "sort_order": 4, "status": "ACTIVE"}], "users": [{"user_id": "U_ADM_01", "username": "admin", "password": "Admin@123", "full_name": "Quản trị viên Hệ thống", "role": "ADMIN", "status": "ACTIVE", "expires_at": "2099-12-31", "note": "Tài khoản gốc"}, {"user_id": "U_GV_01", "username": "gv_lananh", "password": "Gv@123", "full_name": "Cô Nguyễn Lan Anh", "role": "TEACHER", "status": "ACTIVE", "expires_at": "2027-08-31", "note": "GV Toán & TV Khối 3"}, {"user_id": "U_GV_02", "username": "gv_minhtuan", "password": "Gv@456", "full_name": "Thầy Trần Minh Tuấn", "role": "TEACHER", "status": "ACTIVE", "expires_at": "2027-08-31", "note": "GV Tiếng Anh IOE"}, {"user_id": "U_HS_01", "username": "hs_minhkhoi", "password": "Hs@123", "full_name": "Nguyễn Minh Khôi", "role": "USER", "status": "ACTIVE", "expires_at": "2027-06-30", "note": "Lớp 3A - Đã mua khóa Toán"}, {"user_id": "U_HS_02", "username": "hs_giahuy", "password": "Hs@123", "full_name": "Lê Gia Huy", "role": "USER", "status": "ACTIVE", "expires_at": "2027-06-30", "note": "Lớp 3A"}, {"user_id": "U_HS_03", "username": "tn3_0001", "password": "847291", "full_name": "Học viên gói TNTV #01", "role": "USER", "status": "ACTIVE", "expires_at": "2027-03-31", "note": "Lô BATCH_TN3_01"}], "classes": [{"class_id": "CL_3A_LA", "teacher_id": "U_GV_01", "class_name": "Lớp 3A - Cô Lan Anh", "grade_code": "K3", "academic_year": "2026-2027", "join_code": "3ALA26", "status": "ACTIVE"}, {"class_id": "CL_3B_LA", "teacher_id": "U_GV_01", "class_name": "Lớp 3B - Ôn Violympic", "grade_code": "K3", "academic_year": "2026-2027", "join_code": "3BLA26", "status": "ACTIVE"}], "classMembers": [{"member_id": "CM_001", "class_id": "CL_3A_LA", "student_id": "U_HS_01", "status": "ACTIVE"}, {"member_id": "CM_002", "class_id": "CL_3A_LA", "student_id": "U_HS_02", "status": "ACTIVE"}], "questionBank": [{"question_id": "Q_0001", "question_code": "TOAN-K3-0001", "owner_id": "U_GV_01", "grade_code": "K3", "subject_code": "TOAN", "topic_tag": "Xem đồng hồ", "difficulty": "M1", "type": "mcq", "default_points": 10, "prompt": {"text": "Quan sát chiếc đồng hồ bên dưới và cho biết đồng hồ đang chỉ mấy giờ?", "img": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20260%20200%22%20width%3D%22260%22%20height%3D%22200%22%3E%20%3Crect%20width%3D%22260%22%20height%3D%22200%22%20rx%3D%2220%22%20fill%3D%22%23f4fbea%22/%3E%20%3Ccircle%20cx%3D%22130%22%20cy%3D%22100%22%20r%3D%2278%22%20fill%3D%22%23ffffff%22%20stroke%3D%22%234e972e%22%20stroke-width%3D%228%22/%3E%20%3Ccircle%20cx%3D%22130%22%20cy%3D%22100%22%20r%3D%2268%22%20fill%3D%22none%22%20stroke%3D%22%23dcebc5%22%20stroke-width%3D%222%22/%3E%20%3Ctext%20x%3D%22130%22%20y%3D%2248%22%20text-anchor%3D%22middle%22%20font-family%3D%22Arial%2Csans-serif%22%20font-size%3D%2218%22%20font-weight%3D%22bold%22%20fill%3D%22%23182b45%22%3E12%3C/text%3E%20%3Ctext%20x%3D%22184%22%20y%3D%22106%22%20text-anchor%3D%22middle%22%20font-family%3D%22Arial%2Csans-serif%22%20font-size%3D%2218%22%20font-weight%3D%22bold%22%20fill%3D%22%23182b45%22%3E3%3C/text%3E%20%3Ctext%20x%3D%22130%22%20y%3D%22162%22%20text-anchor%3D%22middle%22%20font-family%3D%22Arial%2Csans-serif%22%20font-size%3D%2218%22%20font-weight%3D%22bold%22%20fill%3D%22%23182b45%22%3E6%3C/text%3E%20%3Ctext%20x%3D%2276%22%20y%3D%22106%22%20text-anchor%3D%22middle%22%20font-family%3D%22Arial%2Csans-serif%22%20font-size%3D%2218%22%20font-weight%3D%22bold%22%20fill%3D%22%23182b45%22%3E9%3C/text%3E%20%3Cline%20x1%3D%22130%22%20y1%3D%22100%22%20x2%3D%2290%22%20y2%3D%2294%22%20stroke%3D%22%23e74c3c%22%20stroke-width%3D%227%22%20stroke-linecap%3D%22round%22/%3E%20%3Cline%20x1%3D%22130%22%20y1%3D%22100%22%20x2%3D%22176%22%20y2%3D%22100%22%20stroke%3D%22%231756a9%22%20stroke-width%3D%225%22%20stroke-linecap%3D%22round%22/%3E%20%3Ccircle%20cx%3D%22130%22%20cy%3D%22100%22%20r%3D%226%22%20fill%3D%22%23182b45%22/%3E%20%3C/svg%3E", "audio": ""}, "payload": {"options": [{"id": "A", "text": "9 giờ 10 phút", "img": ""}, {"id": "B", "text": "9 giờ 15 phút", "img": ""}, {"id": "C", "text": "3 giờ 45 phút", "img": ""}, {"id": "D", "text": "9 giờ 30 phút", "img": ""}]}, "answer": {"correct": "B"}, "explain": "Kim ngắn (đỏ) chỉ qua số 9, kim dài (xanh) chỉ đúng số 3 nên đồng hồ chỉ 9 giờ 15 phút."}, {"question_id": "Q_0002", "question_code": "TOAN-K3-0002", "owner_id": "U_GV_01", "grade_code": "K3", "subject_code": "TOAN", "topic_tag": "Phân số & 4 Ảnh", "difficulty": "M2", "type": "mcq", "default_points": 10, "prompt": {"text": "Nghe hướng dẫn và chọn hình đã tô màu đúng [[frac:1/4]] số ô vuông:", "img": "", "audio": "DEMO_BEEP"}, "payload": {"options": [{"id": "A", "text": "", "img": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20192%20192%22%20width%3D%22192%22%20height%3D%22192%22%3E%3Crect%20width%3D%22192%22%20height%3D%22192%22%20rx%3D%2218%22%20fill%3D%22%23f4fbea%22/%3E%3Crect%20x%3D%2222%22%20y%3D%2222%22%20width%3D%2272%22%20height%3D%2272%22%20rx%3D%228%22%20fill%3D%22%231756a9%22%20stroke%3D%22%23182b45%22%20stroke-width%3D%223.5%22/%3E%3Crect%20x%3D%2298%22%20y%3D%2222%22%20width%3D%2272%22%20height%3D%2272%22%20rx%3D%228%22%20fill%3D%22%231756a9%22%20stroke%3D%22%23182b45%22%20stroke-width%3D%223.5%22/%3E%3Crect%20x%3D%2222%22%20y%3D%2298%22%20width%3D%2272%22%20height%3D%2272%22%20rx%3D%228%22%20fill%3D%22%23ffffff%22%20stroke%3D%22%23182b45%22%20stroke-width%3D%223.5%22/%3E%3Crect%20x%3D%2298%22%20y%3D%2298%22%20width%3D%2272%22%20height%3D%2272%22%20rx%3D%228%22%20fill%3D%22%23ffffff%22%20stroke%3D%22%23182b45%22%20stroke-width%3D%223.5%22/%3E%3C/svg%3E"}, {"id": "B", "text": "", "img": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20192%20192%22%20width%3D%22192%22%20height%3D%22192%22%3E%3Crect%20width%3D%22192%22%20height%3D%22192%22%20rx%3D%2218%22%20fill%3D%22%23f4fbea%22/%3E%3Crect%20x%3D%2222%22%20y%3D%2222%22%20width%3D%2272%22%20height%3D%2272%22%20rx%3D%228%22%20fill%3D%22%234e972e%22%20stroke%3D%22%23182b45%22%20stroke-width%3D%223.5%22/%3E%3Crect%20x%3D%2298%22%20y%3D%2222%22%20width%3D%2272%22%20height%3D%2272%22%20rx%3D%228%22%20fill%3D%22%23ffffff%22%20stroke%3D%22%23182b45%22%20stroke-width%3D%223.5%22/%3E%3Crect%20x%3D%2222%22%20y%3D%2298%22%20width%3D%2272%22%20height%3D%2272%22%20rx%3D%228%22%20fill%3D%22%23ffffff%22%20stroke%3D%22%23182b45%22%20stroke-width%3D%223.5%22/%3E%3Crect%20x%3D%2298%22%20y%3D%2298%22%20width%3D%2272%22%20height%3D%2272%22%20rx%3D%228%22%20fill%3D%22%23ffffff%22%20stroke%3D%22%23182b45%22%20stroke-width%3D%223.5%22/%3E%3C/svg%3E"}, {"id": "C", "text": "", "img": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20192%20192%22%20width%3D%22192%22%20height%3D%22192%22%3E%3Crect%20width%3D%22192%22%20height%3D%22192%22%20rx%3D%2218%22%20fill%3D%22%23f4fbea%22/%3E%3Crect%20x%3D%2222%22%20y%3D%2222%22%20width%3D%2272%22%20height%3D%2272%22%20rx%3D%228%22%20fill%3D%22%23f4c43f%22%20stroke%3D%22%23182b45%22%20stroke-width%3D%223.5%22/%3E%3Crect%20x%3D%2298%22%20y%3D%2222%22%20width%3D%2272%22%20height%3D%2272%22%20rx%3D%228%22%20fill%3D%22%23f4c43f%22%20stroke%3D%22%23182b45%22%20stroke-width%3D%223.5%22/%3E%3Crect%20x%3D%2222%22%20y%3D%2298%22%20width%3D%2272%22%20height%3D%2272%22%20rx%3D%228%22%20fill%3D%22%23f4c43f%22%20stroke%3D%22%23182b45%22%20stroke-width%3D%223.5%22/%3E%3Crect%20x%3D%2298%22%20y%3D%2298%22%20width%3D%2272%22%20height%3D%2272%22%20rx%3D%228%22%20fill%3D%22%23ffffff%22%20stroke%3D%22%23182b45%22%20stroke-width%3D%223.5%22/%3E%3C/svg%3E"}, {"id": "D", "text": "", "img": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20192%20192%22%20width%3D%22192%22%20height%3D%22192%22%3E%3Crect%20width%3D%22192%22%20height%3D%22192%22%20rx%3D%2218%22%20fill%3D%22%23f4fbea%22/%3E%3Crect%20x%3D%2222%22%20y%3D%2222%22%20width%3D%2272%22%20height%3D%2272%22%20rx%3D%228%22%20fill%3D%22%23d9822b%22%20stroke%3D%22%23182b45%22%20stroke-width%3D%223.5%22/%3E%3Crect%20x%3D%2298%22%20y%3D%2222%22%20width%3D%2272%22%20height%3D%2272%22%20rx%3D%228%22%20fill%3D%22%23d9822b%22%20stroke%3D%22%23182b45%22%20stroke-width%3D%223.5%22/%3E%3Crect%20x%3D%2222%22%20y%3D%2298%22%20width%3D%2272%22%20height%3D%2272%22%20rx%3D%228%22%20fill%3D%22%23d9822b%22%20stroke%3D%22%23182b45%22%20stroke-width%3D%223.5%22/%3E%3Crect%20x%3D%2298%22%20y%3D%2298%22%20width%3D%2272%22%20height%3D%2272%22%20rx%3D%228%22%20fill%3D%22%23d9822b%22%20stroke%3D%22%23182b45%22%20stroke-width%3D%223.5%22/%3E%3C/svg%3E"}]}, "answer": {"correct": "B"}, "explain": "Hình B có 4 ô vuông bằng nhau và tô màu xanh lá đúng 1 ô, biểu thị phân số 1/4."}, {"question_id": "Q_0003", "question_code": "TOAN-K3-0003", "owner_id": "U_GV_01", "grade_code": "K3", "subject_code": "TOAN", "topic_tag": "Chu vi hình chữ nhật", "difficulty": "M1", "type": "tf", "default_points": 10, "prompt": {"text": "Nhận định sau Đúng hay Sai: Chu vi của hình chữ nhật dưới đây bằng 26 cm.", "img": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20300%20155%22%20width%3D%22300%22%20height%3D%22155%22%3E%20%3Crect%20width%3D%22300%22%20height%3D%22155%22%20rx%3D%2218%22%20fill%3D%22%23fff8e6%22/%3E%20%3Crect%20x%3D%2255%22%20y%3D%2238%22%20width%3D%22190%22%20height%3D%2280%22%20rx%3D%226%22%20fill%3D%22%23fde68a%22%20stroke%3D%22%23d9822b%22%20stroke-width%3D%224%22/%3E%20%3Ctext%20x%3D%22150%22%20y%3D%2228%22%20text-anchor%3D%22middle%22%20font-family%3D%22Arial%2Csans-serif%22%20font-size%3D%2216%22%20font-weight%3D%22bold%22%20fill%3D%22%238a4b00%22%3E8%20cm%3C/text%3E%20%3Ctext%20x%3D%22268%22%20y%3D%2283%22%20text-anchor%3D%22middle%22%20font-family%3D%22Arial%2Csans-serif%22%20font-size%3D%2216%22%20font-weight%3D%22bold%22%20fill%3D%22%238a4b00%22%3E5%20cm%3C/text%3E%20%3C/svg%3E", "audio": ""}, "payload": {"options": [{"id": "T", "text": "Đúng (Đ)", "img": ""}, {"id": "F", "text": "Sai (S)", "img": ""}]}, "answer": {"correct": "T"}, "explain": "Chu vi hình chữ nhật = (8 + 5) × 2 = 26 (cm). Nhận định Đúng."}, {"question_id": "Q_0004", "question_code": "TOAN-K3-0004", "owner_id": "U_GV_01", "grade_code": "K3", "subject_code": "TOAN", "topic_tag": "Phân số & Đơn vị", "difficulty": "M2", "type": "fill", "default_points": 10, "prompt": {"text": "Tính nhanh: [[frac:1/4]] + [[frac:2/4]] = {{1}} / {{2}}. Diện tích hình vuông cạnh 5 cm là {{3}} [[unit:cm^2]].", "img": "", "audio": ""}, "payload": {"blank_count": 3}, "answer": {"blanks": {"1": ["3"], "2": ["4"], "3": ["25"]}, "case_sensitive": false, "trim_spaces": true}, "explain": "1/4 + 2/4 = 3/4. Diện tích hình vuông cạnh 5 cm = 5 × 5 = 25 cm²."}, {"question_id": "Q_0005", "question_code": "TOAN-K3-0005", "owner_id": "U_GV_01", "grade_code": "K3", "subject_code": "TOAN", "topic_tag": "Hình học (Nối ảnh)", "difficulty": "M1", "type": "match", "default_points": 10, "prompt": {"text": "Nối hình ảnh ở cột bên trái với tên gọi tương ứng ở cột bên phải:", "img": "", "audio": ""}, "payload": {"left": [{"id": "L1", "text": "", "img": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20120%2088%22%20width%3D%22120%22%20height%3D%2288%22%3E%3Crect%20width%3D%22120%22%20height%3D%2288%22%20rx%3D%2214%22%20fill%3D%22%23fce8e8%22/%3E%3Ccircle%20cx%3D%2260%22%20cy%3D%2244%22%20r%3D%2228%22%20fill%3D%22%23e74c3c%22%20stroke%3D%22%23991b1b%22%20stroke-width%3D%223%22/%3E%3C/svg%3E"}, {"id": "L2", "text": "", "img": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20120%2088%22%20width%3D%22120%22%20height%3D%2288%22%3E%3Crect%20width%3D%22120%22%20height%3D%2288%22%20rx%3D%2214%22%20fill%3D%22%23eaf6e3%22/%3E%3Cpolygon%20points%3D%2260%2C12%2096%2C74%2024%2C74%22%20fill%3D%22%234e972e%22%20stroke%3D%22%232d6b12%22%20stroke-width%3D%223%22/%3E%3C/svg%3E"}, {"id": "L3", "text": "", "img": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20120%2088%22%20width%3D%22120%22%20height%3D%2288%22%3E%3Crect%20width%3D%22120%22%20height%3D%2288%22%20rx%3D%2214%22%20fill%3D%22%23eaf1fa%22/%3E%3Crect%20x%3D%2234%22%20y%3D%2218%22%20width%3D%2252%22%20height%3D%2252%22%20rx%3D%224%22%20fill%3D%22%231756a9%22%20stroke%3D%22%23182b45%22%20stroke-width%3D%223%22/%3E%3C/svg%3E"}], "right": [{"id": "R1", "text": "Hình tam giác", "img": ""}, {"id": "R2", "text": "Hình vuông", "img": ""}, {"id": "R3", "text": "Hình tròn", "img": ""}]}, "answer": {"pairs": {"L1": "R3", "L2": "R1", "L3": "R2"}}, "explain": "Đỏ là Hình tròn, Xanh lá 3 cạnh là Hình tam giác, Xanh dương 4 cạnh bằng nhau là Hình vuông."}, {"question_id": "Q_0006", "question_code": "TOAN-K3-0006", "owner_id": "U_GV_01", "grade_code": "K3", "subject_code": "TOAN", "topic_tag": "Violympic - Tìm cặp", "difficulty": "M2", "type": "pair_grid", "default_points": 20, "prompt": {"text": "Violympic — Chọn lần lượt 2 ô có giá trị bằng nhau để ghép cặp:", "img": "", "audio": ""}, "payload": {"items": [{"id": "c1", "text": "25 + 15", "img": ""}, {"id": "c2", "text": "100 - 60", "img": ""}, {"id": "c3", "text": "[[frac:2/4]]", "img": ""}, {"id": "c4", "text": "[[frac:1/2]]", "img": ""}, {"id": "c5", "text": "1 [[unit:m^2]]", "img": ""}, {"id": "c6", "text": "100 [[unit:dm^2]]", "img": ""}]}, "answer": {"pairs": [["c1", "c2"], ["c3", "c4"], ["c5", "c6"]]}, "explain": "25+15 = 100-60 = 40; phân số 2/4 = 1/2; 1 m² = 100 dm²."}, {"question_id": "Q_0007", "question_code": "TOAN-K3-0007", "owner_id": "U_GV_01", "grade_code": "K3", "subject_code": "TOAN", "topic_tag": "Violympic - Tăng dần", "difficulty": "M3", "type": "order_grid", "default_points": 20, "prompt": {"text": "Violympic — Chạm lần lượt các ô theo thứ tự giá trị TĂNG DẦN từ bé nhất đến lớn nhất:", "img": "", "audio": ""}, "payload": {"items": [{"id": "v1", "text": "12 × 3", "img": ""}, {"id": "v2", "text": "100 - 55", "img": ""}, {"id": "v3", "text": "25 + 25", "img": ""}, {"id": "v4", "text": "64 : 2", "img": ""}]}, "answer": {"correct_ids": ["v4", "v1", "v2", "v3"]}, "explain": "64 : 2 = 32 < 12 × 3 = 36 < 100 - 55 = 45 < 25 + 25 = 50."}, {"question_id": "Q_0008", "question_code": "TV-K3-0001", "owner_id": "U_GV_01", "grade_code": "K3", "subject_code": "TV", "topic_tag": "Tục ngữ - Thành ngữ", "difficulty": "M1", "type": "word_bank", "default_points": 10, "prompt": {"text": "Trạng Nguyên — Chọn từ có sẵn điền vào chỗ trống: Ăn quả nhớ kẻ {{1}}, uống nước nhớ {{2}}.", "img": "", "audio": ""}, "payload": {"bank": ["trồng cây", "nguồn", "hái quả", "dòng sông"]}, "answer": {"blanks": {"1": "trồng cây", "2": "nguồn"}}, "explain": "Câu tục ngữ đúng: 'Ăn quả nhớ kẻ trồng cây, uống nước nhớ nguồn'."}, {"question_id": "Q_0009", "question_code": "TV-K3-0002", "owner_id": "U_GV_01", "grade_code": "K3", "subject_code": "TV", "topic_tag": "Sắp xếp câu", "difficulty": "M2", "type": "order", "default_points": 10, "prompt": {"text": "Trạng Nguyên — Sắp xếp các thẻ từ dưới đây thành câu hoàn chỉnh có nghĩa:", "img": "", "audio": ""}, "payload": {"items": [{"id": "w1", "text": "Em", "img": ""}, {"id": "w2", "text": "rất", "img": ""}, {"id": "w3", "text": "thích", "img": ""}, {"id": "w4", "text": "đọc", "img": ""}, {"id": "w5", "text": "sách", "img": ""}]}, "answer": {"correct_ids": ["w1", "w2", "w3", "w4", "w5"], "correct_text": "Em rất thích đọc sách"}, "explain": "Câu hoàn chỉnh: 'Em rất thích đọc sách'."}, {"question_id": "Q_0010", "question_code": "TV-K3-0003", "owner_id": "U_GV_01", "grade_code": "K3", "subject_code": "TV", "topic_tag": "Từ loại (Danh/Động từ)", "difficulty": "M2", "type": "group", "default_points": 10, "prompt": {"text": "Trạng Nguyên — Phân loại các từ sau vào đúng giỏ Danh từ hoặc Động từ:", "img": "", "audio": ""}, "payload": {"groups": [{"id": "g1", "title": "Danh từ"}, {"id": "g2", "title": "Động từ"}], "items": [{"id": "t1", "text": "quyển vở", "img": ""}, {"id": "t2", "text": "chạy nhảy", "img": ""}, {"id": "t3", "text": "bút chì", "img": ""}, {"id": "t4", "text": "viết bài", "img": ""}]}, "answer": {"map": {"t1": "g1", "t2": "g2", "t3": "g1", "t4": "g2"}}, "explain": "Danh từ: quyển vở, bút chì. Động từ: chạy nhảy, viết bài."}], "exams": [{"exam_id": "EX_001", "exam_code": "DE-TONGHOP-001", "owner_id": "U_GV_01", "grade_code": "K3", "subject_code": "TOAN", "title": "Đề Mẫu Trọn Bộ 9 Dạng (Violympic + Trạng Nguyên + Ảnh)", "duration_min": 20, "grading_rule": "STRICT", "items": [{"qid": "Q_0001", "pts": 10}, {"qid": "Q_0002", "pts": 10}, {"qid": "Q_0003", "pts": 10}, {"qid": "Q_0004", "pts": 10}, {"qid": "Q_0005", "pts": 10}, {"qid": "Q_0006", "pts": 20}, {"qid": "Q_0007", "pts": 20}, {"qid": "Q_0008", "pts": 10}, {"qid": "Q_0009", "pts": 10}, {"qid": "Q_0010", "pts": 10}]}, {"exam_id": "EX_002", "exam_code": "DE-TOAN3-002", "owner_id": "U_GV_01", "grade_code": "K3", "subject_code": "TOAN", "title": "Đề Luyện Tốc Độ Violympic Toán 3", "duration_min": 15, "grading_rule": "PARTIAL", "items": [{"qid": "Q_0006", "pts": 40}, {"qid": "Q_0007", "pts": 40}, {"qid": "Q_0004", "pts": 20}]}, {"exam_id": "EX_003", "exam_code": "DE-TV3-001", "owner_id": "U_GV_01", "grade_code": "K3", "subject_code": "TV", "title": "Đề Ôn Trạng Nguyên Tiếng Việt Lớp 3 - Vòng 1", "duration_min": 15, "grading_rule": "STRICT", "items": [{"qid": "Q_0008", "pts": 30}, {"qid": "Q_0009", "pts": 30}, {"qid": "Q_0010", "pts": 40}]}], "courses": [{"course_id": "CRS_001", "course_code": "KH-TOAN3-PRO", "owner_id": "U_GV_01", "owner_name": "Cô Nguyễn Lan Anh", "grade_code": "K3", "subject_code": "TOAN", "title": "Khóa Luyện Thi Violympic & Tổng Hợp Lớp 3", "access_type": "PAID_COURSE", "assigned_class_ids": "", "price_display": "199.000đ / 6 tháng", "topics": [{"topic_id": "TOP_01", "title": "Chủ đề 1: Đề mẫu trọn bộ 9 dạng tương tác", "attachedExams": [{"ce_id": "CE_001", "exam_id": "EX_001", "mode": "PRACTICE", "is_trial": true, "duration_min": 20, "max_attempts": 99, "grading_rule": "STRICT", "review_policy": "IMMEDIATE_FULL", "display_mode": "ONE_BY_ONE"}]}, {"topic_id": "TOP_02", "title": "Chủ đề 2: Luyện tốc độ Violympic (Đếm ngược)", "attachedExams": [{"ce_id": "CE_002", "exam_id": "EX_002", "mode": "EXAM", "is_trial": false, "duration_min": 15, "max_attempts": 1, "grading_rule": "PARTIAL", "review_policy": "AFTER_CLOSE", "display_mode": "ONE_BY_ONE"}]}]}, {"course_id": "CRS_002", "course_code": "KH-LOP3A-LA", "owner_id": "U_GV_01", "owner_name": "Cô Nguyễn Lan Anh", "grade_code": "K3", "subject_code": "TOAN", "title": "Bài tập hàng tuần Lớp 3A - Cô Lan Anh", "access_type": "CLASS_ONLY", "assigned_class_ids": "CL_3A_LA", "price_display": "Miễn phí lớp 3A", "topics": [{"topic_id": "TOP_03", "title": "Tuần 16: Ôn tập Phân số & Violympic", "attachedExams": [{"ce_id": "CE_003", "exam_id": "EX_002", "mode": "HOMEWORK", "is_trial": false, "duration_min": 0, "max_attempts": 5, "grading_rule": "PARTIAL", "review_policy": "SCORE_AND_WRONG_ONLY", "display_mode": "SCROLL_LIST"}]}]}, {"course_id": "CRS_003", "course_code": "KH-TNTV3-PRO", "owner_id": "U_GV_01", "owner_name": "Cô Nguyễn Lan Anh", "grade_code": "K3", "subject_code": "TV", "title": "Luyện Thi Trạng Nguyên Tiếng Việt Lớp 3", "access_type": "PAID_COURSE", "assigned_class_ids": "", "price_display": "199.000đ / 6 tháng", "topics": [{"topic_id": "TOP_04", "title": "Chủ đề 1: Từ loại, Tục ngữ & Xếp câu", "attachedExams": [{"ce_id": "CE_004", "exam_id": "EX_003", "mode": "PRACTICE", "is_trial": true, "duration_min": 15, "max_attempts": 99, "grading_rule": "STRICT", "review_policy": "IMMEDIATE_FULL", "display_mode": "ONE_BY_ONE"}, {"ce_id": "CE_005", "exam_id": "EX_001", "mode": "EXAM", "is_trial": false, "duration_min": 20, "max_attempts": 1, "grading_rule": "STRICT", "review_policy": "IMMEDIATE_FULL", "display_mode": "ONE_BY_ONE"}]}]}], "enrollments": [{"enrollment_id": "ENR_001", "user_id": "U_HS_01", "course_id": "CRS_001", "start_date": "2026-12-25", "expires_at": "2027-06-25", "status": "ACTIVE", "batch_code": "", "order_note": "Phụ huynh CK 199k"}, {"enrollment_id": "ENR_002", "user_id": "U_HS_03", "course_id": "CRS_003", "start_date": "2026-12-29", "expires_at": "2027-03-31", "status": "ACTIVE", "batch_code": "BATCH_TN3_01", "order_note": "Lô TK bán khóa"}], "submissions": [{"submission_id": "SUB_1001", "ce_id": "CE_003", "exam_id": "EX_002", "exam_code": "DE-TOAN3-002", "user_id": "U_HS_01", "student_name": "Nguyễn Minh Khôi", "score": 80, "max_score": 100, "correct_count": "2/3", "duration_sec": 112, "submitted_at": "2026-12-29 19:45"}], "auditLogs": [{"log_id": "LOG_001", "event_type": "SYSTEM_SEED", "target_id": "ALL", "actor_id": "U_ADM_01", "detail": "Khởi tạo dữ liệu mẫu cục bộ 3 Quyền • 9 Dạng • 3 Kho Độc Lập", "created_at": "2026-12-29 20:50"}]};

  const TYPE_LABEL = {
    mcq: "Trắc nghiệm MCQ", tf: "Đúng – Sai", fill: "Điền khuyết", word_bank: "Chọn từ điền",
    match: "Nối 2 cột", order: "Sắp xếp câu", group: "Phân loại nhóm",
    pair_grid: "Violympic: Tìm cặp", order_grid: "Violympic: Tăng dần"
  };
  const MODE_LABEL = { PRACTICE: "Ôn luyện", EXAM: "Thi online", HOMEWORK: "Bài tập về nhà" };
  const REV_LABEL = {
    IMMEDIATE_FULL: "Hiện ngay đáp án & lời giải",
    AFTER_CLOSE: "Chỉ báo điểm (mở đáp án sau đợt thi)",
    SCORE_AND_WRONG_ONLY: "Báo điểm & câu sai (chưa lộ đáp án)"
  };
  const PAIR_COLORS = ["#4e972e", "#1756a9", "#d9822b", "#9333ea", "#e74c3c"];

  // ==========================================================================
  // TIỆN ÍCH CHUNG
  // ==========================================================================
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (m) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m];
    });
  }
  function renderMath(s) {
    return esc(s)
      .replace(/\[\[frac:([^\/]+)\/([^\]]+)\]\]/g, '<span class="math-frac"><span class="num">$1</span><span class="den">$2</span></span>')
      .replace(/\[\[unit:([a-zA-Z]+)\^(\d+)\]\]/g, "$1<sup>$2</sup>");
  }
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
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
  function getApiUrl() {
    const custom = localStorage.getItem("WTH_CUSTOM_API_URL") || "";
    const cfg = (window.APP_CONFIG && window.APP_CONFIG.API_URL) ? window.APP_CONFIG.API_URL : "";
    return (custom || cfg || "").trim();
  }
  function isLiveMode() { return Boolean(getApiUrl()); }

  // ==========================================================================
  // BỘ MÔ PHỎNG BACKEND CỤC BỘ (CHẠY KHI CHƯA GẮN LINK APPS SCRIPT)
  // ==========================================================================
  let MOCK_DB = JSON.parse(JSON.stringify(MOCK_SEED));
  let MOCK_USER = null;

  function mockGradeQuestion(q, userAns, rule) {
    const maxPts = Number(q.points || q.default_points || 10);
    const ans = q.answer || {};
    const partial = String(rule).toUpperCase() === "PARTIAL";
    if (q.type === "mcq" || q.type === "tf") {
      const ok = String(userAns || "") === String(ans.correct || "");
      return { ok: ok, pts: ok ? maxPts : 0 };
    }
    if (q.type === "fill") {
      const ks = Object.keys(ans.blanks || {});
      let hit = 0;
      ks.forEach(function (k) {
        const uv = (userAns && userAns[k] != null ? String(userAns[k]) : "").trim().replace(/\s+/g, " ");
        const acc = Array.isArray(ans.blanks[k]) ? ans.blanks[k] : [ans.blanks[k]];
        if (acc.some(function (a) { return ans.case_sensitive ? a === uv : String(a).toLowerCase() === uv.toLowerCase(); })) hit++;
      });
      const ok = ks.length > 0 && hit === ks.length;
      return { ok: ok, pts: ok ? maxPts : (partial && ks.length ? Math.round((hit / ks.length) * maxPts * 10) / 10 : 0) };
    }
    if (q.type === "word_bank") {
      const ks = Object.keys(ans.blanks || {});
      let hit = 0;
      ks.forEach(function (k) { if (userAns && userAns[k] === ans.blanks[k]) hit++; });
      const ok = ks.length > 0 && hit === ks.length;
      return { ok: ok, pts: ok ? maxPts : (partial && ks.length ? Math.round((hit / ks.length) * maxPts * 10) / 10 : 0) };
    }
    if (q.type === "match") {
      const ks = Object.keys(ans.pairs || {});
      let hit = 0;
      ks.forEach(function (k) { if (userAns && userAns[k] === ans.pairs[k]) hit++; });
      const ok = ks.length > 0 && hit === ks.length;
      return { ok: ok, pts: ok ? maxPts : (partial && ks.length ? Math.round((hit / ks.length) * maxPts * 10) / 10 : 0) };
    }
    if (q.type === "order") {
      const m = {}; (q.payload.items || []).forEach(function (it) { m[it.id] = it.text; });
      const txt = Array.isArray(userAns) ? userAns.map(function (id) { return m[id] || ""; }).join(" ").trim() : "";
      const ok = txt === String(ans.correct_text || "").trim();
      return { ok: ok, pts: ok ? maxPts : 0 };
    }
    if (q.type === "group") {
      const ks = Object.keys(ans.map || {});
      let hit = 0;
      ks.forEach(function (k) { if (userAns && userAns[k] === ans.map[k]) hit++; });
      const ok = ks.length > 0 && hit === ks.length;
      return { ok: ok, pts: ok ? maxPts : (partial && ks.length ? Math.round((hit / ks.length) * maxPts * 10) / 10 : 0) };
    }
    if (q.type === "pair_grid") {
      const norm = function (p) { return [String(p[0]), String(p[1])].sort().join("|"); };
      const keySet = new Set((ans.pairs || []).map(norm));
      const up = (userAns && Array.isArray(userAns.pairs)) ? userAns.pairs : [];
      const seen = new Set(); let hit = 0;
      up.forEach(function (p) { const k = norm(p); if (keySet.has(k) && !seen.has(k)) { seen.add(k); hit++; } });
      const ok = hit === keySet.size && up.length === keySet.size;
      return { ok: ok, pts: ok ? maxPts : (partial && keySet.size ? Math.round((hit / keySet.size) * maxPts * 10) / 10 : 0) };
    }
    if (q.type === "order_grid") {
      const ok = JSON.stringify(userAns || []) === JSON.stringify(ans.correct_ids || []);
      return { ok: ok, pts: ok ? maxPts : 0 };
    }
    return { ok: false, pts: 0 };
  }

  async function mockApi(action, p) {
    p = p || {};
    const cfgPub = {
      siteName: MOCK_DB.config.SITE_NAME,
      siteLogoUrl: MOCK_DB.config.SITE_LOGO_URL,
      contactBuy: MOCK_DB.config.BUY_COURSE_CONTACT
    };
    if (action === "getPublicConfig") return { ok: true, data: cfgPub };
    if (action === "login") {
      const u = MOCK_DB.users.find(function (x) { return x.username.toLowerCase() === String(p.username || "").trim().toLowerCase(); });
      if (!u || u.password !== String(p.password || "")) return { ok: false, message: "Tên đăng nhập hoặc mật khẩu mẫu không đúng." };
      if (u.status !== "ACTIVE") return { ok: false, message: "Tài khoản đang bị khóa." };
      MOCK_USER = { user_id: u.user_id, username: u.username, full_name: u.full_name, role: u.role, expires_at: u.expires_at };
      return { ok: true, data: { token: "DEMO_TOKEN_" + u.user_id, user: MOCK_USER, config: cfgPub } };
    }
    if (!MOCK_USER) return { ok: false, code: "UNAUTHORIZED", message: "Vui lòng đăng nhập." };
    if (action === "me") return { ok: true, data: { user: MOCK_USER, config: cfgPub } };
    if (action === "logout") { MOCK_USER = null; return { ok: true }; }
    if (action === "changePassword") {
      const u = MOCK_DB.users.find(function (x) { return x.user_id === MOCK_USER.user_id; });
      if (u.password !== p.oldPassword) return { ok: false, message: "Mật khẩu hiện tại không đúng." };
      u.password = p.newPassword;
      return { ok: true, message: "Đã đổi mật khẩu (Demo)." };
    }
    if (action === "media.upload") {
      return { ok: true, data: { public_url: p.base64, media_type: p.mimeType && p.mimeType.startsWith("audio") ? "AUDIO" : "IMAGE" } };
    }

    // STUDENT
    if (action === "student.getDashboard") {
      const myCls = new Set(MOCK_DB.classMembers.filter(function (m) { return m.student_id === MOCK_USER.user_id; }).map(function (m) { return m.class_id; }));
      const myEnr = {};
      MOCK_DB.enrollments.forEach(function (e) { if (e.user_id === MOCK_USER.user_id && e.status === "ACTIVE") myEnr[e.course_id] = e.expires_at; });
      const out = MOCK_DB.courses.map(function (c) {
        const enrolled = c.access_type === "PUBLIC_FREE" || MOCK_USER.role !== "USER"
          || (c.access_type === "CLASS_ONLY" && String(c.assigned_class_ids || "").split(",").some(function (id) { return myCls.has(id.trim()); }))
          || (c.access_type === "PAID_COURSE" && Boolean(myEnr[c.course_id]));
        return {
          course_id: c.course_id, course_code: c.course_code, title: c.title, owner_name: c.owner_name || "Cô Nguyễn Lan Anh",
          access_type: c.access_type, price_display: c.price_display, enrolled: enrolled, enrolled_expires_at: myEnr[c.course_id] || "",
          topics: c.topics.map(function (t) {
            return {
              topic_id: t.topic_id, title: t.title,
              attachedExams: t.attachedExams.map(function (ae) {
                const ex = MOCK_DB.exams.find(function (e) { return e.exam_id === ae.exam_id; }) || { items: [] };
                return Object.assign({}, ae, {
                  exam_code: ex.exam_code, title: ex.title, question_count: ex.items.length,
                  can_open: enrolled || ae.is_trial
                });
              })
            };
          })
        };
      });
      const histCnt = MOCK_DB.submissions.filter(function (s) { return s.user_id === MOCK_USER.user_id; }).length;
      return { ok: true, data: { courses: out, historyCount: histCnt } };
    }
    if (action === "student.startExam") {
      let ce = null, examId = p.exam_id || "";
      if (p.ce_id && p.ce_id !== "PREVIEW") {
        MOCK_DB.courses.forEach(function (c) { c.topics.forEach(function (t) { t.attachedExams.forEach(function (a) { if (a.ce_id === p.ce_id) { ce = Object.assign({ course_id: c.course_id }, a); examId = a.exam_id; } }); }); });
      }
      const ex = MOCK_DB.exams.find(function (e) { return e.exam_id === examId; });
      if (!ex) return { ok: false, message: "Không tìm thấy đề thi." };
      const qs = ex.items.map(function (it, idx) {
        const q = MOCK_DB.questionBank.find(function (x) { return x.question_id === it.qid; });
        if (!q) return null;
        const pl = JSON.parse(JSON.stringify(q.payload));
        if (q.type === "match") pl.right = shuffle(pl.right);
        if (q.type === "order") pl.items = shuffle(pl.items);
        if (q.type === "group") pl.items = shuffle(pl.items);
        if (q.type === "word_bank") pl.bank = shuffle(pl.bank);
        if (q.type === "pair_grid") pl.items = shuffle(pl.items);
        if (q.type === "order_grid") pl.items = shuffle(pl.items);
        return { orderNo: idx + 1, question_id: q.question_id, question_code: q.question_code, type: q.type, points: Number(it.pts) || q.default_points, prompt: JSON.parse(JSON.stringify(q.prompt)), payload: pl };
      }).filter(Boolean);
      return {
        ok: true,
        data: {
          ce: ce || { ce_id: "PREVIEW", mode: "PRACTICE", duration_min: ex.duration_min, grading_rule: ex.grading_rule, review_policy: "IMMEDIATE_FULL", display_mode: "ONE_BY_ONE" },
          exam: { exam_id: ex.exam_id, exam_code: ex.exam_code, title: ex.title, questions: qs }
        }
      };
    }
    if (action === "student.submitExam") {
      const ex = MOCK_DB.exams.find(function (e) { return e.exam_id === p.exam_id; });
      let ce = null;
      MOCK_DB.courses.forEach(function (c) { c.topics.forEach(function (t) { t.attachedExams.forEach(function (a) { if (a.ce_id === p.ce_id) ce = a; }); }); });
      const rule = ce ? ce.grading_rule : ex.grading_rule;
      const revPol = ce ? ce.review_policy : "IMMEDIATE_FULL";
      let total = 0, maxPts = 0, correct = 0;
      const review = {};
      ex.items.forEach(function (it) {
        const q = MOCK_DB.questionBank.find(function (x) { return x.question_id === it.qid; });
        if (!q) return;
        const pts = Number(it.pts) || q.default_points;
        maxPts += pts;
        const res = mockGradeQuestion(Object.assign({}, q, { points: pts }), (p.answers || {})[q.question_id], rule);
        total += res.pts;
        if (res.ok) correct++;
        if (revPol === "IMMEDIATE_FULL") review[q.question_id] = { ok: res.ok, pts: res.pts, explain: q.explain };
        else if (revPol === "SCORE_AND_WRONG_ONLY") review[q.question_id] = { ok: res.ok, pts: res.pts };
      });
      total = Math.round(total * 10) / 10;
      const subId = "SUB_" + (1001 + MOCK_DB.submissions.length);
      if (p.ce_id !== "PREVIEW") {
        MOCK_DB.submissions.unshift({
          submission_id: subId, ce_id: p.ce_id, exam_id: ex.exam_id, exam_code: ex.exam_code,
          user_id: MOCK_USER.user_id, student_name: MOCK_USER.full_name, score: total, max_score: maxPts,
          correct_count: correct + "/" + ex.items.length, duration_sec: p.duration_sec || 10, submitted_at: new Date().toLocaleString("vi-VN")
        });
      }
      return { ok: true, data: { submission_id: subId, score: total, max_score: maxPts, correct_count: correct, total_questions: ex.items.length, duration_sec: p.duration_sec || 10, review_policy: revPol, review: review } };
    }
    if (action === "student.getHistory") {
      return { ok: true, data: MOCK_DB.submissions.filter(function (s) { return s.user_id === MOCK_USER.user_id; }) };
    }

    // TEACHER
    if (action === "teacher.getWorkspace") {
      const isAd = MOCK_USER.role === "ADMIN";
      const filt = function (r) { return isAd || (r.owner_id || r.teacher_id) === MOCK_USER.user_id; };
      return {
        ok: true,
        data: {
          categories: MOCK_DB.categories,
          classes: MOCK_DB.classes.filter(filt),
          classMembers: MOCK_DB.classMembers,
          questionBank: MOCK_DB.questionBank.filter(filt),
          exams: MOCK_DB.exams.filter(filt),
          courses: MOCK_DB.courses.filter(filt),
          submissions: MOCK_DB.submissions
        }
      };
    }
    if (action === "teacher.saveQuestion") {
      if (p.question_id) {
        const q = MOCK_DB.questionBank.find(function (x) { return x.question_id === p.question_id; });
        Object.assign(q, p);
        return { ok: true, data: q };
      } else {
        const num = MOCK_DB.questionBank.filter(function (x) { return x.subject_code === p.subject_code && x.grade_code === p.grade_code; }).length + 1;
        const qid = "Q_" + Date.now().toString(36).toUpperCase();
        const qcode = p.subject_code + "-" + p.grade_code + "-" + String(num).padStart(4, "0");
        const obj = Object.assign({ question_id: qid, question_code: qcode, owner_id: MOCK_USER.user_id }, p);
        MOCK_DB.questionBank.unshift(obj);
        if (p.target_exam_id) {
          const ex = MOCK_DB.exams.find(function (e) { return e.exam_id === p.target_exam_id; });
          if (ex) ex.items.push({ qid: qid, pts: Number(p.default_points) || 10 });
        }
        return { ok: true, data: obj };
      }
    }
    if (action === "teacher.deleteQuestion") {
      MOCK_DB.questionBank = MOCK_DB.questionBank.filter(function (x) { return x.question_id !== p.question_id; });
      return { ok: true };
    }
    if (action === "teacher.bulkImportQuestions") {
      (p.questions || []).forEach(function (it, i) {
        const qid = "Q_IMP_" + Date.now().toString(36) + i;
        const qcode = (it.subject_code || "TOAN") + "-" + (it.grade_code || "K3") + "-" + String(MOCK_DB.questionBank.length + 1).padStart(4, "0");
        MOCK_DB.questionBank.unshift(Object.assign({ question_id: qid, question_code: qcode, owner_id: MOCK_USER.user_id }, it));
      });
      return { ok: true, data: { imported: (p.questions || []).length } };
    }
    if (action === "teacher.saveExam") {
      const num = MOCK_DB.exams.length + 1;
      const eid = "EX_" + Date.now().toString(36).toUpperCase();
      const ecode = "DE-" + (p.subject_code || "TOAN") + String(p.grade_code || "K3").replace("K", "") + "-" + String(num).padStart(3, "0");
      MOCK_DB.exams.unshift({ exam_id: eid, exam_code: ecode, owner_id: MOCK_USER.user_id, grade_code: p.grade_code, subject_code: p.subject_code, title: p.title, duration_min: Number(p.duration_min) || 20, grading_rule: p.grading_rule || "STRICT", items: p.items || [] });
      return { ok: true, data: { exam_id: eid, exam_code: ecode } };
    }
    if (action === "teacher.updateExamQuestions") {
      const ex = MOCK_DB.exams.find(function (e) { return e.exam_id === p.exam_id; });
      if (ex) ex.items = p.items || [];
      return { ok: true };
    }
    if (action === "teacher.saveCourse") {
      const cid = "CRS_" + Date.now().toString(36).toUpperCase();
      const ccode = "KH-" + (p.subject_code || "TH") + "-" + String(MOCK_DB.courses.length + 1).padStart(2, "0");
      MOCK_DB.courses.unshift({ course_id: cid, course_code: ccode, owner_id: MOCK_USER.user_id, owner_name: MOCK_USER.full_name, grade_code: p.grade_code, subject_code: p.subject_code, title: p.title, access_type: p.access_type, assigned_class_ids: p.assigned_class_ids || "", price_display: p.price_display || "199.000đ", topics: [{ topic_id: "TOP_" + Date.now(), title: "Chủ đề 1: Khởi động", attachedExams: [] }] });
      return { ok: true, data: { course_id: cid, course_code: ccode } };
    }
    if (action === "teacher.saveTopic") {
      const c = MOCK_DB.courses.find(function (x) { return x.course_id === p.course_id; });
      c.topics.push({ topic_id: "TOP_" + Date.now(), title: p.title, attachedExams: [] });
      return { ok: true };
    }
    if (action === "teacher.attachExamToTopic") {
      const c = MOCK_DB.courses.find(function (x) { return x.course_id === p.course_id; });
      const t = c.topics.find(function (x) { return x.topic_id === p.topic_id; });
      t.attachedExams.push(Object.assign({ ce_id: "CE_" + Date.now() }, p));
      return { ok: true };
    }
    if (action === "teacher.detachCourseExam") {
      MOCK_DB.courses.forEach(function (c) { c.topics.forEach(function (t) { t.attachedExams = t.attachedExams.filter(function (a) { return a.ce_id !== p.ce_id; }); }); });
      return { ok: true };
    }
    if (action === "teacher.saveClass") {
      const cid = "CL_" + Date.now().toString(36).toUpperCase();
      MOCK_DB.classes.push({ class_id: cid, teacher_id: MOCK_USER.user_id, class_name: p.class_name, grade_code: p.grade_code || "K3", academic_year: "2026-2027", join_code: Math.random().toString(36).slice(2, 8).toUpperCase(), status: "ACTIVE" });
      return { ok: true };
    }
    if (action === "teacher.createClassStudent") {
      if (MOCK_DB.users.some(function (u) { return u.username === p.username; })) return { ok: false, message: "Tài khoản đã tồn tại." };
      const uid = "U_HS_" + Date.now().toString(36).toUpperCase();
      MOCK_DB.users.push({ user_id: uid, username: p.username, password: p.password || "123456", full_name: p.full_name, role: "USER", status: "ACTIVE", expires_at: p.expires_at || MOCK_USER.expires_at, note: "Tạo từ lớp" });
      MOCK_DB.classMembers.push({ member_id: "CM_" + Date.now(), class_id: p.class_id, student_id: uid, status: "ACTIVE" });
      return { ok: true };
    }

    // ADMIN
    if (action === "admin.getDashboard") {
      return {
        ok: true,
        data: {
          kpi: { totalUsers: MOCK_DB.users.length, activeUsers: MOCK_DB.users.filter(function (u) { return u.status === "ACTIVE"; }).length, qCount: MOCK_DB.questionBank.length, exCount: MOCK_DB.exams.length, courseCount: MOCK_DB.courses.length, subCount: MOCK_DB.submissions.length, enrollmentCount: MOCK_DB.enrollments.length },
          users: MOCK_DB.users, courses: MOCK_DB.courses, enrollments: MOCK_DB.enrollments,
          categories: MOCK_DB.categories, config: MOCK_DB.config, auditLogs: MOCK_DB.auditLogs
        }
      };
    }
    if (action === "admin.saveUser") {
      if (MOCK_DB.users.some(function (u) { return u.username === p.username; })) return { ok: false, message: "Tên đăng nhập đã tồn tại." };
      MOCK_DB.users.push({ user_id: "U_" + Date.now().toString(36).toUpperCase(), username: p.username, password: p.password || "123456", full_name: p.full_name, role: p.role, status: "ACTIVE", expires_at: p.expires_at, note: p.note || "" });
      MOCK_DB.auditLogs.unshift({ log_id: "LOG_" + Date.now().toString(36), event_type: "CREATE_USER", target_id: p.username, actor_id: MOCK_USER.user_id, detail: "Tạo tài khoản " + p.role, created_at: new Date().toLocaleString("vi-VN") });
      return { ok: true };
    }
    if (action === "admin.toggleUserStatus") {
      const u = MOCK_DB.users.find(function (x) { return x.user_id === p.user_id; });
      u.status = u.status === "ACTIVE" ? "LOCKED" : "ACTIVE";
      MOCK_DB.auditLogs.unshift({ log_id: "LOG_" + Date.now().toString(36), event_type: u.status === "LOCKED" ? "LOCK_USER" : "UNLOCK_USER", target_id: u.username, actor_id: MOCK_USER.user_id, detail: "Chuyển sang " + u.status, created_at: new Date().toLocaleString("vi-VN") });
      return { ok: true };
    }
    if (action === "admin.grantEnrollment") {
      MOCK_DB.enrollments.unshift({ enrollment_id: "ENR_" + Date.now().toString(36), user_id: p.user_id, course_id: p.course_id, start_date: new Date().toISOString().slice(0, 10), expires_at: p.expires_at, status: "ACTIVE", batch_code: "", order_note: p.order_note || "Admin cấp" });
      MOCK_DB.auditLogs.unshift({ log_id: "LOG_" + Date.now().toString(36), event_type: "GRANT_COURSE", target_id: p.user_id, actor_id: MOCK_USER.user_id, detail: "Cấp khóa " + p.course_id, created_at: new Date().toLocaleString("vi-VN") });
      return { ok: true };
    }
    if (action === "admin.revokeEnrollment") {
      const e = MOCK_DB.enrollments.find(function (x) { return x.enrollment_id === p.enrollment_id; });
      if (e) e.status = "REVOKED";
      return { ok: true };
    }
    if (action === "admin.batchCreateEnroll") {
      const batchCode = "BATCH_" + Date.now().toString(36).toUpperCase();
      const exp = new Date(Date.now() + Number(p.days || 180) * 86400000).toISOString().slice(0, 10);
      const accs = [];
      for (let i = 1; i <= Number(p.quantity || 5); i++) {
        const uname = (p.prefix || "hv_") + String(i).padStart(4, "0");
        const pw = String(Math.floor(100000 + Math.random() * 899999));
        const uid = "U_B_" + Date.now().toString(36) + i;
        MOCK_DB.users.push({ user_id: uid, username: uname, password: pw, full_name: "Học viên " + batchCode + " #" + i, role: "USER", status: "ACTIVE", expires_at: exp, note: "Lô " + batchCode });
        MOCK_DB.enrollments.push({ enrollment_id: "ENR_" + Date.now().toString(36) + i, user_id: uid, course_id: p.course_id, start_date: new Date().toISOString().slice(0, 10), expires_at: exp, status: "ACTIVE", batch_code: batchCode, order_note: "Lô bán khóa" });
        accs.push({ STT: i, TaiKhoan: uname, MatKhauBanDau: pw, MaKhoaHoc: p.course_id, HanSuDung: exp, MaLo: batchCode });
      }
      MOCK_DB.auditLogs.unshift({ log_id: "LOG_" + Date.now().toString(36), event_type: "BATCH_CREATE_ENROLL", target_id: batchCode, actor_id: MOCK_USER.user_id, detail: "Tạo lô " + accs.length + " TK cho " + p.course_id, created_at: new Date().toLocaleString("vi-VN") });
      return { ok: true, data: { batch_code: batchCode, accounts: accs } };
    }
    if (action === "admin.saveConfig") {
      Object.assign(MOCK_DB.config, p);
      return { ok: true, data: MOCK_DB.config };
    }
    if (action === "admin.saveCategory") {
      MOCK_DB.categories.push({ category_id: "CAT_" + Date.now(), category_type: p.category_type, code: p.code.toUpperCase(), name: p.name, sort_order: 10, status: "ACTIVE" });
      return { ok: true };
    }
    return { ok: false, message: "Hành động chưa hỗ trợ ở Demo: " + action };
  }

  // ==========================================================================
  // TẦNG GỌI API CÓ TỰ THỬ LẠI (AUTO-RETRY) CHO CHỊU TẢI CAO
  // ==========================================================================
  async function apiCall(action, payload, opts) {
    opts = opts || {};
    if (!isLiveMode()) {
      return await mockApi(action, payload);
    }
    const url = getApiUrl();
    const token = localStorage.getItem("WTH_TOKEN") || "";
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
          localStorage.removeItem("WTH_TOKEN");
          App.showLoginScreen();
          showToast(data.message || "Phiên đăng nhập đã hết hiệu lực.", "error");
        }
        return data;
      } catch (err) {
        lastErr = err;
        if (attempt < maxRetries) {
          await new Promise(function (r) { setTimeout(r, 800 * attempt); });
        }
      }
    }
    return { ok: false, message: "Lỗi kết nối máy chủ: " + (lastErr ? lastErr.message : "Không phản hồi") };
  }

  // ==========================================================================
  // NÉN ẢNH TỰ ĐỘNG WEBP (1200PX ĐỀ BÀI / 600PX ĐÁP ÁN)
  // ==========================================================================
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

    showLoader("Đang tải ảnh đã nén (" + savedKb + " KB) lên Google Drive...");
    const up = await apiCall("media.upload", {
      base64: b64, mimeType: mime, fileName: "img_" + Date.now() + (mime === "image/webp" ? ".webp" : ".jpg"),
      origKb: origKb, savedKb: savedKb, dimensions: w + "x" + h
    });
    hideLoader();
    if (!up.ok) throw new Error(up.message || "Tải ảnh thất bại");
    return {
      url: up.data.public_url,
      info: "Gốc " + bmp.width + "x" + bmp.height + " (" + origKb + "KB) → Nén " + w + "x" + h + " (" + savedKb + "KB)"
    };
  }

  // ==========================================================================
  // BỘ ĐIỀU KHIỂN ỨNG DỤNG CHÍNH (APP CONTROLLER)
  // ==========================================================================
  const App = {
    user: null,
    pubConfig: { siteName: (window.APP_CONFIG && window.APP_CONFIG.DEFAULT_SITE_NAME) || "Học Vui Tiểu Học Online", siteLogoUrl: "", contactBuy: "" },
    studentData: { courses: [], history: [] },
    quiz: null, // { ce, exam, answers, review, startTime, currentIdx, displayMode, locked, timerInt, remainSec }
    matchPick: {},
    groupPick: {},
    teacherData: { categories: [], classes: [], classMembers: [], questionBank: [], exams: [], courses: [], submissions: [] },
    bankSel: new Set(),
    activeExamId: "",
    activeCourseId: "",
    adminData: null,

    async init() {
      this.refreshModeBanner();
      const cfgRes = await apiCall("getPublicConfig");
      if (cfgRes.ok && cfgRes.data) this.applyPublicConfig(cfgRes.data);

      const savedToken = localStorage.getItem("WTH_TOKEN");
      if (savedToken && isLiveMode()) {
        showLoader("Đang khôi phục phiên đăng nhập...");
        const me = await apiCall("me");
        hideLoader();
        if (me.ok && me.data && me.data.user) {
          this.user = me.data.user;
          if (me.data.config) this.applyPublicConfig(me.data.config);
          this.enterRoleScreen(this.user.role);
          return;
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
        const imgTag = '<img src="' + esc(this.pubConfig.siteLogoUrl) + '" alt="logo" />';
        document.getElementById("login-logo-box").innerHTML = imgTag;
        document.getElementById("st-logo").innerHTML = imgTag;
      }
    },

    refreshModeBanner() {
      const live = isLiveMode();
      const b = document.getElementById("server-mode-banner");
      document.getElementById("demo-quick-box").classList.toggle("hidden", live);
      if (live) {
        b.className = "mode-banner live";
        b.innerHTML = "🟢 <b>Chế độ Máy chủ Thật (Google Sheets + Apps Script):</b> Đã kết nối tới API của bạn. Bảo mật 1 thiết bị & chấm điểm server đang bật.";
      } else {
        b.className = "mode-banner";
        b.innerHTML = "🟡 <b>Chế độ Demo Cục bộ (chưa dán link Apps Script):</b> Toàn bộ 3 quyền, 9 dạng câu hỏi và 3 Kho đều chạy thử trực tiếp ngay trên trình duyệt.";
      }
    },

    showLoginScreen() {
      ["scr-login", "scr-student", "scr-teacher", "scr-admin"].forEach(function (id) {
        document.getElementById(id).classList.toggle("hidden", id !== "scr-login");
      });
      this.refreshModeBanner();
    },

    openApiSettingsModal() {
      const cur = getApiUrl();
      this.openModal(`
        <h3 style="margin:0 0 6px; font-weight:800;">⚙ Cấu hình kết nối Google Apps Script</h3>
        <p class="brand-sub" style="margin-top:0;">Dán đường dẫn Web App URL (<code>https://script.google.com/macros/s/.../exec</code>) để chạy với Google Sheets thật, hoặc để trống để dùng Chế độ Demo cục bộ.</p>
        <label class="fl">Google Apps Script Web App URL</label>
        <input type="text" id="cfg-api-input" value="${esc(cur)}" placeholder="https://script.google.com/macros/s/.../exec" />
        <div style="display:flex; justify-content:flex-end; gap:8px; margin-top:16px;">
          <button class="btn btn-ghost" onclick="App.closeModal()">Đóng</button>
          <button class="btn btn-primary" onclick="App.saveApiUrlFromModal()">Lưu cấu hình</button>
        </div>
      `, true);
    },
    saveApiUrlFromModal() {
      const v = document.getElementById("cfg-api-input").value.trim();
      if (v) localStorage.setItem("WTH_CUSTOM_API_URL", v);
      else localStorage.removeItem("WTH_CUSTOM_API_URL");
      localStorage.removeItem("WTH_TOKEN");
      this.closeModal();
      this.refreshModeBanner();
      showToast(v ? "Đã chuyển sang chế độ Máy chủ Thật!" : "Đã chuyển về chế độ Demo cục bộ!");
    },

    quickDemoLogin(u, p) {
      document.getElementById("lg-user").value = u;
      document.getElementById("lg-pass").value = p;
      this.login();
    },

    async login() {
      const username = document.getElementById("lg-user").value.trim();
      const password = document.getElementById("lg-pass").value;
      showLoader("Đang xác thực tài khoản...");
      const res = await apiCall("login", { username: username, password: password, deviceInfo: navigator.userAgent.slice(0, 100) });
      hideLoader();
      if (!res.ok) return showToast(res.message || "Đăng nhập thất bại.", "error");
      localStorage.setItem("WTH_TOKEN", res.data.token);
      this.user = res.data.user;
      if (res.data.config) this.applyPublicConfig(res.data.config);
      showToast("Chào mừng " + this.user.full_name + "!");
      this.enterRoleScreen(this.user.role);
    },

    async logout() {
      showLoader("Đang đăng xuất...");
      await apiCall("logout");
      hideLoader();
      clearInterval(this.quiz && this.quiz.timerInt);
      this.quiz = null;
      this.user = null;
      localStorage.removeItem("WTH_TOKEN");
      this.showLoginScreen();
      showToast("Đã đăng xuất an toàn.");
    },

    openChangePwModal() {
      this.openModal(`
        <h3 style="margin:0 0 6px; font-weight:800;">🔑 Đổi mật khẩu cá nhân</h3>
        <label class="fl">Mật khẩu hiện tại</label><input type="password" id="cpw-old" />
        <label class="fl">Mật khẩu mới (tối thiểu 6 ký tự)</label><input type="password" id="cpw-new" />
        <div style="display:flex; justify-content:flex-end; gap:8px; margin-top:16px;">
          <button class="btn btn-ghost" onclick="App.closeModal()">Hủy</button>
          <button class="btn btn-primary" onclick="App.confirmChangePw()">Cập nhật mật khẩu</button>
        </div>
      `, true);
    },
    async confirmChangePw() {
      const o = document.getElementById("cpw-old").value;
      const n = document.getElementById("cpw-new").value;
      if (n.length < 6) return showToast("Mật khẩu mới phải từ 6 ký tự trở lên.", "error");
      showLoader("Đang đổi mật khẩu...");
      const res = await apiCall("changePassword", { oldPassword: o, newPassword: n });
      hideLoader();
      if (!res.ok) return showToast(res.message, "error");
      this.closeModal();
      showToast(res.message || "Đã đổi mật khẩu!");
    },

    enterRoleScreen(role) {
      ["scr-login", "scr-student", "scr-teacher", "scr-admin"].forEach(function (id) {
        document.getElementById(id).classList.add("hidden");
      });
      if (role === "ADMIN") {
        document.getElementById("scr-admin").classList.remove("hidden");
        document.getElementById("ad-user-meta").textContent = this.user.full_name + " • Quản trị viên tối cao";
        this.loadAdminDashboard();
      } else if (role === "TEACHER") {
        document.getElementById("scr-teacher").classList.remove("hidden");
        document.getElementById("tc-user-meta").textContent = this.user.full_name + " • Hạn TK: " + (this.user.expires_at || "");
        document.getElementById("tc-back-admin-btn").classList.toggle("hidden", this.user.role !== "ADMIN");
        this.loadTeacherWorkspace();
      } else {
        document.getElementById("scr-student").classList.remove("hidden");
        document.getElementById("st-user-meta").textContent = this.user.full_name + " (" + this.user.username + ")";
        document.getElementById("st-hero-greet").textContent = "Góc học tập của " + this.user.full_name;
        document.getElementById("st-exp-pill").textContent = "● Hạn TK: " + (this.user.expires_at || "Không giới hạn");
        this.switchStudentTab("hub");
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
    },

    // ========================================================================
    // PHÂN HỆ HỌC SINH (USER)
    // ========================================================================
    async switchStudentTab(tab) {
      ["hub", "quiz", "history"].forEach(function (t) {
        document.getElementById("st-pane-" + t).classList.toggle("hidden", t !== tab);
        document.getElementById("st-tab-" + t).classList.toggle("active", t === tab);
      });
      if (tab === "hub") await this.loadStudentDashboard();
      if (tab === "history") await this.loadStudentHistory();
    },

    async loadStudentDashboard() {
      showLoader("Đang tải khóa học...");
      const res = await apiCall("student.getDashboard");
      hideLoader();
      if (!res.ok) return showToast(res.message, "error");
      this.studentData.courses = res.data.courses || [];
      document.getElementById("st-hist-cnt").textContent = res.data.historyCount || 0;
      this.renderStudentCourses();
    },

    renderStudentCourses() {
      const grid = document.getElementById("st-course-grid");
      if (!this.studentData.courses.length) {
        grid.innerHTML = '<div class="card">Hiện chưa có khóa học hoặc bài tập nào được mở cho tài khoản của bạn.</div>';
        return;
      }
      grid.innerHTML = this.studentData.courses.map(function (c) {
        const badge = c.access_type === "CLASS_ONLY"
          ? '<span class="badge b-info">🏫 Lớp nội bộ</span>'
          : (c.enrolled
              ? '<span class="badge b-green">✔ Đã kích hoạt' + (c.enrolled_expires_at ? ' • Hạn ' + c.enrolled_expires_at : '') + '</span>'
              : '<span class="badge b-warn">🔒 Khóa trả phí • Chưa đăng ký</span>');
        return `
          <div class="card" style="margin-bottom:0; display:flex; flex-direction:column; gap:10px;">
            <div>
              <div style="display:flex; gap:6px; flex-wrap:wrap; margin-bottom:6px;">
                <span class="badge b-code">${esc(c.course_code)}</span>${badge}
              </div>
              <h2 class="card-title" style="margin:0;">${esc(c.title)}</h2>
              <div class="brand-sub">${esc(c.owner_name || "")} • ${esc(c.price_display || "")}</div>
            </div>
            ${(c.topics || []).map(function (t) {
              return `
                <div>
                  <div style="font-family:var(--font-num); font-size:0.75rem; font-weight:800; color:var(--primary-dark); text-transform:uppercase;">📁 ${esc(t.title)}</div>
                  ${(t.attachedExams || []).map(function (ae) {
                    return `
                      <div class="exam-row ${ae.can_open ? '' : 'locked'}">
                        <div style="min-width:0;">
                          <div style="display:flex; gap:4px; flex-wrap:wrap; margin-bottom:2px;">
                            <span class="badge b-code" style="font-size:0.68rem;">${esc(ae.exam_code)}</span>
                            <span class="badge b-info" style="font-size:0.68rem;">${MODE_LABEL[ae.mode] || ae.mode}</span>
                            ${ae.is_trial ? '<span class="badge b-green" style="font-size:0.68rem;">Học thử</span>' : ''}
                          </div>
                          <div style="font-weight:800; font-size:0.9rem;">${ae.can_open ? '' : '🔒 '}${esc(ae.title)}</div>
                          <div class="brand-sub">${ae.question_count} câu • ${ae.duration_min ? ae.duration_min + ' phút' : 'Không giới hạn giờ'}</div>
                        </div>
                        ${ae.can_open
                          ? `<button class="btn ${ae.mode === 'EXAM' ? 'btn-accent' : 'btn-primary'} btn-sm" onclick="App.startExam('${esc(ae.ce_id)}','')">${ae.mode === 'EXAM' ? 'Vào thi' : 'Làm bài'}</button>`
                          : `<button class="btn btn-accent btn-sm" onclick="App.openBuyModal('${esc(c.title)}','${esc(c.course_code)}','${esc(c.price_display)}')">Mua khóa</button>`}
                      </div>`;
                  }).join("")}
                </div>`;
            }).join("")}
          </div>`;
      }).join("");
    },

    openBuyModal(title, code, price) {
      this.openModal(`
        <h3 style="margin:0 0 6px; font-weight:800;">🔒 Kích hoạt khóa học</h3>
        <p style="margin-top:0;">Khóa học: <b>${esc(title)}</b> (<code>${esc(code)}</code>)</p>
        <div style="background:#f8fcf4; border:1.5px solid var(--line); border-radius:14px; padding:13px; font-family:var(--font-num); font-size:0.88rem;">
          <div><b>Học phí:</b> ${esc(price || "Liên hệ")}</div>
          <div style="margin-top:6px;"><b>Hướng dẫn đăng ký:</b> ${esc(this.pubConfig.contactBuy)}</div>
          <div style="margin-top:6px;"><b>Tên đăng nhập của bạn:</b> <code>${esc(this.user.username)}</code></div>
        </div>
        <div style="display:flex; justify-content:flex-end; margin-top:16px;">
          <button class="btn btn-primary" onclick="App.closeModal()">Đã hiểu</button>
        </div>
      `, true);
    },

    async startExam(ceId, directExamId) {
      showLoader("Đang tải đề từ máy chủ...");
      const res = await apiCall("student.startExam", { ce_id: ceId, exam_id: directExamId });
      hideLoader();
      if (!res.ok) return showToast(res.message || "Không mở được đề thi.", "error");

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

      document.getElementById("qz-code").textContent = ex.exam_code;
      document.getElementById("qz-title").textContent = ex.title;
      document.getElementById("qz-mode").textContent = MODE_LABEL[ce.mode] || ce.mode;
      document.getElementById("qz-rev").textContent = REV_LABEL[ce.review_policy] || "";
      document.getElementById("qz-result-card").classList.add("hidden");
      document.getElementById("qz-submit-top").disabled = false;
      document.getElementById("qz-submit-side").disabled = false;
      document.getElementById("qz-mode-btn").textContent = this.quiz.displayMode === "ONE_BY_ONE" ? "Từng câu 1" : "Cuộn danh sách";

      const timerEl = document.getElementById("qz-timer");
      if (this.quiz.remainSec > 0) {
        timerEl.classList.remove("hidden");
        this.updateTimerUI();
        this.quiz.timerInt = setInterval(function () {
          if (!App.quiz || App.quiz.locked) return;
          App.quiz.remainSec--;
          App.updateTimerUI();
          if (App.quiz.remainSec <= 0) {
            clearInterval(App.quiz.timerInt);
            App.submitQuiz(true); // Hết giờ: tự khóa bài & nộp có rải tải Jitter
          }
        }, 1000);
      } else {
        timerEl.textContent = "∞ Tự do";
      }

      this.switchStudentTab("quiz");
      this.renderQuizStage();
    },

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
      this.renderQuizStage();
    },
    stepQuiz(delta) {
      if (!this.quiz) return;
      this.quiz.currentIdx = Math.max(0, Math.min(this.quiz.exam.questions.length - 1, this.quiz.currentIdx + delta));
      this.renderQuizStage();
    },
    jumpQuiz(i) {
      if (!this.quiz) return;
      this.quiz.currentIdx = i;
      if (this.quiz.displayMode === "SCROLL_LIST") {
        const el = document.getElementById("qz-card-" + i);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      } else {
        this.renderQuizStage();
      }
    },
    exitQuizToHub() {
      if (this.user.role === "TEACHER" || this.user.role === "ADMIN") {
        if (this.quiz && this.quiz.ce.ce_id === "PREVIEW") return this.enterRoleScreen("TEACHER");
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

    renderQuizCard(q, idx) {
      const a = this.quiz.answers[q.question_id];
      const g = this.quiz.review ? this.quiz.review[q.question_id] : null;
      const revPol = this.quiz.ce.review_policy;
      const showFlag = Boolean(g) && (revPol === "IMMEDIATE_FULL" || revPol === "SCORE_AND_WRONG_ONLY");
      const cls = showFlag ? (g.ok ? "graded-ok" : "graded-no") : "";
      const dis = this.quiz.locked ? 'style="pointer-events:none; opacity:.92;"' : "";
      let body = "";

      if (q.type === "mcq" || q.type === "tf") {
        const hasImg = (q.payload.options || []).some(function (o) { return o.img; });
        body = `<div class="mcq-grid ${hasImg ? '' : 'text-only'}" ${dis}>
          ${(q.payload.options || []).map(function (o) {
            return `<div class="mcq-opt ${a === o.id ? 'selected' : ''}" onclick="App.ansMcq('${q.question_id}','${o.id}')">
              <span class="opt-id">${esc(o.id)}</span>
              ${o.img ? `<div class="mcq-opt-media"><img src="${esc(o.img)}" alt="Đáp án ${esc(o.id)}" loading="lazy" /></div>` : ''}
              ${o.text ? `<div class="opt-text">${renderMath(o.text)}</div>` : ''}
            </div>`;
          }).join("")}
        </div>`;
      } else if (q.type === "fill") {
        const obj = a || {};
        const htmlP = renderMath(q.prompt.text).replace(/\{\{(\d+)\}\}/g, function (_, k) {
          return `<input class="inline-input" type="text" ${App.quiz.locked ? 'disabled' : ''} value="${esc(obj[k] || '')}" placeholder="Ô ${k}" oninput="App.ansFill('${q.question_id}','${k}',this.value)" />`;
        });
        body = `<div style="font-size:1.08rem; font-weight:700; line-height:2.4; background:#fbfdf8; padding:14px; border-radius:14px; border:1.5px solid var(--line);">${htmlP}</div>`;
      } else if (q.type === "word_bank") {
        const obj = a || {};
        const used = Object.values(obj);
        const htmlP = renderMath(q.prompt.text).replace(/\{\{(\d+)\}\}/g, function (_, k) {
          return `<span class="wb-slot ${obj[k] ? 'filled' : ''}" onclick="App.clearWb('${q.question_id}','${k}')">${obj[k] ? esc(obj[k]) + ' ✕' : 'Ô ' + k}</span>`;
        });
        body = `<div ${dis}>
          <div style="font-size:1.08rem; font-weight:700; line-height:2.4; background:#fbfdf8; padding:14px; border-radius:14px; border:1.5px solid var(--line);">${htmlP}</div>
          <div class="chip-pool">${(q.payload.bank || []).map(function (w) {
            return `<span class="chip ${used.includes(w) ? 'used' : ''}" onclick="App.pickWb('${q.question_id}','${esc(w)}')">${esc(w)}</span>`;
          }).join("")}</div>
        </div>`;
      } else if (q.type === "match") {
        const obj = a || {};
        const pickL = this.matchPick[q.question_id];
        const lIds = (q.payload.left || []).map(function (x) { return x.id; });
        const r2l = {}; Object.entries(obj).forEach(function (kv) { r2l[kv[1]] = kv[0]; });
        body = `<div ${dis}>
          <div class="brand-sub">Chạm 1 ô Cột Trái rồi chạm 1 ô tương ứng Cột Phải để ghép cặp:</div>
          <div class="match-wrap">
            <div class="match-col">${(q.payload.left || []).map(function (l, i) {
              const col = PAIR_COLORS[i % PAIR_COLORS.length];
              const paired = Boolean(obj[l.id]);
              return `<div class="match-card ${pickL === l.id ? 'picking' : ''}" style="${paired ? 'border-color:' + col + ';background:' + col + '14;' : ''}" onclick="App.tapMatchL('${q.question_id}','${l.id}')">
                ${paired ? `<span class="pair-tag" style="background:${col};">Cặp ${i + 1}</span>` : ''}
                ${l.img ? `<div class="match-img-frame"><img src="${esc(l.img)}" alt="" /></div>` : ''}
                ${l.text ? `<span>${renderMath(l.text)}</span>` : ''}
              </div>`;
            }).join("")}</div>
            <div class="match-col">${(q.payload.right || []).map(function (r) {
              const li = r2l[r.id] ? lIds.indexOf(r2l[r.id]) : -1;
              const col = li >= 0 ? PAIR_COLORS[li % PAIR_COLORS.length] : "";
              return `<div class="match-card" style="${li >= 0 ? 'border-color:' + col + ';background:' + col + '14;' : ''}" onclick="App.tapMatchR('${q.question_id}','${r.id}')">
                ${li >= 0 ? `<span class="pair-tag" style="background:${col};">Cặp ${li + 1}</span>` : ''}
                ${r.img ? `<div class="match-img-frame"><img src="${esc(r.img)}" alt="" /></div>` : ''}
                ${r.text ? `<span>${renderMath(r.text)}</span>` : ''}
              </div>`;
            }).join("")}</div>
          </div>
        </div>`;
      } else if (q.type === "order") {
        const seq = Array.isArray(a) ? a : [];
        const byId = {}; (q.payload.items || []).forEach(function (it) { byId[it.id] = it; });
        body = `<div ${dis}>
          <div class="order-box">${seq.length ? seq.map(function (id) {
            return `<span class="chip" style="border-color:var(--primary);" onclick="App.remOrder('${q.question_id}','${id}')">${esc(byId[id] ? byId[id].text : '')}</span>`;
          }).join("") : '<span class="brand-sub">Chạm lần lượt các thẻ từ bên dưới để xếp thành câu...</span>'}</div>
          <div class="chip-pool">${(q.payload.items || []).map(function (it) {
            return `<span class="chip ${seq.includes(it.id) ? 'used' : ''}" onclick="App.addOrder('${q.question_id}','${it.id}')">${esc(it.text)}</span>`;
          }).join("")}</div>
        </div>`;
      } else if (q.type === "group") {
        const obj = a || {};
        const pk = this.groupPick[q.question_id];
        const pool = (q.payload.items || []).filter(function (it) { return !obj[it.id]; });
        body = `<div ${dis}>
          <div class="chip-pool">${pool.length ? pool.map(function (it) {
            return `<span class="chip ${pk === it.id ? 'picked' : ''}" onclick="App.tapGrpItem('${q.question_id}','${it.id}')">${esc(it.text)}</span>`;
          }).join("") : '<span class="brand-sub">✔ Đã phân loại hết các thẻ!</span>'}</div>
          <div class="buckets">${(q.payload.groups || []).map(function (gr) {
            const placed = (q.payload.items || []).filter(function (it) { return obj[it.id] === gr.id; });
            return `<div class="bucket ${pk ? 'ready' : ''}" onclick="App.dropGrp('${q.question_id}','${gr.id}')">
              <div class="bucket-head">${esc(gr.title)}</div>
              <div style="display:flex; flex-wrap:wrap; gap:6px;">${placed.map(function (it) {
                return `<span class="chip" onclick="event.stopPropagation(); App.remGrp('${q.question_id}','${it.id}')">${esc(it.text)} ✕</span>`;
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
            return `<div class="vio-tile ${isM ? 'matched' : ''} ${isS ? 'selected' : ''}" onclick="App.tapPairGrid('${q.question_id}','${it.id}')">${renderMath(it.text)}</div>`;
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
          return `<div class="vio-tile ${pos >= 0 ? 'ordered' : ''}" onclick="App.tapOrderGrid('${q.question_id}','${it.id}')">
            ${pos >= 0 ? `<span class="order-badge">${pos + 1}</span>` : ''}
            ${renderMath(it.text)}
          </div>`;
        }).join("")}</div>`;
      }

      const audioHtml = q.prompt.audio
        ? (q.prompt.audio === "DEMO_BEEP"
            ? `<div class="audio-bar"><button class="btn btn-blue btn-sm btn-pill" onclick="App.playBeep()">▶ Nghe câu hỏi mẫu</button><span class="brand-sub">Audio minh họa (Live mode sẽ phát trực tiếp file MP3 từ Drive)</span></div>`
            : `<div class="audio-bar"><audio controls src="${esc(q.prompt.audio)}"></audio></div>`)
        : "";

      return `
        <div class="q-stage ${cls}" id="qz-card-${idx}">
          <div class="q-kicker">
            <span>Câu ${q.orderNo} / ${this.quiz.exam.questions.length} • <code>${esc(q.question_code)}</code> • ${TYPE_LABEL[q.type] || q.type}</span>
            <div>
              <span class="badge b-green">${q.points} điểm</span>
              ${showFlag ? `<span class="badge ${g.ok ? 'b-green' : 'b-danger'}" style="margin-left:4px;">${g.ok ? '✔ ĐÚNG (+' + g.pts + 'đ)' : '✘ CHƯA ĐÚNG'}</span>` : ''}
            </div>
          </div>
          ${audioHtml}
          ${q.type !== "fill" && q.type !== "word_bank" ? `<div class="q-prompt">${renderMath(q.prompt.text)}</div>` : ''}
          ${q.prompt.img ? `<div class="prompt-media-frame"><img src="${esc(q.prompt.img)}" alt="Hình minh họa" loading="lazy" /></div>` : ''}
          ${body}
          ${g && revPol === "IMMEDIATE_FULL" && g.explain ? `<div class="explain-box"><b>Lời giải &amp; Đáp án:</b> ${esc(g.explain)}</div>` : ''}
        </div>`;
    },

    renderQuizStage() {
      if (!this.quiz) return;
      const isOne = this.quiz.displayMode === "ONE_BY_ONE";
      document.getElementById("qz-step-bar").style.display = isOne ? "flex" : "none";
      const stage = document.getElementById("qz-stage");
      if (isOne) {
        stage.innerHTML = this.renderQuizCard(this.quiz.exam.questions[this.quiz.currentIdx], this.quiz.currentIdx);
      } else {
        stage.innerHTML = this.quiz.exam.questions.map(function (q, i) { return App.renderQuizCard(q, i); }).join("");
      }
      this.renderQuizNav();
    },

    renderQuizNav() {
      const qs = this.quiz.exam.questions;
      const done = qs.filter(function (q) { return App.isQDone(q); }).length;
      document.getElementById("qz-done-badge").textContent = done + "/" + qs.length;
      document.getElementById("qz-nav-grid").innerHTML = qs.map(function (q, i) {
        const cls = (App.quiz.displayMode === "ONE_BY_ONE" && i === App.quiz.currentIdx)
          ? "current" : (App.isQDone(q) ? "done" : "");
        return `<button class="nav-num ${cls}" onclick="App.jumpQuiz(${i})">${q.orderNo}</button>`;
      }).join("");
    },

    // Handlers tương tác 9 dạng
    ansMcq(qid, oid) { this.quiz.answers[qid] = oid; this.saveQuizDraft(); this.renderQuizStage(); },
    ansFill(qid, k, v) { if (!this.quiz.answers[qid]) this.quiz.answers[qid] = {}; this.quiz.answers[qid][k] = v; this.saveQuizDraft(); this.renderQuizNav(); },
    pickWb(qid, w) {
      const q = this.quiz.exam.questions.find(function (x) { return x.question_id === qid; });
      const ks = [...q.prompt.text.matchAll(/\{\{(\d+)\}\}/g)].map(function (m) { return m[1]; });
      if (!this.quiz.answers[qid]) this.quiz.answers[qid] = {};
      const next = ks.find(function (k) { return !App.quiz.answers[qid][k]; });
      if (!next) return showToast("Đã điền hết các ô! Chạm vào ô đã điền để rút ra.");
      this.quiz.answers[qid][next] = w; this.saveQuizDraft(); this.renderQuizStage();
    },
    clearWb(qid, k) { if (this.quiz.answers[qid]) delete this.quiz.answers[qid][k]; this.saveQuizDraft(); this.renderQuizStage(); },
    tapMatchL(qid, lid) { this.matchPick[qid] = this.matchPick[qid] === lid ? null : lid; this.renderQuizStage(); },
    tapMatchR(qid, rid) {
      const lid = this.matchPick[qid];
      if (!lid) return showToast("Chạm chọn 1 ô Cột Trái trước nhé!", "error");
      if (!this.quiz.answers[qid]) this.quiz.answers[qid] = {};
      Object.keys(this.quiz.answers[qid]).forEach(function (k) { if (App.quiz.answers[qid][k] === rid) delete App.quiz.answers[qid][k]; });
      this.quiz.answers[qid][lid] = rid; this.matchPick[qid] = null; this.saveQuizDraft(); this.renderQuizStage();
    },
    addOrder(qid, id) { if (!Array.isArray(this.quiz.answers[qid])) this.quiz.answers[qid] = []; if (!this.quiz.answers[qid].includes(id)) this.quiz.answers[qid].push(id); this.saveQuizDraft(); this.renderQuizStage(); },
    remOrder(qid, id) { this.quiz.answers[qid] = (this.quiz.answers[qid] || []).filter(function (x) { return x !== id; }); this.saveQuizDraft(); this.renderQuizStage(); },
    tapGrpItem(qid, id) { this.groupPick[qid] = this.groupPick[qid] === id ? null : id; this.renderQuizStage(); },
    dropGrp(qid, gid) { const id = this.groupPick[qid]; if (!id) return; if (!this.quiz.answers[qid]) this.quiz.answers[qid] = {}; this.quiz.answers[qid][id] = gid; this.groupPick[qid] = null; this.saveQuizDraft(); this.renderQuizStage(); },
    remGrp(qid, id) { if (this.quiz.answers[qid]) delete this.quiz.answers[qid][id]; this.saveQuizDraft(); this.renderQuizStage(); },
    tapPairGrid(qid, id) {
      if (!this.quiz.answers[qid]) this.quiz.answers[qid] = { first: null, pairs: [] };
      const st = this.quiz.answers[qid];
      if (st.pairs.flat().includes(id)) return;
      if (!st.first) { st.first = id; this.renderQuizStage(); return; }
      if (st.first === id) { st.first = null; this.renderQuizStage(); return; }
      st.pairs.push([st.first, id]); st.first = null; this.saveQuizDraft(); this.renderQuizStage();
    },
    resetPairGrid(qid) { this.quiz.answers[qid] = { first: null, pairs: [] }; this.saveQuizDraft(); this.renderQuizStage(); },
    tapOrderGrid(qid, id) {
      if (!Array.isArray(this.quiz.answers[qid])) this.quiz.answers[qid] = [];
      const arr = this.quiz.answers[qid]; const i = arr.indexOf(id);
      if (i >= 0) arr.splice(i, 1); else arr.push(id);
      this.saveQuizDraft(); this.renderQuizStage();
    },
    playBeep() {
      try {
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        const osc = ctx.createOscillator(), g = ctx.createGain();
        osc.frequency.setValueAtTime(523, ctx.currentTime); osc.frequency.setValueAtTime(659, ctx.currentTime + 0.14);
        g.gain.setValueAtTime(0.12, ctx.currentTime); g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);
        osc.connect(g); g.connect(ctx.destination); osc.start(); osc.stop(ctx.currentTime + 0.36);
      } catch (e) {}
      showToast("🔊 Đang phát âm thanh minh họa...");
    },

    async submitQuiz(isAutoTimeout) {
      if (!this.quiz || this.quiz.locked) return;
      if (!isAutoTimeout && !confirm("Bạn chắc chắn muốn nộp bài ngay bây giờ?")) return;

      // KHÓA BÀI NGAY LẬP TỨC
      this.quiz.locked = true;
      clearInterval(this.quiz.timerInt);
      document.getElementById("qz-submit-top").disabled = true;
      document.getElementById("qz-submit-side").disabled = true;

      // Cơ chế rải tải (Submit Jitter) khi hết giờ đồng loạt để chịu tải hàng trăm HS
      if (isAutoTimeout && isLiveMode()) {
        const jitter = Math.floor(Math.random() * ((window.APP_CONFIG && window.APP_CONFIG.MAX_SUBMIT_JITTER_MS) || 5000));
        showLoader("Hết giờ! Đã khóa bài làm, đang gửi kết quả lên máy chủ...");
        await new Promise(function (r) { setTimeout(r, jitter); });
      } else {
        showLoader("Đang tự chấm điểm & lưu kết quả...");
      }

      const durSec = Math.max(1, Math.round((Date.now() - this.quiz.startTime) / 1000));
      const res = await apiCall("student.submitExam", {
        ce_id: this.quiz.ce.ce_id,
        exam_id: this.quiz.exam.exam_id,
        answers: this.quiz.answers,
        duration_sec: durSec
      }, { retries: (window.APP_CONFIG && window.APP_CONFIG.MAX_RETRY_SUBMIT) || 4 });
      hideLoader();

      if (!res.ok) {
        this.quiz.locked = false;
        document.getElementById("qz-submit-top").disabled = false;
        document.getElementById("qz-submit-side").disabled = false;
        return showToast("Nộp bài chưa thành công: " + res.message + ". Vui lòng bấm Nộp lại!", "error");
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
            <div class="brand-sub">Mã bài nộp: <b>${esc(d.submission_id)}</b> • ${REV_LABEL[d.review_policy] || ''}</div>
          </div>
          <button class="btn btn-ghost btn-sm" onclick="App.exitQuizToHub()">← Quay lại Khóa học</button>
        </div>`;
      this.renderQuizStage();
      window.scrollTo({ top: 0, behavior: "smooth" });
      showToast("Đã chấm điểm & lưu kết quả thành công!");
    },

    async loadStudentHistory() {
      showLoader("Đang tải lịch sử điểm...");
      const res = await apiCall("student.getHistory");
      hideLoader();
      if (!res.ok) return showToast(res.message, "error");
      const rows = res.data || [];
      document.getElementById("st-hist-cnt").textContent = rows.length;
      document.getElementById("st-history-table").innerHTML = rows.length ? `
        <table>
          <thead><tr><th>Mã bài nộp</th><th>Mã Đề</th><th>Điểm số</th><th>Số câu đúng</th><th>Thời gian</th><th>Nộp lúc</th></tr></thead>
          <tbody>${rows.map(function (r) {
            return `<tr><td><code>${esc(r.submission_id)}</code></td><td><span class="badge b-code">${esc(r.exam_code)}</span></td><td><b style="color:var(--primary);">${r.score}/${r.max_score}</b></td><td>${esc(r.correct_count)}</td><td>${r.duration_sec}s</td><td>${esc(r.submitted_at)}</td></tr>`;
          }).join("")}</tbody>
        </table>` : '<div style="padding:18px; text-align:center;" class="brand-sub">Bạn chưa có lượt nộp bài nào.</div>';
    },

    // ========================================================================
    // PHÂN HỆ GIÁO VIÊN (3 KHO ĐỘC LẬP + LỚP + BẢNG ĐIỂM)
    // ========================================================================
    async loadTeacherWorkspace() {
      showLoader("Đang tải không gian làm việc Giáo viên...");
      const res = await apiCall("teacher.getWorkspace");
      hideLoader();
      if (!res.ok) return showToast(res.message, "error");
      this.teacherData = res.data;
      if (!this.activeExamId && this.teacherData.exams.length) this.activeExamId = this.teacherData.exams[0].exam_id;
      if (!this.activeCourseId && this.teacherData.courses.length) this.activeCourseId = this.teacherData.courses[0].course_id;
      this.updateTeacherCounts();
      this.renderTeacherBank();
      this.renderTeacherExams();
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

    switchTeacherTab(tab) {
      ["bank", "exams", "courses", "classes", "scores"].forEach(function (t) {
        document.getElementById("tc-pane-" + t).classList.toggle("hidden", t !== tab);
        document.getElementById("tc-tab-" + t).classList.toggle("active", t === tab);
      });
      if (tab === "exams") this.renderTeacherExams();
      if (tab === "courses") this.renderTeacherCourses();
    },

    renderTeacherBank() {
      const kw = (document.getElementById("tbf-kw").value || "").trim().toLowerCase();
      const gr = document.getElementById("tbf-grade").value;
      const sub = document.getElementById("tbf-sub").value;
      const df = document.getElementById("tbf-diff").value;
      const tp = document.getElementById("tbf-type").value;

      const list = this.teacherData.questionBank.filter(function (q) {
        if (gr && q.grade_code !== gr) return false;
        if (sub && q.subject_code !== sub) return false;
        if (df && q.difficulty !== df) return false;
        if (tp && q.type !== tp) return false;
        if (kw && !(String(q.question_code).toLowerCase().includes(kw) || String(q.prompt.text || "").toLowerCase().includes(kw) || String(q.topic_tag || "").toLowerCase().includes(kw))) return false;
        return true;
      });

      document.getElementById("tc-bank-tbody").innerHTML = list.map(function (q) {
        const used = App.teacherData.exams.filter(function (e) { return (e.items || []).some(function (it) { return it.qid === q.question_id; }); });
        const hasImg = Boolean(q.prompt && q.prompt.img) || JSON.stringify(q.payload || {}).includes('"img":"');
        return `<tr>
          <td><input type="checkbox" ${App.bankSel.has(q.question_id) ? 'checked' : ''} onchange="App.toggleBankSel('${q.question_id}', this.checked)" /></td>
          <td><span class="badge b-code">${esc(q.question_code)}</span></td>
          <td><span class="badge b-green">${esc(q.grade_code)}</span> <span class="badge b-info">${esc(q.subject_code)}</span></td>
          <td><span class="badge b-muted">${TYPE_LABEL[q.type] || q.type}</span> <span class="badge b-warn">${esc(q.difficulty)}</span></td>
          <td>
            <div style="font-weight:700;">${esc((q.prompt && q.prompt.text) || "(Câu hỏi hình ảnh)")}</div>
            <div class="brand-sub">Chuyên đề: <b>${esc(q.topic_tag)}</b> • ${q.default_points}đ ${hasImg ? '• 🖼 Ảnh' : ''}</div>
          </td>
          <td>${used.length ? used.map(function (e) { return `<span class="badge b-green" style="cursor:pointer; margin:2px;" onclick="App.activeExamId='${e.exam_id}'; App.switchTeacherTab('exams')">${esc(e.exam_code)}</span>`; }).join("") : '<span class="brand-sub">Chưa gắn</span>'}</td>
          <td style="white-space:nowrap;">
            <button class="btn btn-ghost btn-sm" onclick="App.openQuestionModal('${q.question_id}')">Sửa</button>
            <button class="btn btn-danger-soft btn-sm" onclick="App.deleteQuestion('${q.question_id}')">Xóa</button>
          </td>
        </tr>`;
      }).join("") || '<tr><td colspan="7" style="text-align:center; padding:20px;" class="brand-sub">Không có câu hỏi phù hợp.</td></tr>';

      document.getElementById("tc-bulk-bar").classList.toggle("hidden", this.bankSel.size === 0);
      document.getElementById("tc-sel-cnt").textContent = this.bankSel.size;
    },

    toggleBankSel(id, ck) { ck ? this.bankSel.add(id) : this.bankSel.delete(id); this.renderTeacherBank(); },
    toggleAllBankSel(ck) { this.teacherData.questionBank.forEach(function (q) { ck ? App.bankSel.add(q.question_id) : App.bankSel.delete(q.question_id); }); this.renderTeacherBank(); },
    clearBankSel() { this.bankSel.clear(); document.getElementById("tbf-all").checked = false; this.renderTeacherBank(); },

    openQuestionModal(qid) {
      const q = qid ? this.teacherData.questionBank.find(function (x) { return x.question_id === qid; }) : null;
      this._editingQ = q;
      const exOptions = '<option value="">— Chỉ lưu vào Kho câu hỏi —</option>' + this.teacherData.exams.map(function (e) {
        return `<option value="${e.exam_id}">[${esc(e.exam_code)}] ${esc(e.title)} (${(e.items || []).length} câu)</option>`;
      }).join("");

      this.openModal(`
        <h3 style="margin:0 0 4px; font-weight:800;">${q ? 'Sửa câu hỏi [' + esc(q.question_code) + ']' : '+ Soạn câu hỏi mới vào Ngân hàng'}</h3>
        <div class="brand-sub">Hỗ trợ đủ 9 dạng • Tự động nén ảnh WebP đẩy Drive • Gõ phân số <code>[[frac:1/2]]</code>, đơn vị <code>[[unit:cm^2]]</code></div>
        <div class="form-grid-4">
          <div><label class="fl">Khối</label><select id="qm-grade">${["K1","K2","K3","K4","K5"].map(function(g){return `<option value="${g}" ${(q?q.grade_code:"K3")===g?"selected":""}>${g}</option>`;}).join("")}</select></div>
          <div><label class="fl">Môn</label><select id="qm-sub">${["TOAN","TV","TA","KNS"].map(function(s){return `<option value="${s}" ${(q?q.subject_code:"TOAN")===s?"selected":""}>${s}</option>`;}).join("")}</select></div>
          <div><label class="fl">Mức độ</label><select id="qm-diff">${["M1","M2","M3"].map(function(d){return `<option value="${d}" ${(q?q.difficulty:"M2")===d?"selected":""}>${d}</option>`;}).join("")}</select></div>
          <div><label class="fl">Điểm</label><input type="number" id="qm-pts" value="${q ? q.default_points : 10}" min="1" /></div>
        </div>
        <div class="form-grid-2">
          <div>
            <label class="fl">Dạng câu hỏi (9 dạng)</label>
            <select id="qm-type" onchange="App.renderQuestionModalDynamic()">
              ${Object.entries(TYPE_LABEL).map(function (kv) { return `<option value="${kv[0]}" ${(q ? q.type : "mcq") === kv[0] ? "selected" : ""}>${kv[1]}</option>`; }).join("")}
            </select>
          </div>
          <div><label class="fl">Chuyên đề</label><input type="text" id="qm-tag" value="${esc(q ? q.topic_tag : 'Ôn tập tổng hợp')}" /></div>
        </div>
        <label class="fl">Nội dung đề bài (dạng điền khuyết dùng {{1}}, {{2}}) <button type="button" class="btn btn-ghost btn-sm" onclick="App.insertQSnippet('[[frac:1/2]]')">+ Phân số</button> <button type="button" class="btn btn-ghost btn-sm" onclick="App.insertQSnippet('[[unit:cm^2]]')">+ cm²</button></label>
        <textarea id="qm-text">${esc(q && q.prompt ? q.prompt.text : "")}</textarea>

        <label class="fl">Ảnh đề bài (Tự nén 1200px WebP) &amp; Link Audio MP3</label>
        <div class="media-picker">
          <div class="media-row">
            <input type="file" accept="image/*" id="qm-file" class="hidden" onchange="App.uploadQImg(this,'prompt')" />
            <button type="button" class="btn btn-ghost btn-sm" onclick="document.getElementById('qm-file').click()">📁 Chọn ảnh từ máy (Nén WebP)</button>
            <input type="text" id="qm-img" value="${esc(q && q.prompt ? q.prompt.img : '')}" placeholder="Hoặc dán link ảnh Postimages..." oninput="App.showThumb('qm-img-prev',this.value)" />
          </div>
          <div id="qm-img-prev" style="display:flex; gap:8px; align-items:center; margin-top:6px; flex-wrap:wrap;"></div>
          <input type="text" id="qm-audio" value="${esc(q && q.prompt ? q.prompt.audio : '')}" placeholder="Link file nghe MP3 (tùy chọn)..." style="margin-top:6px;" />
        </div>

        <div id="qm-dyn" style="margin-top:10px;"></div>

        <label class="fl">Lời giải thích</label>
        <textarea id="qm-exp" style="min-height:54px;">${esc(q ? q.explain : "")}</textarea>

        ${q ? '' : `<label class="fl">Gắn luôn vào Đề thi nào sau khi lưu? (Tùy chọn)</label><select id="qm-target-ex">${exOptions}</select>`}

        <div style="display:flex; justify-content:flex-end; gap:8px; margin-top:16px;">
          <button class="btn btn-ghost" onclick="App.closeModal()">Hủy</button>
          <button class="btn btn-primary" onclick="App.saveQuestionModal()">💾 Lưu vào Ngân hàng</button>
        </div>
      `);
      if (q && q.prompt && q.prompt.img) this.showThumb("qm-img-prev", q.prompt.img);
      this.renderQuestionModalDynamic();
    },

    insertQSnippet(s) {
      const ta = document.getElementById("qm-text");
      ta.value = ta.value + (ta.value && !ta.value.endsWith(" ") ? " " : "") + s;
      ta.focus();
    },
    showThumb(elId, url, info) {
      const box = document.getElementById(elId);
      if (!box) return;
      box.innerHTML = url ? `<span class="media-thumb-box"><img src="${esc(url)}" /></span>${info ? `<span class="badge b-green">${esc(info)}</span>` : ''}` : "";
    },
    async uploadQImg(inp, target, idx) {
      const file = inp.files && inp.files[0]; if (!file) return;
      try {
        const res = await compressAndUploadImage(file, target === "prompt" ? 1200 : 600);
        if (target === "prompt") { document.getElementById("qm-img").value = res.url; this.showThumb("qm-img-prev", res.url, res.info); }
        else if (target === "mcq") { document.getElementById("qd-mcq-i-" + idx).value = res.url; this.showThumb("qd-mcq-p-" + idx, res.url, res.info); }
        else if (target === "ml") { document.getElementById("qd-ml-i-" + idx).value = res.url; this.showThumb("qd-ml-p-" + idx, res.url, res.info); }
        else if (target === "mr") { document.getElementById("qd-mr-i-" + idx).value = res.url; this.showThumb("qd-mr-p-" + idx, res.url, res.info); }
        showToast("Đã nén & tải ảnh thành công!");
      } catch (e) { showToast(e.message, "error"); }
      inp.value = "";
    },

    renderQuestionModalDynamic() {
      const q = this._editingQ;
      const type = document.getElementById("qm-type").value;
      const box = document.getElementById("qm-dyn");
      if (type === "mcq") {
        const opts = (q && q.type === "mcq") ? q.payload.options : [{id:"A",text:"",img:""},{id:"B",text:"",img:""},{id:"C",text:"",img:""},{id:"D",text:"",img:""}];
        const cor = (q && q.type === "mcq") ? q.answer.correct : "A";
        box.innerHTML = opts.map(function (o, i) {
          return `<div class="sub-box">
            <div style="display:flex; justify-content:space-between; font-weight:800; font-family:var(--font-num); font-size:0.82rem; margin-bottom:5px;">
              <span>Phương án ${o.id}</span>
              <label style="display:flex; align-items:center; gap:5px;"><input type="radio" name="qd-mcq-cor" value="${o.id}" ${cor === o.id ? 'checked' : ''} /> Đáp án đúng</label>
            </div>
            <input type="text" id="qd-mcq-t-${i}" value="${esc(o.text)}" placeholder="Chữ đáp án ${o.id} (để trống nếu dùng toàn ảnh)" />
            <div class="media-row" style="margin-top:6px;">
              <input type="file" accept="image/*" id="qd-mcq-f-${i}" class="hidden" onchange="App.uploadQImg(this,'mcq',${i})" />
              <button type="button" class="btn btn-ghost btn-sm" onclick="document.getElementById('qd-mcq-f-${i}').click()">🖼 Chọn ảnh (600px)</button>
              <input type="text" id="qd-mcq-i-${i}" value="${esc(o.img)}" placeholder="Hoặc dán link ảnh..." oninput="App.showThumb('qd-mcq-p-${i}',this.value)" />
            </div>
            <div id="qd-mcq-p-${i}" style="display:flex; gap:8px; margin-top:5px; align-items:center;"></div>
          </div>`;
        }).join("");
        opts.forEach(function (o, i) { if (o.img) App.showThumb("qd-mcq-p-" + i, o.img); });
      } else if (type === "tf") {
        const cor = (q && q.type === "tf") ? q.answer.correct : "T";
        box.innerHTML = `<div class="sub-box" style="display:flex; gap:20px; font-weight:800;">
          <label style="display:flex; gap:6px; align-items:center;"><input type="radio" name="qd-tf-cor" value="T" ${cor === 'T' ? 'checked' : ''} /> Đúng (Đ)</label>
          <label style="display:flex; gap:6px; align-items:center;"><input type="radio" name="qd-tf-cor" value="F" ${cor === 'F' ? 'checked' : ''} /> Sai (S)</label>
        </div>`;
      } else if (type === "fill") {
        const lines = (q && q.type === "fill") ? Object.entries(q.answer.blanks).map(function (kv) { return kv[0] + ": " + kv[1].join(" | "); }).join("\n") : "1: 100\n2: 40";
        box.innerHTML = `<label class="fl">Đáp án từng chỗ trống {{1}}, {{2}} (mỗi dòng 1 ô, nhiều đáp án ngăn bằng |)</label><textarea id="qd-fill">${esc(lines)}</textarea>`;
      } else if (type === "word_bank") {
        const bank = (q && q.type === "word_bank") ? q.payload.bank.join(", ") : "trồng cây, nguồn, hái quả";
        const lines = (q && q.type === "word_bank") ? Object.entries(q.answer.blanks).map(function (kv) { return kv[0] + ": " + kv[1]; }).join("\n") : "1: trồng cây\n2: nguồn";
        box.innerHTML = `<label class="fl">Kho từ gợi ý (dấu phẩy)</label><input type="text" id="qd-wb-b" value="${esc(bank)}" /><label class="fl">Đáp án từng ô</label><textarea id="qd-wb-a">${esc(lines)}</textarea>`;
      } else if (type === "match") {
        let pairs = [{lt:"",li:"",rt:"",ri:""},{lt:"",li:"",rt:"",ri:""},{lt:"",li:"",rt:"",ri:""}];
        if (q && q.type === "match") {
          const rm = {}; q.payload.right.forEach(function (r) { rm[r.id] = r; });
          pairs = q.payload.left.map(function (l) { const r = rm[q.answer.pairs[l.id]] || {text:"",img:""}; return {lt:l.text, li:l.img, rt:r.text, ri:r.img}; });
        }
        box.innerHTML = pairs.map(function (p, i) {
          return `<div class="sub-box"><div style="font-weight:800; font-size:0.78rem; margin-bottom:5px;">Cặp nối ${i + 1}</div>
            <div class="form-grid-2">
              <div>
                <input type="text" id="qd-ml-t-${i}" value="${esc(p.lt)}" placeholder="Chữ cột trái" />
                <div class="media-row" style="margin-top:4px;"><input type="file" accept="image/*" id="qd-ml-f-${i}" class="hidden" onchange="App.uploadQImg(this,'ml',${i})" /><button type="button" class="btn btn-ghost btn-sm" onclick="document.getElementById('qd-ml-f-${i}').click()">🖼</button><input type="text" id="qd-ml-i-${i}" value="${esc(p.li)}" placeholder="Link ảnh trái" oninput="App.showThumb('qd-ml-p-${i}',this.value)" /></div>
                <div id="qd-ml-p-${i}" style="margin-top:4px;"></div>
              </div>
              <div>
                <input type="text" id="qd-mr-t-${i}" value="${esc(p.rt)}" placeholder="Chữ cột phải" />
                <div class="media-row" style="margin-top:4px;"><input type="file" accept="image/*" id="qd-mr-f-${i}" class="hidden" onchange="App.uploadQImg(this,'mr',${i})" /><button type="button" class="btn btn-ghost btn-sm" onclick="document.getElementById('qd-mr-f-${i}').click()">🖼</button><input type="text" id="qd-mr-i-${i}" value="${esc(p.ri)}" placeholder="Link ảnh phải" oninput="App.showThumb('qd-mr-p-${i}',this.value)" /></div>
                <div id="qd-mr-p-${i}" style="margin-top:4px;"></div>
              </div>
            </div></div>`;
        }).join("");
        pairs.forEach(function (p, i) { if (p.li) App.showThumb("qd-ml-p-" + i, p.li); if (p.ri) App.showThumb("qd-mr-p-" + i, p.ri); });
      } else if (type === "order") {
        const v = (q && q.type === "order") ? q.payload.items.map(function (x) { return x.text; }).join(" | ") : "Em | rất | thích | đọc | sách";
        box.innerHTML = `<label class="fl">Các thẻ từ theo ĐÚNG THỨ TỰ CHUẨN (ngăn bằng dấu |)</label><input type="text" id="qd-ord" value="${esc(v)}" />`;
      } else if (type === "group") {
        let g1 = "Danh từ", g2 = "Động từ", i1 = "quyển vở, bút chì", i2 = "chạy nhảy, viết bài";
        if (q && q.type === "group") {
          g1 = q.payload.groups[0].title; g2 = q.payload.groups[1].title;
          i1 = q.payload.items.filter(function (x) { return q.answer.map[x.id] === "g1"; }).map(function (x) { return x.text; }).join(", ");
          i2 = q.payload.items.filter(function (x) { return q.answer.map[x.id] === "g2"; }).map(function (x) { return x.text; }).join(", ");
        }
        box.innerHTML = `<div class="sub-box"><label class="fl" style="margin-top:0;">Nhóm 1</label><input type="text" id="qd-g1t" value="${esc(g1)}" /><label class="fl">Thẻ nhóm 1 (dấu phẩy)</label><input type="text" id="qd-g1i" value="${esc(i1)}" /></div>
          <div class="sub-box"><label class="fl" style="margin-top:0;">Nhóm 2</label><input type="text" id="qd-g2t" value="${esc(g2)}" /><label class="fl">Thẻ nhóm 2 (dấu phẩy)</label><input type="text" id="qd-g2i" value="${esc(i2)}" /></div>`;
      } else if (type === "pair_grid") {
        let lines = "25 + 15 = 100 - 60\n[[frac:2/4]] = [[frac:1/2]]\n1 [[unit:m^2]] = 100 [[unit:dm^2]]";
        if (q && q.type === "pair_grid") {
          const m = {}; q.payload.items.forEach(function (x) { m[x.id] = x.text; });
          lines = q.answer.pairs.map(function (p) { return m[p[0]] + " = " + m[p[1]]; }).join("\n");
        }
        box.innerHTML = `<label class="fl">Các cặp bằng nhau (mỗi dòng 1 cặp ngăn bằng dấu =)</label><textarea id="qd-pg">${esc(lines)}</textarea>`;
      } else if (type === "order_grid") {
        let v = "64 : 2 | 12 × 3 | 100 - 55 | 25 + 25";
        if (q && q.type === "order_grid") {
          const m = {}; q.payload.items.forEach(function (x) { m[x.id] = x.text; });
          v = q.answer.correct_ids.map(function (id) { return m[id]; }).join(" | ");
        }
        box.innerHTML = `<label class="fl">Các biểu thức theo thứ tự TĂNG DẦN chuẩn (ngăn bằng |)</label><input type="text" id="qd-og" value="${esc(v)}" />`;
      }
    },

    async saveQuestionModal() {
      const type = document.getElementById("qm-type").value;
      const text = document.getElementById("qm-text").value.trim();
      const img = document.getElementById("qm-img").value.trim();
      const audio = document.getElementById("qm-audio").value.trim();
      if (!text && !img) return showToast("Nhập nội dung hoặc ảnh đề bài!", "error");

      let payload = {}, answer = {};
      if (type === "mcq") {
        const ls = ["A","B","C","D"];
        payload = { options: ls.map(function (id, i) { return { id: id, text: document.getElementById("qd-mcq-t-" + i).value.trim(), img: document.getElementById("qd-mcq-i-" + i).value.trim() }; }) };
        const ck = document.querySelector('input[name="qd-mcq-cor"]:checked');
        answer = { correct: ck ? ck.value : "A" };
      } else if (type === "tf") {
        payload = { options: [{id:"T",text:"Đúng (Đ)",img:""},{id:"F",text:"Sai (S)",img:""}] };
        const ck = document.querySelector('input[name="qd-tf-cor"]:checked');
        answer = { correct: ck ? ck.value : "T" };
      } else if (type === "fill") {
        const blanks = {};
        document.getElementById("qd-fill").value.split("\n").map(function (l) { return l.trim(); }).filter(Boolean).forEach(function (l, i) {
          const p = l.split(":"); const k = p.length > 1 ? p[0].trim() : String(i + 1);
          blanks[k] = (p.length > 1 ? p.slice(1).join(":") : l).split("|").map(function (x) { return x.trim(); }).filter(Boolean);
        });
        payload = { blank_count: Object.keys(blanks).length }; answer = { blanks: blanks, case_sensitive: false, trim_spaces: true };
      } else if (type === "word_bank") {
        const bank = document.getElementById("qd-wb-b").value.split(",").map(function (x) { return x.trim(); }).filter(Boolean);
        const blanks = {};
        document.getElementById("qd-wb-a").value.split("\n").map(function (l) { return l.trim(); }).filter(Boolean).forEach(function (l, i) {
          const p = l.split(":"); const k = p.length > 1 ? p[0].trim() : String(i + 1);
          blanks[k] = (p.length > 1 ? p.slice(1).join(":") : l).trim();
        });
        payload = { bank: bank }; answer = { blanks: blanks };
      } else if (type === "match") {
        const left = [], right = [], pairs = {};
        for (let i = 0; i < 3; i++) {
          const lt = document.getElementById("qd-ml-t-" + i).value.trim(), li = document.getElementById("qd-ml-i-" + i).value.trim();
          const rt = document.getElementById("qd-mr-t-" + i).value.trim(), ri = document.getElementById("qd-mr-i-" + i).value.trim();
          if (!lt && !li && !rt && !ri) continue;
          left.push({id:"L"+(i+1),text:lt,img:li}); right.push({id:"R"+(i+1),text:rt,img:ri}); pairs["L"+(i+1)] = "R"+(i+1);
        }
        payload = { left: left, right: right }; answer = { pairs: pairs };
      } else if (type === "order") {
        const toks = document.getElementById("qd-ord").value.split("|").map(function (x) { return x.trim(); }).filter(Boolean);
        const items = toks.map(function (t, i) { return { id: "w" + (i + 1), text: t, img: "" }; });
        payload = { items: items }; answer = { correct_ids: items.map(function (x) { return x.id; }), correct_text: toks.join(" ") };
      } else if (type === "group") {
        const items = [], map = {}; let c = 1;
        document.getElementById("qd-g1i").value.split(",").map(function (x) { return x.trim(); }).filter(Boolean).forEach(function (t) { const id = "t" + (c++); items.push({id:id,text:t,img:""}); map[id] = "g1"; });
        document.getElementById("qd-g2i").value.split(",").map(function (x) { return x.trim(); }).filter(Boolean).forEach(function (t) { const id = "t" + (c++); items.push({id:id,text:t,img:""}); map[id] = "g2"; });
        payload = { groups: [{id:"g1",title:document.getElementById("qd-g1t").value.trim()||"Nhóm 1"},{id:"g2",title:document.getElementById("qd-g2t").value.trim()||"Nhóm 2"}], items: items };
        answer = { map: map };
      } else if (type === "pair_grid") {
        const items = [], pairs = []; let c = 1;
        document.getElementById("qd-pg").value.split("\n").map(function (l) { return l.trim(); }).filter(Boolean).forEach(function (l) {
          const p = l.split("="); if (p.length < 2) return;
          const a = "c" + (c++), b = "c" + (c++);
          items.push({id:a,text:p[0].trim(),img:""},{id:b,text:p.slice(1).join("=").trim(),img:""});
          pairs.push([a, b]);
        });
        payload = { items: items }; answer = { pairs: pairs };
      } else if (type === "order_grid") {
        const toks = document.getElementById("qd-og").value.split("|").map(function (x) { return x.trim(); }).filter(Boolean);
        const items = toks.map(function (t, i) { return { id: "v" + (i + 1), text: t, img: "" }; });
        payload = { items: items }; answer = { correct_ids: items.map(function (x) { return x.id; }) };
      }

      const body = {
        question_id: this._editingQ ? this._editingQ.question_id : "",
        grade_code: document.getElementById("qm-grade").value,
        subject_code: document.getElementById("qm-sub").value,
        difficulty: document.getElementById("qm-diff").value,
        default_points: Number(document.getElementById("qm-pts").value) || 10,
        type: type, topic_tag: document.getElementById("qm-tag").value.trim(),
        prompt: { text: text, img: img, audio: audio }, payload: payload, answer: answer,
        explain: document.getElementById("qm-exp").value.trim(),
        target_exam_id: (!this._editingQ && document.getElementById("qm-target-ex")) ? document.getElementById("qm-target-ex").value : ""
      };
      showLoader("Đang lưu câu hỏi...");
      const res = await apiCall("teacher.saveQuestion", body);
      hideLoader();
      if (!res.ok) return showToast(res.message, "error");
      this.closeModal();
      await this.loadTeacherWorkspace();
      showToast("Đã lưu câu hỏi " + (res.data.question_code || "") + "!");
    },

    async deleteQuestion(qid) {
      if (!confirm("Xóa câu hỏi này khỏi Ngân hàng?")) return;
      showLoader("Đang xóa...");
      const res = await apiCall("teacher.deleteQuestion", { question_id: qid });
      hideLoader();
      if (!res.ok) return showToast(res.message, "error");
      await this.loadTeacherWorkspace();
      showToast("Đã xóa câu hỏi.");
    },

    // Nhập hàng loạt câu hỏi từ Excel (.xlsx)
    downloadImportTemplate() {
      if (typeof XLSX === "undefined") return showToast("Cần kết nối mạng để tải mẫu Excel.", "error");
      const sample = [
        { Khoi: "K3", Mon: "TOAN", ChuyenDe: "Phép cộng", MucDo: "M1", Dang: "mcq", Diem: 10, DeBai: "25 + 35 bằng bao nhiêu?", A: "50", B: "60", C: "70", D: "55", DapAnDung: "B", LoiGiai: "25 + 35 = 60" },
        { Khoi: "K3", Mon: "TOAN", ChuyenDe: "Điền số", MucDo: "M1", Dang: "fill", Diem: 10, DeBai: "Số liền sau của 99 là {{1}}.", A: "", B: "", C: "", D: "", DapAnDung: "100", LoiGiai: "99 + 1 = 100" }
      ];
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(sample), "Mau_Nhap_CauHoi");
      XLSX.writeFile(wb, "Mau_Nhap_CauHoi_Nhanh.xlsx");
      showToast("Đã tải file mẫu nhập Excel!");
    },

    async handleImportExcel(inp) {
      const file = inp.files && inp.files[0]; if (!file) return;
      if (typeof XLSX === "undefined") return showToast("Thiếu thư viện SheetJS.", "error");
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
            payload: { options: [
              { id: "A", text: String(r.A || ""), img: "" }, { id: "B", text: String(r.B || ""), img: "" },
              { id: "C", text: String(r.C || ""), img: "" }, { id: "D", text: String(r.D || ""), img: "" }
            ] },
            answer: { correct: String(r.DapAnDung || "A").trim().toUpperCase() },
            explain: String(r.LoiGiai || "")
          };
        }).filter(function (q) { return q.prompt.text; });

        showLoader("Đang nhập " + parsed.length + " câu hỏi vào Ngân hàng...");
        const res = await apiCall("teacher.bulkImportQuestions", { questions: parsed });
        hideLoader();
        if (!res.ok) return showToast(res.message, "error");
        await this.loadTeacherWorkspace();
        showToast("Đã nhập thành công " + res.data.imported + " câu hỏi từ Excel!");
      } catch (e) { showToast("Lỗi đọc file Excel: " + e.message, "error"); }
      inp.value = "";
    },

    // KHO 2: ĐỀ THI & THỨ TỰ CÂU 1, 2, 3
    openCreateExamModal(fromSelected) {
      this._createExFromSel = fromSelected;
      this.openModal(`
        <h3 style="margin:0 0 6px; font-weight:800;">✨ Tạo Mã Đề Thi Mới</h3>
        <div class="brand-sub">${fromSelected ? 'Ghép ngay ' + this.bankSel.size + ' câu đã tích thành Câu 1 → Câu ' + this.bankSel.size : 'Tạo mã đề trống mới rồi nhặt câu hỏi từ Kho.'}</div>
        <div class="form-grid-3">
          <div><label class="fl">Khối</label><select id="ce-g"><option value="K1">K1</option><option value="K2">K2</option><option value="K3" selected>K3</option><option value="K4">K4</option><option value="K5">K5</option></select></div>
          <div><label class="fl">Môn</label><select id="ce-s"><option value="TOAN">TOAN</option><option value="TV">TV</option><option value="TA">TA</option><option value="KNS">KNS</option></select></div>
          <div><label class="fl">Phút</label><input type="number" id="ce-d" value="20" min="0" /></div>
        </div>
        <label class="fl">Tên Đề thi</label><input type="text" id="ce-t" value="${fromSelected ? 'Đề tổng hợp (' + this.bankSel.size + ' câu)' : ''}" placeholder="Nhập tên đề..." />
        <div style="display:flex; justify-content:flex-end; gap:8px; margin-top:16px;">
          <button class="btn btn-ghost" onclick="App.closeModal()">Hủy</button>
          <button class="btn btn-primary" onclick="App.confirmCreateExam()">✔ Tạo Mã Đề</button>
        </div>
      `, true);
    },
    async confirmCreateExam() {
      const title = document.getElementById("ce-t").value.trim();
      if (!title) return showToast("Nhập tên đề thi!", "error");
      const items = this._createExFromSel ? Array.from(this.bankSel).map(function (qid) {
        const q = App.teacherData.questionBank.find(function (x) { return x.question_id === qid; });
        return { qid: qid, pts: q ? q.default_points : 10 };
      }) : [];
      showLoader("Đang tạo đề...");
      const res = await apiCall("teacher.saveExam", {
        grade_code: document.getElementById("ce-g").value, subject_code: document.getElementById("ce-s").value,
        duration_min: Number(document.getElementById("ce-d").value) || 15, title: title, items: items
      });
      hideLoader();
      if (!res.ok) return showToast(res.message, "error");
      this.activeExamId = res.data.exam_id;
      this.clearBankSel();
      this.closeModal();
      await this.loadTeacherWorkspace();
      this.switchTeacherTab("exams");
      showToast("Đã tạo mã đề " + res.data.exam_code + "!");
    },

    openAddSelToExamModal() {
      this.openModal(`
        <h3 style="margin:0 0 6px; font-weight:800;">➕ Thêm ${this.bankSel.size} câu vào Đề đã có</h3>
        <label class="fl">Chọn Mã Đề đích</label>
        <select id="ase-id">${this.teacherData.exams.map(function (e) { return `<option value="${e.exam_id}">[${esc(e.exam_code)}] ${esc(e.title)} (${(e.items || []).length} câu)</option>`; }).join("")}</select>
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
      showLoader("Đang cập nhật đề...");
      const res = await apiCall("teacher.updateExamQuestions", { exam_id: eid, items: items });
      hideLoader();
      if (!res.ok) return showToast(res.message, "error");
      this.activeExamId = eid; this.clearBankSel(); this.closeModal();
      await this.loadTeacherWorkspace(); this.switchTeacherTab("exams");
      showToast("Đã thêm câu hỏi vào đề " + ex.exam_code + "!");
    },

    renderTeacherExams() {
      const kw = (document.getElementById("tex-kw").value || "").trim().toLowerCase();
      const list = this.teacherData.exams.filter(function (e) { return !kw || e.exam_code.toLowerCase().includes(kw) || e.title.toLowerCase().includes(kw); });
      document.getElementById("tc-exam-list").innerHTML = list.map(function (e) {
        const pts = (e.items || []).reduce(function (s, it) { return s + Number(it.pts || 0); }, 0);
        return `<div class="rec-card ${e.exam_id === App.activeExamId ? 'selected' : ''}" onclick="App.activeExamId='${e.exam_id}'; App.renderTeacherExams();">
          <div class="rec-meta"><span class="badge b-code">${esc(e.exam_code)}</span><span class="badge b-green">${esc(e.grade_code)}</span><span class="badge b-info">${esc(e.subject_code)}</span></div>
          <div class="rec-title">${esc(e.title)}</div>
          <div class="rec-meta"><b>${(e.items || []).length} câu</b> • Tổng ${pts}đ • ${e.duration_min}p</div>
        </div>`;
      }).join("");
      this.renderTeacherExamDetail();
    },

    renderTeacherExamDetail() {
      const ex = this.teacherData.exams.find(function (e) { return e.exam_id === App.activeExamId; });
      const box = document.getElementById("tc-exam-detail");
      if (!ex) { box.innerHTML = '<div class="card">Chọn 1 mã đề ở cột trái.</div>'; return; }
      const pts = (ex.items || []).reduce(function (s, it) { return s + Number(it.pts || 0); }, 0);
      box.innerHTML = `
        <div class="card">
          <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:10px;">
            <div>
              <div style="display:flex; gap:6px; flex-wrap:wrap; margin-bottom:6px;">
                <span class="badge b-code">${esc(ex.exam_code)}</span><span class="badge b-green">${esc(ex.grade_code)}</span>
                <span class="badge b-info">${esc(ex.subject_code)}</span><span class="badge b-warn">${(ex.items || []).length} câu • Tổng ${pts}đ</span>
              </div>
              <h2 class="card-title" style="margin:0;">${esc(ex.title)}</h2>
            </div>
            <div style="display:flex; gap:8px; flex-wrap:wrap;">
              <button class="btn btn-primary btn-sm" onclick="App.openPickBankModal()">+ Nhặt câu từ Kho</button>
              <button class="btn btn-accent btn-sm" onclick="App.previewExam('${ex.exam_id}')">▶ Làm thử đề này</button>
            </div>
          </div>
        </div>
        <div class="card">
          <h3 class="card-title">Thứ tự Câu 1 → Câu ${(ex.items || []).length} trong Đề (<code>Exam_Questions</code>)</h3>
          ${(ex.items || []).length ? ex.items.map(function (it, idx) {
            const q = App.teacherData.questionBank.find(function (x) { return x.question_id === it.qid; });
            if (!q) return "";
            return `<div class="exam-q-row">
              <div class="q-order-num">Câu ${idx + 1}</div>
              <div style="flex:1 1 200px; min-width:0;">
                <div style="display:flex; gap:5px; flex-wrap:wrap; margin-bottom:3px;">
                  <span class="badge b-code">${esc(q.question_code)}</span>
                  <span class="badge b-muted">${TYPE_LABEL[q.type] || q.type}</span>
                  <span class="badge b-warn">${esc(q.difficulty)}</span>
                </div>
                <div style="font-weight:700; font-size:0.88rem;">${esc((q.prompt && q.prompt.text) || "(Câu ảnh)")}</div>
              </div>
              <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                <input type="number" value="${it.pts}" min="1" style="width:64px; min-height:34px; padding:4px; text-align:center;" onchange="App.changeExamQPts(${idx}, this.value)" />
                <button class="btn btn-ghost btn-icon" ${idx === 0 ? 'disabled' : ''} onclick="App.moveExamQ(${idx}, -1)">↑</button>
                <button class="btn btn-ghost btn-icon" ${idx === ex.items.length - 1 ? 'disabled' : ''} onclick="App.moveExamQ(${idx}, 1)">↓</button>
                <button class="btn btn-danger-soft btn-sm" onclick="App.removeExamQ(${idx})">Gỡ</button>
              </div>
            </div>`;
          }).join("") : '<div class="brand-sub">Chưa có câu hỏi nào. Bấm "+ Nhặt câu từ Kho" để thêm câu.</div>'}
        </div>`;
    },

    async saveCurrentExamItems(items, msg) {
      showLoader("Đang cập nhật thứ tự đề...");
      const res = await apiCall("teacher.updateExamQuestions", { exam_id: this.activeExamId, items: items });
      hideLoader();
      if (!res.ok) return showToast(res.message, "error");
      await this.loadTeacherWorkspace();
      showToast(msg);
    },
    moveExamQ(idx, delta) {
      const ex = this.teacherData.exams.find(function (e) { return e.exam_id === App.activeExamId; });
      const items = ex.items.slice();
      const t = idx + delta; if (t < 0 || t >= items.length) return;
      [items[idx], items[t]] = [items[t], items[idx]];
      this.saveCurrentExamItems(items, "Đã đổi Câu " + (idx + 1) + " ⇄ Câu " + (t + 1) + "!");
    },
    changeExamQPts(idx, v) {
      const ex = this.teacherData.exams.find(function (e) { return e.exam_id === App.activeExamId; });
      const items = ex.items.slice(); items[idx].pts = Math.max(1, Number(v) || 10);
      this.saveCurrentExamItems(items, "Đã cập nhật điểm Câu " + (idx + 1) + "!");
    },
    removeExamQ(idx) {
      const ex = this.teacherData.exams.find(function (e) { return e.exam_id === App.activeExamId; });
      const items = ex.items.slice(); items.splice(idx, 1);
      this.saveCurrentExamItems(items, "Đã gỡ câu khỏi đề (vẫn giữ trong Kho)!");
    },
    openPickBankModal() {
      const ex = this.teacherData.exams.find(function (e) { return e.exam_id === App.activeExamId; });
      const have = new Set((ex.items || []).map(function (it) { return it.qid; }));
      this.openModal(`
        <h3 style="margin:0 0 6px; font-weight:800;">📥 Nhặt câu từ Kho vào [${esc(ex.exam_code)}]</h3>
        <div style="max-height:360px; overflow-y:auto;">
          ${this.teacherData.questionBank.map(function (q) {
            const dis = have.has(q.question_id);
            return `<label class="check-card" style="opacity:${dis ? .55 : 1};">
              <div style="display:flex; gap:10px; align-items:flex-start;">
                <input type="checkbox" class="pkb-chk" value="${q.question_id}" ${dis ? 'disabled checked' : ''} />
                <div>
                  <span class="badge b-code">${esc(q.question_code)}</span> <span class="badge b-muted">${TYPE_LABEL[q.type]}</span> ${dis ? '<span class="badge b-green">Đã có</span>' : ''}
                  <div style="font-weight:700; font-size:0.85rem; margin-top:3px;">${esc((q.prompt && q.prompt.text) || "(Câu ảnh)")}</div>
                </div>
              </div>
            </label>`;
          }).join("")}
        </div>
        <div style="display:flex; justify-content:flex-end; gap:8px; margin-top:14px;">
          <button class="btn btn-ghost" onclick="App.closeModal()">Đóng</button>
          <button class="btn btn-primary" onclick="App.confirmPickBank()">Thêm các câu đã tích</button>
        </div>
      `);
    },
    confirmPickBank() {
      const ex = this.teacherData.exams.find(function (e) { return e.exam_id === App.activeExamId; });
      const items = (ex.items || []).slice();
      const chks = [...document.querySelectorAll(".pkb-chk:checked:not(:disabled)")];
      chks.forEach(function (c) {
        const q = App.teacherData.questionBank.find(function (x) { return x.question_id === c.value; });
        if (q) items.push({ qid: q.question_id, pts: q.default_points });
      });
      this.closeModal();
      this.saveCurrentExamItems(items, "Đã thêm " + chks.length + " câu vào đề!");
    },
    previewExam(examId) {
      document.getElementById("scr-teacher").classList.add("hidden");
      document.getElementById("scr-student").classList.remove("hidden");
      this.startExam("PREVIEW", examId);
    },

    // KHO 3: KHÓA HỌC & CHỦ ĐỀ
    openCreateCourseModal() {
      this.openModal(`
        <h3 style="margin:0 0 6px; font-weight:800;">+ Tạo Khóa học / Bộ bài tập mới</h3>
        <label class="fl">Tên Khóa học</label><input type="text" id="nc-t" placeholder="VD: Luyện Violympic Toán Lớp 3" />
        <div class="form-grid-2">
          <div><label class="fl">Khối</label><select id="nc-g"><option value="K1">K1</option><option value="K2">K2</option><option value="K3" selected>K3</option><option value="K4">K4</option><option value="K5">K5</option></select></div>
          <div><label class="fl">Môn</label><select id="nc-s"><option value="TOAN">TOAN</option><option value="TV">TV</option><option value="TA">TA</option><option value="KNS">KNS</option></select></div>
        </div>
        <div class="form-grid-2">
          <div><label class="fl">Phạm vi truy cập</label><select id="nc-acc"><option value="PAID_COURSE">Khóa bán (Cấp qua Admin)</option><option value="CLASS_ONLY">Nội bộ Lớp học</option><option value="PUBLIC_FREE">Mở miễn phí toàn trường</option></select></div>
          <div><label class="fl">Học phí hiển thị</label><input type="text" id="nc-pr" value="199.000đ / 6 tháng" /></div>
        </div>
        <label class="fl">Gắn Lớp (nếu chọn Nội bộ Lớp học)</label>
        <select id="nc-cls"><option value="">— Không gắn lớp —</option>${this.teacherData.classes.map(function (c) { return `<option value="${c.class_id}">${esc(c.class_name)}</option>`; }).join("")}</select>
        <div style="display:flex; justify-content:flex-end; gap:8px; margin-top:16px;">
          <button class="btn btn-ghost" onclick="App.closeModal()">Hủy</button>
          <button class="btn btn-primary" onclick="App.confirmCreateCourse()">Tạo Khóa học</button>
        </div>
      `, true);
    },
    async confirmCreateCourse() {
      const title = document.getElementById("nc-t").value.trim();
      if (!title) return showToast("Nhập tên khóa học!", "error");
      showLoader("Đang tạo khóa học...");
      const res = await apiCall("teacher.saveCourse", {
        title: title, grade_code: document.getElementById("nc-g").value, subject_code: document.getElementById("nc-s").value,
        access_type: document.getElementById("nc-acc").value, price_display: document.getElementById("nc-pr").value,
        assigned_class_ids: document.getElementById("nc-cls").value
      });
      hideLoader();
      if (!res.ok) return showToast(res.message, "error");
      this.activeCourseId = res.data.course_id;
      this.closeModal();
      await this.loadTeacherWorkspace();
      showToast("Đã tạo khóa học " + res.data.course_code + "!");
    },

    renderTeacherCourses() {
      document.getElementById("tc-course-list").innerHTML = this.teacherData.courses.map(function (c) {
        const cnt = (c.topics || []).reduce(function (s, t) { return s + (t.attachedExams || []).length; }, 0);
        return `<div class="rec-card ${c.course_id === App.activeCourseId ? 'selected' : ''}" onclick="App.activeCourseId='${c.course_id}'; App.renderTeacherCourses();">
          <div class="rec-meta"><span class="badge b-code">${esc(c.course_code)}</span><span class="badge ${c.access_type === 'PAID_COURSE' ? 'b-warn' : 'b-info'}">${c.access_type === 'PAID_COURSE' ? 'Khóa bán' : (c.access_type === 'CLASS_ONLY' ? 'Nội bộ lớp' : 'Miễn phí')}</span></div>
          <div class="rec-title">${esc(c.title)}</div>
          <div class="rec-meta">${(c.topics || []).length} Chủ đề • <b>${cnt} Mã đề</b></div>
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
              <span class="badge b-code">${esc(c.course_code)}</span>
              <span class="badge ${c.access_type === 'PAID_COURSE' ? 'b-warn' : 'b-info'}">${esc(c.price_display || c.access_type)}</span>
              <h2 class="card-title" style="margin:6px 0 0;">${esc(c.title)}</h2>
            </div>
            <button class="btn btn-primary btn-sm" onclick="App.addTopicPrompt('${c.course_id}')">+ Thêm Chủ đề</button>
          </div>
        </div>
        ${(c.topics || []).map(function (t) {
          return `<div class="topic-box">
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
              <h3 style="margin:0; font-size:1rem; font-weight:800; color:var(--primary-dark);">📁 ${esc(t.title)}</h3>
              <button class="btn btn-accent btn-sm" onclick="App.openAttachExamModal('${c.course_id}','${t.topic_id}','${esc(t.title)}')">+ Gắn Mã Đề vào Chủ đề</button>
            </div>
            ${(t.attachedExams || []).map(function (ae, i) {
              const ex = App.teacherData.exams.find(function (e) { return e.exam_id === ae.exam_id; }) || { exam_code: ae.exam_id, title: "", items: [] };
              return `<div class="attached-exam">
                <div>
                  <span class="badge b-green">Bài ${i + 1}</span> <span class="badge b-code">${esc(ex.exam_code)}</span>
                  <span class="badge b-info">${MODE_LABEL[ae.mode] || ae.mode}</span> ${ae.is_trial ? '<span class="badge b-warn">⭐ Học thử</span>' : ''}
                  <div style="font-weight:800; margin-top:3px;">${esc(ex.title)} (${(ex.items || []).length} câu)</div>
                  <div class="brand-sub">Xem đáp án: <b>${REV_LABEL[ae.review_policy] || ae.review_policy}</b></div>
                </div>
                <button class="btn btn-danger-soft btn-sm" onclick="App.detachCourseExam('${ae.ce_id}')">Gỡ</button>
              </div>`;
            }).join("") || '<div class="brand-sub" style="margin-top:8px;">Chưa gắn mã đề nào.</div>'}
          </div>`;
        }).join("")}`;
    },

    async addTopicPrompt(cid) {
      const title = prompt("Nhập tên Chủ đề / Chương mới:");
      if (!title || !title.trim()) return;
      showLoader("Đang thêm chủ đề...");
      const res = await apiCall("teacher.saveTopic", { course_id: cid, title: title.trim() });
      hideLoader();
      if (!res.ok) return showToast(res.message, "error");
      await this.loadTeacherWorkspace();
      showToast("Đã thêm Chủ đề mới!");
    },

    openAttachExamModal(cid, tid, ttitle) {
      this._attTarget = { cid: cid, tid: tid };
      this.openModal(`
        <h3 style="margin:0 0 6px; font-weight:800;">🔗 Gắn Mã Đề vào Chủ đề</h3>
        <div class="brand-sub">Chủ đề: <b>${esc(ttitle)}</b></div>
        <label class="fl">Chọn Mã Đề từ Kho</label>
        <select id="att-ex">${this.teacherData.exams.map(function (e) { return `<option value="${e.exam_id}">[${esc(e.exam_code)}] ${esc(e.title)} (${(e.items || []).length} câu)</option>`; }).join("")}</select>
        <div class="form-grid-2">
          <div><label class="fl">Chế độ giao bài</label><select id="att-mode"><option value="PRACTICE">Ôn luyện</option><option value="EXAM">Thi online (bấm giờ)</option><option value="HOMEWORK">Bài tập về nhà</option></select></div>
          <div><label class="fl">Quy tắc chấm câu nhiều ý</label><select id="att-rule"><option value="STRICT">Chấm chặt kiểu thi</option><option value="PARTIAL">Chấm điểm thành phần</option></select></div>
        </div>
        <div class="form-grid-2">
          <div><label class="fl">Quyền xem đáp án sau nộp</label><select id="att-rev"><option value="IMMEDIATE_FULL">Hiện ngay đáp án & lời giải</option><option value="AFTER_CLOSE">Mở sau khi hết đợt thi</option><option value="SCORE_AND_WRONG_ONLY">Chỉ báo điểm & câu sai</option></select></div>
          <div><label class="fl">Kiểu hiển thị</label><select id="att-disp"><option value="ONE_BY_ONE">Từng câu một (kiểu thi)</option><option value="SCROLL_LIST">Cuộn danh sách (BTVN)</option></select></div>
        </div>
        <label class="check-card" style="margin-top:10px;"><span>Mở làm <b>Đề học thử miễn phí (Trial)</b> cho khách xem trước khóa bán</span><input type="checkbox" id="att-trial" /></label>
        <div style="display:flex; justify-content:flex-end; gap:8px; margin-top:14px;">
          <button class="btn btn-ghost" onclick="App.closeModal()">Hủy</button>
          <button class="btn btn-primary" onclick="App.confirmAttachExam()">Gắn vào Chủ đề</button>
        </div>
      `, true);
    },
    async confirmAttachExam() {
      showLoader("Đang gắn mã đề...");
      const res = await apiCall("teacher.attachExamToTopic", {
        course_id: this._attTarget.cid, topic_id: this._attTarget.tid,
        exam_id: document.getElementById("att-ex").value, mode: document.getElementById("att-mode").value,
        grading_rule: document.getElementById("att-rule").value, review_policy: document.getElementById("att-rev").value,
        display_mode: document.getElementById("att-disp").value, is_trial: document.getElementById("att-trial").checked
      });
      hideLoader();
      if (!res.ok) return showToast(res.message, "error");
      this.closeModal();
      await this.loadTeacherWorkspace();
      showToast("Đã gắn Mã Đề vào Chủ đề!");
    },
    async detachCourseExam(ceId) {
      if (!confirm("Gỡ đề này khỏi chủ đề?")) return;
      showLoader("Đang gỡ...");
      await apiCall("teacher.detachCourseExam", { ce_id: ceId });
      hideLoader();
      await this.loadTeacherWorkspace();
      showToast("Đã gỡ khỏi chủ đề!");
    },

    // LỚP HỌC & BẢNG ĐIỂM
    renderTeacherClasses() {
      document.getElementById("tc-classes-table").innerHTML = `
        <table>
          <thead><tr><th>Mã Lớp</th><th>Tên Lớp</th><th>Khối</th><th>Mã tham gia</th><th>Số học sinh</th></tr></thead>
          <tbody>${this.teacherData.classes.map(function (c) {
            const cnt = App.teacherData.classMembers.filter(function (m) { return m.class_id === c.class_id; }).length;
            return `<tr><td><code>${esc(c.class_id)}</code></td><td><b>${esc(c.class_name)}</b></td><td><span class="badge b-green">${esc(c.grade_code)}</span></td><td><span class="badge b-code">${esc(c.join_code)}</span></td><td><b>${cnt} HS</b></td></tr>`;
          }).join("")}</tbody>
        </table>`;
    },
    async createClassPrompt() {
      const name = prompt("Nhập tên Lớp mới (VD: Lớp 4A - Toán Violympic):");
      if (!name || !name.trim()) return;
      showLoader("Đang tạo lớp...");
      const res = await apiCall("teacher.saveClass", { class_name: name.trim(), grade_code: "K3" });
      hideLoader();
      if (!res.ok) return showToast(res.message, "error");
      await this.loadTeacherWorkspace();
      showToast("Đã tạo lớp mới!");
    },
    openClassStudentModal() {
      if (!this.teacherData.classes.length) return showToast("Hãy tạo ít nhất 1 lớp trước!", "error");
      this.openModal(`
        <h3 style="margin:0 0 6px; font-weight:800;">+ Tạo tài khoản Học sinh vào Lớp</h3>
        <label class="fl">Chọn Lớp</label>
        <select id="cs-cls">${this.teacherData.classes.map(function (c) { return `<option value="${c.class_id}">${esc(c.class_name)}</option>`; }).join("")}</select>
        <label class="fl">Tên đăng nhập học sinh</label><input type="text" id="cs-u" placeholder="VD: hs_minhanh" />
        <label class="fl">Họ và tên học sinh</label><input type="text" id="cs-n" placeholder="VD: Phạm Minh Anh" />
        <div class="form-grid-2">
          <div><label class="fl">Mật khẩu ban đầu</label><input type="text" id="cs-p" value="123456" /></div>
          <div><label class="fl">Hạn tài khoản</label><input type="date" id="cs-e" value="${esc(this.user.expires_at || '2027-06-30')}" /></div>
        </div>
        <div style="display:flex; justify-content:flex-end; gap:8px; margin-top:16px;">
          <button class="btn btn-ghost" onclick="App.closeModal()">Hủy</button>
          <button class="btn btn-primary" onclick="App.confirmCreateClassStudent()">Tạo &amp; Thêm vào lớp</button>
        </div>
      `, true);
    },
    async confirmCreateClassStudent() {
      showLoader("Đang tạo tài khoản học sinh...");
      const res = await apiCall("teacher.createClassStudent", {
        class_id: document.getElementById("cs-cls").value, username: document.getElementById("cs-u").value.trim(),
        full_name: document.getElementById("cs-n").value.trim(), password: document.getElementById("cs-p").value.trim(),
        expires_at: document.getElementById("cs-e").value
      });
      hideLoader();
      if (!res.ok) return showToast(res.message, "error");
      this.closeModal();
      await this.loadTeacherWorkspace();
      showToast("Đã tạo tài khoản học sinh & thêm vào lớp!");
    },

    renderTeacherScores() {
      const subs = this.teacherData.submissions || [];
      document.getElementById("tc-scores-table").innerHTML = subs.length ? `
        <table>
          <thead><tr><th>Mã bài nộp</th><th>Học sinh</th><th>Mã Đề</th><th>Điểm số</th><th>Số câu đúng</th><th>Thời gian</th><th>Nộp lúc</th></tr></thead>
          <tbody>${subs.map(function (s) {
            return `<tr><td><code>${esc(s.submission_id)}</code></td><td><b>${esc(s.student_name)}</b></td><td><span class="badge b-code">${esc(s.exam_code)}</span></td><td><b style="color:var(--primary);">${s.score}/${s.max_score}</b></td><td>${esc(s.correct_count)}</td><td>${s.duration_sec}s</td><td>${esc(s.submitted_at)}</td></tr>`;
          }).join("")}</tbody>
        </table>` : '<div style="padding:18px; text-align:center;" class="brand-sub">Chưa có bài nộp nào.</div>';
    },
    exportTeacherScoresExcel() {
      if (typeof XLSX === "undefined") return showToast("Cần kết nối mạng để xuất Excel.", "error");
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(this.teacherData.submissions || []), "Bang_Diem");
      XLSX.writeFile(wb, "Bang_Diem_Lop.xlsx");
      showToast("Đã xuất bảng điểm ra Excel (.xlsx)!");
    },

    // ========================================================================
    // PHÂN HỆ ADMIN
    // ========================================================================
    switchAdminTab(tab) {
      ["users", "config", "audit"].forEach(function (t) {
        document.getElementById("ad-pane-" + t).classList.toggle("hidden", t !== tab);
        document.getElementById("ad-tab-" + t).classList.toggle("active", t === tab);
      });
    },

    async loadAdminDashboard() {
      showLoader("Đang tải bảng điều khiển Admin...");
      const res = await apiCall("admin.getDashboard");
      hideLoader();
      if (!res.ok) return showToast(res.message, "error");
      this.adminData = res.data;
      this.renderAdminUI();
    },

    renderAdminUI() {
      const d = this.adminData;
      const k = d.kpi;
      document.getElementById("ad-kpi-grid").innerHTML = `
        <div class="kpi-card" style="--kpi-color:var(--primary);"><div class="kpi-label">Tài khoản hoạt động</div><div class="kpi-val">${k.activeUsers} / ${k.totalUsers}</div><div class="kpi-sub">3 vai trò: Admin • Teacher • User</div></div>
        <div class="kpi-card" style="--kpi-color:var(--info);"><div class="kpi-label">Kho Học Liệu (3 Kho)</div><div class="kpi-val">${k.qCount} / ${k.exCount}</div><div class="kpi-sub">${k.qCount} Câu hỏi • ${k.exCount} Mã đề • ${k.courseCount} Khóa</div></div>
        <div class="kpi-card" style="--kpi-color:var(--warn);"><div class="kpi-label">Lượt nộp bài &amp; Khóa đã bán</div><div class="kpi-val">${k.subCount} / ${k.enrollmentCount}</div><div class="kpi-sub">${k.subCount} Bài nộp • ${k.enrollmentCount} Quyền khóa</div></div>
        <div class="kpi-card" style="--kpi-color:var(--danger);"><div class="kpi-label">Nhật ký Bảo mật</div><div class="kpi-val">${(d.auditLogs || []).length}</div><div class="kpi-sub">Giám sát đổi máy &amp; giao dịch</div></div>
      `;

      document.getElementById("ad-users-table").innerHTML = `
        <table>
          <thead><tr><th>Tài khoản</th><th>Họ tên</th><th>Vai trò</th><th>Trạng thái</th><th>Hạn TK</th><th>Khóa trả phí đã cấp</th><th>Thao tác</th></tr></thead>
          <tbody>${d.users.map(function (u) {
            const enrs = d.enrollments.filter(function (e) { return e.user_id === u.user_id && e.status === "ACTIVE"; });
            return `<tr>
              <td><code>${esc(u.username)}</code></td>
              <td><b>${esc(u.full_name)}</b><div class="brand-sub">${esc(u.note || "")}</div></td>
              <td><span class="badge ${u.role === 'ADMIN' ? 'b-code' : (u.role === 'TEACHER' ? 'b-info' : 'b-muted')}">${esc(u.role)}</span></td>
              <td><span class="badge ${u.status === 'ACTIVE' ? 'b-green' : 'b-danger'}">${esc(u.status)}</span></td>
              <td>${esc(u.expires_at)}</td>
              <td>${enrs.length ? enrs.map(function (e) {
                const c = d.courses.find(function (x) { return x.course_id === e.course_id; });
                return `<span class="badge b-green" style="margin:2px;">${esc(c ? c.course_code : e.course_id)} (${esc(e.expires_at)})</span>`;
              }).join("") : '<span class="brand-sub">—</span>'}</td>
              <td style="white-space:nowrap;">
                ${u.role !== 'ADMIN' ? `<button class="btn ${u.status === 'ACTIVE' ? 'btn-danger-soft' : 'btn-primary'} btn-sm" onclick="App.toggleUserStatus('${u.user_id}')">${u.status === 'ACTIVE' ? 'Khóa' : 'Mở khóa'}</button>` : ''}
              </td>
            </tr>`;
          }).join("")}</tbody>
        </table>`;

      document.getElementById("cfg-site-name").value = d.config.SITE_NAME || "";
      document.getElementById("cfg-logo-url").value = d.config.SITE_LOGO_URL || "";
      document.getElementById("cfg-buy-contact").value = d.config.BUY_COURSE_CONTACT || "";
      document.getElementById("cfg-switch-warn").value = d.config.MAX_DEVICE_SWITCH_WARN || "4";
      document.getElementById("cfg-ttl-hours").value = d.config.SESSION_TTL_HOURS || "12";

      document.getElementById("ad-cat-table").innerHTML = `
        <table><thead><tr><th>Loại</th><th>Mã</th><th>Tên danh mục</th><th>Trạng thái</th></tr></thead>
        <tbody>${(d.categories || []).map(function (c) {
          return `<tr><td><span class="badge b-info">${esc(c.category_type)}</span></td><td><span class="badge b-code">${esc(c.code)}</span></td><td><b>${esc(c.name)}</b></td><td><span class="badge b-green">${esc(c.status)}</span></td></tr>`;
        }).join("")}</tbody></table>`;

      document.getElementById("ad-audit-table").innerHTML = `
        <table><thead><tr><th>Mã</th><th>Sự kiện</th><th>Đối tượng</th><th>Thực hiện</th><th>Chi tiết</th><th>Thời gian</th></tr></thead>
        <tbody>${(d.auditLogs || []).map(function (l) {
          return `<tr><td><code>${esc(l.log_id)}</code></td><td><span class="badge b-warn">${esc(l.event_type)}</span></td><td><code>${esc(l.target_id)}</code></td><td><code>${esc(l.actor_id)}</code></td><td>${esc(l.detail)}</td><td>${esc(l.created_at)}</td></tr>`;
        }).join("")}</tbody></table>`;
    },

    openUserModal() {
      this.openModal(`
        <h3 style="margin:0 0 6px; font-weight:800;">+ Tạo tài khoản mới (Admin / Teacher / User)</h3>
        <div class="form-grid-2">
          <div><label class="fl">Tên đăng nhập</label><input type="text" id="au-u" placeholder="VD: gv_hoa" /></div>
          <div><label class="fl">Mật khẩu ban đầu</label><input type="text" id="au-p" value="123456" /></div>
        </div>
        <label class="fl">Họ và tên</label><input type="text" id="au-n" placeholder="VD: Cô Nguyễn Thị Hoa" />
        <div class="form-grid-2">
          <div><label class="fl">Vai trò</label><select id="au-r"><option value="USER">USER (Học sinh)</option><option value="TEACHER">TEACHER (Giáo viên)</option><option value="ADMIN">ADMIN</option></select></div>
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
      showLoader("Đang tạo tài khoản...");
      const res = await apiCall("admin.saveUser", {
        username: document.getElementById("au-u").value.trim(), password: document.getElementById("au-p").value.trim(),
        full_name: document.getElementById("au-n").value.trim(), role: document.getElementById("au-r").value,
        expires_at: document.getElementById("au-e").value, note: document.getElementById("au-nt").value.trim()
      });
      hideLoader();
      if (!res.ok) return showToast(res.message, "error");
      this.closeModal(); await this.loadAdminDashboard(); showToast("Đã tạo tài khoản thành công!");
    },
    async toggleUserStatus(uid) {
      showLoader("Đang cập nhật trạng thái...");
      const res = await apiCall("admin.toggleUserStatus", { user_id: uid });
      hideLoader();
      if (!res.ok) return showToast(res.message, "error");
      await this.loadAdminDashboard(); showToast("Đã cập nhật trạng thái tài khoản!");
    },

    openGrantCourseModal() {
      const students = this.adminData.users.filter(function (u) { return u.role === "USER"; });
      this.openModal(`
        <h3 style="margin:0 0 6px; font-weight:800;">🎓 Cấp quyền Khóa học trả phí cho Học sinh</h3>
        <label class="fl">Chọn Học sinh</label>
        <select id="gc-u">${students.map(function (u) { return `<option value="${u.user_id}">${esc(u.username)} — ${esc(u.full_name)}</option>`; }).join("")}</select>
        <label class="fl">Chọn Khóa học</label>
        <select id="gc-c">${this.adminData.courses.map(function (c) { return `<option value="${c.course_id}">[${esc(c.course_code)}] ${esc(c.title)}</option>`; }).join("")}</select>
        <div class="form-grid-2">
          <div><label class="fl">Hết hạn khóa ngày</label><input type="date" id="gc-e" value="2027-06-30" /></div>
          <div><label class="fl">Ghi chú đơn hàng</label><input type="text" id="gc-n" value="Đã thanh toán 199k" /></div>
        </div>
        <div style="display:flex; justify-content:flex-end; gap:8px; margin-top:16px;">
          <button class="btn btn-ghost" onclick="App.closeModal()">Hủy</button>
          <button class="btn btn-primary" onclick="App.confirmGrantCourse()">Kích hoạt khóa ngay</button>
        </div>
      `, true);
    },
    async confirmGrantCourse() {
      showLoader("Đang kích hoạt khóa học...");
      const res = await apiCall("admin.grantEnrollment", {
        user_id: document.getElementById("gc-u").value, course_id: document.getElementById("gc-c").value,
        expires_at: document.getElementById("gc-e").value, order_note: document.getElementById("gc-n").value
      });
      hideLoader();
      if (!res.ok) return showToast(res.message, "error");
      this.closeModal(); await this.loadAdminDashboard(); showToast("Đã mở khóa học thành công!");
    },

    openBatchModal() {
      this.openModal(`
        <h3 style="margin:0 0 6px; font-weight:800;">⚡ Tạo Lô Tài Khoản Bán Khóa Học</h3>
        <div class="brand-sub">Sinh hàng loạt tài khoản + mật khẩu ngẫu nhiên gắn sẵn khóa học và tự tải file Excel gửi Giáo viên.</div>
        <label class="fl">Chọn Khóa học muốn bán</label>
        <select id="bm-c">${this.adminData.courses.map(function (c) { return `<option value="${c.course_id}">[${esc(c.course_code)}] ${esc(c.title)}</option>`; }).join("")}</select>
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
      showLoader("Đang sinh lô tài khoản & mã hóa mật khẩu...");
      const res = await apiCall("admin.batchCreateEnroll", {
        course_id: document.getElementById("bm-c").value, prefix: document.getElementById("bm-p").value.trim(),
        quantity: Number(document.getElementById("bm-q").value) || 5, days: Number(document.getElementById("bm-d").value) || 180
      });
      hideLoader();
      if (!res.ok) return showToast(res.message, "error");
      this.closeModal();
      await this.loadAdminDashboard();
      if (typeof XLSX !== "undefined" && res.data.accounts) {
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(res.data.accounts), "Lo_TaiKhoan");
        XLSX.writeFile(wb, res.data.batch_code + "_MatKhau.xlsx");
      }
      showToast("Đã tạo lô " + res.data.batch_code + " (" + res.data.accounts.length + " TK) & xuất Excel!");
    },

    async saveAdminConfig() {
      showLoader("Đang lưu cấu hình...");
      const res = await apiCall("admin.saveConfig", {
        SITE_NAME: document.getElementById("cfg-site-name").value.trim(),
        SITE_LOGO_URL: document.getElementById("cfg-logo-url").value.trim(),
        BUY_COURSE_CONTACT: document.getElementById("cfg-buy-contact").value.trim(),
        MAX_DEVICE_SWITCH_WARN: document.getElementById("cfg-switch-warn").value,
        SESSION_TTL_HOURS: document.getElementById("cfg-ttl-hours").value
      });
      hideLoader();
      if (!res.ok) return showToast(res.message, "error");
      this.applyPublicConfig({ siteName: res.data.SITE_NAME, siteLogoUrl: res.data.SITE_LOGO_URL, contactBuy: res.data.BUY_COURSE_CONTACT });
      showToast("Đã lưu cấu hình hệ thống!");
    },
    async addCategoryPrompt() {
      const code = prompt("Nhập MÃ môn/khối (VD: TIN, KHTN):");
      if (!code || !code.trim()) return;
      const name = prompt("Nhập TÊN hiển thị (VD: Tin học tiểu học):");
      if (!name || !name.trim()) return;
      showLoader("Đang thêm danh mục...");
      await apiCall("admin.saveCategory", { category_type: "SUBJECT", code: code.trim(), name: name.trim() });
      hideLoader();
      await this.loadAdminDashboard();
      showToast("Đã thêm danh mục mới!");
    },

    // MODAL HELPER
    openModal(html, small) {
      const box = document.getElementById("modal-content");
      box.className = "modal-box" + (small ? " sm" : "");
      box.innerHTML = html;
      document.getElementById("modal-root").classList.add("open");
    },
    closeModal() { document.getElementById("modal-root").classList.remove("open"); }
  };

  window.App = App;
  document.addEventListener("DOMContentLoaded", function () { App.init(); });
})();
