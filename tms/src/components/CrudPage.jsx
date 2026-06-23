import { useEffect, useState, useMemo } from 'react';
import { Plus, Search, Pencil, Trash2 } from 'lucide-react';
import { fetchSheet, createRecord, updateRecord, deleteRecord, getNextId } from '../services/api';
import Modal from '../components/Modal';
import toast from 'react-hot-toast';

export default function CrudPage({ sheetName, title, fields, columns }) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [form, setForm] = useState({});
  const [saving, setSaving] = useState(false);

  useEffect(() => { load(); }, [sheetName]);

  async function load() {
    setLoading(true);
    try {
      const res = await fetchSheet(sheetName);
      setData(res.data || []);
    } catch (e) { toast.error('Lỗi tải dữ liệu'); }
    finally { setLoading(false); }
  }

  const filtered = useMemo(() => {
    if (!search) return data;
    const q = search.toLowerCase();
    return data.filter(r => Object.values(r).some(v => String(v || '').toLowerCase().includes(q)));
  }, [data, search]);

  async function openCreate() {
    const res = await getNextId(sheetName);
    const empty = { Id: res.nextId };
    fields.forEach(f => { if (f.key !== 'Id') empty[f.key] = f.default || ''; });
    empty.thoi_gian_tao = new Date().toISOString();
    empty.nguoi_tao = empty.nguoi_tao || 'Admin';
    setForm(empty);
    setEditItem(null);
    setShowModal(true);
  }

  function openEdit(item) {
    setForm({ ...item });
    setEditItem(item);
    setShowModal(true);
  }

  async function handleSave(e) {
    e.preventDefault();
    const required = fields.filter(f => f.required);
    for (const f of required) {
      if (!form[f.key]) { toast.error(`${f.label} là bắt buộc`); return; }
    }
    setSaving(true);
    try {
      if (editItem) {
        await updateRecord(sheetName, editItem._rowIndex, form);
        toast.success('Cập nhật thành công');
      } else {
        await createRecord(sheetName, form);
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
      await deleteRecord(sheetName, item._rowIndex, item.Id);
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
              {columns.map(c => <th key={c.key}>{c.label}</th>)}
              <th style={{ width: 80 }}>Thao tác</th>
            </tr></thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr><td colSpan={columns.length + 1}><div className="empty-state"><p>Không có dữ liệu</p></div></td></tr>
              ) : filtered.map(r => (
                <tr key={r.Id}>
                  {columns.map(c => (
                    <td key={c.key} style={c.style}>
                      {c.render ? c.render(r[c.key], r) : r[c.key]}
                    </td>
                  ))}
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
        <Modal title={editItem ? `Sửa ${form.Id}` : `Thêm ${title}`}
          onClose={() => setShowModal(false)}
          footer={<>
            <button className="btn btn-ghost" onClick={() => setShowModal(false)}>Hủy</button>
            <button className="btn btn-primary" onClick={handleSave} disabled={saving}>
              {saving ? 'Đang lưu...' : (editItem ? 'Cập nhật' : 'Tạo mới')}
            </button>
          </>}>
          <form onSubmit={handleSave}>
            {fields.map(f => (
              <div className="form-group" key={f.key}>
                <label>{f.label} {f.required && <span className="required">*</span>}</label>
                {f.type === 'select' ? (
                  <select className="form-control" value={form[f.key] || ''} onChange={e => setForm({ ...form, [f.key]: e.target.value })}
                    disabled={f.readOnly}>
                    <option value="">-- Chọn --</option>
                    {(f.options || []).map(o => <option key={o} value={o}>{o}</option>)}
                  </select>
                ) : f.type === 'textarea' ? (
                  <textarea className="form-control" value={form[f.key] || ''} onChange={e => setForm({ ...form, [f.key]: e.target.value })} />
                ) : (
                  <input type={f.type || 'text'} className="form-control" value={form[f.key] || ''}
                    onChange={e => setForm({ ...form, [f.key]: e.target.value })}
                    readOnly={f.readOnly} style={f.readOnly ? { opacity: 0.6 } : {}} />
                )}
              </div>
            ))}
          </form>
        </Modal>
      )}
    </>
  );
}
