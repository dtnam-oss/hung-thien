import { useEffect, useState, useMemo } from 'react';
import { Plus, Search, Pencil, Trash2, Archive, Eye } from 'lucide-react';
import { fetchSheet, createRecord, updateRecord, deleteRecord, getNextId } from '../services/api';
import Modal from '../components/Modal';
import AddressInput from '../components/AddressInput';
import toast from 'react-hot-toast';

const statusBadgeMap = { 'Hoàn thành': 'badge-success', 'Đang giao': 'badge-info', 'Chờ lấy hàng': 'badge-warning', 'Đã hủy': 'badge-danger' };

const statusBadge = (s) => {
  return <span className={`badge ${statusBadgeMap[s] || 'badge-default'}`}>{s}</span>;
};

const fmt = n => new Intl.NumberFormat('vi-VN').format(n);

const emptyForm = {
  Id: '', ngay_tao: '', ngay_chuyen_di: '', gio_lay_hang: '', trang_thai: 'Chờ lấy hàng',
  ma_khach_hang: '', kenh_hang: '', loai_hinh: '', ma_bang_gia: '', bien_kiem_soat: '', tai_trong: '',
  ma_tai_xe: '', dia_chi_lay_hang: '', dia_chi_tra_hang: '', sdt_app_kh: '', bks_app_kh: '',
  mat_khau: '', ghi_chu: '', don_vi_van_chuyen: 'Nội bộ', chung_tu: '', doanh_thu: '',
};

