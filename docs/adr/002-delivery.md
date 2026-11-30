# 002 — Cloud Run cho ứng dụng và Cloudflare Pages cho web

React dùng Vite và phục vụ bản build trên Cloudflare Pages. NestJS chạy container trên Cloud Run, lưu dữ liệu trong Cloud SQL. GitHub Actions phối hợp cả hai để học một quy trình phát hành có thể truy dấu. Backend promote theo digest. Bản web có URL môi trường lúc build nên ghi riêng checksum theo môi trường. Migration mở rộng đi trước và giữ tương thích với bản đang phục vụ. Tách migration phá vỡ tương thích sang lần phát hành sau khi đã hết thời hạn rollback.
