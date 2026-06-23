---
name: doc-writer
description: Generate accurate user documentation from code analysis. Scans module code to extract states, workflows, and features, then creates structured guides.
allowed-tools: Read, Write, Grep, View
---

# Documentation Writer

> **Principle**: Code is the source of truth. Always verify extracted information with the user before generating documentation.

---

## 1. Code Analysis Strategy

When analyzing a module (e.g., "Booking"), follow this discovery process:

### Step 1: Locate Files
```bash
# Find relevant files
grep -r "booking" --include="*.ts" --include="*.tsx" --include="*.js"
grep -r "Booking" --include="*.prisma"
```

### Step 2: Extract Key Information

> ⚠️ **QUAN TRỌNG**: Bảng dưới chỉ là **VÍ DỤ MINH HỌA**. Mỗi module có states và logic KHÁC NHAU. **PHẢI trích xuất từ CODE THỰC TẾ**, không được copy ví dụ!

| What to Find | Where to Look | Example (Booking module) |
|--------------|---------------|-------------------------|
| **Status/States** | Prisma Enum, TypeScript Enum, Constant files | `enum BookingStatus { PENDING, CONFIRMED }` |
| **CRUD Routes** | API routes, Controller files | `POST /api/bookings`, `GET /api/bookings/:id` |
| **Workflow Logic** | State machine, Service files | `canTransition(from, to)` |
| **Validation Rules** | Zod schemas, Validators | `z.object({ date: z.date().min(...) })` |

**VÍ DỤ MODULE KHÁC (Order):**
- States có thể là: `DRAFT`, `SUBMITTED`, `PROCESSING`, `SHIPPED`, `DELIVERED`
- Routes: `POST /api/orders`, `PATCH /api/orders/:id/ship`

### Step 3: Present Findings

> 🔍 **LƯU Ý**: Format dưới là **TEMPLATE**, thay `{{MODULE}}` và states bằng dữ liệu THỰC TẾ từ code scan.

Format as a confirmation message:
```
📊 Phát hiện từ code module "{{MODULE_NAME}}":

- Trạng thái: {{COUNT}} ({{STATE_1}}, {{STATE_2}}, {{STATE_3}}, ...)
- CRUD: {{AVAILABLE_OPERATIONS}}
- Workflow: {{STATE_FLOW}}
- Validation: {{VALIDATION_RULES}}

Thông tin này có chính xác không? Có gì cần bổ sung?
```

**VÍ DỤ CỤ THỂ (Booking module):**
```
📊 Phát hiện từ code module "booking":

- Trạng thái: 5 (Pending, Confirmed, In Progress, Completed, Cancelled)
- CRUD: Thêm, Sửa, Xóa (chỉ khi Pending), Xem danh sách
- Workflow: Pending → Confirmed → In Progress → Completed
- Validation: Date phải >= hôm nay, Phone bắt buộc

Thông tin này có chính xác không?
```

---

## 2. Documentation Structure

Use the template from `templates/module-guide-template.md` with these sections:

1. **Module Name** - Vietnamese name + English code reference
2. **Overview** - Purpose, who uses it, context
3. **Workflow & States** - Mermaid diagram + state descriptions
4. **Feature Guide** - Step-by-step for Add/Edit/Delete
5. **Important Notes** - Permissions, validation rules, edge cases

---

## 3. Mermaid Diagram Generation

> ⚠️ **CRITICAL**: Diagram dưới là **VÍ DỤ cho Booking module**. MỖI MODULE CÓ WORKFLOW KHÁC NHAU!
> 
> **QUY TẮC**: Chỉ generate diagram dựa trên:
> 1. States được confirm từ code scan ở Step 2
> 2. Transitions được user xác nhận
> 3. KHÔNG copy ví dụ này cho module khác!

Auto-generate state diagrams from **CONFIRMED** states:

**VÍ DỤ 1: Booking Module**
```mermaid
stateDiagram-v2
    [*] --> Pending
    Pending --> Confirmed: Admin xác nhận
    Pending --> Cancelled: Khách hàng hủy
    Confirmed --> InProgress: Đã bắt đầu
    InProgress --> Completed: Hoàn thành
    InProgress --> Cancelled: Hủy bỏ
    Completed --> [*]
    Cancelled --> [*]
```

