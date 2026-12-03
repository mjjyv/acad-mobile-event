### 1. Tổng quan phân hệ
Bộ giao diện thuộc nhóm **Hồ sơ cá nhân & Nhà tổ chức sự kiện (User & Organizer Profile)** của ứng dụng **EventHub**, bao gồm trang hồ sơ cá nhân của người dùng hiện tại và 3 trạng thái chuyển tab trên trang hồ sơ nhà tổ chức sự kiện[cite: 23, 24, 25, 26].

---

### 2. Chi tiết màn hình & Chức năng

* **Hồ sơ cá nhân (My Profile):**
  * **Thông tin định danh & Thống kê:** Hiển thị nút quay lại (`←`), tiêu đề *Profile*, ảnh đại diện tròn đặt chính giữa, tên người dùng (*Ashfak Sayem*) cùng chỉ số tương tác xã hội gồm **350 Following** và **346 Followers** ngăn cách bởi một đường kẻ dọc mảnh.
  * **Chỉnh sửa hồ sơ:** Nút viền xanh **Edit Profile** kèm biểu tượng chỉnh sửa đặt nổi bật ngay dưới phần thống kê.
  * **Giới thiệu & Sở thích (About Me & Interest):** Đoạn văn bản giới thiệu bản thân có tính năng mở rộng (*Read More ⌄*); bên dưới là mục **Interest** đi kèm nút viên thuốc **CHANGE** để cập nhật sở thích và danh sách các thẻ sở thích nhiều màu sắc (*Games Online, Concert, Music, Art, Movie, Others*)[cite: 23].
* **Hồ sơ Nhà tổ chức – Tab Giới thiệu (Organizer Profile - About):**
  * **Đầu trang & Tương tác xã hội:** Bổ sung thêm nút tùy chọn mở rộng (`⋮`) ở góc phải trên; thay thế nút chỉnh sửa bằng cụm hai nút chia đôi chiều ngang gồm **Follow** (nền xanh đặc) và **Massages** (nền trắng viền xanh – có lỗi chính tả nhẹ từ *Messages*).
  * **Điều hướng Tab & Nội dung:** Thanh chuyển tab dạng gạch chân với 3 mục **ABOUT** (đang chọn), **EVENT** và **REVIEWS**; phần nội dung hiển thị đoạn mô tả tiểu sử của nhà tổ chức (*David Silbia*) kèm liên kết *Read More*[cite: 24].
* **Hồ sơ Nhà tổ chức – Tab Sự kiện (Organizer Profile - Event):**
  * **Danh sách sự kiện tổ chức:** Chuyển trạng thái gạch chân sang tab **EVENT**, hiển thị danh sách dọc các thẻ sự kiện do nhà tổ chức này phụ trách (mỗi thẻ gồm ảnh minh họa vuông bo góc bên trái, thời gian in hoa màu xanh dương và tiêu đề sự kiện 2 dòng bên phải)[cite: 25].
* **Hồ sơ Nhà tổ chức – Tab Đánh giá (Organizer Profile - Review):**
  * **Danh sách phản hồi người dùng:** Chuyển trạng thái gạch chân sang tab **REVIEWS**, hiển thị danh sách bình luận đánh giá gồm ảnh đại diện tròn nhỏ bên trái, tên người đánh giá (*Rocks Velkeinjen, Angelina Zolly, Zenifero Bolex*), ngày đăng ở góc phải (*10 Feb*), xếp hạng sao vàng (4 sao) và nội dung nhận xét chi tiết bên dưới[cite: 26].

---

### 3. Hệ thống thiết kế & Phong cách (UI/UX Style)

* **Bảng màu (Color Palette):**
  * **Màu chủ đạo (Primary):** Xanh dương tím (`#5669FF`) dùng cho nút *Follow*, viền nút *Edit Profile / Massages*, đường gạch chân chỉ báo tab đang chọn, nhãn thời gian sự kiện và liên kết *Read More*.
  * **Màu thẻ sở thích (Tag Colors):** Sử dụng dải màu rực rỡ đồng bộ với hệ màu danh mục toàn ứng dụng gồm Xanh dương tím (`#5669FF` – Games Online), Đỏ cam (`#F0635A` – Concert), Cam vàng (`#F59762` – Music), Tím nhạt (`#8C62F5` – Art), Xanh lá bạc hà (`#29D697` – Movie) và Xanh ngọc (`#46CDFB` – Others).
  * **Màu nhấn & Nền:** Vàng cam (`#FFCD3C`) cho biểu tượng sao đánh giá; nền trắng tinh khiết (`#FFFFFF`) kết hợp tiêu đề đen than chì đậm (`#120D26`) và văn bản phụ xám trung tính (`#747688`).
* **Kiểu chữ (Typography):** Phông chữ **Sans-serif hiện đại, nét bo tròn mềm mại** (tương tự *Airbnb Cereal App* hoặc *Plus Jakarta Sans*). Phân cấp rõ ràng giữa tên hồ sơ cỡ lớn ở trung tâm, nhãn tab in hoa (Uppercase) thoáng chữ và đoạn văn bản giới thiệu/đánh giá dễ đọc với giãn dòng rộng.
* **Bố cục & Thành phần (Layout & Components):**
  * **Căn chỉnh trung tâm (Center-aligned Header):** Toàn bộ phần đầu hồ sơ (Avatar, Tên, Thống kê, Nút hành động chính) được căn giữa đối xứng tạo sự cân bằng thị giác.
  * **Hệ thống nút & Thẻ (Buttons & Cards):** Nút *Edit Profile* và *Massages* dùng kiểu viền mảnh (`1.5px`) bo góc `12px`; các thẻ sở thích dạng viên thuốc (`pill-shape`) đổ màu đặc; các thẻ sự kiện giữ nguyên cấu trúc bo góc `16px` với đổ bóng cực nhẹ trên nền trắng[cite: 23, 24, 25, 26].