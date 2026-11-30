# 003 — Phiên đăng nhập lưu phía máy chủ

Dùng token mờ ngẫu nhiên và lưu hash trong PostgreSQL. Logout thu hồi phiên bằng thao tác ghi tập trung, cả khi có nhiều instance Cloud Run. Chi phí là thêm một lần đọc phiên và cần dọn phiên hết hạn. Guard kiểm tra danh tính và truy vấn nghiệp vụ lọc theo quyền sở hữu. Cùng tên miền gốc giúp trình duyệt dùng cookie ở hai subdomain. Mở rộng ra khách bên ngoài cần đánh giá lại quy trình cấp tài khoản, chính sách mật khẩu, chống lạm dụng, quyền riêng tư và có thể thay phần mật khẩu tự quản bằng nhà cung cấp danh tính.
