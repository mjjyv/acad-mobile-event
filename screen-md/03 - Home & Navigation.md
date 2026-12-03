### 1. Tổng quan phân hệ
Bộ giao diện thuộc nhóm **Khám phá, Điều hướng & Chi tiết sự kiện (Core Discovery & Navigation)** của ứng dụng **EventHub**, bao gồm màn hình chính, xem bản đồ, chi tiết sự kiện và thanh menu điều hướng bên (Navigation Drawer)[cite: 14, 15, 16, 17, 18].

---

### 2. Chi tiết màn hình & Chức năng

* **Màn hình Trang chủ (Home):**
  * **Header & Tìm kiếm:** Phần đầu trang màu xanh dương bo góc dưới tích hợp nút mở menu bên, bộ chọn vị trí hiện tại (*Current Location: New Yourk, USA*), nút chuông thông báo (có chấm báo tin mới), thanh tìm kiếm (*Search...*) và nút bộ lọc (*Filters*).
  * **Thẻ danh mục nhanh:** Hàng thẻ dạng viên thuốc nhiều màu sắc (*Sports, Music, Food*) nằm đè lên ranh giới giữa header và phần nội dung.
  * **Danh sách & Banner khuyến mãi:** Mục sự kiện sắp tới (*Upcoming Events*) hiển thị dạng thẻ cuộn ngang với nhãn ngày tháng, nút lưu (*Bookmark*), ảnh đại diện người tham gia (*+20 Going*) và địa điểm; phía dưới là banner mời bạn bè (*Invite your friends – Get $20 for ticket*) kèm nút **INVITE** nổi bật và mục sự kiện gần bạn (*Nearby You*).
  * **Thanh điều hướng đáy (Bottom Navigation Bar):** Gồm 4 tab (*Explore, Events, Map, Prfile*) và một nút hành động nổi màu xanh dương có dấu `+` ở chính giữa để tạo sự kiện mới[cite: 15].
* **Màn hình Chi tiết sự kiện (Event Details):**
  * **Ảnh bìa & Tương tác xã hội:** Ảnh cover sự kiện toàn chiều rộng phía trên kèm nút quay lại (`←`) và nút lưu sự kiện bán trong suốt; bên dưới là thẻ nổi dạng viên thuốc hiển thị avatar người tham gia (*+20 Going*) và nút **Invite**.
  * **Thông tin cốt lõi:** Tiêu đề sự kiện cỡ lớn (*International Band Music Concert*), các khối thông tin thời gian (*14 December, 2021*), địa điểm (*Gala Convention Center*), thông tin nhà tổ chức (*Ashfak Sayem - Organizer*) kèm nút **Follow**, và phần mô tả sự kiện (*About Event*).
  * **Nút hành động cố định (Sticky CTA):** Nút **BUY TICKET $120** neo cố định ở đáy màn hình với hiệu ứng làm mờ nhẹ phần nội dung phía sau[cite: 14].
* **Màn hình Bản đồ sự kiện (Map View):**
  * **Tìm kiếm & Bộ lọc trên bản đồ:** Thanh tìm kiếm đi kèm nút quay lại và nút định vị GPS tách rời ở góc phải; bên dưới là hàng thẻ lọc danh mục nền trắng (*Sports, Music, Food*).
  * **Ghim sự kiện & Thẻ xem trước:** Nền bản đồ đường phố tối giản hiển thị các ghim vuông bo góc phân màu theo từng loại hình sự kiện, nút mở bộ lọc nhanh ở góc phải dưới và thẻ xem trước thông tin sự kiện (thời gian, tên, địa điểm, nút lưu) dạng trượt ngang ở cạnh đáy[cite: 16].
* **Thanh Menu bên (Navigation Drawer - Menu White):**
  * **Hiệu ứng chuyển cảnh:** Giao diện nền trắng mở trượt từ cạnh trái, đẩy màn hình chính thu nhỏ và bo góc sang bên phải tạo chiều sâu không gian.
  * **Danh mục quản lý:** Hiển thị ảnh đại diện và tên người dùng (*Ashfak Sayem*), danh sách 8 mục chức năng gồm *My Profile, Massage* (kèm huy hiệu số `3` màu cam), *Calender, Bookmark, Contact Us, Settings, Helps & FAQs, Sign Out*, cùng nút nâng cấp tài khoản **Upgrade Pro** ở góc dưới bên trái[cite: 17, 18].

---

### 3. Hệ thống thiết kế & Phong cách (UI/UX Style)

* **Bảng màu (Color Palette):**
  * **Màu chủ đạo & Nhấn:** Xanh dương tím (`#5669FF`) làm màu nền header, nút CTA chính và trạng thái chọn trên thanh điều hướng; xanh ngọc sáng (`#00F8FF`) dùng cho nút *INVITE* và nút *Upgrade Pro* để tạo sự tươi mới.
  * **Hệ màu phân loại (Semantic Category Colors):** Đỏ cam san hô (`#F0635A` – Thể thao), Cam vàng (`#F59762` – Âm nhạc), Xanh lá bạc hà (`#29D697` – Ẩm thực) và Xanh dương nhạt (`#46CDFB` – Nghệ thuật), được áp dụng đồng bộ từ thẻ danh mục đến các ghim trên bản đồ.
  * **Màu nền & Văn bản:** Nền trắng (`#FFFFFF`) kết hợp xám nhạt cho nền bản đồ; tiêu đề màu đen than chì đậm (`#120D26`) và văn bản phụ màu xám trung tính (`#747688`).
* **Kiểu chữ (Typography):** Sử dụng phông chữ **Sans-serif hiện đại, nét bo tròn mềm mại** (tương tự *Airbnb Cereal App* hoặc *Plus Jakarta Sans*). Độ tương phản kích thước rõ rệt giữa tiêu đề màn hình lớn, tiêu đề thẻ sự kiện và các nhãn thông tin phụ.
* **Thành phần & Hiệu ứng thị giác (Components & Visual Effects):**
  * **Bo góc & Đổ bóng (Radius & Shadows):** Áp dụng bo góc lớn (`12px–20px` và dạng viên thuốc `pill-shape`) cho toàn bộ thẻ sự kiện, thanh tìm kiếm và nút bấm; sử dụng đổ bóng mềm (Soft Drop Shadow) cho thẻ nổi *+20 Going*, nút tạo sự kiện `+` và thẻ xem trước trên bản đồ.
  * **Hiệu ứng kính mờ (Glassmorphism nhẹ):** Nút lưu sự kiện trên ảnh bìa màn hình *Event Details* dùng nền trắng mờ bán trong suốt giúp giữ độ rõ nét trên nền ảnh tối.
  * **Biểu tượng & Minh họa:** Kết hợp icon nét mảnh (Line icons) trong menu điều hướng, icon đặc (Solid icons) trong các huy hiệu danh mục và hình minh họa vector phẳng (Flat Illustration) tông pastel cho các thẻ sự kiện và banner quảng bá[cite: 14, 15, 16, 17, 18].