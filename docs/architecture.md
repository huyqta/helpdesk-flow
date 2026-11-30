# Kiến trúc và đường đi của dữ liệu

```mermaid
flowchart TD
    app["Trình duyệt"]
    pages["Cloudflare Pages · React"]
    entry["Điểm vào HTTPS của API"]
    run["Cloud Run · NestJS"]
    db["Cloud SQL · PostgreSQL"]
    app -->|"Tải ứng dụng"| pages
    app -->|"Gửi yêu cầu kèm cookie"| entry
    entry --> run
    run -->|"Giao dịch"| db
```

Frontend phục vụ tệp tĩnh. Backend xử lý phiên, quyền, nghiệp vụ và ghi dữ liệu. Hợp đồng gồm mã lỗi, payload và giới hạn tài nguyên. Cấu hình local dùng Vite proxy để trình duyệt làm việc cùng một origin. Staging và production dùng hai subdomain thuộc cùng tên miền gốc, cookie host-only trên API, Secure và HttpOnly qua HTTPS, SameSite=Lax. CORS chỉ cho phép đúng origin web với credentials. Bài xác thực bổ sung kiểm tra Origin chính xác cho mọi thao tác ghi từ trình duyệt.

Chọn điểm vào API theo vùng và chi phí ở HD-022. Với cấu hình có load balancer, dùng external Application Load Balancer cùng serverless NEG, chứng chỉ được quản lý và đặt Cloud Run ingress internal-and-cloud-load-balancing. Đưa hostname API về điểm vào đã cấu hình. Kiểm tra cách xác thực chứng chỉ trước khi bật proxy Cloudflare cho hostname API. Chỉ dùng Cloud Run domain mapping trực tiếp khi vùng hỗ trợ và giới hạn của tính năng phù hợp cho demo. Chi phí load balancer được tính riêng. Có thể chạy Cloud Run với hostname mặc định cho bài smoke máy chủ, còn milestone kiểm tra phiên trình duyệt cần hai subdomain hoặc thiết kế lại thành một origin.

Terraform sở hữu nền hạ tầng. Quy trình phát hành sở hữu image, revision và traffic của service, cùng cấu hình image của migration job. Chọn ranh giới ownership rõ trong Terraform hoặc khai báo ignore_changes đúng trường để lần apply sau không hoàn tác phát hành. Giá trị secret đi thẳng vào Secret Manager. Ghi hạn mức `max instances × pool size`, cộng kết nối của job và dự phòng trước khi tải thử. Tài khoản runtime, tài khoản deploy và người quản lý hạ tầng có vai trò riêng.

## Tài liệu chính thức để tra khi thao tác

- [NestJS 11](https://docs.nestjs.com/v11/first-steps)
- [Thinking in React](https://react.dev/learn/thinking-in-react)
- [Cloud Run và Cloud SQL PostgreSQL](https://docs.cloud.google.com/sql/docs/postgres/connect-run)
- [Cloud Run custom domains](https://docs.cloud.google.com/run/docs/mapping-custom-domains)
- [GitHub Actions xác thực tới Google Cloud](https://github.com/google-github-actions/auth)
- [Cloudflare Pages Direct Upload với CI](https://developers.cloudflare.com/pages/how-to/use-direct-upload-with-continuous-integration/)
