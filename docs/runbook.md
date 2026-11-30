# Vận hành và phát hành

## Phát hành

1. Xác nhận đúng project, môi trường, commit, image digest và cơ sở dữ liệu. So chi phí ước tính Cloud SQL, Cloud Run, Artifact Registry và điểm vào HTTPS theo vùng. Budget Alert báo ngưỡng và có thể đến muộn. Ngừng tiến hành apply nếu vượt trần đã chọn.
2. Chạy migration mở rộng bằng Cloud Run Job. Job lỗi thì giữ ứng dụng đang phục vụ và kiểm tra log đã khử bí mật. Chạy lại sau khi xác định migration có thể chạy lại.
3. Kiểm tra backend qua health, readiness và smoke có tài khoản giả. Cập nhật frontend. Kiểm tra login, tạo phiếu, xem chi tiết và quyền chéo tài khoản. Ghi commit, digest, revision, Pages deployment, giờ và người thực hiện.
4. Giữ tối thiểu một bản phát hành đã kiểm tra trước đó trong suốt cửa sổ rollback. Dùng lưu giữ image phù hợp để giữ được digest cần khôi phục.

## Ứng phó lỗi và khôi phục

Tìm mẫu lỗi theo request ID và revision trong Cloud Logging. So thời điểm bắt đầu lỗi với lịch sử phát hành. Nếu schema còn tương thích, chuyển traffic Cloud Run về revision trước và rollback Cloudflare Pages về bản production tốt. Chạy lại smoke cả hai vai trò. Migration gây mất dữ liệu cần quyết định phục hồi riêng. Diễn tập backup vào một đích thử và đối chiếu số phiếu, lịch sử, điểm khôi phục và thời gian. Dùng sự cố giả trên staging để tập trước.

## Kết thúc lab

Kiểm tra đúng project và môi trường. Lưu evidence và bản dump dữ liệu giả cần giữ. Xem Terraform destroy plan, xác nhận danh sách thuộc lab rồi mới thực hiện. Kiểm tra Cloud SQL, Cloud Run và jobs, load balancer, địa chỉ IP, ảnh container, secret và những cấu hình Cloudflare tạo ngoài Terraform. Gỡ token chỉ dùng cho lab, dọn DNS học. Nếu giữ demo, lưu lịch rà chi phí và người chịu trách nhiệm.
