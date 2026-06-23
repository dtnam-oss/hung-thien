const API_BASE = import.meta.env.VITE_APPS_SCRIPT_URL || '';

const USE_MOCK = !API_BASE;

// ─── MOCK DATA ──────────────────────────────────────
const mockDB = {
  khach_hang: [
    { Id: 'KH001', ten_khach_hang: 'Công ty TNHH ABC Logistics', mst: '0312345678', email: 'abc@logistics.vn', so_dien_thoai: '0901234567', dia_chi: '123 Nguyễn Huệ, Q1, HCM', thoi_gian_tao: '2024-01-15T08:30:00', nguoi_tao: 'Admin' },
    { Id: 'KH002', ten_khach_hang: 'Cty CP Thực phẩm Miền Nam', mst: '0398765432', email: 'miennam@food.vn', so_dien_thoai: '0987654321', dia_chi: '456 Lê Lợi, Q3, HCM', thoi_gian_tao: '2024-02-20T09:00:00', nguoi_tao: 'Admin' },
    { Id: 'KH003', ten_khach_hang: 'Đại lý Phát Đạt', mst: '0356789012', email: 'phatdat@dl.vn', so_dien_thoai: '0912345678', dia_chi: '789 Trần Hưng Đạo, Q5, HCM', thoi_gian_tao: '2024-03-10T10:15:00', nguoi_tao: 'Admin' },
  ],
  phuong_tien: [
    { Id: 'PT001', bien_kiem_soat: '51C-12345', loai_hinh: 'Xe tải thùng', tai_trong: '2.5 tấn', so_huu: 'Nội bộ', ma_tai_xe: 'NV001', thoi_gian_tao: '2024-01-01T00:00:00', ngay_tao: '2024-01-01' },
    { Id: 'PT002', bien_kiem_soat: '51C-67890', loai_hinh: 'Mui bạt', tai_trong: '5 tấn', so_huu: 'Đối tác', ma_tai_xe: 'NV002', thoi_gian_tao: '2024-01-05T00:00:00', ngay_tao: '2024-01-05' },
    { Id: 'PT003', bien_kiem_soat: '51C-11111', loai_hinh: 'Đông lạnh', tai_trong: '1.5 tấn', so_huu: 'Nội bộ', ma_tai_xe: 'NV003', thoi_gian_tao: '2024-02-01T00:00:00', ngay_tao: '2024-02-01' },
    { Id: 'PT004', bien_kiem_soat: '60C-22222', loai_hinh: 'Container', tai_trong: '15 tấn', so_huu: 'Đối tác', ma_tai_xe: '', thoi_gian_tao: '2024-03-01T00:00:00', ngay_tao: '2024-03-01' },
  ],
  nhan_vien: [
    { Id: 'NV001', ten_nhan_vien: 'Nguyễn Văn Tài', chuc_danh: 'Tài xế', so_dien_thoai: '0909123456', email: 'tai@tms.vn', thoi_gian_tao: '2024-01-01T00:00:00', nguoi_tao: 'Admin' },
    { Id: 'NV002', ten_nhan_vien: 'Trần Minh Đức', chuc_danh: 'Đối tác', so_dien_thoai: '0909654321', email: 'duc@tms.vn', thoi_gian_tao: '2024-01-15T00:00:00', nguoi_tao: 'Admin' },
    { Id: 'NV003', ten_nhan_vien: 'Lê Hoàng Nam', chuc_danh: 'Tài xế', so_dien_thoai: '0908111222', email: 'nam@tms.vn', thoi_gian_tao: '2024-02-01T00:00:00', nguoi_tao: 'Admin' },
    { Id: 'NV004', ten_nhan_vien: 'Phạm Văn Hùng', chuc_danh: 'Đối tác', so_dien_thoai: '0907333444', email: 'hung@tms.vn', thoi_gian_tao: '2024-03-01T00:00:00', nguoi_tao: 'Admin' },
  ],
  bang_gia: [
    { Id: 'BG001', ten_bang_gia: 'Giao nhanh nội thành', loai_hinh: 'Giao hàng nhanh', don_gia: 350000, loai_tuyen: 'Nội thành', ma_khach_hang: 'KH001', thoi_gian_tao: '2024-01-01T00:00:00', nguoi_tao: 'Admin' },
    { Id: 'BG002', ten_bang_gia: 'Tiêu chuẩn liên tỉnh', loai_hinh: 'Tiêu chuẩn', don_gia: 1200000, loai_tuyen: 'Liên tỉnh', ma_khach_hang: 'KH002', thoi_gian_tao: '2024-01-01T00:00:00', nguoi_tao: 'Admin' },
    { Id: 'BG003', ten_bang_gia: 'Siêu tốc nội thành', loai_hinh: 'Siêu tốc', don_gia: 550000, loai_tuyen: 'Nội thành', ma_khach_hang: 'KH001', thoi_gian_tao: '2024-01-01T00:00:00', nguoi_tao: 'Admin' },
    { Id: 'BG004', ten_bang_gia: 'Thực phẩm đông lạnh', loai_hinh: 'Hàng dễ vỡ', don_gia: 800000, loai_tuyen: 'Nội thành', ma_khach_hang: 'KH002', thoi_gian_tao: '2024-02-01T00:00:00', nguoi_tao: 'Admin' },
    { Id: 'BG005', ten_bang_gia: 'Tải trọng lớn liên tỉnh', loai_hinh: 'Tải trọng lớn', don_gia: 2500000, loai_tuyen: 'Liên tỉnh', ma_khach_hang: 'KH003', thoi_gian_tao: '2024-03-01T00:00:00', nguoi_tao: 'Admin' },
  ],
  chuyen_di: [
    { Id: 'CD001', ngay_tao: '2024-06-01', ngay_chuyen_di: '2024-06-02', gio_lay_hang: '08:00', trang_thai: 'Hoàn thành', ma_khach_hang: 'KH001', kenh_hang: 'App', loai_hinh: 'Giao hàng nhanh', bien_kiem_soat: '51C-12345', tai_trong: '2.5 tấn', ma_tai_xe: 'NV001', dia_chi_lay_hang: '123 Nguyễn Huệ, Q1', dia_chi_tra_hang: '456 Lê Văn Sỹ, Q3', sdt_app_kh: '0901234567', bks_app_kh: '', mat_khau: '', ghi_chu: 'Giao trước 12h', don_vi_van_chuyen: 'NAK', chung_tu: 'CT001', doanh_thu: 350000 },
    { Id: 'CD002', ngay_tao: '2024-06-03', ngay_chuyen_di: '2024-06-04', gio_lay_hang: '14:00', trang_thai: 'Đang giao', ma_khach_hang: 'KH002', kenh_hang: 'Hotline', loai_hinh: 'Tiêu chuẩn', bien_kiem_soat: '51C-67890', tai_trong: '5 tấn', ma_tai_xe: 'NV002', dia_chi_lay_hang: '789 CMT8, Q10', dia_chi_tra_hang: 'KCN Biên Hòa, Đồng Nai', sdt_app_kh: '0987654321', bks_app_kh: '', mat_khau: '', ghi_chu: '', don_vi_van_chuyen: 'NAK', chung_tu: 'CT002', doanh_thu: 1200000 },
    { Id: 'CD003', ngay_tao: '2024-06-05', ngay_chuyen_di: '2024-06-05', gio_lay_hang: '09:30', trang_thai: 'Chờ lấy hàng', ma_khach_hang: 'KH003', kenh_hang: 'Web', loai_hinh: 'Siêu tốc', bien_kiem_soat: '51C-11111', tai_trong: '1.5 tấn', ma_tai_xe: 'NV003', dia_chi_lay_hang: '321 Hai Bà Trưng, Q1', dia_chi_tra_hang: '654 Nguyễn Trãi, Q5', sdt_app_kh: '0912345678', bks_app_kh: '', mat_khau: '', ghi_chu: 'Hàng dễ vỡ', don_vi_van_chuyen: 'Đối tác', chung_tu: '', doanh_thu: 550000 },
    { Id: 'CD004', ngay_tao: '2024-06-06', ngay_chuyen_di: '2024-06-07', gio_lay_hang: '07:00', trang_thai: 'Đã hủy', ma_khach_hang: 'KH001', kenh_hang: 'App', loai_hinh: 'Giao hàng nhanh', bien_kiem_soat: '51C-12345', tai_trong: '2.5 tấn', ma_tai_xe: 'NV001', dia_chi_lay_hang: '100 Pasteur, Q3', dia_chi_tra_hang: '200 Điện Biên Phủ, Bình Thạnh', sdt_app_kh: '0901234567', bks_app_kh: '', mat_khau: '', ghi_chu: 'Khách hủy', don_vi_van_chuyen: 'NAK', chung_tu: '', doanh_thu: 0 },
  ],
  cau_hinh: [
    { Id: 'CH001', nhom: 'trang_thai', gia_tri: 'Chờ lấy hàng', thu_tu: 1, trang_thai: 'active' },
    { Id: 'CH002', nhom: 'trang_thai', gia_tri: 'Đang giao', thu_tu: 2, trang_thai: 'active' },
    { Id: 'CH003', nhom: 'trang_thai', gia_tri: 'Hoàn thành', thu_tu: 3, trang_thai: 'active' },
    { Id: 'CH004', nhom: 'trang_thai', gia_tri: 'Đã hủy', thu_tu: 4, trang_thai: 'active' },
    { Id: 'CH005', nhom: 'kenh_hang', gia_tri: 'App', thu_tu: 1, trang_thai: 'active' },
    { Id: 'CH006', nhom: 'kenh_hang', gia_tri: 'Web', thu_tu: 2, trang_thai: 'active' },
    { Id: 'CH007', nhom: 'kenh_hang', gia_tri: 'Hotline', thu_tu: 3, trang_thai: 'active' },
    { Id: 'CH008', nhom: 'loai_hinh_xe', gia_tri: 'Xe tải thùng', thu_tu: 1, trang_thai: 'active' },
    { Id: 'CH009', nhom: 'loai_hinh_xe', gia_tri: 'Mui bạt', thu_tu: 2, trang_thai: 'active' },
    { Id: 'CH010', nhom: 'loai_hinh_xe', gia_tri: 'Bán tải', thu_tu: 3, trang_thai: 'active' },
    { Id: 'CH011', nhom: 'loai_hinh_xe', gia_tri: 'Đông lạnh', thu_tu: 4, trang_thai: 'active' },
    { Id: 'CH012', nhom: 'loai_hinh_xe', gia_tri: 'Container', thu_tu: 5, trang_thai: 'active' },
    { Id: 'CH013', nhom: 'tai_trong', gia_tri: '0.5 tấn', thu_tu: 1, trang_thai: 'active' },
    { Id: 'CH014', nhom: 'tai_trong', gia_tri: '1 tấn', thu_tu: 2, trang_thai: 'active' },
    { Id: 'CH015', nhom: 'tai_trong', gia_tri: '1.5 tấn', thu_tu: 3, trang_thai: 'active' },
    { Id: 'CH016', nhom: 'tai_trong', gia_tri: '2.5 tấn', thu_tu: 4, trang_thai: 'active' },
    { Id: 'CH017', nhom: 'tai_trong', gia_tri: '5 tấn', thu_tu: 5, trang_thai: 'active' },
    { Id: 'CH018', nhom: 'tai_trong', gia_tri: '8 tấn', thu_tu: 6, trang_thai: 'active' },
    { Id: 'CH019', nhom: 'tai_trong', gia_tri: '10 tấn', thu_tu: 7, trang_thai: 'active' },
    { Id: 'CH020', nhom: 'tai_trong', gia_tri: '15 tấn', thu_tu: 8, trang_thai: 'active' },
    { Id: 'CH021', nhom: 'so_huu', gia_tri: 'Nội bộ', thu_tu: 1, trang_thai: 'active' },
    { Id: 'CH022', nhom: 'so_huu', gia_tri: 'Đối tác', thu_tu: 2, trang_thai: 'active' },
    { Id: 'CH023', nhom: 'loai_hinh_dv', gia_tri: 'Giao hàng nhanh', thu_tu: 1, trang_thai: 'active' },
    { Id: 'CH024', nhom: 'loai_hinh_dv', gia_tri: 'Tiêu chuẩn', thu_tu: 2, trang_thai: 'active' },
    { Id: 'CH025', nhom: 'loai_hinh_dv', gia_tri: 'Siêu tốc', thu_tu: 3, trang_thai: 'active' },
    { Id: 'CH026', nhom: 'loai_hinh_dv', gia_tri: 'Tải trọng lớn', thu_tu: 4, trang_thai: 'active' },
    { Id: 'CH027', nhom: 'loai_hinh_dv', gia_tri: 'Hàng dễ vỡ', thu_tu: 5, trang_thai: 'active' },
    { Id: 'CH028', nhom: 'loai_tuyen', gia_tri: 'Nội thành', thu_tu: 1, trang_thai: 'active' },
    { Id: 'CH029', nhom: 'loai_tuyen', gia_tri: 'Liên tỉnh', thu_tu: 2, trang_thai: 'active' },
  ],
  ke_hoach: [
    { Id: 'KE001', ten_ke_hoach: 'Giao hàng ABC hàng ngày', ma_khach_hang: 'KH001', ma_bang_gia: 'BG001', loai_hinh: 'Giao hàng nhanh', bien_kiem_soat: '51C-12345', tai_trong: '2.5 tấn', ma_tai_xe: 'NV001', dia_chi_lay_hang: '123 Nguyễn Huệ, Q1', dia_chi_tra_hang: '456 Lê Văn Sỹ, Q3', gio_lay_hang: '08:00', kenh_hang: 'App', don_vi_van_chuyen: 'NAK', doanh_thu: 350000, trang_thai: 'active', thu_trong_tuan: 'T2,T3,T4,T5,T6', thoi_gian_tao: '2024-05-01T08:00:00' },
    { Id: 'KE002', ten_ke_hoach: 'Vận chuyển thực phẩm MN', ma_khach_hang: 'KH002', ma_bang_gia: 'BG002', loai_hinh: 'Tiêu chuẩn', bien_kiem_soat: '51C-67890', tai_trong: '5 tấn', ma_tai_xe: 'NV002', dia_chi_lay_hang: '789 CMT8, Q10', dia_chi_tra_hang: 'KCN Biên Hòa, Đồng Nai', gio_lay_hang: '06:00', kenh_hang: 'Hotline', don_vi_van_chuyen: 'NAK', doanh_thu: 1200000, trang_thai: 'active', thu_trong_tuan: 'T2,T3,T4,T5,T6,T7', thoi_gian_tao: '2024-05-10T10:00:00' },
    { Id: 'KE003', ten_ke_hoach: 'Giao Phát Đạt (chưa giá)', ma_khach_hang: 'KH003', ma_bang_gia: '', loai_hinh: '', bien_kiem_soat: '51C-11111', tai_trong: '1.5 tấn', ma_tai_xe: 'NV003', dia_chi_lay_hang: '321 Hai Bà Trưng, Q1', dia_chi_tra_hang: '654 Nguyễn Trãi, Q5', gio_lay_hang: '09:00', kenh_hang: 'Web', don_vi_van_chuyen: 'Đối tác', doanh_thu: 0, trang_thai: 'active', thu_trong_tuan: 'T2,T4,T6', thoi_gian_tao: '2024-06-01T14:00:00' },
  ],
};

