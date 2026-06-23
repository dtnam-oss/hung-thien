import { useEffect, useState, useMemo } from 'react';
import { Plus, Search, Pencil, Trash2, Settings2, Tag } from 'lucide-react';
import { fetchSheet, createRecord, updateRecord, deleteRecord, getNextId } from '../services/api';
import Modal from '../components/Modal';
import toast from 'react-hot-toast';

const NHOM_LABELS = {
  trang_thai: 'Trạng thái chuyến đi',
  kenh_hang: 'Kênh hàng',
  loai_hinh_xe: 'Loại hình xe',
  tai_trong: 'Tải trọng',
  so_huu: 'Sở hữu',
  loai_hinh_dv: 'Loại hình dịch vụ',
  loai_tuyen: 'Loại tuyến',
};

const NHOM_COLORS = {
  trang_thai: 'badge-warning',
  kenh_hang: 'badge-info',
  loai_hinh_xe: 'badge-success',
  tai_trong: 'badge-default',
  so_huu: 'badge-danger',
  loai_hinh_dv: 'badge-info',
  loai_tuyen: 'badge-success',
};

export default function CauHinh() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filterNhom, setFilterNhom] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [form, setForm] = useState({});
  const [saving, setSaving] = useState(false);

  useEffect(() => { load(); }, []);

  async function load() {
    setLoading(true);
    try {
      const res = await fetchSheet('cau_hinh');
      setData(res.data || []);
    } catch (e) { toast.error('Lỗi tải dữ liệu'); }
    finally { setLoading(false); }
  }

  const nhomList = useMemo(() => [...new Set(data.map(r => r.nhom))].sort(), [data]);

  const filtered = useMemo(() => {
    let rows = data;
    if (filterNhom) rows = rows.filter(r => r.nhom === filterNhom);
    if (search) {
      const q = search.toLowerCase();
      rows = rows.filter(r => [r.Id, r.nhom, r.gia_tri].some(v => String(v || '').toLowerCase().includes(q)));
    }
    return rows.sort((a, b) => {
      if (a.nhom !== b.nhom) return a.nhom.localeCompare(b.nhom);
      return (a.thu_tu || 0) - (b.thu_tu || 0);
    });
  }, [data, search, filterNhom]);

  const groupedCounts = useMemo(() => {
    const counts = {};
    data.forEach(r => { counts[r.nhom] = (counts[r.nhom] || 0) + 1; });
    return counts;
  }, [data]);

  async function openCreate() {
    const res = await getNextId('cau_hinh');
    setForm({ Id: res.nextId, nhom: filterNhom || '', gia_tri: '', thu_tu: '', trang_thai: 'active' });
    setEditItem(null);
    setShowModal(true);
  }

  function openEdit(item) { setForm({ ...item }); setEditItem(item); setShowModal(true); }

  async function handleSave(e) {
    e.preventDefault();
    if (!form.nhom || !form.gia_tri) { toast.error('Nhóm và Giá trị là bắt buộc'); return; }
    setSaving(true);
    try {
      if (editItem) {
        await updateRecord('cau_hinh', editItem._rowIndex, form);
        toast.success('Cập nhật thành công');
      } else {
        await createRecord('cau_hinh', form);
        toast.success('Tạo mới thành công');
      }
      setShowModal(false);
      load();
    } catch (e) { toast.error('Lỗi lưu'); }
    finally { setSaving(false); }
  }

  async function handleDelete(item) {
    if (!confirm(`Xóa "${item.gia_tri}" khỏi nhóm "${NHOM_LABELS[item.nhom] || item.nhom}"?`)) return;
    try {
      await deleteRecord('cau_hinh', item._rowIndex, item.Id);
      toast.success('Đã xóa');
      load();
    } catch (e) { toast.error('Lỗi xóa'); }
  }

  if (loading) return <div className="loading-center"><div className="spinner" /></div>;

  return (
    <>
      {/* Group summary cards */}
      <div className="stats-grid" style={{ marginBottom: 20 }}>
        {Object.entries(NHOM_LABELS).map(([key, label]) => (
          <div key={key} className="stat-card" style={{ cursor: 'pointer', border: filterNhom === key ? '1px solid var(--accent)' : undefined }}
            onClick={() => setFilterNhom(filterNhom === key ? '' : key)}>
            <div className="stat-icon blue"><Tag size={20} /></div>
            <div className="stat-info">
              <h4>{groupedCounts[key] || 0}</h4>
              <p>{label}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="card">
        <div className="card-header">
          <div className="toolbar" style={{ flex: 1 }}>
            <div className="search-box">
              <Search />
              <input placeholder="Tìm kiếm..." value={search} onChange={e => setSearch(e.target.value)} />
            </div>
            <select className="filter-select" value={filterNhom} onChange={e => setFilterNhom(e.target.value)}>
              <option value="">Tất cả nhóm</option>
              {nhomList.map(n => <option key={n} value={n}>{NHOM_LABELS[n] || n} ({groupedCounts[n] || 0})</option>)}
            </select>
          </div>
          <button className="btn btn-primary" onClick={openCreate}><Plus size={18} /> Thêm mới</button>
        </div>

        <div className="table-wrapper">
          <table>
            <thead><tr>
              <th>Mã</th><th>Nhóm</th><th>Giá trị</th><th>Thứ tự</th><th>Trạng thái</th><th style={{ width: 80 }}>Thao tác</th>
            </tr></thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr><td colSpan={6}><div className="empty-state"><p>Không có dữ liệu</p></div></td></tr>
              ) : filtered.map(r => (
                <tr key={r.Id}>
                  <td style={{ fontWeight: 600, color: 'var(--accent)' }}>{r.Id}</td>
                  <td><span className={`badge ${NHOM_COLORS[r.nhom] || 'badge-default'}`}>{NHOM_LABELS[r.nhom] || r.nhom}</span></td>
                  <td style={{ fontWeight: 500 }}>{r.gia_tri}</td>
                  <td>{r.thu_tu}</td>
                  <td>
                    <span className={`badge ${r.trang_thai === 'active' ? 'badge-success' : 'badge-danger'}`}>
                      {r.trang_thai === 'active' ? 'Hoạt động' : 'Tắt'}
                    </span>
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
        <Modal title={editItem ? `Sửa ${form.Id}` : 'Thêm cấu hình'}
          onClose={() => setShowModal(false)}
          footer={<>
            <button className="btn btn-ghost" onClick={() => setShowModal(false)}>Hủy</button>
            <button className="btn btn-primary" onClick={handleSave} disabled={saving}>
              {saving ? 'Đang lưu...' : (editItem ? 'Cập nhật' : 'Tạo mới')}
            </button>
          </>}>
          <form onSubmit={handleSave}>
            <div className="form-group">
              <label>Mã</label>
              <input className="form-control" value={form.Id} readOnly style={{ opacity: 0.6 }} />
            </div>
            <div className="form-group">
              <label>Nhóm <span className="required">*</span></label>
              <select className="form-control" value={form.nhom} onChange={e => setForm({ ...form, nhom: e.target.value })} required>
                <option value="">-- Chọn nhóm --</option>
                {Object.entries(NHOM_LABELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
              </select>
              <input className="form-control" placeholder="Hoặc nhập nhóm mới..." value={!Object.keys(NHOM_LABELS).includes(form.nhom) ? form.nhom : ''}
                onChange={e => setForm({ ...form, nhom: e.target.value })} style={{ marginTop: 8 }} />
            </div>
            <div className="form-group">
              <label>Giá trị <span className="required">*</span></label>
              <input className="form-control" value={form.gia_tri} onChange={e => setForm({ ...form, gia_tri: e.target.value })} required />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Thứ tự</label>
                <input type="number" className="form-control" value={form.thu_tu} onChange={e => setForm({ ...form, thu_tu: e.target.value })} />
              </div>
              <div className="form-group">
                <label>Trạng thái</label>
                <select className="form-control" value={form.trang_thai} onChange={e => setForm({ ...form, trang_thai: e.target.value })}>
                  <option value="active">Hoạt động</option>
                  <option value="inactive">Tắt</option>
                </select>
              </div>
            </div>
          </form>
        </Modal>
      )}
    </>
  );
}
