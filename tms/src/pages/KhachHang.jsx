import CrudPage from '../components/CrudPage';

const fields = [
  { key: 'Id', label: 'Mã KH', readOnly: true },
  { key: 'ten_khach_hang', label: 'Tên khách hàng', required: true },
  { key: 'mst', label: 'Mã số thuế' },
  { key: 'email', label: 'Email', type: 'email' },
  { key: 'so_dien_thoai', label: 'Số điện thoại' },
  { key: 'dia_chi', label: 'Địa chỉ' },
];

const columns = [
  { key: 'Id', label: 'Mã', style: { fontWeight: 600, color: 'var(--accent)' } },
  { key: 'ten_khach_hang', label: 'Tên khách hàng', style: { fontWeight: 500 } },
  { key: 'mst', label: 'MST' },
  { key: 'so_dien_thoai', label: 'SĐT' },
  { key: 'email', label: 'Email' },
  { key: 'dia_chi', label: 'Địa chỉ', style: { maxWidth: 200, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' } },
];

export default function KhachHang() {
  return <CrudPage sheetName="khach_hang" title="Khách hàng" fields={fields} columns={columns} />;
}
