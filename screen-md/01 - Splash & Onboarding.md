### 1. Tổng quan ứng dụng

Bộ giao diện thuộc ứng dụng di động quản lý và khám phá sự kiện **EventHub**, tập trung vào luồng khởi chạy (Splash Screen) và giới thiệu tính năng ban đầu (Onboarding flow) cho người dùng mới.

### 2. Chi tiết màn hình & Chức năng

- **Màn hình chờ (Splash Screen):** Hiển thị nhận diện thương hiệu tối giản với logo chữ **EventHub** nằm chính giữa trên nền trắng tinh tế, kết hợp hiệu ứng chuyển sắc nhẹ ở góc dưới.
- **Onboarding 1 – Khám phá sự kiện (Explore Events):**
    - **Minh họa giao diện chính (Home):** Tích hợp thanh chọn vị trí hiện tại (*Current* *Location*), thanh tìm kiếm kèm bộ lọc (*Filters*), nút thông báo và menu điều hướng.
    - **Phân loại & Danh sách:** Các thẻ danh mục nhanh dạng viên thuốc (*Sports,* *Music,* *Food*), danh sách sự kiện sắp diễn ra (*Upcoming* *Events*) dạng thẻ ngang hiển thị ngày tháng, hình ảnh minh họa, số người tham gia (*+20* *Going*), địa điểm và nút lưu sự kiện (*Bookmark*), cùng mục sự kiện gần bạn (*Nearby* *You*).
    - **Điều hướng Onboarding:** Thẻ đáy màu xanh dương bo góc trên chứa tiêu đề *"Explore* *Upcoming* *and* *Nearby* *Events"*, mô tả ngắn, thanh chỉ báo trang (3 dấu chấm) và hai nút điều hướng **Skip** (Bỏ qua) / **Next** (Tiếp theo).

- **Onboarding 2 – Lịch sự kiện (Events Calendar):**
    - **Minh họa giao diện lịch:** Hiển thị lịch tháng (*March* *2021*) với các dấu chấm tròn màu sắc nổi bật đánh dấu những ngày có sự kiện.
    - **Danh sách lịch trình theo ngày:** Phía dưới lịch liệt kê chi tiết các sự kiện trong ngày được chọn kèm khung giờ cụ thể (ví dụ: *10:00* *am* *-* *12:30* *pm*), ảnh thu nhỏ và tiêu đề sự kiện trên các thẻ màu pastel gradient.
    - **Điều hướng Onboarding:** Giữ nguyên cấu trúc thẻ đáy với tiêu đề *"Web* *Have* *Modern* *Events* *Calendar* *Feature"* cùng cụm nút **Skip** **/** **Next**.

- **Onboarding 3 – Tìm kiếm qua bản đồ (Map View):**
    - **Minh họa giao diện bản đồ:** Nền bản đồ đường phố tối giản với thanh tìm kiếm, bộ lọc danh mục phía trên và nút định vị GPS ở góc dưới bên phải.
    - **Ghim sự kiện trực quan (Map Pins):** Các thẻ ghim nổi trên bản đồ hiển thị biểu tượng danh mục, tên sự kiện và giá vé (ví dụ: *Ticket:* *$30* *-* *Music* *concert*), đi kèm thẻ xem trước sự kiện ở cạnh dưới màn hình.
    - **Điều hướng Onboarding:** Thẻ đáy hiển thị tiêu đề *"To* *Look* *Up* *More* *Events* *or* *Activities* *Nearby* *By* *Map"* và cụm điều hướng **Skip** **/** **Next**.

### 3. Hệ thống thiết kế & Phong cách (UI/UX Style)

- **Bảng màu (Color Palette):**
    - **Màu chủ đạo (Primary):** Xanh dương tím hoàng gia (`#5669FF`) dùng cho header, thẻ nội dung Onboarding và các nút hành động chính.
    - **Màu nhấn (Accent & Brand):** Xanh ngọc sáng (`#00F8FF`) tạo điểm nhấn trên logo chữ "Hub" và biểu tượng chữ "e".
    - **Màu danh mục (Category Colors):** Đỏ cam san hô (`#F0635A` – Sports), Cam vàng (`#F59762` – Music), Xanh lá bạc hà (`#29D697` – Food) và Xanh dương nhạt (`#46CDFB` – Art).
    - **Màu nền (Background):** Trắng tinh khiết (`#FFFFFF`) và xám rất nhạt tạo độ tương phản cao, giúp nội dung nổi bật.

- **Kiểu chữ (Typography):** Sử dụng phông chữ **Sans-serif** **hiện** **đại,** **nét** **bo** **tròn** **mềm** **mại** (tương tự *Airbnb* *Cereal* *App* hoặc *Plus* *Jakarta* *Sans*). Phân cấp thị giác rõ ràng qua độ đậm (Bold/Medium cho tiêu đề) và độ mờ (Opacity giảm nhẹ cho văn bản mô tả phụ và nút *Skip*).
- **Bố cục & Thành phần (Layout & Components):**
    - **Khung mô phỏng thiết bị (Device Mockup):** Sử dụng khung điện thoại viền xám nhạt làm mờ dần về phía dưới (`fade-out`), lồng ghép khéo léo vào thẻ đáy màu xanh dương tạo chiều sâu thị giác.
    - **Bo góc & Đổ bóng (Radius & Elevation):** Các thẻ sự kiện, thanh tìm kiếm và nút bấm đều sử dụng bo góc lớn (`12px–20px` hoặc dạng viên thuốc `pill-shape`), kết hợp đổ bóng mềm (Soft Shadow) tạo cảm giác nhẹ nhàng, thân thiện.

- **Đồ họa & Biểu tượng (Illustration & Iconography):**
    - **Minh họa (Illustration):** Phong cách vector phẳng hiện đại (Flat Vector), mảng màu nghệ thuật tươi sáng, giàu tính biểu cảm cho các banner sự kiện.
    - **Biểu tượng (Icons):** Hệ thống icon nét mảnh đồng nhất (Line icons) cho thanh điều hướng và icon đặc (Solid icons) bên trong các huy hiệu danh mục.