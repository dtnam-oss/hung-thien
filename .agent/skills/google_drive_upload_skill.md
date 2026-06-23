# Google Drive Upload — Reusable Skill

> Kinh nghiệm xử lý upload file lên Google Drive bằng Service Account (Node.js).
> Tổng hợp từ các dự án: `van_don_rlg`, `CEFINEA`.

---

## 1. Cấu hình `.env`

```env
GOOGLE_CLIENT_EMAIL="<sa-email>@<project-id>.iam.gserviceaccount.com"
GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----"
GOOGLE_DRIVE_FOLDER_ID="<folder-id>"
```

### ⚠️ Gotchas

| Vấn đề | Giải thích |
|--------|-----------|
| `\n` trong Private Key | `dotenv` v17+ **tự động chuyển** `\n` thành newline thật. Các version cũ thì không → cần `key.replace(/\\n/g, '\n')` |
| Folder ID | Lấy từ URL: `drive.google.com/drive/folders/<FOLDER_ID>` |
| Dấu `"` bao quanh key | Nên wrap key trong dấu `"` để tránh lỗi parse |

---

## 2. Google Drive Auth — Pattern chuẩn

### ✅ DÙNG: `GoogleAuth` + `credentials` (Khuyến nghị)

```javascript
const { google } = require('googleapis');

const getFormattedKey = () => {
    const key = process.env.GOOGLE_PRIVATE_KEY;
    if (!key) return null;
    return key.replace(/\\n/g, '\n').replace(/"/g, '');
};

function getDriveService() {
    const auth = new google.auth.GoogleAuth({
        credentials: {
            client_email: process.env.GOOGLE_CLIENT_EMAIL,
            private_key: getFormattedKey(),
        },
        scopes: ['https://www.googleapis.com/auth/drive.file'],
    });
    return google.drive({ version: 'v3', auth });
}
```

### ❌ TRÁNH: `JWT` positional args

```javascript
// SAI — positional args trong googleapis versions mới KHÔNG hoạt động
const auth = new google.auth.JWT(
    email, null, key, scopes  // → "No key or keyFile set"
);

// SAI — object syntax nhưng vẫn dùng JWT → chỉ thấy file do SA tạo
const auth = new google.auth.JWT({
    email, key, scopes  // → "File not found" cho folder shared
});
```

**Lý do**: `GoogleAuth` xử lý credentials linh hoạt hơn, hoạt động ổn với cả shared folder.

---

## 3. Upload File — Template code

```javascript
const multer = require('multer');
const stream = require('stream');

const upload = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: 5 * 1024 * 1024 } // 5MB
});

const uploadFile = async (req, res) => {
    if (!req.file) {
        return res.status(400).json({ error: 'No file uploaded' });
    }

    const drive = getDriveService();

    // Buffer → ReadableStream
    const bufferStream = new stream.PassThrough();
    bufferStream.end(req.file.buffer);

    // 1. Upload lên Drive
    const driveResponse = await drive.files.create({
        requestBody: {
            name: `file_${Date.now()}.${req.file.originalname.split('.').pop()}`,
            parents: [process.env.GOOGLE_DRIVE_FOLDER_ID],
            mimeType: req.file.mimetype,
        },
        media: {
            mimeType: req.file.mimetype,
            body: bufferStream,
        },
        fields: 'id, name',
        supportsAllDrives: true,       // ← BẮT BUỘC
    });

    const fileId = driveResponse.data.id;

    // 2. Set permission public (CÓ RETRY)
    let retries = 3;
    while (retries > 0) {
        try {
            await drive.permissions.create({
                fileId,
                requestBody: { role: 'reader', type: 'anyone' },
                supportsAllDrives: true,   // ← BẮT BUỘC
            });
            break;
        } catch (permError) {
            retries--;
            if (retries === 0) throw permError;
            await new Promise(r => setTimeout(r, 1500)); // Chờ 1.5s
        }
    }

    // 3. URL truy cập ảnh trực tiếp
    const imageUrl = `https://lh3.googleusercontent.com/d/${fileId}`;

    return { fileId, imageUrl };
};
```

### Express route

```javascript
router.post('/upload', authMiddleware, upload.single('avatar'), uploadFile);
```

---

## 4. Checklist khi gặp lỗi

### Bảng tra lỗi nhanh

| Error message | Nguyên nhân | Fix |
|---------------|-------------|-----|
| `No key or keyFile set` | Dùng `JWT` positional args hoặc key format sai | → Chuyển sang `GoogleAuth` + `credentials` |
| `File not found: <folder_id>` | SA không có quyền truy cập folder | → Share folder cho SA email (Editor) |
| `Service Accounts do not have storage quota` | SA không thể upload vào Drive của chính nó | → Upload vào folder được share bởi user thật |
| `unauthorized_client` | Domain-wide delegation chưa cấu hình | → Cấu hình trong Google Admin Console hoặc dùng folder share |
| `column "xxx" does not exist` | SQL query tham chiếu cột không tồn tại | → Kiểm tra schema DB |
| Permission 403 sau upload | Folder thuộc Workspace domain khác → block external sharing | → Dùng folder cùng GCP project hoặc cấu hình Workspace cho phép external sharing |

### Debug checklist theo thứ tự

```
1. [ ] Kiểm tra .env — tất cả 3 biến có giá trị?
2. [ ] Test auth riêng — GoogleAuth authorize() có thành công?
3. [ ] Test folder access — files.list({ q: "'folderId' in parents" }) có trả về?
4. [ ] Test upload — files.create() có tạo file?
5. [ ] Test permissions — permissions.create() có set public?
6. [ ] Test URL — https://lh3.googleusercontent.com/d/<fileId> có load ảnh?
```

### Script debug nhanh

```javascript
// Lưu thành debug_drive.js, chạy: node debug_drive.js
require('dotenv').config();
const fs = require('fs');
const { google } = require('googleapis');
const stream = require('stream');