let mockCounters = { chuyen_di: 4, khach_hang: 3, phuong_tien: 4, bang_gia: 5, nhan_vien: 3, cau_hinh: 29, ke_hoach: 3 };

function getMockNextId(sheet) {
  const prefixes = { chuyen_di: 'CD', khach_hang: 'KH', phuong_tien: 'PT', bang_gia: 'BG', nhan_vien: 'NV', cau_hinh: 'CH', ke_hoach: 'KE' };
  mockCounters[sheet] = (mockCounters[sheet] || 0) + 1;
  return `${prefixes[sheet]}${String(mockCounters[sheet]).padStart(3, '0')}`;
}

// ─── API FUNCTIONS ──────────────────────────────────
async function delay(ms = 300) {
  return new Promise(r => setTimeout(r, ms));
}

export async function fetchSheet(sheetName) {
  if (USE_MOCK) {
    await delay();
    return { success: true, data: [...(mockDB[sheetName] || [])] };
  }
  const res = await fetch(`${API_BASE}?action=read&sheet=${sheetName}`);
  return res.json();
}

export async function getNextId(sheetName) {
  if (USE_MOCK) {
    await delay(100);
    return { success: true, nextId: getMockNextId(sheetName) };
  }
  const res = await fetch(`${API_BASE}?action=nextId&sheet=${sheetName}`);
  return res.json();
}

