/**
 * CẤU HÌNH KẾT NỐI BACKEND GOOGLE APPS SCRIPT
 * - Để trống API_URL ("") -> Web tự chạy ở CHẾ ĐỘ DEMO CỤC BỘ (có sẵn đầy đủ dữ liệu mẫu 3 quyền & 9 dạng câu hỏi để test ngay).
 * - Dán đường dẫn Web App URL của Google Apps Script (dạng "https://script.google.com/macros/s/.../exec")
 *   -> Web tự động kết nối thật tới Google Sheets & Google Drive của bạn!
 */
window.APP_CONFIG = {
  API_URL: "https://script.google.com/macros/s/AKfycbxGwB47QeD9oGdv_GY44gx_tLEMg8y7c-WURKNaY5yJLcvpe-ufA6g0q3Pr93NShNUPWg/exec",
  DEFAULT_SITE_NAME: "Học Vui Tiểu Học Online",
  MAX_SUBMIT_JITTER_MS: 5000,   // Rải tải ngẫu nhiên 0-5 giây khi hết giờ thi đồng loạt
  MAX_RETRY_SUBMIT: 4           // Tự động thử nộp lại tối đa 4 lần nếu server bận
};
