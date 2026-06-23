import CrudPage from '../components/CrudPage';

const fields = [
  { key: 'Id', label: 'Mã NV', readOnly: true },
  { key: 'ten_nhan_vien', label: 'Tên nhân viên', required: true },
  { key: 'so_dien_thoai', label: 'Số điện thoại' },
  { key: 'email', label: 'Email', type: 'email' },
];

const columns = [
  { key: 'Id', label: 'Mã', style: { fontWeight: 600, color: 'var(--accent)' } },
  { key: 'ten_nhan_vien', label: 'Tên nhân viên', style: { fontWeight: 500 } },
  { key: 'so_dien_thoai', label: 'SĐT' },
  { key: 'email', label: 'Email' },
];

export default function NhanVien() {
  return <CrudPage sheetName="nhan_vien" title="Nhân viên" fields={fields} columns={columns} />;
}
