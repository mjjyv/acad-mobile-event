### 1. Tổng quan luồng giao diện
Bộ giao diện thuộc phân hệ **Xác thực & Quản lý tài khoản (Authentication Flow)** của ứng dụng **EventHub**, bao gồm 4 màn hình chức năng chính (Đăng nhập, Đăng ký, Xác thực OTP, Đặt lại mật khẩu) cùng bộ tài nguyên nhận diện thương hiệu đi kèm[cite: 7, 8, 9, 10, 11, 12, 13].

---

### 2. Chi tiết màn hình & Chức năng

* **Màn hình Đăng nhập (Sign in):**
  * **Định danh thương hiệu:** Đặt logo dọc **EventHub** ở trung tâm phía trên tạo điểm neo thị giác.
  * **Biểu mẫu đăng nhập:** Gồm 2 ô nhập liệu cho Email (`abc@email.com`) và Mật khẩu (`Your password`) tích hợp biểu tượng ẩn/hiện mật khẩu ở cạnh phải.
  * **Tiện ích tài khoản:** Thanh gạt bật/tắt **Remember Me** (Ghi nhớ đăng nhập) bên trái và liên kết **Forgot Password?** (Quên mật khẩu) bên phải.
  * **Hành động & Đăng nhập nhanh (SSO):** Nút hành động chính **SIGN IN**, ngăn cách bởi chữ **OR** với 2 tùy chọn đăng nhập qua mạng xã hội (**Login with Google**, **Login with Facebook**), cùng liên kết chuyển sang trang đăng ký (**Sign up**) ở đáy màn hình[cite: 8].
* **Màn hình Đăng ký (Sign up):**
  * **Điều hướng & Biểu mẫu:** Tích hợp nút quay lại (`←`) ở góc trên bên trái; mở rộng biểu mẫu lên 4 trường nhập liệu gồm Họ tên (`Full name`), Email (`abc@email.com`), Mật khẩu (`Your password`) và Xác nhận mật khẩu (`Confirm password`).
  * **Chuyển đổi & Đăng ký nhanh:** Nút hành động chính **SIGN UP**, giữ nguyên cụm nút đăng nhập nhanh qua **Google / Facebook** và liên kết quay lại trang đăng nhập (**Signin**) ở cuối màn hình[cite: 12].
* **Màn hình Xác thực mã OTP (Verification):**
  * **Thông báo & Nhập mã:** Hiển thị số điện thoại nhận mã (`+1 2620 0323 7631`) cùng 4 ô vuông nhập mã xác thực tách biệt (ô đang nhập hiển thị viền xanh dương nổi bật).
  * **Điều hướng & Đếm ngược:** Nút xác nhận **CONTINUE**, bên dưới là bộ đếm thời gian gửi lại mã (`Re-send code in 0:20`) và bàn phím số (Numeric Keypad) tích hợp sẵn ở nửa dưới màn hình[cite: 13].
* **Màn hình Đặt lại mật khẩu (Reset Password):**
  * **Yêu cầu khôi phục:** Gồm nút quay lại (`←`), tiêu đề (*Resset Password* – đang dư một chữ "s" trong bản thiết kế), đoạn mô tả hướng dẫn ngắn và 1 trường nhập địa chỉ email khôi phục.
  * **Xác nhận & Nhập liệu:** Nút gửi yêu cầu **SEND** đi kèm bàn phím chữ QWERTY hệ thống hiển thị sẵn bên dưới[cite: 7].
* **Bộ tài nguyên Logo & Nút SSO (Assets):**
  * Bao gồm cụm logo thương hiệu EventHub phiên bản dọc (biểu tượng chữ "e" đặt trên tên ứng dụng) và các biểu tượng chuẩn của Google, Facebook phục vụ nút đăng nhập bên thứ ba[cite: 9, 10, 11].

---

### 3. Hệ thống thiết kế & Phong cách (UI/UX Style)

* **Bảng màu (Color Palette):**
  * **Màu chủ đạo (Primary):** Xanh dương tím (`#5669FF`) sử dụng đồng nhất cho các nút CTA chính, trạng thái bật của công tắc *Remember Me*, viền ô OTP đang kích hoạt và các liên kết điều hướng.
  * **Màu thương hiệu (Brand & Typography):** Xanh ngọc sáng (`#00F8FF`) làm điểm nhấn trên biểu tượng chữ "e", kết hợp màu đen than chì đậm (`#120D26`) cho tiêu đề và chữ logo *EventHub* nhằm tăng độ tương phản.
  * **Màu nền & Viền (Surface & Border):** Nền trắng sáng (`#FFFFFF`) với hiệu ứng ánh sáng chuyển sắc cực nhẹ ở các góc; viền ô nhập liệu sử dụng xám nhạt (`#E4DFDF`) và chữ gợi ý (placeholder) màu xám trung tính (`#747688`).
* **Kiểu chữ (Typography):** Sử dụng phông chữ **Sans-serif hiện đại, nét bo tròn thân thiện** (tương tự *Airbnb Cereal App* hoặc *Plus Jakarta Sans*). Tiêu đề màn hình dùng cỡ chữ lớn (Bold/Medium), chữ trên nút CTA chính viết in hoa toàn bộ (`SIGN IN`, `SIGN UP`, `CONTINUE`, `SEND`) với khoảng cách chữ thoáng.
* **Thành phần giao diện & Bố cục (Components & Layout):**
  * **Ô nhập liệu (Input Fields):** Thiết kế dạng bo góc lớn (`12px`), chiều cao thoáng (~`56px`), luôn đi kèm icon nét mảnh (Line icons) bên trái để nhận diện nhanh loại dữ liệu (người dùng, thư, ổ khóa).
  * **Nút bấm chính (Primary CTA Button):** Dạng khối bo góc (`15px`), có đổ bóng mềm màu xanh nhạt phía dưới tạo cảm giác nổi khối; đặc trưng với biểu tượng mũi tên trắng đặt trong vòng tròn xanh đậm hơn ở sát mép phải nút.
  * **Nút mạng xã hội (Social Buttons):** Nền trắng, không viền, sử dụng đổ bóng nhẹ (Soft Elevation) giúp tách biệt khỏi nền trang một cách tinh tế[cite: 7, 8, 9, 10, 11, 12, 13].