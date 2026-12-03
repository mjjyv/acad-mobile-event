### 1. Tổng quan phân hệ
Bộ giao diện thuộc nhóm **Tìm kiếm, Lọc & Quản lý danh sách sự kiện (Search, Filtering & Events Listing)** của ứng dụng **EventHub**, tập trung vào trải nghiệm tra cứu sự kiện, tinh chỉnh bộ lọc nâng cao và hiển thị trạng thái dữ liệu trống[cite: 19, 20, 21, 22].

---

### 2. Chi tiết màn hình & Chức năng

* **Màn hình Trạng thái trống (Empty Events):**
  * **Thanh điều hướng & Chuyển tab:** Gồm nút quay lại (`←`), tiêu đề *Events*, menu tùy chọn (`⋮`) và thanh chuyển đổi dạng viên thuốc (Segmented Control) giữa hai trạng thái **UPCOMING** (đang chọn) và **PAST EVENTS**.
  * **Thông báo trạng thái trống (Empty State):** Biểu tượng minh họa cuốn lịch kết hợp đồng hồ đặt trên nền tròn nhạt ở trung tâm, đi kèm tiêu đề *"No Upcoming Event"* và dòng mô tả ngắn.
  * **Điều hướng hành động:** Nút **EXPLORE EVENTS** cố định ở đáy màn hình giúp điều hướng người dùng quay lại khám phá các sự kiện mới[cite: 19].
* **Bảng bộ lọc nâng cao (Filter – Bottom Sheet):**
  * **Cấu trúc hiển thị:** Dạng ngăn kéo trượt từ dưới lên (Bottom Sheet) với lớp phủ làm tối màn hình nền và thanh nắm kéo (Drag Handle) ở cạnh trên.
  * **Lọc theo danh mục:** Danh sách cuộn ngang các nút tròn biểu tượng (*Sports, Music, Art, Food*) hỗ trợ chọn nhiều mục cùng lúc (trạng thái chọn chuyển sang nền xanh dương với đổ bóng nhẹ).
  * **Lọc thời gian & Địa điểm:** Các nút chọn nhanh thời gian (*Today, Tomorrow, This week*), tùy chọn mở rộng lịch (*Choose from calender*) và thẻ chọn khu vực địa lý (*New Yourk, USA*).
  * **Thanh trượt khoảng giá (Price Range Slider):** Hiển thị mức giá đã chọn (`$20-$120`), tích hợp biểu đồ cột phân bổ mật độ giá phía trên thanh trượt hai đầu kéo.
  * **Nút thao tác đáy:** Cặp nút **RESET** (đặt lại mặc định) và **APPLY** (áp dụng bộ lọc) chia đôi chiều ngang ở cạnh dưới[cite: 20].
* **Màn hình Tìm kiếm (Search – White Bar):**
  * **Thanh tìm kiếm tối giản:** Tích hợp biểu tượng kính lúp xanh dương, con trỏ nhập liệu trực tiếp trên nền trắng và nút viên thuốc **Filters** ở cạnh phải để mở nhanh bảng lọc.
  * **Danh sách kết quả rút gọn:** Các thẻ sự kiện xếp dọc theo bố cục ngang gồm ảnh minh họa vuông bo góc bên trái, thông tin ngày giờ in hoa màu xanh dương và tiêu đề sự kiện 2 dòng bên phải[cite: 21].
* **Màn hình Danh sách toàn bộ sự kiện (See All Events):**
  * **Thanh công cụ trên:** Gồm nút quay lại, tiêu đề *Events*, nút tìm kiếm nhanh và menu mở rộng (`⋮`) ở góc phải.
  * **Thẻ sự kiện chi tiết:** Nâng cấp từ thẻ tìm kiếm bằng việc bổ sung thêm hàng thông tin địa điểm cụ thể (kèm biểu tượng ghim vị trí màu xám) bên dưới tiêu đề sự kiện[cite: 22].

---

### 3. Hệ thống thiết kế & Phong cách (UI/UX Style)

* **Bảng màu (Color Palette):**
  * **Màu chủ đạo (Primary):** Xanh dương tím (`#5669FF`) dùng cho các nút CTA chính, danh mục/thời gian đang được chọn, thanh khoảng giá và nhãn thời gian trên thẻ sự kiện.
  * **Màu nền & Bề mặt (Surface):** Nền trắng tinh khiết (`#FFFFFF`), kết hợp nền xám nhạt (`#F4F4F6`) cho thanh chuyển tab *Upcoming/Past* và lớp phủ tối bán trong suốt khi mở *Filter*.
  * **Màu văn bản & Viền:** Đen than chì đậm (`#120D26`) cho tiêu đề; xám trung tính (`#747688`) cho địa điểm và nhãn chưa chọn; viền xám mảnh (`#E4DFDF`) cho các nút lọc phụ.
* **Kiểu chữ (Typography):** Sử dụng phông chữ **Sans-serif hiện đại, nét bo tròn mềm mại** (tương tự *Airbnb Cereal App* hoặc *Plus Jakarta Sans*). Phân cấp thông tin rõ nét thông qua màu sắc (thời gian màu xanh dương cỡ nhỏ, tiêu đề màu đen đậm cỡ trung bình và địa điểm màu xám nhạt).
* **Bố cục & Thành phần (Layout & Components):**
  * **Thẻ danh sách ngang (Horizontal List Cards):** Bo góc lớn (`16px`), đổ bóng cực nhẹ (Subtle Elevation) trên nền trắng giúp tách bạch từng sự kiện mà không cần dùng đường kẻ phân chia.
  * **Tương tác trực quan (Interactive Controls):** Các nút chọn lọc (*Sports, Art, Tomorrow*) sử dụng đổ bóng xanh nhạt khi kích hoạt để tạo hiệu ứng nổi khối; thanh trượt giá kết hợp biểu đồ tần suất giúp người dùng dễ ước lượng ngân sách.
  * **Minh họa (Illustration):** Sử dụng hình minh họa vector phẳng (Flat Vector) nhiều màu sắc tươi sáng cho từng ảnh đại diện sự kiện và biểu tượng trạng thái trống[cite: 19, 20, 21, 22].