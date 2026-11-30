# Yêu cầu sản phẩm

Dành cho một nhóm dịch vụ nhỏ. Tài khoản tạo bằng seed cục bộ hoặc do người vận hành tạo trong môi trường demo. Sử dụng hai loại vai trò.

| Luồng | Người yêu cầu | Nhân viên |
| --- | --- | --- |
| Đăng nhập, đăng xuất | Có | Có |
| Tạo phiếu | Có | Ngoài phạm vi |
| Xem danh sách, chi tiết, lịch sử | Phiếu mình tạo | Các phiếu |
| Nhận phiếu cho mình | Không | Chỉ phiếu chưa có người nhận |
| Đổi trạng thái | Không | Phiếu được giao cho mình |

Phiếu có tiêu đề 3–120 ký tự, mô tả tối đa 2.000 ký tự và tác giả lấy từ phiên. `OPEN → IN_PROGRESS → RESOLVED` là hai bước hợp lệ. Phiếu không được xử lý nếu chưa phân công. Cập nhật cạnh tranh phải dùng cùng một cơ chế version khi nhận phiếu hoặc chuyển trạng thái. Ghi tác giả, thời gian và hành động vào lịch sử trong cùng transaction. Không lưu cookie, token hoặc nội dung phiếu vào log.

Danh sách sắp xếp `created_at DESC, id DESC` để có thứ tự xác định trong từng kết quả, giới hạn 50 mục mỗi trang. Dùng phân trang offset ở bản đầu và ghi nhận dữ liệu mới có thể dịch chuyển ranh giới trang. Kiểm tra quyền phía máy chủ trên từng endpoint, kể cả endpoint lịch sử.

## Demo tốt nghiệp

1. A đăng nhập, tạo phiếu và tải lại thấy dữ liệu.
2. B mở liên kết của A, kết quả từ chối truy cập.
3. Nhân viên nhận phiếu, chuyển hai trạng thái hợp lệ. A nhìn thấy lịch sử.
4. Hai thao tác cạnh tranh với cùng version chỉ ghi một thay đổi.
5. Từ một commit xác định, xem được bản chạy staging và kết quả phát hành production.
6. Diễn tập rollback backend và web, đối chiếu dữ liệu sau phục hồi.
