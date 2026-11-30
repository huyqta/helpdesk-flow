# 001 — NestJS modular monolith

Backend gồm Auth, Tickets và Database trong cùng tiến trình. Ưu tiên dạy ranh giới controller, service, repository và transaction trước khi thêm giao tiếp mạng. So với microservices, một tiến trình và một database đơn giản hóa phát hành và xử lý cập nhật nhất quán. Giữ mọi truy vấn phiếu qua repository, còn quy tắc trạng thái ở lớp nghiệp vụ. Xem lại khi các nhóm có lịch phát hành hoặc nhu cầu mở rộng độc lập.