(async () => {
    const R = {};
    const key = (process.env.GOOGLE_PRIVATE_KEY || '')
        .replace(/\\n/g, '\n').replace(/"/g, '');

    // 1. Test Auth
    const auth = new google.auth.GoogleAuth({
        credentials: {
            client_email: process.env.GOOGLE_CLIENT_EMAIL,
            private_key: key,
        },
        scopes: ['https://www.googleapis.com/auth/drive.file'],
    });
    const drive = google.drive({ version: 'v3', auth });

    try {
        await auth.getClient();
        R.auth = 'OK';
    } catch (e) {
        R.auth = 'FAIL: ' + e.message;
    }

    // 2. Test Upload + Permission
    const folderId = process.env.GOOGLE_DRIVE_FOLDER_ID;
    try {
        const buf = Buffer.from('test');
        const s = new stream.PassThrough();
        s.end(buf);

        const f = await drive.files.create({
            requestBody: { name: 'test.txt', parents: [folderId] },
            media: { mimeType: 'text/plain', body: s },
            fields: 'id',
            supportsAllDrives: true,
        });
        R.upload = 'OK: ' + f.data.id;

        await drive.permissions.create({
            fileId: f.data.id,
            requestBody: { role: 'reader', type: 'anyone' },
            supportsAllDrives: true,
        });
        R.permission = 'OK';

        await drive.files.delete({ fileId: f.data.id });
        R.cleanup = 'OK';
    } catch (e) {
        R.error = e.message;
    }

    fs.writeFileSync('debug_result.json', JSON.stringify(R, null, 2));
    console.log(JSON.stringify(R, null, 2));
    process.exit();
})();
```

---

## 5. Quy tắc quan trọng

### Service Account (SA) PHẢI tuân thủ:

1. **SA không có dung lượng Drive** → KHÔNG tự upload vào Drive của SA
2. **SA chỉ thấy file mà SA tạo** (với scope `drive.file`) → Dùng `supportsAllDrives: true` khi thao tác folder shared
3. **Folder phải shared cho SA** (quyền Editor) trước khi SA upload vào
4. **SA khác GCP project/domain** có thể bị chặn bởi Workspace org policy → Dùng SA cùng project hoặc cấu hình admin

### Pattern tái sử dụng:

```
GoogleAuth + credentials + drive.file scope
  + supportsAllDrives: true
  + retry permissions (3 lần, delay 1.5s)
  + URL format: https://lh3.googleusercontent.com/d/{fileId}
```

---

## 6. Dependencies

```json
{
  "googleapis": "^100.0.0",
  "multer": "^1.4.5-lts.1",
  "dotenv": "^16.0.0"
}
```

---

## 7. Các dự án đã áp dụng

| Dự án | Folder ID | Mục đích |
|-------|-----------|----------|
| `van_don_rlg` | `11KxdqaaytXv3qJuRXQDeqCZUIP6ZedpG` | Media upload (ảnh booking, xe, tài xế) |
| `CEFINEA` | `11KxdqaaytXv3qJuRXQDeqCZUIP6ZedpG` | Avatar nhân viên |
