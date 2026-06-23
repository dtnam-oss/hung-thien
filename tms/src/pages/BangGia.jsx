import { useEffect, useState, useMemo } from 'react';
import { Plus, Search, Pencil, Trash2 } from 'lucide-react';
import { fetchSheet, createRecord, updateRecord, deleteRecord, getNextId } from '../services/api';
import Modal from '../components/Modal';
import toast from 'react-hot-toast';

const fmt = n => new Intl.NumberFormat('vi-VN').format(n);

export default function BangGia() {
  const [data, setData] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [config, setConfig] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filterKH, setFilterKH] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [form, setForm] = useState({});
  const [saving, setSaving] = useState(false);

  useEffect(() => { load(); }, []);

  async function load() {
    setLoading(true);
    try {
      const [bg, kh, ch] = await Promise.all([
        fetchSheet('bang_gia'), fetchSheet('khach_hang'), fetchSheet('cau_hinh'),
      ]);
      setData(bg.data || []);
      setCustomers(kh.data || []);
      setConfig(ch.data || []);
    } catch (e) { toast.error('Lỗi tải dữ liệu'); }
    finally { setLoading(false); }
  }

  const cfgGet = (nhom) => config.filter(c => c.nhom === nhom && c.trang_thai === 'active')
    .sort((a, b) => (a.thu_tu || 0) - (b.thu_tu || 0)).map(c => c.gia_tri);

  const LOAI_HINH = cfgGet('loai_hinh_dv').length > 0 ? cfgGet('loai_hinh_dv') : ['Giao hàng nhanh', 'Tiêu chuẩn', 'Siêu tốc'];
  const LOAI_TUYEN = cfgGet('loai_tuyen').length > 0 ? cfgGet('loai_tuyen') : ['Nội thành', 'Liên tỉnh'];

  const filtered = useMemo(() => {
    let rows = data;
    if (filterKH) rows = rows.filter(r => r.ma_khach_hang === filterKH);
    if (search) {
      const q = search.toLowerCase();
      rows = rows.filter(r => Object.values(r).some(v => String(v || '').toLowerCase().includes(q)));
    }
    return rows;
  }, [data, search, filterKH]);

  function getCustomerName(id) { return customers.find(c => c.Id === id)?.ten_khach_hang || id || '—'; }

  async function openCreate() {
    const res = await getNextId('bang_gia');
    setForm({ Id: res.nextId, ten_bang_gia: '', loai_hinh: '', don_gia: '', loai_tuyen: '', ma_khach_hang: '', thoi_gian_tao: new Date().toISOString(), nguoi_tao: 'Admin' });
    setEditItem(null);
    setShowModal(true);
  }

  function openEdit(item) { setForm({ ...item }); setEditItem(item); setShowModal(true); }

  async function handleSave(e) {
    e.preventDefault();
    if (!form.ten_bang_gia || !form.loai_hinh || !form.don_gia) {
      toast.error('Vui lòng nhập đầy đủ Tên, Loại hình và Đơn giá');
      return;
    }
    setSaving(true);
    try {
      if (editItem) {
        await updateRecord('bang_gia', editItem._rowIndex, form);
        toast.success('Cập nhật thành công');
      } else {
        await createRecord('bang_gia', form);
        toast.success('Tạo mới thành công');
      }
      setShowModal(false);
      load();
    } catch (e) { toast.error('Lỗi lưu'); }
    finally { setSaving(false); }
  }

  async function handleDelete(item) {
    if (!confirm(`Xóa ${item.Id}?`)) return;
    try {
      await deleteRecord('bang_gia', item._rowIndex, item.Id);
      toast.success('Đã xóa');
      load();
    } catch (e) { toast.error('Lỗi xóa'); }
  }

  if (loading) return <div className="loading-center"><div className="spinner" /></div>;

  return (
    <>
      <div className="card">
        <div className="card-header">
          <div className="toolbar" style={{ flex: 1 }}>
            <div className="search-box">
              <Search />
              <input placeholder="Tìm kiếm..." value={search} onChange={e => setSearch(e.target.value)} />
            </div>
            <select className="filter-select" value={filterKH} onChange={e => setFilterKH(e.target.value)}>
              <option value="">Tất cả khách hàng</option>
              {customers.map(c => <option key={c.Id} value={c.Id}>{c.ten_khach_hang}</option>)}
            </select>
          </div>
          <button className="btn btn-primary" onClick={openCreate}><Plus size={18} /> Thêm mới</button>
        </div>

        <div className="table-wrapper">
          <table>
            <thead><tr>
              <th>Mã</th><th>Tên bảng giá</th><th>Loại hình</th><th>Đơn giá</th><th>Loại tuyến</th><th>Khách hàng</th><th style={{ width: 80 }}>Thao tác</th>
            </tr></thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr><td colSpan={7}><div className="empty-state"><p>Không có dữ liệu</p></div></td></tr>
              ) : filtered.map(r => (
                <tr key={r.Id}>
                  <td style={{ fontWeight: 600, color: 'var(--accent)' }}>{r.Id}</td>
                  <td style={{ fontWeight: 500 }}>{r.ten_bang_gia}</td>
                  <td>{r.loai_hinh}</td>
                  <td><span style={{ fontWeight: 600 }}>{fmt(r.don_gia || 0)}đ</span></td>
                  <td><span className={`badge ${r.loai_tuyen === 'Nội thành' ? 'badge-info' : 'badge-success'}`}>{r.loai_tuyen}</span></td>
                  <td style={{ maxWidth: 160, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}
                    title={getCustomerName(r.ma_khach_hang)}>
                    {getCustomerName(r.ma_khach_hang)}
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: 4 }}>
                      <button className="btn-icon" title="Sửa" onClick={() => openEdit(r)}><Pencil size={16} /></button>
                      <button className="btn-icon danger" title="Xóa" onClick={() => handleDelete(r)}><Trash2 size={16} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <Modal title={editItem ? `Sửa ${form.Id}` : 'Thêm bảng giá'}
          onClose={() => setShowModal(false)}
          footer={<>
            <button className="btn btn-ghost" onClick={() => setShowModal(false)}>Hủy</button>
            <button className="btn btn-primary" onClick={handleSave} disabled={saving}>
              {saving ? 'Đang lưu...' : (editItem ? 'Cập nhật' : 'Tạo mới')}
            </button>
          </>}>
          <form onSubmit={handleSave}>
            <div className="form-group">
              <label>Mã BG</label>
              <input className="form-control" value={form.Id} readOnly style={{ opacity: 0.6 }} />
            </div>
            <div className="form-group">
              <label>Tên bảng giá <span className="required">*</span></label>
              <input className="form-control" value={form.ten_bang_gia} onChange={e => setForm({ ...form, ten_bang_gia: e.target.value })} required />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Loại hình <span className="required">*</span></label>
                <select className="form-control" value={form.loai_hinh} onChange={e => setForm({ ...form, loai_hinh: e.target.value })} required>
                  <option value="">-- Chọn --</option>
                  {LOAI_HINH.map(l => <option key={l}>{l}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label>Đơn giá (VND) <span className="required">*</span></label>
                <input type="number" className="form-control" value={form.don_gia} onChange={e => setForm({ ...form, don_gia: e.target.value })} required />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Loại tuyến</label>
                <select className="form-control" value={form.loai_tuyen} onChange={e => setForm({ ...form, loai_tuyen: e.target.value })}>
                  <option value="">-- Chọn --</option>
                  {LOAI_TUYEN.map(l => <option key={l}>{l}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label>Khách hàng</label>
                <select className="form-control" value={form.ma_khach_hang} onChange={e => setForm({ ...form, ma_khach_hang: e.target.value })}>
                  <option value="">-- Tất cả --</option>
                  {customers.map(c => <option key={c.Id} value={c.Id}>{c.Id} - {c.ten_khach_hang}</option>)}
                </select>
              </div>
            </div>
          </form>
        </Modal>
      )}
    </>
  );
}
