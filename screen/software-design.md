```bash
thiết kế phần mềm (Software Design) có những khía cạnh chính nào?
```

---

> [!response]

Thiết kế phần mềm (Software Design) chuyển hóa yêu cầu nghiệp vụ thành một bản thiết kế kỹ thuật chi tiết để lập trình viên có thể hiện thực hóa. Quá trình này được chia thành hai cấp độ chính và bao gồm 5 khía cạnh cốt lõi:

**1. Phân cấp thiết kế**

- **Thiết kế mức cao (High-Level / Architectural Design):** Xác định cấu trúc tổng thể của hệ thống, các module hoặc dịch vụ (service), cách chúng phân chia trách nhiệm và giao tiếp với nhau (Microservices, Monolith, Event-driven, Client-Server).
- **Thiết kế mức thấp (Low-Level / Detailed Design):** Đi sâu vào từng module cụ thể, xác định class, method, thuật toán, luồng dữ liệu nội bộ và cách xử lý lỗi chi tiết.

---

**2. Các khía cạnh cốt lõi**

| Khía cạnh | Nội dung trọng tâm |
| --- | --- |
| **Kiến trúc phần mềm (Architecture)** | Chọn phong cách kiến trúc, phân chia tầng (Layered, Hexagonal/Clean Architecture), xác định cơ chế giao tiếp giữa các thành phần (gRPC, REST, Message Broker). |
| **Cấu trúc dữ liệu & Lưu trữ (Data Design)** | Thiết kế lược đồ cơ sở dữ liệu (SQL vs NoSQL), mô hình hóa quan hệ thực thể (ERD), chiến lược cache (Redis) và tính toán dung lượng lưu trữ. |
| **Giao diện & Tương tác (Interface Design)** | Thiết kế API contract (REST, GraphQL), payload dữ liệu, cơ chế xác thực và cách các module/hệ thống thứ ba kết nối với nhau. |
| **Nguyên lý & Mẫu thiết kế (Design Principles & Patterns)** | Áp dụng nguyên lý cốt lõi (SOLID, DRY, KISS) và các mẫu giải quyết vấn đề kinh điển (Factory, Singleton, Observer, Strategy) để mã nguồn dễ bảo trì, mở rộng. |
| **Yêu cầu phi chức năng (Quality Attributes / NFRs)** | Thiết kế đảm bảo hiệu năng (Performance), khả năng mở rộng (Scalability), tính sẵn sàng (Availability), bảo mật (Security), và khả năng chịu lỗi (Resilience). |

---

Thiết kế tốt luôn cân bằng giữa hai yếu tố: **Coupling** (độ phụ thuộc giữa các module phải lỏng - loose coupling) và **Cohesion** (trách nhiệm bên trong mỗi module phải tập trung - high cohesion).

---

```bash
"Thiết kế mức cao (High-Level / Architectural Design)" với "Kiến trúc phần mềm (Architecture)" là một? Hay là hai phần riêng?
```

---

> [!response]

Về bản chất, chúng **không hoàn toàn là một**, nhưng có sự giao thoa rất lớn và thường được dùng thay thế cho nhau trong thực tế.

Mối quan hệ chính xác: **Kiến trúc phần mềm (Architecture) là nền móng cốt lõi nằm bên trong Thiết kế mức cao (High-Level Design - HLD).**

Mọi quyết định kiến trúc đều là thiết kế mức cao, nhưng không phải mọi tài liệu hay công việc trong thiết kế mức cao đều là kiến trúc.

| Đặc điểm | Kiến trúc phần mềm (Software Architecture) | Thiết kế mức cao (High-Level Design - HLD) |
| --- | --- | --- |
| **Bản chất** | Bộ khung, chiến lược cốt lõi và các quyết định kỹ thuật mang tính "sống còn", rất tốn kém nếu muốn đập đi xây lại. | Bản vẽ tổng quan biến kiến trúc thành kế hoạch giải pháp kỹ thuật cụ thể để triển khai. |
| **Câu hỏi chính** | **"Cái gì"** và **"Tại sao"** (Why & What): Tại sao chọn Microservices? Dùng Event-Driven hay Request-Response? | **"Như thế nào" ở mức tổng thể** (How at macro level): Luồng dữ liệu chạy ra sao qua các service? Contract API tổng thể là gì? |
| **Phạm vi nội dung** | • Phong cách kiến trúc (Hexagonal, Event-Driven, Microservices)     • Quyết định công nghệ nền tảng (Tech stack, Database type)     • Các thuộc tính phi chức năng: Bảo mật, Scale, High Availability | • Toàn bộ phần Kiến trúc phần mềm     • Sơ đồ phân chia module/subsystem     • Luồng nghiệp vụ tổng quan (Sequence diagrams)     • Sơ đồ luồng dữ liệu (Data flow diagrams)     • Tích hợp với hệ thống bên thứ ba (Third-party integrations) |
| **Mức độ thay đổi** | Rất khó và tốn kém để thay đổi sau khi hệ thống đã đi vào vận hành. | Linh hoạt hơn kiến trúc; có thể điều chỉnh luồng dữ liệu hoặc phân chia lại module mà không phá vỡ khung kiến trúc. |

---

Ví dụ dễ hình dung:

- **Kiến trúc phần mềm** giống như việc chọn xây nhà bằng khung thép tiền chế hay bê tông cốt thép, chịu được động đất cấp mấy, nền móng tải được bao nhiêu tầng.
- **Thiết kế mức cao (HLD)** là bản vẽ mặt bằng tổng thể: tầng 1 gồm những phòng nào, đường ống nước chính chạy qua đâu, hệ thống điện tổng kết nối ra lưới điện thành phố bằng cách nào.

Trong các dự án thực tế, tài liệu **HLD (High-Level Design Document)** thường sẽ dành chương đầu tiên cho **Architecture Overview**, sau đó mới đi vào chi tiết các module, tích hợp và luồng dữ liệu.