export async function createRecord(sheetName, data) {
  if (USE_MOCK) {
    await delay(400);
    mockDB[sheetName] = mockDB[sheetName] || [];
    mockDB[sheetName].push({ ...data, _rowIndex: mockDB[sheetName].length + 2 });
    return { success: true, message: 'Created', id: data.Id };
  }
  const res = await fetch(API_BASE, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ action: 'create', sheet: sheetName, data }),
  });
  return res.json();
}

export async function updateRecord(sheetName, rowIndex, data) {
  if (USE_MOCK) {
    await delay(400);
    const arr = mockDB[sheetName] || [];
    const idx = arr.findIndex(r => r.Id === data.Id);
    if (idx !== -1) arr[idx] = { ...arr[idx], ...data };
    return { success: true, message: 'Updated' };
  }
  const res = await fetch(API_BASE, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ action: 'update', sheet: sheetName, rowIndex, data }),
  });
  return res.json();
}

export async function deleteRecord(sheetName, rowIndex, id) {
  if (USE_MOCK) {
    await delay(400);
    const arr = mockDB[sheetName] || [];
    const idx = arr.findIndex(r => r.Id === id);
    if (idx !== -1) arr.splice(idx, 1);
    return { success: true, message: 'Deleted' };
  }
  const res = await fetch(API_BASE, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ action: 'delete', sheet: sheetName, rowIndex }),
  });
  return res.json();
}
