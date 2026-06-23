import { useEffect, useState, useMemo } from 'react';
import { Plus, Search, Pencil, Trash2 } from 'lucide-react';
import { fetchSheet, createRecord, updateRecord, deleteRecord, getNextId } from '../services/api';
import Modal from '../components/Modal';
import toast from 'react-hot-toast';

export default function PhuongTien() {
  const [data, setData] = useState([]);
  const [staff, setStaff] = useState([]);
  const [config, setConfig] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [form, setForm] = useState({});
  const [saving, setSaving] = useState(false);

  useEffect(() => { load(); }, []);

  async function load() {
    setLoading(true);
    try {
      const [pt, nv, ch] = await Promise.all([
        fetchSheet('phuong_tien'), fetchSheet('nhan_vien'), fetchSheet('cau_hinh'),
      ]);
      setData(pt.data || []);
      setStaff(nv.data || []);
      setConfig(ch.data || []);
    } catch (e) { toast.error('Lỗi tải dữ liệu'); }
    finally { setLoading(false); }
  }

  const cfgGet = (nhom) => config.filter(c => c.nhom === nhom && c.trang_thai === 'active')
    .sort((a, b) => (a.thu_tu || 0) - (b.thu_tu || 0)).map(c => c.gia_tri);

  const LOAI_HINH = cfgGet('loai_hinh_xe').length > 0 ? cfgGet('loai_hinh_xe') : ['Xe tải thùng', 'Mui bạt', 'Đông lạnh', 'Container'];
  const TAI_TRONG = cfgGet('tai_trong').length > 0 ? cfgGet('tai_trong') : ['1 tấn', '2.5 tấn', '5 tấn', '10 tấn'];
  const SO_HUU = cfgGet('so_huu').length > 0 ? cfgGet('so_huu') : ['Công ty', 'Đối tác'];

  const filtered = useMemo(() => {
    if (!search) return data;
    const q = search.toLowerCase();
    return data.filter(r => Object.values(r).some(v => String(v || '').toLowerCase().includes(q)));
  }, [data, search]);

  function getDriverName(id) { return staff.find(s => s.Id === id)?.ten_nhan_vien || ''; }

  const filteredStaffForForm = useMemo(() => {
    if (form.so_huu === 'Đối tác') return staff.filter(s => s.chuc_danh === 'Đối tác');
    if (form.so_huu === 'Nội bộ') return staff.filter(s => s.chuc_danh !== 'Đối tác');
    return staff;
  }, [staff, form.so_huu]);

  async function openCreate() {
    const res = await getNextId('phuong_tien');
    setForm({ Id: res.nextId, bien_kiem_soat: '', loai_hinh: '', tai_trong: '', so_huu: '', ma_tai_xe: '', thoi_gian_tao: new Date().toISOString(), ngay_tao: new Date().toISOString().split('T')[0] });
    setEditItem(null);
    setShowModal(true);
  }

  function openEdit(item) { setForm({ ...item }); setEditItem(item); setShowModal(true); }

  async function handleSave(e) {
    e.preventDefault();
    if (!form.bien_kiem_soat) { toast.error('Vui lòng nhập biển kiểm soát'); return; }
    setSaving(true);
    try {
      if (editItem) {
        await updateRecord('phuong_tien', editItem._rowIndex, form);
        toast.success('Cập nhật thành công');
      } else {
        await createRecord('phuong_tien', form);
        toast.success('Tạo mới thành công');
      }
      setShowModal(false);
      load();
    } catch (e) { toast.error('Lỗi lưu'); }
    finally { setSaving(false); }
  }

  async function handleDelete(item) {
    if (!confirm(`Xóa ${item.bien_kiem_soat}?`)) return;
    try {
      await deleteRecord('phuong_tien', item._rowIndex, item.Id);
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
          </div>
          <button className="btn btn-primary" onClick={openCreate}><Plus size={18} /> Thêm mới</button>
        </div>

        <div className="table-wrapper">
          <table>
            <thead><tr>
              <th>Mã</th><th>Biển kiểm soát</th><th>Loại hình</th><th>Tải trọng</th><th>Tài xế</th><th>Sở hữu</th><th style={{ width: 80 }}>Thao tác</th>
            </tr></thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr><td colSpan={7}><div className="empty-state"><p>Không có dữ liệu</p></div></td></tr>
              ) : filtered.map(r => (
                <tr key={r.Id}>
                  <td style={{ fontWeight: 600, color: 'var(--accent)' }}>{r.Id}</td>
                  <td style={{ fontWeight: 600 }}>{r.bien_kiem_soat}</td>
                  <td>{r.loai_hinh}</td>
                  <td>{r.tai_trong}</td>
                  <td>{getDriverName(r.ma_tai_xe) || <span style={{ color: 'var(--text-muted)' }}>—</span>}</td>
                  <td><span className={`badge ${r.so_huu === 'Nội bộ' ? 'badge-info' : 'badge-warning'}`}>{r.so_huu}</span></td>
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
        <Modal title={editItem ? `Sửa ${form.bien_kiem_soat}` : 'Thêm phương tiện'}
          onClose={() => setShowModal(false)}
          footer={<>
            <button className="btn btn-ghost" onClick={() => setShowModal(false)}>Hủy</button>
            <button className="btn btn-primary" onClick={handleSave} disabled={saving}>
              {saving ? 'Đang lưu...' : (editItem ? 'Cập nhật' : 'Tạo mới')}
            </button>
          </>}>
          <form onSubmit={handleSave}>
            <div className="form-row">
              <div className="form-group">
                <label>Mã PT</label>
                <input className="form-control" value={form.Id} readOnly style={{ opacity: 0.6 }} />
              </div>
              <div className="form-group">
                <label>Biển kiểm soát <span className="required">*</span></label>
                <input className="form-control" value={form.bien_kiem_soat} onChange={e => setForm({ ...form, bien_kiem_soat: e.target.value })} required />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Loại hình</label>
                <select className="form-control" value={form.loai_hinh} onChange={e => setForm({ ...form, loai_hinh: e.target.value })}>
                  <option value="">-- Chọn --</option>
                  {LOAI_HINH.map(l => <option key={l}>{l}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label>Tải trọng</label>
                <select className="form-control" value={form.tai_trong} onChange={e => setForm({ ...form, tai_trong: e.target.value })}>
                  <option value="">-- Chọn --</option>
                  {TAI_TRONG.map(l => <option key={l}>{l}</option>)}
                </select>
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Sở hữu</label>
                <select className="form-control" value={form.so_huu} onChange={e => setForm({ ...form, so_huu: e.target.value, ma_tai_xe: '' })}>
                  <option value="">-- Chọn --</option>
                  {SO_HUU.map(l => <option key={l}>{l}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label>Tài xế phụ trách {form.so_huu && <span style={{ fontSize: '0.72rem', color: 'var(--accent)' }}>({filteredStaffForForm.length})</span>}</label>
                <select className="form-control" value={form.ma_tai_xe || ''} onChange={e => setForm({ ...form, ma_tai_xe: e.target.value })}>
                  <option value="">-- Chưa gán --</option>
                  {filteredStaffForForm.map(s => <option key={s.Id} value={s.Id}>{s.ten_nhan_vien} ({s.chuc_danh})</option>)}
                </select>
              </div>
            </div>
          </form>
        </Modal>
      )}
    </>
  );
}
