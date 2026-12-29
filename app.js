/**
 * ============================================================================
 * FRONTEND APPLICATION v2 — HỆ THỐNG THI & HỌC TẬP TIỂU HỌC
 * - Giao diện sản phẩm hoàn chỉnh, hiển thị tên tự nhiên
 * - Hiển thị phân số / đơn vị / chỗ trống chuẩn ở mọi góc nhìn Học sinh & Giáo viên
 * - Modal nhặt câu có đủ bộ lọc (Khối, Môn, Chủ đề, Dạng, Tìm kiếm) + Xem trước
 * - Exam Studio trực quan kiểu Wayground (Quizizz) tạo đề từ đầu Câu 1 -> N
 * ============================================================================
 */
(function () {
  const LOCAL_SEED = {"config": {"SITE_NAME": "Học Vui Tiểu Học Online", "SITE_LOGO_URL": "", "BUY_COURSE_CONTACT": "Liên hệ Quản trị viên qua Zalo: 09xx.xxx.xxx (Gửi kèm tên đăng nhập để kích hoạt khóa học)", "MAX_DEVICE_SWITCH_WARN": "4", "SESSION_TTL_HOURS": "12"}, "categories": [{"category_id": "GR_1", "category_type": "GRADE", "code": "K1", "name": "Khối 1", "sort_order": 1, "status": "ACTIVE"}, {"category_id": "GR_2", "category_type": "GRADE", "code": "K2", "name": "Khối 2", "sort_order": 2, "status": "ACTIVE"}, {"category_id": "GR_3", "category_type": "GRADE", "code": "K3", "name": "Khối 3", "sort_order": 3, "status": "ACTIVE"}, {"category_id": "GR_4", "category_type": "GRADE", "code": "K4", "name": "Khối 4", "sort_order": 4, "status": "ACTIVE"}, {"category_id": "GR_5", "category_type": "GRADE", "code": "K5", "name": "Khối 5", "sort_order": 5, "status": "ACTIVE"}, {"category_id": "SUB_TOAN", "category_type": "SUBJECT", "code": "TOAN", "name": "Toán Tiếng Việt", "sort_order": 1, "status": "ACTIVE"}, {"category_id": "SUB_TV", "category_type": "SUBJECT", "code": "TV", "name": "Tiếng Việt / Trạng Nguyên", "sort_order": 2, "status": "ACTIVE"}, {"category_id": "SUB_TA", "category_type": "SUBJECT", "code": "TA", "name": "Tiếng Anh / IOE", "sort_order": 3, "status": "ACTIVE"}, {"category_id": "SUB_KNS", "category_type": "SUBJECT", "code": "KNS", "name": "Kỹ năng sống & TNXH", "sort_order": 4, "status": "ACTIVE"}], "users": [{"user_id": "U_ADM_01", "username": "admin", "password": "Admin@123", "full_name": "Quản trị viên Hệ thống", "role": "ADMIN", "status": "ACTIVE", "expires_at": "2099-12-31", "note": "Tài khoản quản trị"}, {"user_id": "U_GV_01", "username": "gv_lananh", "password": "Gv@123", "full_name": "Cô Nguyễn Lan Anh", "role": "TEACHER", "status": "ACTIVE", "expires_at": "2027-08-31", "note": "GV Toán & TV Khối 3"}, {"user_id": "U_GV_02", "username": "gv_minhtuan", "password": "Gv@456", "full_name": "Thầy Trần Minh Tuấn", "role": "TEACHER", "status": "ACTIVE", "expires_at": "2027-08-31", "note": "GV Tiếng Anh IOE"}, {"user_id": "U_HS_01", "username": "hs_minhkhoi", "password": "Hs@123", "full_name": "Nguyễn Minh Khôi", "role": "USER", "status": "ACTIVE", "expires_at": "2027-06-30", "note": "Học sinh Lớp 3A"}, {"user_id": "U_HS_02", "username": "hs_giahuy", "password": "Hs@123", "full_name": "Lê Gia Huy", "role": "USER", "status": "ACTIVE", "expires_at": "2027-06-30", "note": "Học sinh Lớp 3A"}], "classes": [{"class_id": "CL_3A_LA", "teacher_id": "U_GV_01", "class_name": "Lớp 3A - Cô Lan Anh", "grade_code": "K3", "academic_year": "2026-2027", "join_code": "3ALA26", "status": "ACTIVE"}], "classMembers": [{"member_id": "CM_001", "class_id": "CL_3A_LA", "student_id": "U_HS_01", "status": "ACTIVE"}, {"member_id": "CM_002", "class_id": "CL_3A_LA", "student_id": "U_HS_02", "status": "ACTIVE"}], "questionBank": [{"question_id": "Q_0001", "question_code": "TOAN-K3-0001", "owner_id": "U_GV_01", "grade_code": "K3", "subject_code": "TOAN", "topic_tag": "Xem đồng hồ", "difficulty": "M1", "type": "mcq", "default_points": 10, "prompt": {"text": "Quan sát chiếc đồng hồ bên dưới và cho biết đồng hồ đang chỉ mấy giờ?", "img": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20260%20200%22%20width%3D%22260%22%20height%3D%22200%22%3E%20%3Crect%20width%3D%22260%22%20height%3D%22200%22%20rx%3D%2220%22%20fill%3D%22%23f4fbea%22/%3E%20%3Ccircle%20cx%3D%22130%22%20cy%3D%22100%22%20r%3D%2278%22%20fill%3D%22%23ffffff%22%20stroke%3D%22%234e972e%22%20stroke-width%3D%228%22/%3E%20%3Ccircle%20cx%3D%22130%22%20cy%3D%22100%22%20r%3D%2268%22%20fill%3D%22none%22%20stroke%3D%22%23dcebc5%22%20stroke-width%3D%222%22/%3E%20%3Ctext%20x%3D%22130%22%20y%3D%2248%22%20text-anchor%3D%22middle%22%20font-family%3D%22Arial%2Csans-serif%22%20font-size%3D%2218%22%20font-weight%3D%22bold%22%20fill%3D%22%23182b45%22%3E12%3C/text%3E%20%3Ctext%20x%3D%22184%22%20y%3D%22106%22%20text-anchor%3D%22middle%22%20font-family%3D%22Arial%2Csans-serif%22%20font-size%3D%2218%22%20font-weight%3D%22bold%22%20fill%3D%22%23182b45%22%3E3%3C/text%3E%20%3Ctext%20x%3D%22130%22%20y%3D%22162%22%20text-anchor%3D%22middle%22%20font-family%3D%22Arial%2Csans-serif%22%20font-size%3D%2218%22%20font-weight%3D%22bold%22%20fill%3D%22%23182b45%22%3E6%3C/text%3E%20%3Ctext%20x%3D%2276%22%20y%3D%22106%22%20text-anchor%3D%22middle%22%20font-family%3D%22Arial%2Csans-serif%22%20font-size%3D%2218%22%20font-weight%3D%22bold%22%20fill%3D%22%23182b45%22%3E9%3C/text%3E%20%3Cline%20x1%3D%22130%22%20y1%3D%22100%22%20x2%3D%2290%22%20y2%3D%2294%22%20stroke%3D%22%23e74c3c%22%20stroke-width%3D%227%22%20stroke-linecap%3D%22round%22/%3E%20%3Cline%20x1%3D%22130%22%20y1%3D%22100%22%20x2%3D%22176%22%20y2%3D%22100%22%20stroke%3D%22%231756a9%22%20stroke-width%3D%225%22%20stroke-linecap%3D%22round%22/%3E%20%3Ccircle%20cx%3D%22130%22%20cy%3D%22100%22%20r%3D%226%22%20fill%3D%22%23182b45%22/%3E%20%3C/svg%3E", "audio": ""}, "payload": {"options": [{"id": "A", "text": "9 giờ 10 phút", "img": ""}, {"id": "B", "text": "9 giờ 15 phút", "img": ""}, {"id": "C", "text": "3 giờ 45 phút", "img": ""}, {"id": "D", "text": "9 giờ 30 phút", "img": ""}]}, "answer": {"correct": "B"}, "explain": "Kim ngắn (đỏ) chỉ qua số 9, kim dài (xanh) chỉ đúng số 3 nên đồng hồ chỉ 9 giờ 15 phút."}, {"question_id": "Q_0002", "question_code": "TOAN-K3-0002", "owner_id": "U_GV_01", "grade_code": "K3", "subject_code": "TOAN", "topic_tag": "Phân số", "difficulty": "M2", "type": "mcq", "default_points": 10, "prompt": {"text": "Hình nào dưới đây đã tô màu đúng [[frac:1/4]] số ô vuông?", "img": "", "audio": ""}, "payload": {"options": [{"id": "A", "text": "", "img": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20192%20192%22%20width%3D%22192%22%20height%3D%22192%22%3E%3Crect%20width%3D%22192%22%20height%3D%22192%22%20rx%3D%2218%22%20fill%3D%22%23f4fbea%22/%3E%3Crect%20x%3D%2222%22%20y%3D%2222%22%20width%3D%2272%22%20height%3D%2272%22%20rx%3D%228%22%20fill%3D%22%231756a9%22%20stroke%3D%22%23182b45%22%20stroke-width%3D%223.5%22/%3E%3Crect%20x%3D%2298%22%20y%3D%2222%22%20width%3D%2272%22%20height%3D%2272%22%20rx%3D%228%22%20fill%3D%22%231756a9%22%20stroke%3D%22%23182b45%22%20stroke-width%3D%223.5%22/%3E%3Crect%20x%3D%2222%22%20y%3D%2298%22%20width%3D%2272%22%20height%3D%2272%22%20rx%3D%228%22%20fill%3D%22%23ffffff%22%20stroke%3D%22%23182b45%22%20stroke-width%3D%223.5%22/%3E%3Crect%20x%3D%2298%22%20y%3D%2298%22%20width%3D%2272%22%20height%3D%2272%22%20rx%3D%228%22%20fill%3D%22%23ffffff%22%20stroke%3D%22%23182b45%22%20stroke-width%3D%223.5%22/%3E%3C/svg%3E"}, {"id": "B", "text": "", "img": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20192%20192%22%20width%3D%22192%22%20height%3D%22192%22%3E%3Crect%20width%3D%22192%22%20height%3D%22192%22%20rx%3D%2218%22%20fill%3D%22%23f4fbea%22/%3E%3Crect%20x%3D%2222%22%20y%3D%2222%22%20width%3D%2272%22%20height%3D%2272%22%20rx%3D%228%22%20fill%3D%22%234e972e%22%20stroke%3D%22%23182b45%22%20stroke-width%3D%223.5%22/%3E%3Crect%20x%3D%2298%22%20y%3D%2222%22%20width%3D%2272%22%20height%3D%2272%22%20rx%3D%228%22%20fill%3D%22%23ffffff%22%20stroke%3D%22%23182b45%22%20stroke-width%3D%223.5%22/%3E%3Crect%20x%3D%2222%22%20y%3D%2298%22%20width%3D%2272%22%20height%3D%2272%22%20rx%3D%228%22%20fill%3D%22%23ffffff%22%20stroke%3D%22%23182b45%22%20stroke-width%3D%223.5%22/%3E%3Crect%20x%3D%2298%22%20y%3D%2298%22%20width%3D%2272%22%20height%3D%2272%22%20rx%3D%228%22%20fill%3D%22%23ffffff%22%20stroke%3D%22%23182b45%22%20stroke-width%3D%223.5%22/%3E%3C/svg%3E"}, {"id": "C", "text": "", "img": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20192%20192%22%20width%3D%22192%22%20height%3D%22192%22%3E%3Crect%20width%3D%22192%22%20height%3D%22192%22%20rx%3D%2218%22%20fill%3D%22%23f4fbea%22/%3E%3Crect%20x%3D%2222%22%20y%3D%2222%22%20width%3D%2272%22%20height%3D%2272%22%20rx%3D%228%22%20fill%3D%22%23f4c43f%22%20stroke%3D%22%23182b45%22%20stroke-width%3D%223.5%22/%3E%3Crect%20x%3D%2298%22%20y%3D%2222%22%20width%3D%2272%22%20height%3D%2272%22%20rx%3D%228%22%20fill%3D%22%23f4c43f%22%20stroke%3D%22%23182b45%22%20stroke-width%3D%223.5%22/%3E%3Crect%20x%3D%2222%22%20y%3D%2298%22%20width%3D%2272%22%20height%3D%2272%22%20rx%3D%228%22%20fill%3D%22%23f4c43f%22%20stroke%3D%22%23182b45%22%20stroke-width%3D%223.5%22/%3E%3Crect%20x%3D%2298%22%20y%3D%2298%22%20width%3D%2272%22%20height%3D%2272%22%20rx%3D%228%22%20fill%3D%22%23ffffff%22%20stroke%3D%22%23182b45%22%20stroke-width%3D%223.5%22/%3E%3C/svg%3E"}, {"id": "D", "text": "", "img": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20192%20192%22%20width%3D%22192%22%20height%3D%22192%22%3E%3Crect%20width%3D%22192%22%20height%3D%22192%22%20rx%3D%2218%22%20fill%3D%22%23f4fbea%22/%3E%3Crect%20x%3D%2222%22%20y%3D%2222%22%20width%3D%2272%22%20height%3D%2272%22%20rx%3D%228%22%20fill%3D%22%23d9822b%22%20stroke%3D%22%23182b45%22%20stroke-width%3D%223.5%22/%3E%3Crect%20x%3D%2298%22%20y%3D%2222%22%20width%3D%2272%22%20height%3D%2272%22%20rx%3D%228%22%20fill%3D%22%23d9822b%22%20stroke%3D%22%23182b45%22%20stroke-width%3D%223.5%22/%3E%3Crect%20x%3D%2222%22%20y%3D%2298%22%20width%3D%2272%22%20height%3D%2272%22%20rx%3D%228%22%20fill%3D%22%23d9822b%22%20stroke%3D%22%23182b45%22%20stroke-width%3D%223.5%22/%3E%3Crect%20x%3D%2298%22%20y%3D%2298%22%20width%3D%2272%22%20height%3D%2272%22%20rx%3D%228%22%20fill%3D%22%23d9822b%22%20stroke%3D%22%23182b45%22%20stroke-width%3D%223.5%22/%3E%3C/svg%3E"}]}, "answer": {"correct": "B"}, "explain": "Hình B có 4 ô vuông bằng nhau và tô màu xanh lá đúng 1 ô, biểu thị phân số 1/4."}, {"question_id": "Q_0003", "question_code": "TOAN-K3-0003", "owner_id": "U_GV_01", "grade_code": "K3", "subject_code": "TOAN", "topic_tag": "Chu vi hình chữ nhật", "difficulty": "M1", "type": "tf", "default_points": 10, "prompt": {"text": "Nhận định sau Đúng hay Sai: Chu vi của hình chữ nhật dưới đây bằng 26 cm.", "img": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20300%20155%22%20width%3D%22300%22%20height%3D%22155%22%3E%20%3Crect%20width%3D%22300%22%20height%3D%22155%22%20rx%3D%2218%22%20fill%3D%22%23fff8e6%22/%3E%20%3Crect%20x%3D%2255%22%20y%3D%2238%22%20width%3D%22190%22%20height%3D%2280%22%20rx%3D%226%22%20fill%3D%22%23fde68a%22%20stroke%3D%22%23d9822b%22%20stroke-width%3D%224%22/%3E%20%3Ctext%20x%3D%22150%22%20y%3D%2228%22%20text-anchor%3D%22middle%22%20font-family%3D%22Arial%2Csans-serif%22%20font-size%3D%2216%22%20font-weight%3D%22bold%22%20fill%3D%22%238a4b00%22%3E8%20cm%3C/text%3E%20%3Ctext%20x%3D%22268%22%20y%3D%2283%22%20text-anchor%3D%22middle%22%20font-family%3D%22Arial%2Csans-serif%22%20font-size%3D%2216%22%20font-weight%3D%22bold%22%20fill%3D%22%238a4b00%22%3E5%20cm%3C/text%3E%20%3C/svg%3E", "audio": ""}, "payload": {"options": [{"id": "T", "text": "Đúng (Đ)", "img": ""}, {"id": "F", "text": "Sai (S)", "img": ""}]}, "answer": {"correct": "T"}, "explain": "Chu vi hình chữ nhật = (8 + 5) × 2 = 26 (cm). Nhận định Đúng."}, {"question_id": "Q_0004", "question_code": "TOAN-K3-0004", "owner_id": "U_GV_01", "grade_code": "K3", "subject_code": "TOAN", "topic_tag": "Phân số & Đơn vị", "difficulty": "M2", "type": "fill", "default_points": 10, "prompt": {"text": "Tính nhanh: [[frac:1/4]] + [[frac:2/4]] = {{1}} / {{2}}. Diện tích hình vuông cạnh 5 cm là {{3}} [[unit:cm^2]].", "img": "", "audio": ""}, "payload": {"blank_count": 3}, "answer": {"blanks": {"1": ["3"], "2": ["4"], "3": ["25"]}, "case_sensitive": false, "trim_spaces": true}, "explain": "1/4 + 2/4 = 3/4. Diện tích hình vuông cạnh 5 cm = 5 × 5 = 25 cm²."}, {"question_id": "Q_0005", "question_code": "TOAN-K3-0005", "owner_id": "U_GV_01", "grade_code": "K3", "subject_code": "TOAN", "topic_tag": "Hình học", "difficulty": "M1", "type": "match", "default_points": 10, "prompt": {"text": "Nối hình ảnh ở cột bên trái với tên gọi tương ứng ở cột bên phải:", "img": "", "audio": ""}, "payload": {"left": [{"id": "L1", "text": "", "img": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20120%2088%22%20width%3D%22120%22%20height%3D%2288%22%3E%3Crect%20width%3D%22120%22%20height%3D%2288%22%20rx%3D%2214%22%20fill%3D%22%23fce8e8%22/%3E%3Ccircle%20cx%3D%2260%22%20cy%3D%2244%22%20r%3D%2228%22%20fill%3D%22%23e74c3c%22%20stroke%3D%22%23991b1b%22%20stroke-width%3D%223%22/%3E%3C/svg%3E"}, {"id": "L2", "text": "", "img": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20120%2088%22%20width%3D%22120%22%20height%3D%2288%22%3E%3Crect%20width%3D%22120%22%20height%3D%2288%22%20rx%3D%2214%22%20fill%3D%22%23eaf6e3%22/%3E%3Cpolygon%20points%3D%2260%2C12%2096%2C74%2024%2C74%22%20fill%3D%22%234e972e%22%20stroke%3D%22%232d6b12%22%20stroke-width%3D%223%22/%3E%3C/svg%3E"}, {"id": "L3", "text": "", "img": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20120%2088%22%20width%3D%22120%22%20height%3D%2288%22%3E%3Crect%20width%3D%22120%22%20height%3D%2288%22%20rx%3D%2214%22%20fill%3D%22%23eaf1fa%22/%3E%3Crect%20x%3D%2234%22%20y%3D%2218%22%20width%3D%2252%22%20height%3D%2252%22%20rx%3D%224%22%20fill%3D%22%231756a9%22%20stroke%3D%22%23182b45%22%20stroke-width%3D%223%22/%3E%3C/svg%3E"}], "right": [{"id": "R1", "text": "Hình tam giác", "img": ""}, {"id": "R2", "text": "Hình vuông", "img": ""}, {"id": "R3", "text": "Hình tròn", "img": ""}]}, "answer": {"pairs": {"L1": "R3", "L2": "R1", "L3": "R2"}}, "explain": "Đỏ là Hình tròn, Xanh lá 3 cạnh là Hình tam giác, Xanh dương 4 cạnh bằng nhau là Hình vuông."}, {"question_id": "Q_0006", "question_code": "TOAN-K3-0006", "owner_id": "U_GV_01", "grade_code": "K3", "subject_code": "TOAN", "topic_tag": "Violympic - Tìm cặp", "difficulty": "M2", "type": "pair_grid", "default_points": 20, "prompt": {"text": "Chọn lần lượt 2 ô có giá trị bằng nhau để ghép cặp:", "img": "", "audio": ""}, "payload": {"items": [{"id": "c1", "text": "25 + 15", "img": ""}, {"id": "c2", "text": "100 - 60", "img": ""}, {"id": "c3", "text": "[[frac:2/4]]", "img": ""}, {"id": "c4", "text": "[[frac:1/2]]", "img": ""}, {"id": "c5", "text": "1 [[unit:m^2]]", "img": ""}, {"id": "c6", "text": "100 [[unit:dm^2]]", "img": ""}]}, "answer": {"pairs": [["c1", "c2"], ["c3", "c4"], ["c5", "c6"]]}, "explain": "25+15 = 100-60 = 40; phân số 2/4 = 1/2; 1 m² = 100 dm²."}, {"question_id": "Q_0007", "question_code": "TOAN-K3-0007", "owner_id": "U_GV_01", "grade_code": "K3", "subject_code": "TOAN", "topic_tag": "Violympic - Tăng dần", "difficulty": "M3", "type": "order_grid", "default_points": 20, "prompt": {"text": "Chạm lần lượt các ô theo thứ tự giá trị TĂNG DẦN từ bé nhất đến lớn nhất:", "img": "", "audio": ""}, "payload": {"items": [{"id": "v1", "text": "12 × 3", "img": ""}, {"id": "v2", "text": "100 - 55", "img": ""}, {"id": "v3", "text": "25 + 25", "img": ""}, {"id": "v4", "text": "64 : 2", "img": ""}]}, "answer": {"correct_ids": ["v4", "v1", "v2", "v3"]}, "explain": "64 : 2 = 32 < 12 × 3 = 36 < 100 - 55 = 45 < 25 + 25 = 50."}, {"question_id": "Q_0008", "question_code": "TV-K3-0001", "owner_id": "U_GV_01", "grade_code": "K3", "subject_code": "TV", "topic_tag": "Tục ngữ - Thành ngữ", "difficulty": "M1", "type": "word_bank", "default_points": 10, "prompt": {"text": "Chọn từ có sẵn điền vào chỗ trống: Ăn quả nhớ kẻ {{1}}, uống nước nhớ {{2}}.", "img": "", "audio": ""}, "payload": {"bank": ["trồng cây", "nguồn", "hái quả", "dòng sông"]}, "answer": {"blanks": {"1": "trồng cây", "2": "nguồn"}}, "explain": "Câu tục ngữ đúng: 'Ăn quả nhớ kẻ trồng cây, uống nước nhớ nguồn'."}, {"question_id": "Q_0009", "question_code": "TV-K3-0002", "owner_id": "U_GV_01", "grade_code": "K3", "subject_code": "TV", "topic_tag": "Sắp xếp câu", "difficulty": "M2", "type": "order", "default_points": 10, "prompt": {"text": "Sắp xếp các thẻ từ dưới đây thành câu hoàn chỉnh có nghĩa:", "img": "", "audio": ""}, "payload": {"items": [{"id": "w1", "text": "Em", "img": ""}, {"id": "w2", "text": "rất", "img": ""}, {"id": "w3", "text": "thích", "img": ""}, {"id": "w4", "text": "đọc", "img": ""}, {"id": "w5", "text": "sách", "img": ""}]}, "answer": {"correct_ids": ["w1", "w2", "w3", "w4", "w5"], "correct_text": "Em rất thích đọc sách"}, "explain": "Câu hoàn chỉnh: 'Em rất thích đọc sách'."}, {"question_id": "Q_0010", "question_code": "TV-K3-0003", "owner_id": "U_GV_01", "grade_code": "K3", "subject_code": "TV", "topic_tag": "Từ loại", "difficulty": "M2", "type": "group", "default_points": 10, "prompt": {"text": "Phân loại các từ sau vào đúng giỏ Danh từ hoặc Động từ:", "img": "", "audio": ""}, "payload": {"groups": [{"id": "g1", "title": "Danh từ"}, {"id": "g2", "title": "Động từ"}], "items": [{"id": "t1", "text": "quyển vở", "img": ""}, {"id": "t2", "text": "chạy nhảy", "img": ""}, {"id": "t3", "text": "bút chì", "img": ""}, {"id": "t4", "text": "viết bài", "img": ""}]}, "answer": {"map": {"t1": "g1", "t2": "g2", "t3": "g1", "t4": "g2"}}, "explain": "Danh từ: quyển vở, bút chì. Động từ: chạy nhảy, viết bài."}], "exams": [{"exam_id": "EX_001", "exam_code": "DE-TONGHOP-001", "owner_id": "U_GV_01", "grade_code": "K3", "subject_code": "TOAN", "title": "Đề Tổng Hợp Toán – Tiếng Việt Lớp 3 (Số 01)", "duration_min": 20, "grading_rule": "STRICT", "items": [{"qid": "Q_0001", "pts": 10}, {"qid": "Q_0002", "pts": 10}, {"qid": "Q_0003", "pts": 10}, {"qid": "Q_0004", "pts": 10}, {"qid": "Q_0005", "pts": 10}, {"qid": "Q_0006", "pts": 20}, {"qid": "Q_0007", "pts": 20}, {"qid": "Q_0008", "pts": 10}, {"qid": "Q_0009", "pts": 10}, {"qid": "Q_0010", "pts": 10}]}, {"exam_id": "EX_002", "exam_code": "DE-TOAN3-002", "owner_id": "U_GV_01", "grade_code": "K3", "subject_code": "TOAN", "title": "Đề Luyện Tốc Độ Violympic Toán Lớp 3", "duration_min": 15, "grading_rule": "PARTIAL", "items": [{"qid": "Q_0006", "pts": 40}, {"qid": "Q_0007", "pts": 40}, {"qid": "Q_0004", "pts": 20}]}, {"exam_id": "EX_003", "exam_code": "DE-TV3-001", "owner_id": "U_GV_01", "grade_code": "K3", "subject_code": "TV", "title": "Đề Ôn Luyện Trạng Nguyên Tiếng Việt Lớp 3 - Vòng 1", "duration_min": 15, "grading_rule": "STRICT", "items": [{"qid": "Q_0008", "pts": 30}, {"qid": "Q_0009", "pts": 30}, {"qid": "Q_0010", "pts": 40}]}], "courses": [{"course_id": "CRS_001", "course_code": "KH-TOAN3-PRO", "owner_id": "U_GV_01", "owner_name": "Cô Nguyễn Lan Anh", "grade_code": "K3", "subject_code": "TOAN", "title": "Khóa Luyện Thi Violympic Toán Lớp 3", "access_type": "PAID_COURSE", "assigned_class_ids": "", "price_display": "199.000đ / 6 tháng", "topics": [{"topic_id": "TOP_01", "title": "Chủ đề 1: Kiến thức nền tảng & Tương tác", "attachedExams": [{"ce_id": "CE_001", "exam_id": "EX_001", "mode": "PRACTICE", "is_trial": true, "duration_min": 20, "max_attempts": 99, "grading_rule": "STRICT", "review_policy": "IMMEDIATE_FULL", "display_mode": "ONE_BY_ONE"}]}, {"topic_id": "TOP_02", "title": "Chủ đề 2: Luyện tốc độ Violympic", "attachedExams": [{"ce_id": "CE_002", "exam_id": "EX_002", "mode": "EXAM", "is_trial": false, "duration_min": 15, "max_attempts": 1, "grading_rule": "PARTIAL", "review_policy": "AFTER_CLOSE", "display_mode": "ONE_BY_ONE"}]}]}, {"course_id": "CRS_002", "course_code": "KH-LOP3A-LA", "owner_id": "U_GV_01", "owner_name": "Cô Nguyễn Lan Anh", "grade_code": "K3", "subject_code": "TOAN", "title": "Bài tập hàng tuần Lớp 3A - Cô Lan Anh", "access_type": "CLASS_ONLY", "assigned_class_ids": "CL_3A_LA", "price_display": "Miễn phí lớp 3A", "topics": [{"topic_id": "TOP_03", "title": "Tuần 16: Ôn tập cuối học kỳ I", "attachedExams": [{"ce_id": "CE_003", "exam_id": "EX_002", "mode": "HOMEWORK", "is_trial": false, "duration_min": 0, "max_attempts": 5, "grading_rule": "PARTIAL", "review_policy": "SCORE_AND_WRONG_ONLY", "display_mode": "SCROLL_LIST"}]}]}, {"course_id": "CRS_003", "course_code": "KH-TNTV3-PRO", "owner_id": "U_GV_01", "owner_name": "Cô Nguyễn Lan Anh", "grade_code": "K3", "subject_code": "TV", "title": "Luyện Thi Trạng Nguyên Tiếng Việt Lớp 3", "access_type": "PAID_COURSE", "assigned_class_ids": "", "price_display": "199.000đ / 6 tháng", "topics": [{"topic_id": "TOP_04", "title": "Chủ đề 1: Từ loại, Tục ngữ & Xếp câu", "attachedExams": [{"ce_id": "CE_004", "exam_id": "EX_003", "mode": "PRACTICE", "is_trial": true, "duration_min": 15, "max_attempts": 99, "grading_rule": "STRICT", "review_policy": "IMMEDIATE_FULL", "display_mode": "ONE_BY_ONE"}, {"ce_id": "CE_005", "exam_id": "EX_001", "mode": "EXAM", "is_trial": false, "duration_min": 20, "max_attempts": 1, "grading_rule": "STRICT", "review_policy": "IMMEDIATE_FULL", "display_mode": "ONE_BY_ONE"}]}]}], "enrollments": [{"enrollment_id": "ENR_001", "user_id": "U_HS_01", "course_id": "CRS_001", "start_date": "2026-12-25", "expires_at": "2027-06-25", "status": "ACTIVE", "batch_code": "", "order_note": "Đã thanh toán"}], "submissions": [{"submission_id": "SUB_1001", "ce_id": "CE_003", "exam_id": "EX_002", "exam_code": "DE-TOAN3-002", "exam_title": "Đề Luyện Tốc Độ Violympic Toán Lớp 3", "user_id": "U_HS_01", "student_name": "Nguyễn Minh Khôi", "score": 80, "max_score": 100, "correct_count": "2/3", "duration_sec": 112, "submitted_at": "2026-12-29 19:45"}], "auditLogs": [{"log_id": "LOG_001", "event_type": "SYSTEM_INIT", "target_id": "ALL", "actor_id": "U_ADM_01", "detail": "Khởi tạo hệ thống", "created_at": "2026-12-29 21:40"}]};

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

  // ==========================================================================
  // TIỆN ÍCH HIỂN THỊ CHUẨN (PHÂN SỐ, ĐƠN VỊ, Ô TRỐNG)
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
  // Hiển thị câu hỏi đẹp cho Giáo viên (cả phân số, đơn vị VÀ ô trống {{1}} -> [ Ô 1 ])
  function renderRichPrompt(s) {
    return renderMath(s).replace(/\{\{(\d+)\}\}/g, '<span class="blank-chip-preview">Ô $1</span>');
  }
  function hasMathSyntax(s) {
    return String(s || "").indexOf("[[frac:") >= 0 || String(s || "").indexOf("[[unit:") >= 0;
  }
  function gradeName(code) { return GRADE_LABEL[code] || code || ""; }
  function subjectName(code) { return SUBJECT_LABEL[code] || code || ""; }
  function diffName(code) { return DIFF_LABEL[code] || code || ""; }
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
    const cfg = (window.APP_CONFIG && window.APP_CONFIG.API_URL) ? window.APP_CONFIG.API_URL : "";
    return cfg.trim();
  }
  function isLiveMode() { return Boolean(getApiUrl()); }

  // ==========================================================================
  // BỘ XỬ LÝ CỤC BỘ IM LẶNG (CHỈ DÙNG KHI CHƯA ĐIỀN API_URL TRONG config.js)
  // ==========================================================================
  let LOCAL_DB = JSON.parse(JSON.stringify(LOCAL_SEED));
  let LOCAL_USER = null;

  function localGradeQ(q, userAns, rule) {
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

  async function localApi(action, p) {
    p = p || {};
    const cfgPub = { siteName: LOCAL_DB.config.SITE_NAME, siteLogoUrl: LOCAL_DB.config.SITE_LOGO_URL, contactBuy: LOCAL_DB.config.BUY_COURSE_CONTACT };
    if (action === "getPublicConfig") return { ok: true, data: cfgPub };
    if (action === "login") {
      const u = LOCAL_DB.users.find(function (x) { return x.username.toLowerCase() === String(p.username || "").trim().toLowerCase(); });
      if (!u || u.password !== String(p.password || "")) return { ok: false, message: "Tên đăng nhập hoặc mật khẩu không đúng." };
      if (u.status !== "ACTIVE") return { ok: false, message: "Tài khoản đang bị khóa." };
      LOCAL_USER = { user_id: u.user_id, username: u.username, full_name: u.full_name, role: u.role, expires_at: u.expires_at };
      return { ok: true, data: { token: "LOCAL_" + u.user_id, user: LOCAL_USER, config: cfgPub } };
    }
    if (!LOCAL_USER) return { ok: false, code: "UNAUTHORIZED", message: "Vui lòng đăng nhập." };
    if (action === "me") return { ok: true, data: { user: LOCAL_USER, config: cfgPub } };
    if (action === "logout") { LOCAL_USER = null; return { ok: true }; }
    if (action === "changePassword") {
      const u = LOCAL_DB.users.find(function (x) { return x.user_id === LOCAL_USER.user_id; });
      if (u.password !== p.oldPassword) return { ok: false, message: "Mật khẩu hiện tại không đúng." };
      u.password = p.newPassword;
      return { ok: true, message: "Đã đổi mật khẩu thành công." };
    }
    if (action === "media.upload") {
      return { ok: true, data: { public_url: p.base64, media_type: p.mimeType && p.mimeType.startsWith("audio") ? "AUDIO" : "IMAGE" } };
    }
    if (action === "student.getDashboard") {
      const myCls = new Set(LOCAL_DB.classMembers.filter(function (m) { return m.student_id === LOCAL_USER.user_id; }).map(function (m) { return m.class_id; }));
      const myEnr = {};
      LOCAL_DB.enrollments.forEach(function (e) { if (e.user_id === LOCAL_USER.user_id && e.status === "ACTIVE") myEnr[e.course_id] = e.expires_at; });
      const out = LOCAL_DB.courses.map(function (c) {
        const enrolled = c.access_type === "PUBLIC_FREE" || LOCAL_USER.role !== "USER"
          || (c.access_type === "CLASS_ONLY" && String(c.assigned_class_ids || "").split(",").some(function (id) { return myCls.has(id.trim()); }))
          || (c.access_type === "PAID_COURSE" && Boolean(myEnr[c.course_id]));
        return {
          course_id: c.course_id, course_code: c.course_code, title: c.title, owner_name: c.owner_name || "",
          access_type: c.access_type, price_display: c.price_display, enrolled: enrolled, enrolled_expires_at: myEnr[c.course_id] || "",
          topics: c.topics.map(function (t) {
            return {
              topic_id: t.topic_id, title: t.title,
              attachedExams: t.attachedExams.map(function (ae) {
                const ex = LOCAL_DB.exams.find(function (e) { return e.exam_id === ae.exam_id; }) || { items: [] };
                return Object.assign({}, ae, { exam_code: ex.exam_code, title: ex.title, question_count: ex.items.length, can_open: enrolled || ae.is_trial });
              })
            };
          })
        };
      });
      return { ok: true, data: { courses: out, historyCount: LOCAL_DB.submissions.filter(function (s) { return s.user_id === LOCAL_USER.user_id; }).length } };
    }
    if (action === "student.startExam") {
      let ce = null, examId = p.exam_id || "";
      if (p.ce_id && p.ce_id !== "PREVIEW") {
        LOCAL_DB.courses.forEach(function (c) { c.topics.forEach(function (t) { t.attachedExams.forEach(function (a) { if (a.ce_id === p.ce_id) { ce = Object.assign({ course_id: c.course_id }, a); examId = a.exam_id; } }); }); });
      }
      const ex = LOCAL_DB.exams.find(function (e) { return e.exam_id === examId; });
      if (!ex) return { ok: false, message: "Không tìm thấy đề thi." };
      const qs = ex.items.map(function (it, idx) {
        const q = LOCAL_DB.questionBank.find(function (x) { return x.question_id === it.qid; });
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
      const ex = LOCAL_DB.exams.find(function (e) { return e.exam_id === p.exam_id; });
      let ce = null;
      LOCAL_DB.courses.forEach(function (c) { c.topics.forEach(function (t) { t.attachedExams.forEach(function (a) { if (a.ce_id === p.ce_id) ce = a; }); }); });
      const rule = ce ? ce.grading_rule : ex.grading_rule;
      const revPol = ce ? ce.review_policy : "IMMEDIATE_FULL";
      let total = 0, maxPts = 0, correct = 0; const review = {};
      ex.items.forEach(function (it) {
        const q = LOCAL_DB.questionBank.find(function (x) { return x.question_id === it.qid; });
        if (!q) return;
        const pts = Number(it.pts) || q.default_points; maxPts += pts;
        const res = localGradeQ(Object.assign({}, q, { points: pts }), (p.answers || {})[q.question_id], rule);
        total += res.pts; if (res.ok) correct++;
        if (revPol === "IMMEDIATE_FULL") review[q.question_id] = { ok: res.ok, pts: res.pts, explain: q.explain };
        else if (revPol === "SCORE_AND_WRONG_ONLY") review[q.question_id] = { ok: res.ok, pts: res.pts };
      });
      total = Math.round(total * 10) / 10;
      const subId = "SUB_" + (1001 + LOCAL_DB.submissions.length);
      if (p.ce_id !== "PREVIEW") {
        LOCAL_DB.submissions.unshift({
          submission_id: subId, ce_id: p.ce_id, exam_id: ex.exam_id, exam_code: ex.exam_code, exam_title: ex.title,
          user_id: LOCAL_USER.user_id, student_name: LOCAL_USER.full_name, score: total, max_score: maxPts,
          correct_count: correct + "/" + ex.items.length, duration_sec: p.duration_sec || 10, submitted_at: new Date().toLocaleString("vi-VN")
        });
      }
      return { ok: true, data: { submission_id: subId, score: total, max_score: maxPts, correct_count: correct, total_questions: ex.items.length, duration_sec: p.duration_sec || 10, review_policy: revPol, review: review } };
    }
    if (action === "student.getHistory") {
      return { ok: true, data: LOCAL_DB.submissions.filter(function (s) { return s.user_id === LOCAL_USER.user_id; }) };
    }
    if (action === "teacher.getWorkspace") {
      const isAd = LOCAL_USER.role === "ADMIN";
      const filt = function (r) { return isAd || (r.owner_id || r.teacher_id) === LOCAL_USER.user_id; };
      return {
        ok: true,
        data: {
          categories: LOCAL_DB.categories, classes: LOCAL_DB.classes.filter(filt), classMembers: LOCAL_DB.classMembers,
          questionBank: LOCAL_DB.questionBank.filter(filt), exams: LOCAL_DB.exams.filter(filt), courses: LOCAL_DB.courses.filter(filt),
          submissions: LOCAL_DB.submissions
        }
      };
    }
    if (action === "teacher.saveQuestion") {
      if (p.question_id) {
        const q = LOCAL_DB.questionBank.find(function (x) { return x.question_id === p.question_id; });
        Object.assign(q, p); return { ok: true, data: q };
      }
      const qid = "Q_" + Date.now().toString(36).toUpperCase();
      const qcode = (p.subject_code || "TOAN") + "-" + (p.grade_code || "K3") + "-" + String(LOCAL_DB.questionBank.length + 1).padStart(4, "0");
      const obj = Object.assign({ question_id: qid, question_code: qcode, owner_id: LOCAL_USER.user_id }, p);
      LOCAL_DB.questionBank.unshift(obj);
      return { ok: true, data: obj };
    }
    if (action === "teacher.deleteQuestion") {
      LOCAL_DB.questionBank = LOCAL_DB.questionBank.filter(function (x) { return x.question_id !== p.question_id; });
      return { ok: true };
    }
    if (action === "teacher.bulkImportQuestions") {
      (p.questions || []).forEach(function (it, i) {
        const qid = "Q_IMP_" + Date.now().toString(36) + i;
        const qcode = (it.subject_code || "TOAN") + "-" + (it.grade_code || "K3") + "-" + String(LOCAL_DB.questionBank.length + 1).padStart(4, "0");
        LOCAL_DB.questionBank.unshift(Object.assign({ question_id: qid, question_code: qcode, owner_id: LOCAL_USER.user_id }, it));
      });
      return { ok: true, data: { imported: (p.questions || []).length } };
    }
    if (action === "teacher.saveFullExam") {
      let ex = p.exam_id ? LOCAL_DB.exams.find(function (e) { return e.exam_id === p.exam_id; }) : null;
      const items = [];
      (p.questions || []).forEach(function (q, i) {
        let qid = q.question_id;
        if (qid) {
          const hit = LOCAL_DB.questionBank.find(function (x) { return x.question_id === qid; });
          if (hit && q._modified) Object.assign(hit, q);
        } else {
          qid = "Q_" + Date.now().toString(36).toUpperCase() + "_" + i;
          const qcode = (q.subject_code || p.subject_code || "TOAN") + "-" + (q.grade_code || p.grade_code || "K3") + "-" + String(LOCAL_DB.questionBank.length + 1).padStart(4, "0");
          LOCAL_DB.questionBank.unshift(Object.assign({}, q, { question_id: qid, question_code: qcode, owner_id: LOCAL_USER.user_id, default_points: Number(q.points || 10) }));
        }
        items.push({ qid: qid, pts: Number(q.points || 10) });
      });
      if (ex) {
        ex.title = p.title; ex.grade_code = p.grade_code; ex.subject_code = p.subject_code;
        ex.duration_min = Number(p.duration_min || 20); ex.grading_rule = p.grading_rule || "STRICT"; ex.items = items;
      } else {
        const eid = "EX_" + Date.now().toString(36).toUpperCase();
        const ecode = "DE-" + (p.subject_code || "TOAN") + String(p.grade_code || "K3").replace("K", "") + "-" + String(LOCAL_DB.exams.length + 1).padStart(3, "0");
        ex = { exam_id: eid, exam_code: ecode, owner_id: LOCAL_USER.user_id, grade_code: p.grade_code, subject_code: p.subject_code, title: p.title, duration_min: Number(p.duration_min || 20), grading_rule: p.grading_rule || "STRICT", items: items };
        LOCAL_DB.exams.unshift(ex);
      }
      return { ok: true, data: { exam_id: ex.exam_id, exam_code: ex.exam_code, total_questions: items.length } };
    }
    if (action === "teacher.saveExam") {
      const eid = "EX_" + Date.now().toString(36).toUpperCase();
      const ecode = "DE-" + (p.subject_code || "TOAN") + String(p.grade_code || "K3").replace("K", "") + "-" + String(LOCAL_DB.exams.length + 1).padStart(3, "0");
      LOCAL_DB.exams.unshift({ exam_id: eid, exam_code: ecode, owner_id: LOCAL_USER.user_id, grade_code: p.grade_code, subject_code: p.subject_code, title: p.title, duration_min: Number(p.duration_min || 20), grading_rule: p.grading_rule || "STRICT", items: p.items || [] });
      return { ok: true, data: { exam_id: eid, exam_code: ecode } };
    }
    if (action === "teacher.updateExamQuestions") {
      const ex = LOCAL_DB.exams.find(function (e) { return e.exam_id === p.exam_id; });
      if (ex) ex.items = p.items || [];
      return { ok: true };
    }
    if (action === "teacher.deleteExam") {
      LOCAL_DB.exams = LOCAL_DB.exams.filter(function (e) { return e.exam_id !== p.exam_id; });
      return { ok: true };
    }
    if (action === "teacher.saveCourse") {
      const cid = "CRS_" + Date.now().toString(36).toUpperCase();
      const ccode = "KH-" + (p.subject_code || "TH") + "-" + String(LOCAL_DB.courses.length + 1).padStart(2, "0");
      LOCAL_DB.courses.unshift({ course_id: cid, course_code: ccode, owner_id: LOCAL_USER.user_id, owner_name: LOCAL_USER.full_name, grade_code: p.grade_code, subject_code: p.subject_code, title: p.title, access_type: p.access_type, assigned_class_ids: p.assigned_class_ids || "", price_display: p.price_display || "199.000đ", topics: [{ topic_id: "TOP_" + Date.now(), title: "Chủ đề 1: Khởi động", attachedExams: [] }] });
      return { ok: true, data: { course_id: cid, course_code: ccode } };
    }
    if (action === "teacher.saveTopic") {
      LOCAL_DB.courses.find(function (x) { return x.course_id === p.course_id; }).topics.push({ topic_id: "TOP_" + Date.now(), title: p.title, attachedExams: [] });
      return { ok: true };
    }
    if (action === "teacher.attachExamToTopic") {
      const c = LOCAL_DB.courses.find(function (x) { return x.course_id === p.course_id; });
      c.topics.find(function (x) { return x.topic_id === p.topic_id; }).attachedExams.push(Object.assign({ ce_id: "CE_" + Date.now() }, p));
      return { ok: true };
    }
    if (action === "teacher.detachCourseExam") {
      LOCAL_DB.courses.forEach(function (c) { c.topics.forEach(function (t) { t.attachedExams = t.attachedExams.filter(function (a) { return a.ce_id !== p.ce_id; }); }); });
      return { ok: true };
    }
    if (action === "teacher.saveClass") {
      LOCAL_DB.classes.push({ class_id: "CL_" + Date.now().toString(36), teacher_id: LOCAL_USER.user_id, class_name: p.class_name, grade_code: p.grade_code || "K3", academic_year: "2026-2027", join_code: Math.random().toString(36).slice(2, 8).toUpperCase(), status: "ACTIVE" });
      return { ok: true };
    }
    if (action === "teacher.createClassStudent") {
      if (LOCAL_DB.users.some(function (u) { return u.username === p.username; })) return { ok: false, message: "Tên đăng nhập đã tồn tại." };
      const uid = "U_HS_" + Date.now().toString(36);
      LOCAL_DB.users.push({ user_id: uid, username: p.username, password: p.password || "123456", full_name: p.full_name, role: "USER", status: "ACTIVE", expires_at: p.expires_at || LOCAL_USER.expires_at, note: "" });
      LOCAL_DB.classMembers.push({ member_id: "CM_" + Date.now(), class_id: p.class_id, student_id: uid, status: "ACTIVE" });
      return { ok: true };
    }
    if (action === "admin.getDashboard") {
      return { ok: true, data: { kpi: { totalUsers: LOCAL_DB.users.length, activeUsers: LOCAL_DB.users.filter(function (u) { return u.status === "ACTIVE"; }).length, qCount: LOCAL_DB.questionBank.length, exCount: LOCAL_DB.exams.length, courseCount: LOCAL_DB.courses.length, subCount: LOCAL_DB.submissions.length, enrollmentCount: LOCAL_DB.enrollments.length }, users: LOCAL_DB.users, courses: LOCAL_DB.courses, enrollments: LOCAL_DB.enrollments, categories: LOCAL_DB.categories, config: LOCAL_DB.config, auditLogs: LOCAL_DB.auditLogs } };
    }
    if (action === "admin.saveUser") {
      if (LOCAL_DB.users.some(function (u) { return u.username === p.username; })) return { ok: false, message: "Tên đăng nhập đã tồn tại." };
      LOCAL_DB.users.push({ user_id: "U_" + Date.now().toString(36), username: p.username, password: p.password || "123456", full_name: p.full_name, role: p.role, status: "ACTIVE", expires_at: p.expires_at, note: p.note || "" });
      return { ok: true };
    }
    if (action === "admin.toggleUserStatus") {
      const u = LOCAL_DB.users.find(function (x) { return x.user_id === p.user_id; });
      u.status = u.status === "ACTIVE" ? "LOCKED" : "ACTIVE";
      return { ok: true };
    }
    if (action === "admin.grantEnrollment") {
      LOCAL_DB.enrollments.unshift({ enrollment_id: "ENR_" + Date.now().toString(36), user_id: p.user_id, course_id: p.course_id, start_date: new Date().toISOString().slice(0, 10), expires_at: p.expires_at, status: "ACTIVE", batch_code: "", order_note: p.order_note || "" });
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
        LOCAL_DB.users.push({ user_id: uid, username: uname, password: pw, full_name: "Học viên " + batchCode + " #" + i, role: "USER", status: "ACTIVE", expires_at: exp, note: "" });
        LOCAL_DB.enrollments.push({ enrollment_id: "ENR_" + Date.now().toString(36) + i, user_id: uid, course_id: p.course_id, start_date: new Date().toISOString().slice(0, 10), expires_at: exp, status: "ACTIVE", batch_code: batchCode, order_note: "" });
        accs.push({ STT: i, TaiKhoan: uname, MatKhauBanDau: pw, MaKhoaHoc: p.course_id, HanSuDung: exp, MaLo: batchCode });
      }
      return { ok: true, data: { batch_code: batchCode, accounts: accs } };
    }
    if (action === "admin.saveConfig") { Object.assign(LOCAL_DB.config, p); return { ok: true, data: LOCAL_DB.config }; }
    if (action === "admin.saveCategory") { LOCAL_DB.categories.push({ category_id: "CAT_" + Date.now(), category_type: p.category_type, code: p.code.toUpperCase(), name: p.name, sort_order: 10, status: "ACTIVE" }); return { ok: true }; }
    return { ok: false, message: "Yêu cầu không hợp lệ." };
  }

  // ==========================================================================
  // GỌI API CÓ TỰ THỬ LẠI (AUTO-RETRY)
  // ==========================================================================
  async function apiCall(action, payload, opts) {
    opts = opts || {};
    if (!isLiveMode()) return await localApi(action, payload);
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
        if (attempt < maxRetries) await new Promise(function (r) { setTimeout(r, 800 * attempt); });
      }
    }
    return { ok: false, message: "Lỗi kết nối máy chủ: " + (lastErr ? lastErr.message : "Không phản hồi") };
  }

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

  // Tạo 1 câu hỏi trắng mặc định theo dạng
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

  // ==========================================================================
  // BỘ ĐIỀU KHIỂN CHÍNH (APP)
  // ==========================================================================
  const App = {
    user: null,
    pubConfig: { siteName: (window.APP_CONFIG && window.APP_CONFIG.DEFAULT_SITE_NAME) || "Học Vui Tiểu Học Online", siteLogoUrl: "", contactBuy: "" },
    studentData: { courses: [], history: [] },
    quiz: null,
    matchPick: {},
    groupPick: {},
    teacherData: { categories: [], classes: [], classMembers: [], questionBank: [], exams: [], courses: [], submissions: [] },
    bankSel: new Set(),
    activeExamId: "",
    activeCourseId: "",
    adminData: null,
    // State Exam Studio kiểu Wayground (Quizizz)
    studio: null, // { mode: 'EXAM'|'SINGLE_Q', examId, title, grade, subject, duration, grading, questions: [], activeIdx: 0 }
    pickState: { forStudio: false, selected: new Set() },

    async init() {
      const cfgRes = await apiCall("getPublicConfig");
      if (cfgRes.ok && cfgRes.data) this.applyPublicConfig(cfgRes.data);

      const savedToken = localStorage.getItem("WTH_TOKEN");
      if (savedToken && isLiveMode()) {
        showLoader("Đang tải thông tin tài khoản...");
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

    showLoginScreen() {
      ["scr-login", "scr-student", "scr-teacher", "scr-studio", "scr-admin"].forEach(function (id) {
        document.getElementById(id).classList.toggle("hidden", id !== "scr-login");
      });
    },

    async login() {
      const username = document.getElementById("lg-user").value.trim();
      const password = document.getElementById("lg-pass").value;
      showLoader("Đang đăng nhập...");
      const res = await apiCall("login", { username: username, password: password, deviceInfo: navigator.userAgent.slice(0, 100) });
      hideLoader();
      if (!res.ok) return showToast(res.message || "Đăng nhập thất bại.", "error");
      localStorage.setItem("WTH_TOKEN", res.data.token);
      this.user = res.data.user;
      if (res.data.config) this.applyPublicConfig(res.data.config);
      showToast("Xin chào " + this.user.full_name + "!");
      this.enterRoleScreen(this.user.role);
    },

    async logout() {
      showLoader("Đang đăng xuất...");
      await apiCall("logout");
      hideLoader();
      clearInterval(this.quiz && this.quiz.timerInt);
      this.quiz = null; this.user = null; this.studio = null;
      localStorage.removeItem("WTH_TOKEN");
      this.showLoginScreen();
      showToast("Đã đăng xuất an toàn.");
    },

    openChangePwModal() {
      this.openModal(`
        <h3 style="margin:0 0 6px; font-weight:800;">🔑 Đổi mật khẩu</h3>
        <label class="fl">Mật khẩu hiện tại</label><input type="password" id="cpw-old" />
        <label class="fl">Mật khẩu mới (tối thiểu 6 ký tự)</label><input type="password" id="cpw-new" />
        <div style="display:flex; justify-content:flex-end; gap:8px; margin-top:16px;">
          <button class="btn btn-ghost" onclick="App.closeModal()">Hủy</button>
          <button class="btn btn-primary" onclick="App.confirmChangePw()">Lưu mật khẩu</button>
        </div>
      `, true);
    },
    async confirmChangePw() {
      const o = document.getElementById("cpw-old").value;
      const n = document.getElementById("cpw-new").value;
      if (n.length < 6) return showToast("Mật khẩu mới phải từ 6 ký tự trở lên.", "error");
      showLoader("Đang cập nhật...");
      const res = await apiCall("changePassword", { oldPassword: o, newPassword: n });
      hideLoader();
      if (!res.ok) return showToast(res.message, "error");
      this.closeModal();
      showToast("Đã đổi mật khẩu thành công!");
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
    // 1. PHÂN HỆ HỌC SINH (KHÔNG HIỆN MÃ KHÓA / MÃ ĐỀ / MÃ CÂU)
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
          <div class="card" style="margin-bottom:0; display:flex; flex-direction:column; gap:10px;">
            <div>
              <div style="display:flex; gap:6px; flex-wrap:wrap; margin-bottom:6px;">${badge}</div>
              <h2 class="card-title" style="margin:0;">${esc(c.title)}</h2>
              <div class="brand-sub">${esc(c.owner_name || "")}${c.price_display ? " • " + esc(c.price_display) : ""}</div>
            </div>
            ${(c.topics || []).map(function (t) {
              return `
                <div>
                  <div style="font-family:var(--font-num); font-size:0.76rem; font-weight:800; color:var(--primary-dark); text-transform:uppercase;">📁 ${esc(t.title)}</div>
                  ${(t.attachedExams || []).map(function (ae) {
                    return `
                      <div class="exam-row ${ae.can_open ? '' : 'locked'}">
                        <div style="min-width:0;">
                          <div style="display:flex; gap:5px; flex-wrap:wrap; margin-bottom:3px;">
                            <span class="badge b-info" style="font-size:0.69rem;">${MODE_LABEL[ae.mode] || ae.mode}</span>
                            ${ae.is_trial ? '<span class="badge b-green" style="font-size:0.69rem;">Học thử</span>' : ''}
                          </div>
                          <div style="font-weight:800; font-size:0.93rem;">${ae.can_open ? '' : '🔒 '}${esc(ae.title)}</div>
                          <div class="brand-sub">${ae.question_count} câu • ${ae.duration_min ? ae.duration_min + ' phút' : 'Tự do thời gian'}</div>
                        </div>
                        ${ae.can_open
                          ? `<button class="btn ${ae.mode === 'EXAM' ? 'btn-accent' : 'btn-primary'} btn-sm" onclick="App.startExam('${esc(ae.ce_id)}','')">${ae.mode === 'EXAM' ? 'Vào thi' : 'Làm bài'}</button>`
                          : `<button class="btn btn-accent btn-sm" onclick="App.openBuyModal('${esc(c.title)}','${esc(c.price_display)}')">Mua khóa</button>`}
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
        <p style="margin-top:0;">Khóa học: <b>${esc(title)}</b></p>
        <div style="background:#f8fcf4; border:1.5px solid var(--line); border-radius:14px; padding:13px; font-family:var(--font-num); font-size:0.88rem;">
          <div><b>Học phí:</b> ${esc(price || "Liên hệ")}</div>
          <div style="margin-top:6px;"><b>Hướng dẫn đăng ký:</b> ${esc(this.pubConfig.contactBuy)}</div>
          <div style="margin-top:6px;"><b>Tài khoản của bạn:</b> <code>${esc(this.user.username)}</code></div>
        </div>
        <div style="display:flex; justify-content:flex-end; margin-top:16px;">
          <button class="btn btn-primary" onclick="App.closeModal()">Đã hiểu</button>
        </div>
      `, true);
    },

    async startExam(ceId, directExamId) {
      showLoader("Đang tải bài làm...");
      const res = await apiCall("student.startExam", { ce_id: ceId, exam_id: directExamId });
      hideLoader();
      if (!res.ok) return showToast(res.message || "Không mở được bài thi.", "error");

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
      document.getElementById("qz-mode").textContent = MODE_LABEL[ce.mode] || ce.mode;
      document.getElementById("qz-rev").textContent = REV_LABEL[ce.review_policy] || "";
      document.getElementById("qz-result-card").classList.add("hidden");
      document.getElementById("qz-submit-top").disabled = false;
      document.getElementById("qz-submit-side").disabled = false;
      document.getElementById("qz-mode-btn").textContent = this.quiz.displayMode === "ONE_BY_ONE" ? "Từng câu 1" : "Cuộn danh sách";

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
      } else this.renderQuizStage();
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
              ${o.img ? `<div class="mcq-opt-media"><img src="${esc(o.img)}" alt="Phương án ${esc(o.id)}" loading="lazy" /></div>` : ''}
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
          <div class="brand-sub">Chạm 1 ô Cột Trái rồi chạm 1 ô tương ứng ở Cột Phải để ghép cặp:</div>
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
        ? `<div class="audio-bar"><audio controls src="${esc(q.prompt.audio)}"></audio></div>`
        : "";

      return `
        <div class="q-stage ${cls}" id="qz-card-${idx}">
          <div class="q-kicker">
            <span>Câu ${q.orderNo} / ${this.quiz.exam.questions.length} • ${TYPE_LABEL[q.type] || q.type}</span>
            <div>
              <span class="badge b-green">${q.points} điểm</span>
              ${showFlag ? `<span class="badge ${g.ok ? 'b-green' : 'b-danger'}" style="margin-left:4px;">${g.ok ? '✔ ĐÚNG (+' + g.pts + 'đ)' : '✘ CHƯA ĐÚNG'}</span>` : ''}
            </div>
          </div>
          ${audioHtml}
          ${q.type !== "fill" && q.type !== "word_bank" ? `<div class="q-prompt">${renderMath(q.prompt.text)}</div>` : ''}
          ${q.prompt.img ? `<div class="prompt-media-frame"><img src="${esc(q.prompt.img)}" alt="Hình minh họa" loading="lazy" /></div>` : ''}
          ${body}
          ${g && revPol === "IMMEDIATE_FULL" && g.explain ? `<div class="explain-box"><b>Lời giải:</b> ${renderMath(g.explain)}</div>` : ''}
        </div>`;
    },

    renderQuizStage() {
      if (!this.quiz) return;
      const isOne = this.quiz.displayMode === "ONE_BY_ONE";
      document.getElementById("qz-step-bar").style.display = isOne ? "flex" : "none";
      const stage = document.getElementById("qz-stage");
      stage.innerHTML = isOne
        ? this.renderQuizCard(this.quiz.exam.questions[this.quiz.currentIdx], this.quiz.currentIdx)
        : this.quiz.exam.questions.map(function (q, i) { return App.renderQuizCard(q, i); }).join("");
      this.renderQuizNav();
    },
    renderQuizNav() {
      const qs = this.quiz.exam.questions;
      const done = qs.filter(function (q) { return App.isQDone(q); }).length;
      document.getElementById("qz-done-badge").textContent = done + "/" + qs.length;
      document.getElementById("qz-nav-grid").innerHTML = qs.map(function (q, i) {
        const cls = (App.quiz.displayMode === "ONE_BY_ONE" && i === App.quiz.currentIdx) ? "current" : (App.isQDone(q) ? "done" : "");
        return `<button class="nav-num ${cls}" onclick="App.jumpQuiz(${i})">${q.orderNo}</button>`;
      }).join("");
    },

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
      const lid = this.matchPick[qid]; if (!lid) return showToast("Chạm chọn 1 ô Cột Trái trước nhé!", "error");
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
      const st = this.quiz.answers[qid]; if (st.pairs.flat().includes(id)) return;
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

    async submitQuiz(isAutoTimeout) {
      if (!this.quiz || this.quiz.locked) return;
      if (!isAutoTimeout && !confirm("Bạn chắc chắn muốn nộp bài ngay bây giờ?")) return;

      this.quiz.locked = true;
      clearInterval(this.quiz.timerInt);
      document.getElementById("qz-submit-top").disabled = true;
      document.getElementById("qz-submit-side").disabled = true;

      if (isAutoTimeout && isLiveMode()) {
        const jitter = Math.floor(Math.random() * ((window.APP_CONFIG && window.APP_CONFIG.MAX_SUBMIT_JITTER_MS) || 5000));
        showLoader("Hết giờ! Đang nộp bài của bạn...");
        await new Promise(function (r) { setTimeout(r, jitter); });
      } else {
        showLoader("Đang chấm điểm & lưu kết quả...");
      }

      const durSec = Math.max(1, Math.round((Date.now() - this.quiz.startTime) / 1000));
      const res = await apiCall("student.submitExam", {
        ce_id: this.quiz.ce.ce_id, exam_id: this.quiz.exam.exam_id, answers: this.quiz.answers, duration_sec: durSec
      }, { retries: (window.APP_CONFIG && window.APP_CONFIG.MAX_RETRY_SUBMIT) || 4 });
      hideLoader();

      if (!res.ok) {
        this.quiz.locked = false;
        document.getElementById("qz-submit-top").disabled = false;
        document.getElementById("qz-submit-side").disabled = false;
        return showToast("Chưa nộp được bài: " + res.message + ". Vui lòng bấm Nộp lại!", "error");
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
            <div class="brand-sub">${REV_LABEL[d.review_policy] || ''}</div>
          </div>
          <button class="btn btn-ghost btn-sm" onclick="App.exitQuizToHub()">← Quay lại</button>
        </div>`;
      this.renderQuizStage();
      window.scrollTo({ top: 0, behavior: "smooth" });
      showToast("Đã nộp bài & lưu điểm thành công!");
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
          <thead><tr><th>Tên bài làm</th><th>Điểm số</th><th>Số câu đúng</th><th>Thời gian</th><th>Nộp lúc</th></tr></thead>
          <tbody>${rows.map(function (r) {
            return `<tr><td><b>${esc(r.exam_title || r.exam_code)}</b></td><td><b style="color:var(--primary);">${r.score}/${r.max_score}</b></td><td>${esc(r.correct_count)}</td><td>${r.duration_sec} giây</td><td>${esc(r.submitted_at)}</td></tr>`;
          }).join("")}</tbody>
        </table>` : '<div style="padding:18px; text-align:center;" class="brand-sub">Bạn chưa hoàn thành bài làm nào.</div>';
    },

    // ========================================================================
    // 2. XEM TRƯỚC CÂU HỎI Y NHƯ GÓC NHÌN HỌC SINH (DÙNG CHUNG MỌI NƠI)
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
              <span class="opt-id">${esc(o.id)}</span>
              ${isCor ? '<span class="badge b-green" style="position:absolute;top:8px;right:8px;">✔ Đúng</span>' : ''}
              ${o.img ? `<div class="mcq-opt-media"><img src="${esc(o.img)}" alt="" /></div>` : ''}
              ${o.text ? `<div class="opt-text">${renderMath(o.text)}</div>` : ''}
            </div>`;
          }).join("")}
        </div>`;
      } else if (q.type === "fill") {
        const htmlP = renderMath(p.text).replace(/\{\{(\d+)\}\}/g, function (_, k) {
          const vals = ans.blanks && ans.blanks[k] ? (Array.isArray(ans.blanks[k]) ? ans.blanks[k].join(" / ") : ans.blanks[k]) : "?";
          return `<span class="wb-slot filled">${esc(vals)}</span>`;
        });
        body = `<div style="font-size:1.08rem; font-weight:700; line-height:2.4; background:#fbfdf8; padding:14px; border-radius:14px; border:1.5px solid var(--line);">${htmlP}</div>`;
      } else if (q.type === "word_bank") {
        const htmlP = renderMath(p.text).replace(/\{\{(\d+)\}\}/g, function (_, k) {
          return `<span class="wb-slot filled">${esc((ans.blanks && ans.blanks[k]) || "?")}</span>`;
        });
        body = `
          <div style="font-size:1.08rem; font-weight:700; line-height:2.4; background:#fbfdf8; padding:14px; border-radius:14px; border:1.5px solid var(--line);">${htmlP}</div>
          <div class="brand-sub" style="margin-top:8px;">Kho từ hiển thị cho học sinh:</div>
          <div class="chip-pool">${(pl.bank || []).map(function (w) { return `<span class="chip">${esc(w)}</span>`; }).join("")}</div>`;
      } else if (q.type === "match") {
        const rMap = {}; (pl.right || []).forEach(function (r) { rMap[r.id] = r; });
        body = `<div class="match-wrap">
          <div class="match-col">${(pl.left || []).map(function (l, i) {
            const col = PAIR_COLORS[i % PAIR_COLORS.length];
            return `<div class="match-card" style="border-color:${col}; background:${col}10;">
              <span class="pair-tag" style="background:${col};">Cặp ${i + 1}</span>
              ${l.img ? `<div class="match-img-frame"><img src="${esc(l.img)}" alt="" /></div>` : ''}
              ${l.text ? `<span>${renderMath(l.text)}</span>` : ''}
            </div>`;
          }).join("")}</div>
          <div class="match-col">${(pl.left || []).map(function (l, i) {
            const col = PAIR_COLORS[i % PAIR_COLORS.length];
            const r = rMap[ans.pairs && ans.pairs[l.id]] || { text: "", img: "" };
            return `<div class="match-card" style="border-color:${col}; background:${col}10;">
              <span class="pair-tag" style="background:${col};">Cặp ${i + 1}</span>
              ${r.img ? `<div class="match-img-frame"><img src="${esc(r.img)}" alt="" /></div>` : ''}
              ${r.text ? `<span>${renderMath(r.text)}</span>` : ''}
            </div>`;
          }).join("")}</div>
        </div>`;
      } else if (q.type === "order") {
        const byId = {}; (pl.items || []).forEach(function (it) { byId[it.id] = it; });
        const ordered = (ans.correct_ids || []).map(function (id) { return byId[id]; }).filter(Boolean);
        body = `<div class="brand-sub" style="margin-bottom:6px;">Thứ tự câu hoàn chỉnh chuẩn:</div>
          <div class="order-box">${ordered.map(function (it) { return `<span class="chip" style="border-color:var(--primary);">${esc(it.text)}</span>`; }).join("")}</div>`;
      } else if (q.type === "group") {
        body = `<div class="buckets">${(pl.groups || []).map(function (gr) {
          const placed = (pl.items || []).filter(function (it) { return ans.map && ans.map[it.id] === gr.id; });
          return `<div class="bucket"><div class="bucket-head">${esc(gr.title)}</div>
            <div style="display:flex; flex-wrap:wrap; gap:6px;">${placed.map(function (it) { return `<span class="chip">${esc(it.text)}</span>`; }).join("")}</div>
          </div>`;
        }).join("")}</div>`;
      } else if (q.type === "pair_grid") {
        const byId = {}; (pl.items || []).forEach(function (it) { byId[it.id] = it; });
        body = `<div class="vio-grid">${(ans.pairs || []).map(function (pair, i) {
          const col = PAIR_COLORS[i % PAIR_COLORS.length];
          return pair.map(function (id) {
            const it = byId[id] || { text: "" };
            return `<div class="vio-tile" style="border-color:${col}; background:${col}12;"><span class="pair-tag" style="background:${col};">Cặp ${i + 1}</span>${renderMath(it.text)}</div>`;
          }).join("");
        }).join("")}</div>`;
      } else if (q.type === "order_grid") {
        const byId = {}; (pl.items || []).forEach(function (it) { byId[it.id] = it; });
        body = `<div class="vio-grid cols-2">${(ans.correct_ids || []).map(function (id, i) {
          const it = byId[id] || { text: "" };
          return `<div class="vio-tile ordered"><span class="order-badge">${i + 1}</span>${renderMath(it.text)}</div>`;
        }).join("")}</div>`;
      }

      const html = `
        <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; margin-bottom:12px;">
          <div>
            <h3 style="margin:0; font-weight:800;">👁 ${esc(headingTitle || "Xem trước góc nhìn Học sinh")}</h3>
            <div class="brand-sub">${gradeName(q.grade_code)} • ${subjectName(q.subject_code)} • ${TYPE_LABEL[q.type] || q.type} • ${q.points || q.default_points || 10} điểm</div>
          </div>
          <button class="btn btn-ghost btn-sm" onclick="App.closePreviewModal()">Đóng</button>
        </div>
        <div class="q-stage" style="margin-bottom:0; box-shadow:none;">
          ${p.audio ? `<div class="audio-bar"><audio controls src="${esc(p.audio)}"></audio></div>` : ''}
          ${q.type !== "fill" && q.type !== "word_bank" ? `<div class="q-prompt">${renderMath(p.text || "(Chưa nhập nội dung đề bài)")}</div>` : ''}
          ${p.img ? `<div class="prompt-media-frame"><img src="${esc(p.img)}" alt="" /></div>` : ''}
          ${body}
          ${q.explain ? `<div class="explain-box"><b>Lời giải:</b> ${renderMath(q.explain)}</div>` : ''}
        </div>`;
      document.getElementById("modal-preview-content").innerHTML = html;
      document.getElementById("modal-preview-root").classList.add("open");
    },
    previewQuestionById(qid) {
      const q = this.teacherData.questionBank.find(function (x) { return x.question_id === qid; });
      if (q) this.previewQuestionAsStudent(q, "Xem trước câu hỏi");
    },
    closePreviewModal() { document.getElementById("modal-preview-root").classList.remove("open"); },

    // ========================================================================
    // 3. PHÂN HỆ GIÁO VIÊN (SẠCH MÃ NỘI BỘ + RENDER PHÂN SỐ + LỌC & XEM TRƯỚC)
    // ========================================================================
    async loadTeacherWorkspace() {
      showLoader("Đang tải dữ liệu chuyên môn...");
      const res = await apiCall("teacher.getWorkspace");
      hideLoader();
      if (!res.ok) return showToast(res.message, "error");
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
        return `<option value="${esc(t)}" ${t === cur ? 'selected' : ''}>${esc(t)}</option>`;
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

    // KHO 2: DANH SÁCH BỘ ĐỀ & CHI TIẾT CÂU 1..N (SẠCH MÃ, RENDER PHÂN SỐ ĐẸP)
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
          <div class="rec-meta">
            <span class="badge b-green">${gradeName(e.grade_code)}</span>
            <span class="badge b-info">${subjectName(e.subject_code)}</span>
          </div>
          <div class="rec-title">${esc(e.title)}</div>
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
          <p class="brand-sub">Chọn một bộ đề ở cột bên trái hoặc tạo một bộ đề mới hoàn toàn từ đầu.</p>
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
                <span class="badge b-green">${gradeName(ex.grade_code)}</span>
                <span class="badge b-info">${subjectName(ex.subject_code)}</span>
                <span class="badge b-warn">${(ex.items || []).length} câu • Tổng ${pts} điểm • ${ex.duration_min} phút</span>
              </div>
              <h2 class="card-title" style="margin:0;">${esc(ex.title)}</h2>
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
            const hasImg = Boolean(q.prompt && q.prompt.img) || JSON.stringify(q.payload || {}).includes('"img":"');
            return `<div class="exam-q-row">
              <div class="q-order-num">Câu ${idx + 1}</div>
              <div style="flex:1 1 220px; min-width:0;">
                <div style="display:flex; gap:5px; flex-wrap:wrap; margin-bottom:4px;">
                  <span class="badge b-muted">${TYPE_LABEL[q.type] || q.type}</span>
                  <span class="badge b-warn">${diffName(q.difficulty)}</span>
                  ${q.topic_tag ? `<span class="badge b-info">${esc(q.topic_tag)}</span>` : ''}
                  ${hasImg ? '<span class="badge b-green">🖼 Hình ảnh</span>' : ''}
                </div>
                <div style="font-weight:700; font-size:0.92rem; line-height:1.7;">${renderRichPrompt((q.prompt && q.prompt.text) || "(Câu hỏi hình ảnh)")}</div>
              </div>
              <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                <button class="btn btn-blue-soft btn-sm" onclick="App.previewQuestionById('${q.question_id}')" title="Xem trước góc nhìn học sinh">👁 Xem</button>
                <input type="number" value="${it.pts}" min="1" style="width:62px; min-height:34px; padding:4px; text-align:center;" title="Điểm câu này" onchange="App.changeExamQPts(${idx}, this.value)" />
                <button class="btn btn-ghost btn-icon" ${idx === 0 ? 'disabled' : ''} onclick="App.moveExamQ(${idx}, -1)" title="Đưa lên">↑</button>
                <button class="btn btn-ghost btn-icon" ${idx === ex.items.length - 1 ? 'disabled' : ''} onclick="App.moveExamQ(${idx}, 1)" title="Đưa xuống">↓</button>
                <button class="btn btn-danger-soft btn-sm" onclick="App.removeExamQ(${idx})">Gỡ</button>
              </div>
            </div>`;
          }).join("") : '<div class="brand-sub">Đề này chưa có câu hỏi nào. Bấm "Soạn / Sửa trực quan" hoặc "Nhặt câu từ Kho" để thêm câu hỏi.</div>'}
        </div>`;
    },

    async saveCurrentExamItems(items, msg) {
      showLoader("Đang cập nhật đề thi...");
      const res = await apiCall("teacher.updateExamQuestions", { exam_id: this.activeExamId, items: items });
      hideLoader();
      if (!res.ok) return showToast(res.message, "error");
      await this.loadTeacherWorkspace();
      showToast(msg);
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
      this.saveCurrentExamItems(items, "Đã gỡ câu khỏi đề (câu gốc vẫn lưu trong Kho)!");
    },
    previewExam(examId) {
      document.getElementById("scr-teacher").classList.add("hidden");
      document.getElementById("scr-student").classList.remove("hidden");
      this.startExam("PREVIEW", examId);
    },

    // MODAL NHẶT CÂU TỪ KHO — CÓ ĐỦ BỘ LỌC KHỐI / MÔN / CHỦ ĐỀ / DẠNG / SEARCH + NÚT XEM TRƯỚC
    openPickBankModal(forStudio) {
      this.pickState = { forStudio: Boolean(forStudio), selected: new Set() };
      const titleText = forStudio
        ? ("Nhặt thêm câu từ Kho vào đề đang soạn")
        : ("Nhặt câu từ Kho vào đề: " + (this.teacherData.exams.find(function (e) { return e.exam_id === App.activeExamId; }) || {}).title);
      const topicOpts = '<option value="">Tất cả Chủ đề</option>' + this.getAllTopicTags().map(function (t) {
        return `<option value="${esc(t)}">${esc(t)}</option>`;
      }).join("");

      this.openModal(`
        <h3 style="margin:0 0 8px; font-weight:800;">📥 ${esc(titleText)}</h3>
        <div class="filter-bar" style="margin-bottom:10px;">
          <select id="pk-grade" onchange="App.renderPickBankList()">
            <option value="">Tất cả Khối</option>
            <option value="K1">Khối 1</option><option value="K2">Khối 2</option><option value="K3">Khối 3</option><option value="K4">Khối 4</option><option value="K5">Khối 5</option>
          </select>
          <select id="pk-sub" onchange="App.renderPickBankList()">
            <option value="">Tất cả Môn</option>
            <option value="TOAN">Toán</option><option value="TV">Tiếng Việt</option><option value="TA">Tiếng Anh</option><option value="KNS">Kỹ năng sống</option>
          </select>
          <select id="pk-topic" onchange="App.renderPickBankList()">${topicOpts}</select>
          <select id="pk-type" onchange="App.renderPickBankList()">
            <option value="">Tất cả dạng</option>
            ${Object.entries(TYPE_LABEL).map(function (kv) { return `<option value="${kv[0]}">${kv[1]}</option>`; }).join("")}
          </select>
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
        return `
          <div class="check-card" style="opacity:${already ? 0.62 : 1}; align-items:flex-start;">
            <label style="display:flex; gap:10px; align-items:flex-start; flex:1; cursor:pointer;">
              <input type="checkbox" ${already ? 'disabled' : ''} ${checked ? 'checked' : ''} onchange="App.togglePickItem('${q.question_id}', this.checked)" />
              <div style="min-width:0;">
                <div style="display:flex; gap:5px; flex-wrap:wrap; margin-bottom:4px;">
                  <span class="badge b-green">${gradeName(q.grade_code)}</span>
                  <span class="badge b-info">${subjectName(q.subject_code)}</span>
                  <span class="badge b-muted">${TYPE_LABEL[q.type] || q.type}</span>
                  ${q.topic_tag ? `<span class="badge b-warn">${esc(q.topic_tag)}</span>` : ''}
                  ${already ? '<span class="badge b-green">Đã có trong đề</span>' : ''}
                </div>
                <div style="font-weight:700; font-size:0.9rem; line-height:1.7;">${renderRichPrompt((q.prompt && q.prompt.text) || "(Câu hỏi hình ảnh)")}</div>
              </div>
            </label>
            <button type="button" class="btn btn-blue-soft btn-sm" onclick="App.previewQuestionById('${q.question_id}')">👁 Xem trước</button>
          </div>`;
      }).join("") || '<div class="brand-sub" style="text-align:center; padding:24px;">Không tìm thấy câu hỏi nào khớp điều kiện lọc.</div>';
      document.getElementById("pk-sel-cnt").textContent = this.pickState.selected.size;
    },

    togglePickItem(qid, checked) {
      if (checked) this.pickState.selected.add(qid);
      else this.pickState.selected.delete(qid);
      document.getElementById("pk-sel-cnt").textContent = this.pickState.selected.size;
    },

    confirmPickBank() {
      const ids = Array.from(this.pickState.selected);
      if (!ids.length) return showToast("Hãy tích chọn ít nhất 1 câu hỏi.", "error");
      if (this.pickState.forStudio && this.studio) {
        ids.forEach(function (qid) {
          const orig = App.teacherData.questionBank.find(function (x) { return x.question_id === qid; });
          if (orig) {
            const copy = JSON.parse(JSON.stringify(orig));
            copy.points = orig.default_points || 10;
            copy._modified = false;
            App.studio.questions.push(copy);
          }
        });
        this.studio.activeIdx = this.studio.questions.length - 1;
        this.closeModal();
        this.renderStudio();
        showToast("Đã thêm " + ids.length + " câu từ Kho vào đề đang soạn!");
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

    // KHO 1: NGÂN HÀNG CÂU HỎI (SẠCH MÃ, RENDER PHÂN SỐ & CÓ XEM TRƯỚC)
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
        const hasImg = Boolean(q.prompt && q.prompt.img) || JSON.stringify(q.payload || {}).includes('"img":"');
        return `<tr>
          <td><input type="checkbox" ${App.bankSel.has(q.question_id) ? 'checked' : ''} onchange="App.toggleBankSel('${q.question_id}', this.checked)" /></td>
          <td><span class="badge b-green">${gradeName(q.grade_code)}</span> <span class="badge b-info">${subjectName(q.subject_code)}</span></td>
          <td><span class="badge b-muted">${TYPE_LABEL[q.type] || q.type}</span> <span class="badge b-warn">${diffName(q.difficulty)}</span></td>
          <td>
            <div style="font-weight:700; line-height:1.7;">${renderRichPrompt((q.prompt && q.prompt.text) || "(Câu hỏi hình ảnh)")}</div>
            <div class="brand-sub">Chủ đề: <b>${esc(q.topic_tag || "Tổng hợp")}</b> • ${q.default_points} điểm ${hasImg ? '• 🖼 Có ảnh' : ''}</div>
          </td>
          <td>${used.length ? used.map(function (e) { return `<span class="badge b-green" style="cursor:pointer; margin:2px; max-width:190px; overflow:hidden; text-overflow:ellipsis;" title="${esc(e.title)}" onclick="App.activeExamId='${e.exam_id}'; App.switchTeacherTab('exams')">${esc(e.title)}</span>`; }).join("") : '<span class="brand-sub">Chưa gắn đề</span>'}</td>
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
      showLoader("Đang xóa...");
      const res = await apiCall("teacher.deleteQuestion", { question_id: qid });
      hideLoader();
      if (!res.ok) return showToast(res.message, "error");
      await this.loadTeacherWorkspace();
      showToast("Đã xóa câu hỏi.");
    },

    openCreateExamModal(fromSelected) {
      this._createExFromSel = fromSelected;
      this.openModal(`
        <h3 style="margin:0 0 6px; font-weight:800;">✨ Ghép thành Bộ đề mới</h3>
        <div class="brand-sub">Sẽ tạo bộ đề mới gồm ${this.bankSel.size} câu hỏi bạn đã chọn theo thứ tự Câu 1 → Câu ${this.bankSel.size}.</div>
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
      this.clearBankSel(); this.closeModal();
      await this.loadTeacherWorkspace(); this.switchTeacherTab("exams");
      showToast("Đã tạo bộ đề mới thành công!");
    },

    openAddSelToExamModal() {
      this.openModal(`
        <h3 style="margin:0 0 6px; font-weight:800;">➕ Thêm ${this.bankSel.size} câu vào Bộ đề đã có</h3>
        <label class="fl">Chọn Bộ đề</label>
        <select id="ase-id">${this.teacherData.exams.map(function (e) { return `<option value="${e.exam_id}">${esc(e.title)} (${(e.items || []).length} câu)</option>`; }).join("")}</select>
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
      showLoader("Đang thêm vào bộ đề...");
      const res = await apiCall("teacher.updateExamQuestions", { exam_id: eid, items: items });
      hideLoader();
      if (!res.ok) return showToast(res.message, "error");
      this.activeExamId = eid; this.clearBankSel(); this.closeModal();
      await this.loadTeacherWorkspace(); this.switchTeacherTab("exams");
      showToast("Đã thêm câu hỏi vào bộ đề!");
    },

    // ========================================================================
    // 4. EXAM STUDIO TRỰC QUAN KIỂU WAYGROUND (QUIZIZZ) — SOẠN TỪ CÂU 1 -> HẾT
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
          questions: qs.length ? qs : [createBlankQuestion("mcq", ex.grade_code, ex.subject_code)], activeIdx: 0
        };
      } else {
        this.studio = {
          mode: "EXAM", examId: "", title: "", grade: "K3", subject: "TOAN", duration: 20, grading: "STRICT",
          questions: [createBlankQuestion("mcq", "K3", "TOAN")], activeIdx: 0
        };
      }
      this.showStudioScreen();
    },

    openSingleQuestionStudio(qid) {
      let q;
      if (qid) {
        const orig = this.teacherData.questionBank.find(function (x) { return x.question_id === qid; });
        q = JSON.parse(JSON.stringify(orig));
        q.points = orig.default_points || 10;
        q._modified = true;
      } else {
        q = createBlankQuestion("mcq", "K3", "TOAN");
      }
      this.studio = {
        mode: "SINGLE_Q", examId: "", title: "", grade: q.grade_code, subject: q.subject_code,
        duration: 20, grading: "STRICT", questions: [q], activeIdx: 0
      };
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
      this.studio.questions.push(createBlankQuestion(type || "mcq", gr, sub));
      this.studio.activeIdx = this.studio.questions.length - 1;
      this.renderStudio();
    },

    studioSelectQuestion(idx) {
      this.studio.activeIdx = idx;
      this.renderStudio();
    },

    studioMoveQuestion(idx, delta) {
      const t = idx + delta;
      if (t < 0 || t >= this.studio.questions.length) return;
      [this.studio.questions[idx], this.studio.questions[t]] = [this.studio.questions[t], this.studio.questions[idx]];
      this.studio.activeIdx = t;
      this.renderStudio();
    },

    studioDuplicateQuestion(idx) {
      const copy = JSON.parse(JSON.stringify(this.studio.questions[idx]));
      copy.question_id = ""; copy._modified = true;
      this.studio.questions.splice(idx + 1, 0, copy);
      this.studio.activeIdx = idx + 1;
      this.renderStudio();
      showToast("Đã nhân bản câu hỏi!");
    },

    studioDeleteQuestion(idx) {
      if (this.studio.questions.length <= 1) return showToast("Bộ đề cần có ít nhất 1 câu hỏi.", "error");
      this.studio.questions.splice(idx, 1);
      this.studio.activeIdx = Math.max(0, Math.min(this.studio.activeIdx, this.studio.questions.length - 1));
      this.renderStudio();
    },

    renderStudio() {
      if (!this.studio) return;
      // 1. Render Sidebar Câu 1, Câu 2...
      if (this.studio.mode === "EXAM") {
        const totalPts = this.studio.questions.reduce(function (s, q) { return s + Number(q.points || 10); }, 0);
        document.getElementById("st-q-total").textContent = this.studio.questions.length;
        document.getElementById("st-pts-total").textContent = totalPts + " điểm";
        document.getElementById("studio-slide-list").innerHTML = this.studio.questions.map(function (q, i) {
          const active = i === App.studio.activeIdx;
          const previewText = (q.prompt && q.prompt.text) ? q.prompt.text : "(Chưa nhập nội dung...)";
          return `
            <div class="studio-slide-item ${active ? 'active' : ''}" onclick="App.studioSelectQuestion(${i})">
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:4px;">
                <span class="badge ${active ? 'b-green' : 'b-muted'}">Câu ${i + 1} • ${q.points || 10}đ</span>
                <div style="display:flex; gap:3px;" onclick="event.stopPropagation();">
                  <button class="btn btn-ghost btn-icon" style="width:24px;height:24px;min-height:24px;font-size:0.7rem;" ${i === 0 ? 'disabled' : ''} onclick="App.studioMoveQuestion(${i},-1)">↑</button>
                  <button class="btn btn-ghost btn-icon" style="width:24px;height:24px;min-height:24px;font-size:0.7rem;" ${i === App.studio.questions.length - 1 ? 'disabled' : ''} onclick="App.studioMoveQuestion(${i},1)">↓</button>
                  <button class="btn btn-ghost btn-icon" style="width:24px;height:24px;min-height:24px;font-size:0.7rem;" title="Nhân bản" onclick="App.studioDuplicateQuestion(${i})">⧉</button>
                  <button class="btn btn-danger-soft btn-icon" style="width:24px;height:24px;min-height:24px;font-size:0.7rem;" title="Xóa" onclick="App.studioDeleteQuestion(${i})">✕</button>
                </div>
              </div>
              <div style="font-size:0.78rem; font-weight:700; color:var(--muted); margin-bottom:2px;">${TYPE_LABEL[q.type] || q.type}</div>
              <div style="font-size:0.82rem; font-weight:700; line-height:1.5; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden;">${renderRichPrompt(previewText)}</div>
            </div>`;
        }).join("");
      }

      // 2. Render Khu vực soạn trực quan kiểu Wayground (Quizizz)
      const q = this.studio.questions[this.studio.activeIdx];
      const idx = this.studio.activeIdx;
      const p = q.prompt || { text: "", img: "", audio: "" };
      const hasMathOrBlank = /(\[\[frac:|\[\[unit:|\{\{\d+\}\})/.test(p.text || "");

      let answerStageHtml = "";
      if (q.type === "mcq") {
        const opts = q.payload.options || [];
        const cor = q.answer.correct || "A";
        answerStageHtml = `
          <div class="wz-mcq-grid">
            ${opts.map(function (o, oi) {
              const isCor = cor === o.id;
              return `
                <div class="wz-opt-card tone-${oi % 4} ${isCor ? 'is-correct' : ''}">
                  <div class="wz-opt-top">
                    <span class="badge b-muted" style="font-weight:800;">Phương án ${o.id}</span>
                    <button type="button" class="wz-check-circle" onclick="App.studioSetMcqCorrect('${o.id}')">
                      ${isCor ? '✔ Đáp án đúng' : '○ Chọn làm đáp án đúng'}
                    </button>
                  </div>
                  ${o.img ? `
                    <div class="wz-opt-img-preview">
                      <img src="${esc(o.img)}" alt="" />
                      <button type="button" class="btn btn-danger-soft btn-icon" style="position:absolute;top:4px;right:4px;width:26px;height:26px;min-height:26px;" onclick="App.studioClearOptImg(${oi})">✕</button>
                    </div>` : ''}
                  <input type="text" class="wz-opt-input" value="${esc(o.text)}" placeholder="Nhập đáp án ${o.id} (để trống nếu dùng toàn ảnh)..." oninput="App.studioUpdateMcqText(${oi}, this.value)" />
                  ${hasMathSyntax(o.text) ? `<div style="text-align:center; font-weight:800;">${renderMath(o.text)}</div>` : ''}
                  <div style="display:flex; gap:6px; align-items:center;">
                    <input type="file" accept="image/*" id="st-mcq-f-${oi}" class="hidden" onchange="App.studioUploadImg(this, 'mcq', ${oi})" />
                    <button type="button" class="btn btn-ghost btn-sm" onclick="document.getElementById('st-mcq-f-${oi}').click()">🖼 Ảnh</button>
                    <button type="button" class="btn btn-ghost btn-sm" onclick="App.openFractionPopup('mcq', ${oi})">+ Phân số</button>
                    <input type="text" value="${esc(o.img)}" placeholder="Hoặc dán link ảnh..." style="min-height:34px; padding:5px 9px; font-size:0.78rem;" onchange="App.studioSetOptImg(${oi}, this.value)" />
                  </div>
                </div>`;
            }).join("")}
          </div>`;
      } else if (q.type === "tf") {
        const cor = q.answer.correct || "T";
        answerStageHtml = `
          <div class="brand-sub" style="text-align:center; margin-bottom:10px;">Bấm chọn thẻ đáp án đúng cho nhận định phía trên:</div>
          <div class="wz-tf-grid">
            <div class="wz-tf-card ${cor === 'T' ? 'is-correct' : ''}" onclick="App.studioSetTfCorrect('T')">${cor === 'T' ? '✔ ' : ''}Đúng (Đ)</div>
            <div class="wz-tf-card ${cor === 'F' ? 'is-correct' : ''}" onclick="App.studioSetTfCorrect('F')">${cor === 'F' ? '✔ ' : ''}Sai (S)</div>
          </div>`;
      } else if (q.type === "fill") {
        const foundBlanks = [...(p.text || "").matchAll(/\{\{(\d+)\}\}/g)].map(function (m) { return m[1]; });
        const blankKeys = foundBlanks.length ? Array.from(new Set(foundBlanks)) : ["1"];
        const blanks = q.answer.blanks || {};
        answerStageHtml = `
          <div class="card" style="background:#f8fcf4; margin-bottom:0;">
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:10px;">
              <strong>Đáp án đúng cho từng chỗ trống</strong>
              <span class="brand-sub">Nhiều cách viết đúng ngăn cách bằng dấu <code>|</code></span>
            </div>
            ${blankKeys.map(function (k) {
              const val = blanks[k] ? (Array.isArray(blanks[k]) ? blanks[k].join(" | ") : blanks[k]) : "";
              return `<div style="display:flex; align-items:center; gap:10px; margin-bottom:8px;">
                <span class="blank-chip-preview" style="min-width:66px;">Ô ${k}</span>
                <input type="text" value="${esc(val)}" placeholder="Nhập đáp án đúng cho Ô ${k}..." oninput="App.studioUpdateFillAns('${k}', this.value)" />
              </div>`;
            }).join("")}
          </div>`;
      } else if (q.type === "word_bank") {
        const foundBlanks = [...(p.text || "").matchAll(/\{\{(\d+)\}\}/g)].map(function (m) { return m[1]; });
        const blankKeys = foundBlanks.length ? Array.from(new Set(foundBlanks)) : ["1"];
        const blanks = q.answer.blanks || {};
        const bank = q.payload.bank || [];
        answerStageHtml = `
          <div class="card" style="background:#f8fcf4; margin-bottom:0;">
            <label class="fl" style="margin-top:0;">Kho từ cho học sinh chọn (phân cách bằng dấu phẩy, thêm 1–2 từ gây nhiễu)</label>
            <input type="text" value="${esc(bank.join(', '))}" oninput="App.studioUpdateWordBank(this.value)" />
            <div class="chip-pool" style="margin-bottom:12px;">${bank.map(function (w) { return `<span class="chip">${esc(w)}</span>`; }).join("")}</div>
            <strong style="font-size:0.86rem;">Đáp án đúng từng chỗ trống:</strong>
            <div style="margin-top:8px;">
              ${blankKeys.map(function (k) {
                return `<div style="display:flex; align-items:center; gap:10px; margin-bottom:8px;">
                  <span class="blank-chip-preview" style="min-width:66px;">Ô ${k}</span>
                  <input type="text" value="${esc(blanks[k] || '')}" placeholder="Nhập đúng từ cần điền vào Ô ${k}..." oninput="App.studioUpdateWbAns('${k}', this.value)" />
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
                  ${l.img ? `<div class="wz-opt-img-preview" style="max-width:110px;margin-bottom:6px;"><img src="${esc(l.img)}" /></div>` : ''}
                  <input type="text" value="${esc(l.text)}" placeholder="Cột Trái (Cặp ${pi + 1})" oninput="App.studioUpdateMatch(${pi},'l','text',this.value)" />
                  <div style="display:flex; gap:5px; margin-top:5px;">
                    <input type="file" accept="image/*" id="st-ml-${pi}" class="hidden" onchange="App.studioUploadImg(this,'ml',${pi})" />
                    <button type="button" class="btn btn-ghost btn-sm" onclick="document.getElementById('st-ml-${pi}').click()">🖼 Ảnh</button>
                    <input type="text" value="${esc(l.img)}" placeholder="Link ảnh..." style="min-height:32px;padding:4px 8px;font-size:0.78rem;" onchange="App.studioUpdateMatch(${pi},'l','img',this.value)" />
                  </div>
                </div>
                <div style="text-align:center; font-weight:800; color:var(--primary);">⇄</div>
                <div style="background:#fff; padding:8px; border-radius:12px; border:1.5px solid var(--line);">
                  ${r.img ? `<div class="wz-opt-img-preview" style="max-width:110px;margin-bottom:6px;"><img src="${esc(r.img)}" /></div>` : ''}
                  <input type="text" value="${esc(r.text)}" placeholder="Cột Phải (Cặp ${pi + 1})" oninput="App.studioUpdateMatch(${pi},'r','text',this.value)" />
                  <div style="display:flex; gap:5px; margin-top:5px;">
                    <input type="file" accept="image/*" id="st-mr-${pi}" class="hidden" onchange="App.studioUploadImg(this,'mr',${pi})" />
                    <button type="button" class="btn btn-ghost btn-sm" onclick="document.getElementById('st-mr-${pi}').click()">🖼 Ảnh</button>
                    <input type="text" value="${esc(r.img)}" placeholder="Link ảnh..." style="min-height:32px;padding:4px 8px;font-size:0.78rem;" onchange="App.studioUpdateMatch(${pi},'r','img',this.value)" />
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
            <input type="text" value="${esc(txt)}" placeholder="VD: Em | rất | thích | đọc | sách" oninput="App.studioUpdateOrder(this.value)" />
            <div class="brand-sub" style="margin-top:10px;">Xem trước các thẻ từ:</div>
            <div class="order-box" style="margin-top:6px;">${items.map(function (it) { return `<span class="chip" style="border-color:var(--primary);">${esc(it.text)}</span>`; }).join("")}</div>
          </div>`;
      } else if (q.type === "group") {
        const groups = q.payload.groups || [];
        const items = q.payload.items || [];
        const map = q.answer.map || {};
        answerStageHtml = `
          <div class="buckets" style="margin-top:0;">
            ${groups.map(function (gr, gi) {
              const gItems = items.filter(function (it) { return map[it.id] === gr.id; });
              return `<div class="bucket" style="cursor:default; background:#fff;">
                <input type="text" value="${esc(gr.title)}" style="text-align:center; font-weight:800; color:var(--primary-dark); margin-bottom:8px;" placeholder="Tên giỏ nhóm..." oninput="App.studioUpdateGroupTitle(${gi}, this.value)" />
                <label class="fl" style="margin-top:4px;">Các thẻ thuộc nhóm này (ngăn bằng dấu phẩy)</label>
                <input type="text" value="${esc(gItems.map(function (x) { return x.text; }).join(', '))}" onchange="App.studioUpdateGroupItems('${gr.id}', this.value)" />
                <div class="chip-pool" style="margin-top:8px;">${gItems.map(function (it) { return `<span class="chip">${esc(it.text)}</span>`; }).join("")}</div>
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
                <input type="text" value="${esc(a.text)}" placeholder="Biểu thức / Số 1" oninput="App.studioUpdatePairGrid(${pi},0,this.value)" />
                <div style="text-align:center; font-weight:800; color:var(--primary);">=</div>
                <input type="text" value="${esc(b.text)}" placeholder="Biểu thức / Số 2" oninput="App.studioUpdatePairGrid(${pi},1,this.value)" />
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
                  <input type="text" value="${esc(it.text)}" style="text-align:center; margin-top:10px;" placeholder="Ô thứ ${oi + 1}" oninput="App.studioUpdateOrderGrid(${oi}, this.value)" />
                  <div style="display:flex; justify-content:space-between; align-items:center; margin-top:6px;">
                    <span class="brand-sub">${renderMath(it.text)}</span>
                    <button type="button" class="btn btn-danger-soft btn-sm" onclick="App.studioRemoveOrderGrid(${oi})">Xóa</button>
                  </div>
                </div>`;
              }).join("")}
            </div>
          </div>`;
      }

      document.getElementById("studio-canvas").innerHTML = `
        <!-- Thanh công cụ thiết lập câu hiện tại -->
        <div class="studio-toolbar">
          <div style="display:flex; flex-wrap:wrap; align-items:center; gap:8px;">
            <span class="badge b-green" style="font-size:0.84rem; padding:5px 11px;">${this.studio.mode === "EXAM" ? "Câu " + (idx + 1) : "Soạn câu hỏi"}</span>
            <select style="width:auto; min-height:36px; padding:5px 10px; font-size:0.84rem;" onchange="App.studioChangeType(this.value)">
              ${Object.entries(TYPE_LABEL).map(function (kv) { return `<option value="${kv[0]}" ${q.type === kv[0] ? 'selected' : ''}>${kv[1]}</option>`; }).join("")}
            </select>
            ${this.studio.mode === "SINGLE_Q" ? `
              <select style="width:auto; min-height:36px; padding:5px 8px; font-size:0.82rem;" onchange="App.studioSetField('grade_code',this.value)">
                ${["K1","K2","K3","K4","K5"].map(function(g){return `<option value="${g}" ${q.grade_code===g?'selected':''}>${gradeName(g)}</option>`;}).join("")}
              </select>
              <select style="width:auto; min-height:36px; padding:5px 8px; font-size:0.82rem;" onchange="App.studioSetField('subject_code',this.value)">
                ${Object.entries(SUBJECT_LABEL).map(function(kv){return `<option value="${kv[0]}" ${q.subject_code===kv[0]?'selected':''}>${kv[1]}</option>`;}).join("")}
              </select>
            ` : ''}
            <select style="width:auto; min-height:36px; padding:5px 8px; font-size:0.82rem;" onchange="App.studioSetField('difficulty',this.value)">
              ${Object.entries(DIFF_LABEL).map(function(kv){return `<option value="${kv[0]}" ${q.difficulty===kv[0]?'selected':''}>${kv[1]}</option>`;}).join("")}
            </select>
          </div>
          <div style="display:flex; flex-wrap:wrap; align-items:center; gap:8px;">
            <input type="text" value="${esc(q.topic_tag || '')}" placeholder="Chủ đề kiến thức..." style="width:165px; min-height:36px; padding:5px 10px; font-size:0.82rem;" oninput="App.studioSetField('topic_tag',this.value)" />
            <div style="display:flex; align-items:center; gap:4px;">
              <input type="number" value="${q.points || 10}" min="1" style="width:66px; min-height:36px; padding:5px; text-align:center;" oninput="App.studioSetField('points',Number(this.value)||10)" />
              <span class="brand-sub">điểm</span>
            </div>
          </div>
        </div>

        <!-- Khung thẻ trực quan kiểu Wayground (Quizizz) -->
        <div class="studio-stage-card">
          <div class="wz-prompt-box">
            ${p.img ? `
              <div class="prompt-media-frame" style="position:relative; margin-top:0;">
                <img src="${esc(p.img)}" alt="" />
                <button type="button" class="btn btn-danger-soft btn-sm" style="position:absolute;top:8px;right:8px;" onclick="App.studioSetPrompt('img','')">✕ Xóa ảnh</button>
              </div>` : ''}
            ${p.audio ? `<div class="audio-bar"><audio controls src="${esc(p.audio)}"></audio><button type="button" class="btn btn-danger-soft btn-sm" onclick="App.studioSetPrompt('audio','')">✕</button></div>` : ''}

            <textarea id="st-prompt-ta" class="wz-prompt-textarea" placeholder="Nhập nội dung câu hỏi của bạn tại đây..." oninput="App.studioUpdatePromptText(this.value)">${esc(p.text || "")}</textarea>

            <div id="st-live-math-box" class="wz-live-math ${hasMathOrBlank ? '' : 'hidden'}">${renderRichPrompt(p.text || "")}</div>

            <div class="wz-format-bar">
              <input type="file" accept="image/*" id="st-prompt-file" class="hidden" onchange="App.studioUploadImg(this,'prompt',0)" />
              <button type="button" class="btn btn-ghost btn-sm" onclick="document.getElementById('st-prompt-file').click()">🖼 Thêm ảnh đề bài</button>
              <button type="button" class="btn btn-ghost btn-sm" onclick="App.studioPromptLinkImg()">🔗 Dán link ảnh</button>
              <button type="button" class="btn btn-ghost btn-sm" onclick="App.studioPromptAudio()">🔊 Gắn Audio</button>
              <button type="button" class="btn btn-blue-soft btn-sm" onclick="App.openFractionPopup('prompt', 0)">➗ Chèn Phân số</button>
              <button type="button" class="btn btn-ghost btn-sm" onclick="App.studioInsertToken('[[unit:cm^2]]')">cm²</button>
              <button type="button" class="btn btn-ghost btn-sm" onclick="App.studioInsertToken('[[unit:m^2]]')">m²</button>
              ${(q.type === 'fill' || q.type === 'word_bank') ? `<button type="button" class="btn btn-accent btn-sm" onclick="App.studioInsertNextBlank()">+ Chèn ô trống</button>` : ''}
            </div>
          </div>

          <!-- Khu vực đáp án trực quan theo từng dạng -->
          ${answerStageHtml}

          <!-- Lời giải ngắn gọn -->
          <div style="margin-top:16px; padding-top:14px; border-top:1.5px dashed var(--line);">
            <label class="fl" style="margin-top:0;">💡 Lời giải thích cho học sinh (Hiện sau khi nộp bài nếu được bật)</label>
            <input type="text" value="${esc(q.explain || '')}" placeholder="Nhập hướng dẫn giải ngắn gọn..." oninput="App.studioSetField('explain', this.value)" />
          </div>
        </div>`;
    },

    // Các hành động chỉnh sửa trực tiếp trong Exam Studio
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
    studioUpdatePromptText(val) {
      const q = this.studioCurQ();
      q.prompt.text = val; q._modified = true;
      const box = document.getElementById("st-live-math-box");
      if (box) {
        const has = /(\[\[frac:|\[\[unit:|\{\{\d+\}\})/.test(val);
        box.classList.toggle("hidden", !has);
        if (has) box.innerHTML = renderRichPrompt(val);
      }
      if (q.type === "fill" || q.type === "word_bank") {
        // Cập nhật nhẹ danh sách ô trống nếu số lượng {{n}} thay đổi
        clearTimeout(this._fillReRender);
        this._fillReRender = setTimeout(function () {
          const curKeys = [...val.matchAll(/\{\{(\d+)\}\}/g)].map(function (m) { return m[1]; }).join(",");
          if (curKeys !== q._lastBlankKeys) { q._lastBlankKeys = curKeys; App.renderStudio(); }
        }, 450);
      }
    },
    studioChangeType(newType) {
      const old = this.studioCurQ();
      const fresh = createBlankQuestion(newType, old.grade_code, old.subject_code);
      fresh.question_id = old.question_id;
      fresh.topic_tag = old.topic_tag; fresh.difficulty = old.difficulty; fresh.points = old.points;
      fresh.prompt = old.prompt; fresh.explain = old.explain; fresh._modified = true;
      if ((newType === "fill" || newType === "word_bank") && !/\{\{\d+\}\}/.test(fresh.prompt.text || "")) {
        fresh.prompt.text = (fresh.prompt.text ? fresh.prompt.text + " " : "") + "{{1}}";
      }
      this.studio.questions[this.studio.activeIdx] = fresh;
      this.renderStudio();
    },
    studioInsertToken(tok) {
      const q = this.studioCurQ();
      q.prompt.text = (q.prompt.text || "") + (q.prompt.text && !q.prompt.text.endsWith(" ") ? " " : "") + tok;
      q._modified = true; this.renderStudio();
    },
    studioInsertNextBlank() {
      const q = this.studioCurQ();
      const nums = [...(q.prompt.text || "").matchAll(/\{\{(\d+)\}\}/g)].map(function (m) { return Number(m[1]); });
      const next = nums.length ? Math.max.apply(null, nums) + 1 : 1;
      this.studioInsertToken("{{" + next + "}}");
    },
    studioPromptLinkImg() {
      const url = prompt("Dán đường dẫn ảnh trực tiếp (Direct link):");
      if (url && url.trim()) this.studioSetPrompt("img", url.trim());
    },
    studioPromptAudio() {
      const url = prompt("Dán đường dẫn file âm thanh (MP3 / Google Drive):");
      if (url && url.trim()) this.studioSetPrompt("audio", url.trim());
    },
    async studioUploadImg(inp, target, idx) {
      const file = inp.files && inp.files[0]; if (!file) return;
      try {
        const url = await compressAndUploadImage(file, target === "prompt" ? 1200 : 600);
        const q = this.studioCurQ(); q._modified = true;
        if (target === "prompt") q.prompt.img = url;
        else if (target === "mcq") q.payload.options[idx].img = url;
        else if (target === "ml") q.payload.left[idx].img = url;
        else if (target === "mr") {
          const rid = q.answer.pairs[q.payload.left[idx].id];
          const r = q.payload.right.find(function (x) { return x.id === rid; });
          if (r) r.img = url;
        }
        this.renderStudio();
        showToast("Đã nén & gắn ảnh thành công!");
      } catch (e) { showToast(e.message, "error"); }
      inp.value = "";
    },

    // Popup nhập Phân số trực quan (Tử số / Mẫu số) — Giáo viên không cần nhớ cú pháp!
    openFractionPopup(target, idx) {
      this._fracTarget = { target: target, idx: idx };
      this.openModal(`
        <h3 style="margin:0 0 8px; font-weight:800;">➗ Chèn Phân số trực quan</h3>
        <div style="display:flex; align-items:center; justify-content:center; gap:16px; padding:12px 0;">
          <div style="width:110px; display:flex; flex-direction:column; gap:8px; align-items:center;">
            <input type="text" id="fr-num" value="1" style="text-align:center; font-size:1.15rem;" placeholder="Tử số" />
            <div style="width:100%; height:3px; background:var(--ink); border-radius:2px;"></div>
            <input type="text" id="fr-den" value="4" style="text-align:center; font-size:1.15rem;" placeholder="Mẫu số" />
          </div>
        </div>
        <div style="display:flex; justify-content:flex-end; gap:8px; margin-top:12px;">
          <button class="btn btn-ghost" onclick="App.closeModal()">Hủy</button>
          <button class="btn btn-primary" onclick="App.confirmInsertFraction()">Chèn phân số</button>
        </div>
      `, true);
    },
    confirmInsertFraction() {
      const n = document.getElementById("fr-num").value.trim();
      const d = document.getElementById("fr-den").value.trim();
      if (!n || !d) return showToast("Nhập đủ tử số và mẫu số!", "error");
      const tok = "[[frac:" + n + "/" + d + "]]";
      const q = this.studioCurQ(); q._modified = true;
      if (this._fracTarget.target === "prompt") {
        q.prompt.text = (q.prompt.text || "") + (q.prompt.text && !q.prompt.text.endsWith(" ") ? " " : "") + tok;
      } else if (this._fracTarget.target === "mcq") {
        const o = q.payload.options[this._fracTarget.idx];
        o.text = (o.text || "") + (o.text && !o.text.endsWith(" ") ? " " : "") + tok;
      }
      this.closeModal();
      this.renderStudio();
    },

    studioSetMcqCorrect(id) { this.studioCurQ().answer.correct = id; this.studioMarkDirty(); this.renderStudio(); },
    studioUpdateMcqText(i, v) { this.studioCurQ().payload.options[i].text = v; this.studioMarkDirty(); },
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
      const q = this.studioCurQ(); if (q.payload.left.length <= 2) return showToast("Cần ít nhất 2 cặp nối.", "error");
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
      const q = this.studioCurQ(); if (q.answer.pairs.length <= 2) return showToast("Cần ít nhất 2 cặp.", "error");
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
      const q = this.studioCurQ(); if (q.answer.correct_ids.length <= 2) return showToast("Cần ít nhất 2 ô.", "error");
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
        if (!q.prompt.text.trim() && !q.prompt.img) return showToast("Vui lòng nhập nội dung hoặc ảnh đề bài.", "error");
        showLoader("Đang lưu câu hỏi...");
        const res = await apiCall("teacher.saveQuestion", Object.assign({}, q, { default_points: q.points || 10 }));
        hideLoader();
        if (!res.ok) return showToast(res.message, "error");
        this.closeExamStudio();
        await this.loadTeacherWorkspace();
        this.switchTeacherTab("bank");
        showToast("Đã lưu câu hỏi vào Ngân hàng!");
        return;
      }

      // Lưu trọn bộ Đề mới từ đầu (Câu 1 -> Câu N)
      const title = document.getElementById("st-ex-title").value.trim();
      const grade = document.getElementById("st-ex-grade").value;
      const subject = document.getElementById("st-ex-sub").value;
      const duration = Number(document.getElementById("st-ex-dur").value) || 20;
      if (!title) { document.getElementById("st-ex-title").focus(); return showToast("Vui lòng nhập Tên đề thi ở thanh trên cùng!", "error"); }

      const emptyIdx = this.studio.questions.findIndex(function (q) { return !((q.prompt && q.prompt.text && q.prompt.text.trim()) || (q.prompt && q.prompt.img)); });
      if (emptyIdx >= 0) {
        this.studio.activeIdx = emptyIdx; this.renderStudio();
        return showToast("Câu " + (emptyIdx + 1) + " chưa có nội dung đề bài!", "error");
      }

      showLoader("Đang lưu trọn bộ đề (" + this.studio.questions.length + " câu)...");
      const res = await apiCall("teacher.saveFullExam", {
        exam_id: this.studio.examId, title: title, grade_code: grade, subject_code: subject,
        duration_min: duration, grading_rule: this.studio.grading,
        questions: this.studio.questions.map(function (q) {
          return Object.assign({}, q, { grade_code: q.grade_code || grade, subject_code: q.subject_code || subject });
        })
      });
      hideLoader();
      if (!res.ok) return showToast(res.message, "error");
      this.activeExamId = res.data.exam_id;
      this.closeExamStudio();
      await this.loadTeacherWorkspace();
      this.switchTeacherTab("exams");
      showToast("Đã lưu hoàn chỉnh bộ đề \"" + title + "\" (" + res.data.total_questions + " câu)!");
    },

    // NHẬP EXCEL NHANH
    downloadImportTemplate() {
      if (typeof XLSX === "undefined") return showToast("Không tải được thư viện xuất Excel.", "error");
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
      if (typeof XLSX === "undefined") return showToast("Thiếu thư viện đọc Excel.", "error");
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
        showLoader("Đang nhập " + parsed.length + " câu hỏi...");
        const res = await apiCall("teacher.bulkImportQuestions", { questions: parsed });
        hideLoader();
        if (!res.ok) return showToast(res.message, "error");
        await this.loadTeacherWorkspace();
        showToast("Đã nhập thành công " + res.data.imported + " câu hỏi!");
      } catch (e) { showToast("Lỗi đọc file Excel: " + e.message, "error"); }
      inp.value = "";
    },

    // KHO 3: KHÓA HỌC & CHỦ ĐỀ (SẠCH MÃ)
    openCreateCourseModal() {
      this.openModal(`
        <h3 style="margin:0 0 6px; font-weight:800;">+ Tạo Khóa học / Bộ bài tập mới</h3>
        <label class="fl">Tên Khóa học</label><input type="text" id="nc-t" placeholder="VD: Luyện Violympic Toán Lớp 3" />
        <div class="form-grid-2">
          <div><label class="fl">Khối</label><select id="nc-g"><option value="K1">Khối 1</option><option value="K2">Khối 2</option><option value="K3" selected>Khối 3</option><option value="K4">Khối 4</option><option value="K5">Khối 5</option></select></div>
          <div><label class="fl">Môn</label><select id="nc-s"><option value="TOAN">Toán</option><option value="TV">Tiếng Việt</option><option value="TA">Tiếng Anh</option><option value="KNS">Kỹ năng sống</option></select></div>
        </div>
        <div class="form-grid-2">
          <div><label class="fl">Phạm vi truy cập</label><select id="nc-acc"><option value="PAID_COURSE">Khóa trả phí (Kích hoạt qua Admin)</option><option value="CLASS_ONLY">Nội bộ Lớp học</option><option value="PUBLIC_FREE">Mở miễn phí</option></select></div>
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
      this.activeCourseId = res.data.course_id; this.closeModal();
      await this.loadTeacherWorkspace(); showToast("Đã tạo khóa học mới!");
    },

    renderTeacherCourses() {
      document.getElementById("tc-course-list").innerHTML = this.teacherData.courses.map(function (c) {
        const cnt = (c.topics || []).reduce(function (s, t) { return s + (t.attachedExams || []).length; }, 0);
        return `<div class="rec-card ${c.course_id === App.activeCourseId ? 'selected' : ''}" onclick="App.activeCourseId='${c.course_id}'; App.renderTeacherCourses();">
          <div class="rec-meta">
            <span class="badge ${c.access_type === 'PAID_COURSE' ? 'b-warn' : 'b-info'}">${c.access_type === 'PAID_COURSE' ? 'Khóa bán' : (c.access_type === 'CLASS_ONLY' ? 'Nội bộ lớp' : 'Miễn phí')}</span>
            <span class="badge b-green">${gradeName(c.grade_code)}</span>
          </div>
          <div class="rec-title">${esc(c.title)}</div>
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
              <span class="badge b-green">${gradeName(c.grade_code)}</span>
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
              <button class="btn btn-accent btn-sm" onclick="App.openAttachExamModal('${c.course_id}','${t.topic_id}','${esc(t.title)}')">+ Gắn Bộ đề vào Chủ đề</button>
            </div>
            ${(t.attachedExams || []).map(function (ae, i) {
              const ex = App.teacherData.exams.find(function (e) { return e.exam_id === ae.exam_id; }) || { title: "Bộ đề", items: [] };
              return `<div class="attached-exam">
                <div>
                  <span class="badge b-green">Bài ${i + 1}</span>
                  <span class="badge b-info">${MODE_LABEL[ae.mode] || ae.mode}</span>
                  ${ae.is_trial ? '<span class="badge b-warn">⭐ Học thử</span>' : ''}
                  <div style="font-weight:800; margin-top:3px;">${esc(ex.title)} (${(ex.items || []).length} câu)</div>
                  <div class="brand-sub">Xem đáp án: <b>${REV_LABEL[ae.review_policy] || ae.review_policy}</b></div>
                </div>
                <button class="btn btn-danger-soft btn-sm" onclick="App.detachCourseExam('${ae.ce_id}')">Gỡ</button>
              </div>`;
            }).join("") || '<div class="brand-sub" style="margin-top:8px;">Chưa gắn bộ đề nào.</div>'}
          </div>`;
        }).join("")}`;
    },

    async addTopicPrompt(cid) {
      const title = prompt("Nhập tên Chủ đề mới:");
      if (!title || !title.trim()) return;
      showLoader("Đang thêm chủ đề...");
      const res = await apiCall("teacher.saveTopic", { course_id: cid, title: title.trim() });
      hideLoader();
      if (!res.ok) return showToast(res.message, "error");
      await this.loadTeacherWorkspace(); showToast("Đã thêm Chủ đề mới!");
    },

    openAttachExamModal(cid, tid, ttitle) {
      this._attTarget = { cid: cid, tid: tid };
      this.openModal(`
        <h3 style="margin:0 0 6px; font-weight:800;">🔗 Gắn Bộ đề vào Chủ đề</h3>
        <div class="brand-sub">Chủ đề: <b>${esc(ttitle)}</b></div>
        <label class="fl">Chọn Bộ đề</label>
        <select id="att-ex">${this.teacherData.exams.map(function (e) { return `<option value="${e.exam_id}">${esc(e.title)} (${(e.items || []).length} câu)</option>`; }).join("")}</select>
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
      showLoader("Đang gắn bộ đề...");
      const res = await apiCall("teacher.attachExamToTopic", {
        course_id: this._attTarget.cid, topic_id: this._attTarget.tid,
        exam_id: document.getElementById("att-ex").value, mode: document.getElementById("att-mode").value,
        grading_rule: document.getElementById("att-rule").value, review_policy: document.getElementById("att-rev").value,
        display_mode: document.getElementById("att-disp").value, is_trial: document.getElementById("att-trial").checked
      });
      hideLoader();
      if (!res.ok) return showToast(res.message, "error");
      this.closeModal(); await this.loadTeacherWorkspace(); showToast("Đã gắn Bộ đề vào Chủ đề!");
    },
    async detachCourseExam(ceId) {
      if (!confirm("Gỡ bộ đề này khỏi chủ đề?")) return;
      showLoader("Đang gỡ..."); await apiCall("teacher.detachCourseExam", { ce_id: ceId }); hideLoader();
      await this.loadTeacherWorkspace(); showToast("Đã gỡ khỏi chủ đề!");
    },

    renderTeacherClasses() {
      document.getElementById("tc-classes-table").innerHTML = `
        <table>
          <thead><tr><th>Tên Lớp</th><th>Khối</th><th>Năm học</th><th>Số học sinh</th></tr></thead>
          <tbody>${this.teacherData.classes.map(function (c) {
            const cnt = App.teacherData.classMembers.filter(function (m) { return m.class_id === c.class_id; }).length;
            return `<tr><td><b>${esc(c.class_name)}</b></td><td><span class="badge b-green">${gradeName(c.grade_code)}</span></td><td>${esc(c.academic_year || "")}</td><td><b>${cnt} học sinh</b></td></tr>`;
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
      await this.loadTeacherWorkspace(); showToast("Đã tạo lớp mới!");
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
      showLoader("Đang tạo tài khoản...");
      const res = await apiCall("teacher.createClassStudent", {
        class_id: document.getElementById("cs-cls").value, username: document.getElementById("cs-u").value.trim(),
        full_name: document.getElementById("cs-n").value.trim(), password: document.getElementById("cs-p").value.trim(),
        expires_at: document.getElementById("cs-e").value
      });
      hideLoader();
      if (!res.ok) return showToast(res.message, "error");
      this.closeModal(); await this.loadTeacherWorkspace(); showToast("Đã thêm học sinh vào lớp!");
    },

    renderTeacherScores() {
      const subs = this.teacherData.submissions || [];
      document.getElementById("tc-scores-table").innerHTML = subs.length ? `
        <table>
          <thead><tr><th>Học sinh</th><th>Tên bài thi / bài tập</th><th>Điểm số</th><th>Số câu đúng</th><th>Thời gian</th><th>Nộp lúc</th></tr></thead>
          <tbody>${subs.map(function (s) {
            return `<tr><td><b>${esc(s.student_name)}</b></td><td>${esc(s.exam_title || s.exam_code)}</td><td><b style="color:var(--primary);">${s.score}/${s.max_score}</b></td><td>${esc(s.correct_count)}</td><td>${s.duration_sec} giây</td><td>${esc(s.submitted_at)}</td></tr>`;
          }).join("")}</tbody>
        </table>` : '<div style="padding:18px; text-align:center;" class="brand-sub">Chưa có bài nộp nào.</div>';
    },
    exportTeacherScoresExcel() {
      if (typeof XLSX === "undefined") return showToast("Không tải được thư viện xuất Excel.", "error");
      const clean = (this.teacherData.submissions || []).map(function (s) {
        return { HocSinh: s.student_name, TenBai: s.exam_title || s.exam_code, Diem: s.score, TongDiem: s.max_score, SoCauDung: s.correct_count, ThoiGianGiay: s.duration_sec, NopLuc: s.submitted_at };
      });
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(clean), "Bang_Diem");
      XLSX.writeFile(wb, "Bang_Diem_Lop.xlsx");
      showToast("Đã xuất bảng điểm ra Excel!");
    },

    // ========================================================================
    // 5. PHÂN HỆ ADMIN
    // ========================================================================
    switchAdminTab(tab) {
      ["users", "config", "audit"].forEach(function (t) {
        document.getElementById("ad-pane-" + t).classList.toggle("hidden", t !== tab);
        document.getElementById("ad-tab-" + t).classList.toggle("active", t === tab);
      });
    },
    async loadAdminDashboard() {
      showLoader("Đang tải dữ liệu quản trị...");
      const res = await apiCall("admin.getDashboard");
      hideLoader();
      if (!res.ok) return showToast(res.message, "error");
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
              <td><code>${esc(u.username)}</code></td>
              <td><b>${esc(u.full_name)}</b><div class="brand-sub">${esc(u.note || "")}</div></td>
              <td><span class="badge ${u.role === 'ADMIN' ? 'b-warn' : (u.role === 'TEACHER' ? 'b-info' : 'b-muted')}">${esc(u.role)}</span></td>
              <td><span class="badge ${u.status === 'ACTIVE' ? 'b-green' : 'b-danger'}">${u.status === 'ACTIVE' ? 'Hoạt động' : 'Đã khóa'}</span></td>
              <td>${esc(u.expires_at)}</td>
              <td>${enrs.length ? enrs.map(function (e) {
                const c = d.courses.find(function (x) { return x.course_id === e.course_id; });
                return `<span class="badge b-green" style="margin:2px;">${esc(c ? c.title : e.course_id)} (${esc(e.expires_at)})</span>`;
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
          return `<tr><td><span class="badge b-info">${c.category_type === 'GRADE' ? 'Khối lớp' : 'Môn học'}</span></td><td><b>${esc(c.name)}</b></td><td><span class="badge b-green">Hoạt động</span></td></tr>`;
        }).join("")}</tbody></table>`;

      document.getElementById("ad-audit-table").innerHTML = `
        <table><thead><tr><th>Sự kiện</th><th>Đối tượng</th><th>Chi tiết</th><th>Thời gian</th></tr></thead>
        <tbody>${(d.auditLogs || []).map(function (l) {
          return `<tr><td><span class="badge b-warn">${esc(l.event_type)}</span></td><td><code>${esc(l.target_id)}</code></td><td>${esc(l.detail)}</td><td>${esc(l.created_at)}</td></tr>`;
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
      showLoader("Đang cập nhật...");
      const res = await apiCall("admin.toggleUserStatus", { user_id: uid });
      hideLoader();
      if (!res.ok) return showToast(res.message, "error");
      await this.loadAdminDashboard(); showToast("Đã cập nhật trạng thái tài khoản!");
    },
    openGrantCourseModal() {
      const students = this.adminData.users.filter(function (u) { return u.role === "USER"; });
      this.openModal(`
        <h3 style="margin:0 0 6px; font-weight:800;">🎓 Kích hoạt Khóa học cho Học sinh</h3>
        <label class="fl">Chọn Học sinh</label>
        <select id="gc-u">${students.map(function (u) { return `<option value="${u.user_id}">${esc(u.full_name)} (${esc(u.username)})</option>`; }).join("")}</select>
        <label class="fl">Chọn Khóa học</label>
        <select id="gc-c">${this.adminData.courses.map(function (c) { return `<option value="${c.course_id}">${esc(c.title)}</option>`; }).join("")}</select>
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
      showLoader("Đang kích hoạt...");
      const res = await apiCall("admin.grantEnrollment", {
        user_id: document.getElementById("gc-u").value, course_id: document.getElementById("gc-c").value,
        expires_at: document.getElementById("gc-e").value, order_note: document.getElementById("gc-n").value
      });
      hideLoader();
      if (!res.ok) return showToast(res.message, "error");
      this.closeModal(); await this.loadAdminDashboard(); showToast("Đã kích hoạt khóa học!");
    },
    openBatchModal() {
      this.openModal(`
        <h3 style="margin:0 0 6px; font-weight:800;">⚡ Tạo Lô Tài Khoản Bán Khóa Học</h3>
        <div class="brand-sub">Sinh hàng loạt tài khoản kèm mật khẩu gắn sẵn vào khóa học và tải ngay file Excel.</div>
        <label class="fl">Chọn Khóa học</label>
        <select id="bm-c">${this.adminData.courses.map(function (c) { return `<option value="${c.course_id}">${esc(c.title)}</option>`; }).join("")}</select>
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
      showLoader("Đang tạo lô tài khoản...");
      const res = await apiCall("admin.batchCreateEnroll", {
        course_id: document.getElementById("bm-c").value, prefix: document.getElementById("bm-p").value.trim(),
        quantity: Number(document.getElementById("bm-q").value) || 5, days: Number(document.getElementById("bm-d").value) || 180
      });
      hideLoader();
      if (!res.ok) return showToast(res.message, "error");
      this.closeModal(); await this.loadAdminDashboard();
      if (typeof XLSX !== "undefined" && res.data.accounts) {
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(res.data.accounts), "Lo_TaiKhoan");
        XLSX.writeFile(wb, res.data.batch_code + "_MatKhau.xlsx");
      }
      showToast("Đã tạo lô " + res.data.accounts.length + " tài khoản & tải file Excel!");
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
      showToast("Đã lưu cấu hình!");
    },
    async addCategoryPrompt() {
      const code = prompt("Nhập mã ngắn môn học (VD: TIN, KHTN):");
      if (!code || !code.trim()) return;
      const name = prompt("Nhập tên hiển thị (VD: Tin học tiểu học):");
      if (!name || !name.trim()) return;
      showLoader("Đang thêm danh mục...");
      await apiCall("admin.saveCategory", { category_type: "SUBJECT", code: code.trim(), name: name.trim() });
      hideLoader();
      await this.loadAdminDashboard(); showToast("Đã thêm danh mục!");
    },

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