**VÍ DỤ 2: Order Module (states KHÁC HOÀN TOÀN)**
```mermaid
stateDiagram-v2
    [*] --> Draft: Tạo đơn
    Draft --> Submitted: Gửi đơn
    Submitted --> Processing: Xử lý
    Processing --> Shipped: Giao hàng
    Shipped --> Delivered: Đã nhận
    Delivered --> [*]
    
    Draft --> Cancelled: Hủy
    Submitted --> Cancelled: Admin hủy
    Cancelled --> [*]
```

**VÍ DỤ 3: Simple Toggle (chỉ 2 states)**
```mermaid
stateDiagram-v2
    [*] --> Active
    Active --> Inactive: Tắt
    Inactive --> Active: Bật
```

---

## 4. Formatting & Style Guidelines

### 4.1 Typography Standards

| Element | Rule | Example |
|---------|------|----------|
| **Tiêu đề chính (H1)** | `# ` + **In đậm** + Title Case | `# **Hướng Dẫn Module Booking**` |
| **Tiêu đề phụ (H2)** | `## ` + **In đậm** + Sentence case | `## **Quy Trình Đặt Phòng**` |
| **Mục CRUD (H3)** | `### ` + **Roman Numeral** + Title | `### **I. Thêm Mới Booking**` |
| **Bước thực hiện** | `1.` + **In đậm** | `1. **Nhập thông tin**` |
| **Chi tiết bước** | `a.` + Normal text | `a. Click vào ô ngày tháng` |
| **Thuật ngữ kỹ thuật** | In nghiêng khi lần đầu xuất hiện | *Trạng thái Pending* (chờ xác nhận) |
| **Giá trị/Code** | Backticks | Status: `CONFIRMED` |
| **Hành động quan trọng** | **In đậm** | **Lưu ý**: Không được xóa |

### 4.2 Spacing & Layout (Microsoft Word Standard)

> **Mục tiêu**: Tạo cảm giác thoáng, phân cấp rõ ràng như văn bản hành chính.

**Quy tắc khoảng cách (Blank Lines):**

| Vị trí | Số dòng trống | Ghi chú |
|--------|---------------|---------|
| **Trước H1** | 0 | Đầu trang |
| **Sau H1** | 1 | Cách đoạn sa-po |
| **Trước H2** | 2 | Tương đương "Section Break" |
| **Sau H2** | 1 | |
| **Trước H3** | 1 | Phân cách mục nhỏ |
| **Sau H3** | 1 | |
| **Giữa các đoạn văn** | 1 | Standard Paragraph spacing |

**Quy tắc thụt đầu dòng (Indentation):**

- **List Level 1**: Sát lề trái (0 spaces)
- **List Level 2**: Thụt vào **4 spaces** (1 Tab chuẩn)
- **List Level 3**: Thụt vào **8 spaces** (2 Tabs chuẩn)

*Lưu ý: Không dùng Tabs ký tự (`\t`), dùng Space để đảm bảo hiển thị đúng trên mọi editor.*

**Ví dụ Layout chuẩn:**
```markdown
## **II. Chỉnh Sửa**
<!-- 1 dòng trống -->

1. **Bước 1: Tìm kiếm**
    a. Nhập từ khóa
    b. Nhấn Enter
<!-- 1 dòng trống -->

2. **Bước 2: Sửa**
```

### 4.3 Visual Hierarchy & Numbering

**Hệ thống đánh số (Strict Rule):**

1. **Level 1 (CRUD Items)**: Số La Mã (I, II, III, IV...)
   - `### **I. Thêm Mới**`
   - `### **II. Chỉnh Sửa**`
   
2. **Level 2 (Steps)**: Số tự nhiên (1, 2, 3...)
   - `1. **Bước 1: Truy cập menu**`
   
3. **Level 3 (Details)**: Danh sách lồng nhau (Nested List)
   - Sử dụng số tự nhiên (1, 2, 3...) thụt đầu dòng (4 spaces).
   - **BẮT BUỘC**: Phải có dòng trống giữa item cha và list con.
   - Example:
     ```markdown
     1. **Bước 1**

        1. Chi tiết 1
        2. Chi tiết 2
     ```

**Thứ tự ưu tiên thông tin:**
1. Tiêu đề in đậm (H1, H2, H3)
2. Callout boxes (Cảnh báo/Lưu ý)
3. Sơ đồ Mermaid (`graph TD` preferred)
4. Các bước thực hiện (1, 2, 3)

