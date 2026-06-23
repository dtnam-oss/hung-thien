# Documentation Formatting Quick Reference

> Tài liệu tham khảo nhanh về formatting cho `doc-writer` skill

---

## Markdown Basics

| Syntax | Kết quả | Khi nào dùng |
|--------|---------|--------------|
| `# **Text**` | <h1><strong>Text</strong></h1> | Tiêu đề chính (H1) |
| `## **Text**` | <h2><strong>Text</strong></h2> | Tiêu đề section (H2) |
| `**Text**` | **Text** | In đậm - hành động/lưu ý quan trọng |
| `*Text*` | *Text* | In nghiêng - thuật ngữ lần đầu xuất hiện |
| `` `Text` `` | `Text` | Code/giá trị enum/status |
| `` ```mermaid `` | Sơ đồ | Workflow/state diagram |

---

## Spacing Rules (Word Standard)

| Syntax | Blank Lines |
|--------|-------------|
| **Section Break (H2)** | 2 before, 1 after |
| **Subsection (H3)** | 1 before, 1 after |
| **Paragraphs** | 1 between |
| **Items within List** | 1 between (if long) |

```markdown
Heading 1
(1 blank line) 
Paragraph text.

(2 blank lines)

Heading 2
(1 blank line)
List content
```

---

## Callout Boxes

```markdown
> ⚠️ **Cảnh báo**: Nội dung cần lưu ý

> 💡 **Mẹo**: Tips & tricks

> 🔒 **Bảo mật**: Security note

> ℹ️ **Thông tin**: Additional info
```

---

## Mermaid Diagrams

### State Diagram (Recommended)

```mermaid
stateDiagram-v2
    [*] --> Pending: Tạo mới
    Pending --> Confirmed: Admin duyệt
    Pending --> Cancelled: Khách hủy
    Confirmed --> Completed: Hoàn thành
    Cancelled --> [*]
    Completed --> [*]
```

### Flowchart (Alternative)

```mermaid
flowchart TD
    Start([Bắt đầu]) --> Input[Nhập thông tin]
    Input --> Validate{Hợp lệ?}
    Validate -->|Có| Save[Lưu DB]
    Validate -->|Không| Error[Báo lỗi]
    Save --> End([Kết thúc])
```

---

## Tables for Comparisons

```markdown
| Trạng thái | Ý nghĩa | Được phép |
|------------|---------|-----------|
| `PENDING` | Chờ xử lý | Sửa, Xóa |
| `CONFIRMED` | Đã duyệt | Chỉ xem |
| `COMPLETED` | Hoàn thành | Chỉ xem |
```

---

## Numbered Lists (Step-by-Step)

```markdown
## Numbered Lists (Strict Hierarchy)

1. **Level 1: CRUD Items (I, II, III...)**
   `### **I. Thêm Mới**`

2. **Level 2: Steps (1, 2, 3...)**
   `1. **Bước 1: Hành động chính**`

3. **Level 3: Details (a, b, c...)**
   `   a. Nhập thông tin chi tiết`
   `   b. Chọn dropdown menu`

**Example:**
```markdown
### **I. Thêm Mới**

1. **Bước 1: Truy cập**
   a. Vào menu **Booking**
   b. Nhấn nút **Tạo mới**
```
```

---

## Vietnamese Language Style

| ✅ Đúng | ❌ Sai |
|---------|--------|
| Nhấn nút **Lưu** | Click button Save |
| Trạng thái `CONFIRMED` | Status CONFIRMED |
| Bạn có thể chỉnh sửa | User phải edit |
| Mỗi đoạn 2-3 câu | Đoạn dài 10 câu |

---

## UI Referencing Strategy

> **Rule**: Mô tả đúng UI/Code đang chạy (màu sắc, icon, label).

| Code/CSS | Viết trong tài liệu |
|----------|---------------------|
| `<Button variant="destructive">` | Nút **Xóa** màu đỏ |
| `bg-blue-600` | Màu xanh dương |
| `rounded-full` | Hình tròn |
| `<Icon name="edit">` | Icon bút chì ✏️ |
| `label="Họ tên"` | Trường **Họ tên** |

- [ ] Headings in đậm (H1, H2)
- [ ] Code/status dùng backticks
- [ ] **Spacing**: Heading 2 luôn cách mục trước 2 dòng
- [ ] **Indentation**: List cấp 2 thụt vào 4 spaces (không dùng Tab)
- [ ] Mermaid diagram render được
- [ ] Tiếng Việt rõ ràng, không lẫn lộn tiếng Anh
- [ ] Callout boxes cho warnings/tips
- [ ] Alt text cho images (nếu có)