export default function ChuyenDi() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const [showArchive, setShowArchive] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [showDetail, setShowDetail] = useState(null);
  const [editItem, setEditItem] = useState(null);
  const [form, setForm] = useState({ ...emptyForm });
  const [saving, setSaving] = useState(false);

  const [customers, setCustomers] = useState([]);
  const [vehicles, setVehicles] = useState([]);
  const [staff, setStaff] = useState([]);
  const [prices, setPrices] = useState([]);
  const [config, setConfig] = useState([]);

  useEffect(() => { loadAll(); }, []);

  async function loadAll() {
    setLoading(true);
    try {
      const [trips, kh, pt, nv, bg, ch] = await Promise.all([
        fetchSheet('chuyen_di'), fetchSheet('khach_hang'),
        fetchSheet('phuong_tien'), fetchSheet('nhan_vien'), fetchSheet('bang_gia'),
        fetchSheet('cau_hinh'),
      ]);
      setData(trips.data || []);
      setCustomers(kh.data || []);
      setVehicles(pt.data || []);
      setStaff(nv.data || []);
      setPrices(bg.data || []);
      setConfig(ch.data || []);
    } catch (e) { toast.error('Lỗi tải dữ liệu'); }
    finally { setLoading(false); }
  }

  const filtered = useMemo(() => {
    let rows = data;
    if (showArchive) {
      rows = rows.filter(r => r.trang_thai === 'Hoàn thành' || r.trang_thai === 'Đã hủy');
    } else {
      rows = rows.filter(r => r.trang_thai !== 'Hoàn thành' && r.trang_thai !== 'Đã hủy');
    }
    if (filterStatus) rows = rows.filter(r => r.trang_thai === filterStatus);
    if (search) {
      const q = search.toLowerCase();
      rows = rows.filter(r =>
        [r.Id, r.ma_khach_hang, r.bien_kiem_soat, r.dia_chi_lay_hang, r.dia_chi_tra_hang, r.ma_tai_xe]
          .some(v => String(v || '').toLowerCase().includes(q))
      );
    }
    return rows;
  }, [data, search, filterStatus, showArchive]);

  function getCustomerName(id) { return customers.find(c => c.Id === id)?.ten_khach_hang || id; }
  function getDriverName(id) { return staff.find(s => s.Id === id)?.ten_nhan_vien || id; }

  const cfgGet = (nhom) => config.filter(c => c.nhom === nhom && c.trang_thai === 'active').sort((a, b) => (a.thu_tu || 0) - (b.thu_tu || 0)).map(c => c.gia_tri);
  const STATUSES = cfgGet('trang_thai').length > 0 ? cfgGet('trang_thai') : ['Chờ lấy hàng', 'Đang giao', 'Hoàn thành', 'Đã hủy'];
  const CHANNELS = cfgGet('kenh_hang').length > 0 ? cfgGet('kenh_hang') : ['App', 'Web', 'Hotline'];

  const filteredPrices = useMemo(() => {
    if (!form.ma_khach_hang) return [];
    return prices.filter(p => p.ma_khach_hang === form.ma_khach_hang);
  }, [prices, form.ma_khach_hang]);

  async function openCreate() {
    const res = await getNextId('chuyen_di');
    setForm({ ...emptyForm, Id: res.nextId, ngay_tao: new Date().toISOString().split('T')[0] });
    setEditItem(null);
    setShowModal(true);
  }

  function openEdit(item) {
    setForm({ ...item });
    setEditItem(item);
    setShowModal(true);
  }

  function handleVehicleChange(bks) {
    const v = vehicles.find(x => x.bien_kiem_soat === bks);
    setForm(f => ({ ...f, bien_kiem_soat: bks, tai_trong: v?.tai_trong || '', ma_tai_xe: v?.ma_tai_xe || f.ma_tai_xe }));
  }

  function handleDonViChange(val) {
    setForm(f => ({ ...f, don_vi_van_chuyen: val, bien_kiem_soat: '', tai_trong: '', ma_tai_xe: '' }));
  }

  const filteredVehicles = useMemo(() => {
    if (!form.don_vi_van_chuyen) return vehicles;
    return vehicles.filter(v => v.so_huu === form.don_vi_van_chuyen);
  }, [vehicles, form.don_vi_van_chuyen]);

  const filteredStaff = useMemo(() => {
    if (form.don_vi_van_chuyen === 'Đối tác') return staff.filter(s => s.chuc_danh === 'Đối tác');
    return staff.filter(s => s.chuc_danh !== 'Đối tác');
  }, [staff, form.don_vi_van_chuyen]);

  function handleCustomerChange(maKH) {
    setForm(f => ({ ...f, ma_khach_hang: maKH, loai_hinh: '', ma_bang_gia: '', doanh_thu: '' }));
  }

  function handleServiceChange(bgId) {
    const bg = prices.find(p => p.Id === bgId);
    setForm(f => ({ ...f, ma_bang_gia: bgId, loai_hinh: bg?.loai_hinh || '', doanh_thu: bg?.don_gia || f.doanh_thu }));
  }

  async function handleSave(e) {
    e.preventDefault();
    if (!form.ma_khach_hang || !form.bien_kiem_soat) {
      toast.error('Vui lòng chọn Khách hàng và Phương tiện');
      return;
    }
    setSaving(true);
    try {
      if (editItem) {
        await updateRecord('chuyen_di', editItem._rowIndex, form);
        toast.success('Cập nhật thành công');
      } else {
        await createRecord('chuyen_di', form);
        toast.success('Tạo chuyến đi thành công');
      }
      setShowModal(false);
      loadAll();
    } catch (e) { toast.error('Lỗi lưu dữ liệu'); }
    finally { setSaving(false); }
  }

  async function handleDelete(item) {
    if (!confirm(`Xóa chuyến ${item.Id}?`)) return;
    try {
      await deleteRecord('chuyen_di', item._rowIndex, item.Id);
      toast.success('Đã xóa');
      loadAll();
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
              <input placeholder="Tìm theo mã, biển số, địa chỉ..." value={search} onChange={e => setSearch(e.target.value)} />
            </div>
            <select className="filter-select" value={filterStatus} onChange={e => setFilterStatus(e.target.value)}>
              <option value="">Tất cả trạng thái</option>
              {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
            <button className={`btn btn-sm ${showArchive ? 'btn-primary' : 'btn-ghost'}`}
              onClick={() => setShowArchive(!showArchive)}>
              <Archive size={16} /> {showArchive ? 'Đang xử lý' : 'Lưu trữ'}
            </button>
          </div>
          <button className="btn btn-primary" onClick={openCreate}><Plus size={18} /> Tạo chuyến</button>
        </div>

        <div className="table-wrapper">
          <table>
            <thead><tr>
              <th>Mã</th><th>Ngày</th><th>Khách hàng</th><th>Biển số</th><th>Tài xế</th>
              <th>Tuyến đường</th><th>Trạng thái</th><th>Doanh thu</th><th style={{ width: 110 }}>Thao tác</th>
            </tr></thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr><td colSpan={9}><div className="empty-state"><p>Không có dữ liệu</p></div></td></tr>
              ) : filtered.map(r => (
                <tr key={r.Id}>
                  <td style={{ fontWeight: 600, color: 'var(--accent)' }}>{r.Id}</td>
                  <td style={{ whiteSpace: 'nowrap' }}>{r.ngay_chuyen_di}</td>
                  <td title={getCustomerName(r.ma_khach_hang)} style={{ maxWidth: 140, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {getCustomerName(r.ma_khach_hang)}
                  </td>
                  <td>{r.bien_kiem_soat}</td>
                  <td>{getDriverName(r.ma_tai_xe)}</td>
                  <td style={{ maxWidth: 200, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {r.dia_chi_lay_hang} → {r.dia_chi_tra_hang}
                  </td>
                  <td>{statusBadge(r.trang_thai)}</td>
                  <td style={{ fontWeight: 600 }}>{fmt(r.doanh_thu || 0)}đ</td>
                  <td>
                    <div style={{ display: 'flex', gap: 4 }}>
                      <button className="btn-icon" title="Xem" onClick={() => setShowDetail(r)}><Eye size={16} /></button>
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

      {/* ─── CREATE/EDIT MODAL ─── */}
      {showModal && (
        <Modal title={editItem ? `Sửa ${form.Id}` : 'Tạo chuyến đi mới'}
          onClose={() => setShowModal(false)}
          footer={<>
            <button className="btn btn-ghost" onClick={() => setShowModal(false)}>Hủy</button>
            <button className="btn btn-primary" onClick={handleSave} disabled={saving}>
              {saving ? 'Đang lưu...' : (editItem ? 'Cập nhật' : 'Tạo mới')}
            </button>
          </>}>
          <form onSubmit={handleSave}>
            <div className="form-row-3">
              <div className="form-group">
                <label>Mã chuyến</label>
                <input className="form-control" value={form.Id} readOnly style={{ opacity: 0.6 }} />
              </div>
              <div className="form-group">
                <label>Ngày tạo</label>
                <input type="date" className="form-control" value={form.ngay_tao} onChange={e => setForm({ ...form, ngay_tao: e.target.value })} />
              </div>
              <div className="form-group">
                <label>Trạng thái</label>
                <select className="form-control" value={form.trang_thai} onChange={e => setForm({ ...form, trang_thai: e.target.value })}>
                  {STATUSES.map(s => <option key={s}>{s}</option>)}
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Ngày chuyến đi <span className="required">*</span></label>
                <input type="date" className="form-control" value={form.ngay_chuyen_di} onChange={e => setForm({ ...form, ngay_chuyen_di: e.target.value })} required />
              </div>
              <div className="form-group">
                <label>Giờ lấy hàng</label>
                <input type="time" className="form-control" value={form.gio_lay_hang} onChange={e => setForm({ ...form, gio_lay_hang: e.target.value })} />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Khách hàng <span className="required">*</span></label>
                <select className="form-control" value={form.ma_khach_hang} onChange={e => handleCustomerChange(e.target.value)} required>
                  <option value="">-- Chọn khách hàng --</option>
                  {customers.map(c => <option key={c.Id} value={c.Id}>{c.Id} - {c.ten_khach_hang}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label>Kênh hàng</label>
                <select className="form-control" value={form.kenh_hang} onChange={e => setForm({ ...form, kenh_hang: e.target.value })}>
                  {CHANNELS.map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
            </div>

            <div className="form-row-3">
              <div className="form-group">
                <label>Đơn vị vận chuyển <span className="required">*</span></label>
                <select className="form-control" value={form.don_vi_van_chuyen} onChange={e => handleDonViChange(e.target.value)}>
                  <option value="Nội bộ">Nội bộ</option>
                  <option value="Đối tác">Đối tác</option>
                </select>
              </div>
              <div className="form-group">
                <label>Phương tiện <span className="required">*</span> {form.don_vi_van_chuyen && <span style={{ fontSize: '0.72rem', color: 'var(--accent)' }}>({filteredVehicles.length} xe)</span>}</label>
                <select className="form-control" value={form.bien_kiem_soat} onChange={e => handleVehicleChange(e.target.value)} required>
                  <option value="">-- Chọn xe --</option>
                  {filteredVehicles.map(v => <option key={v.Id} value={v.bien_kiem_soat}>{v.bien_kiem_soat} ({v.loai_hinh})</option>)}
                </select>
              </div>
              <div className="form-group">
                <label>Tải trọng</label>
                <input className="form-control" value={form.tai_trong} readOnly style={{ opacity: 0.6 }} />
              </div>
            </div>

            <div className="form-row-3">
              <div className="form-group">
                <label>Tài xế {form.don_vi_van_chuyen && <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>({form.don_vi_van_chuyen})</span>}</label>
                <select className="form-control" value={form.ma_tai_xe} onChange={e => setForm({ ...form, ma_tai_xe: e.target.value })}>
                  <option value="">-- Chọn tài xế --</option>
                  {filteredStaff.map(s => <option key={s.Id} value={s.Id}>{s.ten_nhan_vien} ({s.chuc_danh})</option>)}
                </select>
              </div>
              <div className="form-group">
                <label>SĐT KH (App)</label>
                <input className="form-control" value={form.sdt_app_kh} onChange={e => setForm({ ...form, sdt_app_kh: e.target.value })} />
              </div>
              <div className="form-group">
                <label>Chứng từ</label>
                <input className="form-control" value={form.chung_tu} onChange={e => setForm({ ...form, chung_tu: e.target.value })} />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Bảng giá {form.ma_khach_hang && <span style={{ fontSize: '0.75rem', color: 'var(--accent)' }}>({filteredPrices.length} bảng giá)</span>}</label>
                <select className="form-control" value={form.ma_bang_gia || ''} onChange={e => handleServiceChange(e.target.value)}
                  disabled={!form.ma_khach_hang}>
                  <option value="">{form.ma_khach_hang ? '-- Chọn bảng giá --' : '-- Chọn khách hàng trước --'}</option>
                  {filteredPrices.map(p => <option key={p.Id} value={p.Id}>{p.ten_bang_gia} - {p.loai_hinh} ({new Intl.NumberFormat('vi-VN').format(p.don_gia)}đ)</option>)}
                </select>
              </div>
              <div className="form-group">
                <label>Doanh thu (VND)</label>
                <input type="number" className="form-control" value={form.doanh_thu} onChange={e => setForm({ ...form, doanh_thu: e.target.value })} />
              </div>
            </div>

            <div className="form-group">
              <label>Địa chỉ lấy hàng</label>
              <AddressInput value={form.dia_chi_lay_hang} onChange={v => setForm({ ...form, dia_chi_lay_hang: v })} placeholder="Nhập địa chỉ lấy hàng..." />
            </div>
            <div className="form-group">
              <label>Địa chỉ trả hàng</label>
              <AddressInput value={form.dia_chi_tra_hang} onChange={v => setForm({ ...form, dia_chi_tra_hang: v })} placeholder="Nhập địa chỉ trả hàng..." />
            </div>

            <div className="form-group">
              <label>Ghi chú</label>
              <textarea className="form-control" value={form.ghi_chu} onChange={e => setForm({ ...form, ghi_chu: e.target.value })} />
            </div>
          </form>
        </Modal>
      )}

      {/* ─── DETAIL MODAL ─── */}
      {showDetail && (
        <Modal title={`Chi tiết ${showDetail.Id}`} onClose={() => setShowDetail(null)}
          footer={<button className="btn btn-ghost" onClick={() => setShowDetail(null)}>Đóng</button>}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px 20px' }}>
            {Object.entries(showDetail).filter(([k]) => k !== '_rowIndex').map(([k, v]) => (
              <div key={k} style={{ fontSize: '0.88rem' }}>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.78rem', textTransform: 'uppercase' }}>{k}</span>
                <div style={{ fontWeight: 500, marginTop: 2 }}>
                  {k === 'trang_thai' ? statusBadge(v) : (k === 'doanh_thu' ? `${fmt(v || 0)}đ` : String(v || '—'))}
                </div>
              </div>
            ))}
          </div>
        </Modal>
      )}
    </>
  );
}
