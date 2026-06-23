---
description: Generate user documentation for webapp modules with code analysis and verification.
---

# Viết Hướng Dẫn Module Workflow

Workflow này tự động hóa việc tạo tài liệu hướng dẫn sử dụng cho các module webapp bằng cách kết hợp phân tích code và xác nhận từ người dùng.

## Prerequisites
- Access to project codebase
- Module code exists (Prisma schema, Controllers, Routes)

## Workflow Steps

### 1. Module Identification
- **Input**: Hỏi "Bạn muốn viết hướng dẫn cho module nào?" (ví dụ: "booking", "order")
- **Action**: Lưu tên module (lowercase) làm `{{MODULE_CODE}}`

### 2. Code Analysis (Auto-Discovery)

**Step 2.1: Find Relevant Files**
```bash
# Search for module files
grep -r "{{MODULE_CODE}}" -i --include="*.prisma" --include="*.ts" --include="*.tsx"
```

**Step 2.2: Extract Information**

Scan các file tìm được để trích xuất:

- **Prisma Schema**: 
  - Model definition
  - Enum cho Status/State
  - Relations
- **Controllers/Routes**:
  - API endpoints (GET, POST, PUT, DELETE)
  - Route paths
- **Components/Pages**:
  - Form fields
  - Validation rules (Zod schemas)
- **State Management**:
  - Workflow logic
  - State transitions

**Step 2.3: Present Findings**

Format kết quả dạng bảng và hỏi xác nhận:

```
📊 Phân tích Module "{{MODULE_CODE}}":

**Trạng thái tìm thấy:**
- PENDING
- CONFIRMED  
- IN_PROGRESS
- COMPLETED
- CANCELLED

**CRUD Operations:**
- ✅ Create (POST /api/{{MODULE_CODE}})
- ✅ Read (GET /api/{{MODULE_CODE}}/:id)
- ✅ Update (PUT /api/{{MODULE_CODE}}/:id)
- ✅ Delete (DELETE /api/{{MODULE_CODE}}/:id)

**Workflow phát hiện:**
PENDING → CONFIRMED → IN_PROGRESS → COMPLETED

Thông tin trên có chính xác không? Có gì cần bổ sung/sửa?
```

### 3. User Verification &補充

**WAIT for user response**. Collect additional information:

- Tên hiển thị tiếng Việt (nếu khác với code)
- Business rules không có trong code (ví dụ: "Chỉ Admin mới xóa được")
- Edge cases đặc biệt
- FAQ từ user thực tế

### 4. Generate Mermaid Diagram

Based on confirmed states and transitions, auto-generate:

```mermaid
stateDiagram-v2
    [*] --> {{STATE_1}}
    {{STATE_1}} --> {{STATE_2}}: {{TRANSITION_LABEL}}
    ...
```

Show diagram to user for final approval.

### 5. Fill Template & Generate Document

- Load `@[.agent/skills/doc-writer/templates/module-guide-template.md]`
- Replace all `{{PLACEHOLDERS}}` with collected data
- Generate step-by-step instructions for Add/Edit/Delete
- Create file: `docs/HUONG_DAN_{{MODULE_CODE_UPPER}}.md`

### 6. Review & Handover

- Show generated document path
- Suggest: "Bạn có muốn tôi tạo tài liệu cho module khác không?"

## Usage Example

```bash
/viet_huong_dan-modul booking
# System analyzes code
# System asks: "Tôi phát hiện 5 trạng thái... Đúng không?"
# User confirms + adds notes
# System generates docs/HUONG_DAN_BOOKING.md
```

## Advanced: Batch Mode

If user provides multiple modules at once:
```bash
/viet_huong_dan-modul booking order payment
```

Process each sequentially with the same workflow.