### 4.4 Diagrams: Mermaid vs SVG

**✅ SỬ DỤNG MERMAID KHI:**
- Sơ đồ workflow/state transitions
- Cần version control (text-based)

**Quy tắc:**
- Ưu tiên dùng `graph TD` (Flowchart top-down) thay vì `stateDiagram-v2` để dễ kiểm soát layout.
- Sử dụng classDef để tô màu trạng thái rõ ràng.

```mermaid
graph TD
    A[PENDING]:::pending --> B[CONFIRMED]:::confirmed
    classDef pending fill:#f3f4f6,stroke:#9ca3af
    classDef confirmed fill:#dbeafe,stroke:#3b82f6
```

**❌ TRÁNH SVG tự vẽ** trừ khi:
- Designer đã cung cấp file SVG chuyên nghiệp
- Diagram quá phức tạp cho Mermaid

**Lý do:** Mermaid dễ maintain, render tốt, và export được SVG nếu cần.

### 4.5 Content Structure Template

```markdown
# **Tên Module** ({{MODULE_NAME_VN}})

> **Mô tả ngắn gọn**: Làm gì, dùng cho ai?

---

## **1. Tổng Quan**

**Mục đích:** [1-2 câu]
**Người dùng:** [Role1, Role2]
**Trạng thái chính:** `STATUS_1`, `STATUS_2`

---

## **2. Sơ Đồ Quy Trình**

```mermaid
[Workflow diagram]
```

**Giải thích trạng thái:**
- **Pending**: [Ý nghĩa]
- **Confirmed**: [Ý nghĩa]

---

## **3. Hướng Dẫn Sử Dụng**

### 3.1 Thêm Mới

1. **Bước 1:** [Hành động cụ thể]
   - Screenshot nếu có
2. **Bước 2:** [Tiếp theo]

### 3.2 Chỉnh Sửa

...

---

## **4. Lưu Ý Quan Trọng**

> ⚠️ **Cảnh báo**: [Điều cần tránh]

> 💡 **Mẹo**: [Best practice]

---

## **5. FAQ**

**Q: [Câu hỏi]**  
A: [Trả lời]
```

### 4.6 Language & Tone (Tiếng Việt)

| Đúng ✅ | Sai ❌ |
|---------|--------|
| "Nhấn nút **Lưu**" | "Click button Save" |
| "Trạng thái chuyển sang `CONFIRMED`" | "Status sẽ thành CONFIRMED" |
| "Bạn có thể..." (lịch sự, hướng dẫn) | "Người dùng phải..." (cứng nhắc) |
| Đoạn văn ngắn (2-3 câu) | Đoạn văn dài 10+ câu |

**Nguyên tắc:**
- Tiếng Việt rõ ràng, thân thiện
- Thuật ngữ kỹ thuật (code) giữ nguyên tiếng Anh + giải thích
- Tránh câu bị động, dùng câu chủ động

### 4.7 Accessibility Checklist

- [ ] Contrast cao: Text đen (#000) trên nền trắng (#FFF)
- [ ] Headings theo thứ tự H1 → H2 → H3 (không skip)
- [ ] Alt text cho images (nếu có): `![Mô tả màn hình thêm booking](path.png)`
- [ ] Code examples có syntax highlighting
- [ ] Lists sử dụng markdown native (không dùng emoji thay số)

### 4.8 UI Referencing Strategy (Mới)

> **Yêu cầu**: Mô tả UI phải chính xác với Code/CSS đang chạy.

1. **Check Code Component:**
   - Nếu code dùng `<Button variant="destructive">`: Viết là "Nút **Xóa** màu đỏ"
   - Nếu code dùng `<Icon name="edit">`: Viết là "Biểu tượng cây bút ✏️"
   
2. **Check CSS/Tailwind:**
   - `bg-blue-600`: "Màu xanh dương"
   - `rounded-full`: "Hình tròn"
   
3. **Wording:**
   - Dùng đúng text trong code (`label="Họ tên"` → "Nhập trường **Họ tên**")
   - Không bịa đặt màu sắc/vị trí nếu không chắc chắn.

---

## 5. Quality Checklist

Before finalizing documentation:
- [ ] All states mentioned match code enums
- [ ] Screenshots/diagrams show actual UI (if available)
- [ ] Step-by-step instructions tested against real flow
- [ ] Edge cases from validation rules documented
- [ ] Vietnamese clear and professional
