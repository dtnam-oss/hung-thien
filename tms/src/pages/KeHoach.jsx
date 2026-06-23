import { useEffect, useState, useMemo } from 'react';
import { Plus, Search, Pencil, Trash2, Play, AlertCircle, CheckCircle2, Clock, Ban } from 'lucide-react';
import { fetchSheet, createRecord, updateRecord, deleteRecord, getNextId } from '../services/api';
import Modal from '../components/Modal';
import toast from 'react-hot-toast';

const DAYS = [
  { key: 'T2', label: 'T2' }, { key: 'T3', label: 'T3' },
  { key: 'T4', label: 'T4' }, { key: 'T5', label: 'T5' },
  { key: 'T6', label: 'T6' }, { key: 'T7', label: 'T7' },
  { key: 'CN', label: 'CN' },
];

const fmt = n => new Intl.NumberFormat('vi-VN').format(n);

const todayKey = () => {
  const d = new Date().getDay();
  return d === 0 ? 'CN' : `T${d + 1}`;
};

const todayStr = () => new Date().toISOString().split('T')[0];

const emptyForm = {
  Id: '', ten_ke_hoach: '', ma_khach_hang: '', ma_bang_gia: '', loai_hinh: '',
  bien_kiem_soat: '', tai_trong: '', ma_tai_xe: '', dia_chi_lay_hang: '',
  dia_chi_tra_hang: '', gio_lay_hang: '', kenh_hang: '', don_vi_van_chuyen: '',
  doanh_thu: '', trang_thai: 'active', thu_trong_tuan: 'T2,T3,T4,T5,T6',
  thoi_gian_tao: '',
};

export default function KeHoach() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [form, setForm] = useState({ ...emptyForm });
  const [saving, setSaving] = useState(false);
  const [creating, setCreating] = useState(null);

  const [customers, setCustomers] = useState([]);
  const [vehicles, setVehicles] = useState([]);
  const [staff, setStaff] = useState([]);
  const [prices, setPrices] = useState([]);
  const [config, setConfig] = useState([]);

  useEffect(() => { loadAll(); }, []);

  async function loadAll() {
    setLoading(true);
    try {
      const [plans, kh, pt, nv, bg, ch] = await Promise.all([
        fetchSheet('ke_hoach'), fetchSheet('khach_hang'),
        fetchSheet('phuong_tien'), fetchSheet('nhan_vien'),
        fetchSheet('bang_gia'), fetchSheet('cau_hinh'),
      ]);
      setData(plans.data || []);
      setCustomers(kh.data || []);
      setVehicles(pt.data || []);
      setStaff(nv.data || []);
      setPrices(bg.data || []);
      setConfig(ch.data || []);
    } catch (e) { toast.error('Lỗi tải dữ liệu'); }
    finally { setLoading(false); }
  }

  const cfgGet = (nhom) => config.filter(c => c.nhom === nhom && c.trang_thai === 'active')
    .sort((a, b) => (a.thu_tu || 0) - (b.thu_tu || 0)).map(c => c.gia_tri);
  const CHANNELS = cfgGet('kenh_hang').length > 0 ? cfgGet('kenh_hang') : ['App', 'Web', 'Hotline'];

  const filtered = useMemo(() => {
    if (!search) return data;
    const q = search.toLowerCase();
    return data.filter(r =>
      [r.Id, r.ten_ke_hoach, r.ma_khach_hang, r.bien_kiem_soat].some(v => String(v || '').toLowerCase().includes(q))
    );
  }, [data, search]);

  const filteredPrices = useMemo(() => {
    if (!form.ma_khach_hang) return prices;
    const byCustomer = prices.filter(p => p.ma_khach_hang === form.ma_khach_hang);
    return byCustomer.length > 0 ? byCustomer : prices;
  }, [prices, form.ma_khach_hang]);

  function getCustomerName(id) { return customers.find(c => c.Id === id)?.ten_khach_hang || id; }
  function getDriverName(id) { return staff.find(s => s.Id === id)?.ten_nhan_vien || id; }

  function canCreateTrip(plan) {
    return plan.trang_thai === 'active' && Number(plan.doanh_thu) > 0;
  }

  function isScheduledToday(plan) {
    const days = (plan.thu_trong_tuan || '').split(',').map(d => d.trim());
    return days.includes(todayKey());
  }

  async function openCreate() {
    const res = await getNextId('ke_hoach');
    setForm({ ...emptyForm, Id: res.nextId, thoi_gian_tao: new Date().toISOString() });
    setEditItem(null);
    setShowModal(true);
  }

  function openEdit(item) { setForm({ ...item }); setEditItem(item); setShowModal(true); }

  function handleVehicleChange(bks) {
    const v = vehicles.find(x => x.bien_kiem_soat === bks);
    setForm(f => ({ ...f, bien_kiem_soat: bks, tai_trong: v?.tai_trong || '', ma_tai_xe: v?.ma_tai_xe || f.ma_tai_xe }));
  }

  function handleCustomerChange(maKH) {
    setForm(f => ({ ...f, ma_khach_hang: maKH, ma_bang_gia: '', loai_hinh: '', doanh_thu: '' }));
  }

  function handlePriceChange(bgId) {
    const bg = prices.find(p => p.Id === bgId);
    setForm(f => ({ ...f, ma_bang_gia: bgId, loai_hinh: bg?.loai_hinh || '', doanh_thu: bg?.don_gia || f.doanh_thu }));
  }

  function toggleDay(day) {
    const days = (form.thu_trong_tuan || '').split(',').map(d => d.trim()).filter(Boolean);
    const idx = days.indexOf(day);
    if (idx >= 0) days.splice(idx, 1);
    else days.push(day);
    const ordered = DAYS.filter(d => days.includes(d.key)).map(d => d.key);
    setForm(f => ({ ...f, thu_trong_tuan: ordered.join(',') }));
  }

  async function handleSave(e) {
    e.preventDefault();
    if (!form.ten_ke_hoach || !form.ma_khach_hang || !form.bien_kiem_soat) {
      toast.error('Vui lòng nhập Tên, Khách hàng và Phương tiện');
      return;
    }
    setSaving(true);
    try {
      if (editItem) {
        await updateRecord('ke_hoach', editItem._rowIndex, form);
        toast.success('Cập nhật thành công');
      } else {
        await createRecord('ke_hoach', form);
        toast.success('Tạo kế hoạch thành công');
      }
      setShowModal(false);
      loadAll();
    } catch (e) { toast.error('Lỗi lưu'); }
    finally { setSaving(false); }
  }

  async function handleDelete(item) {
    if (!confirm(`Xóa kế hoạch "${item.ten_ke_hoach}"?`)) return;
    try {
      await deleteRecord('ke_hoach', item._rowIndex, item.Id);
      toast.success('Đã xóa');
      loadAll();
    } catch (e) { toast.error('Lỗi xóa'); }
  }

  async function createTripFromPlan(plan) {
    if (!canCreateTrip(plan)) {
      toast.error(`Kế hoạch "${plan.ten_ke_hoach}" chưa cấu hình Doanh thu!`);
      return;
    }
    setCreating(plan.Id);
    try {
      const res = await getNextId('chuyen_di');
      const trip = {
        Id: res.nextId,
        ngay_tao: todayStr(),
        ngay_chuyen_di: todayStr(),
        gio_lay_hang: plan.gio_lay_hang,
        trang_thai: 'Chờ lấy hàng',
        ma_khach_hang: plan.ma_khach_hang,
        kenh_hang: plan.kenh_hang,
        loai_hinh: plan.loai_hinh,
        ma_bang_gia: plan.ma_bang_gia,
        bien_kiem_soat: plan.bien_kiem_soat,
        tai_trong: plan.tai_trong,
        ma_tai_xe: plan.ma_tai_xe,
        dia_chi_lay_hang: plan.dia_chi_lay_hang,
        dia_chi_tra_hang: plan.dia_chi_tra_hang,
        sdt_app_kh: '', bks_app_kh: '', mat_khau: '',
        ghi_chu: `Tạo từ KH: ${plan.ten_ke_hoach}`,
        don_vi_van_chuyen: plan.don_vi_van_chuyen,
        chung_tu: '',
        doanh_thu: plan.doanh_thu,
      };
      await createRecord('chuyen_di', trip);
      toast.success(`Đã tạo chuyến ${res.nextId} từ "${plan.ten_ke_hoach}"`);
    } catch (e) { toast.error('Lỗi tạo chuyến'); }
    finally { setCreating(null); }
  }

  async function createAllTripsToday() {
    const eligible = data.filter(p => canCreateTrip(p) && isScheduledToday(p));
    if (eligible.length === 0) {
      toast.error(`Không có kế hoạch nào chạy ${todayKey()} hôm nay`);
      return;
    }
    if (!confirm(`Tạo ${eligible.length} chuyến đi cho hôm nay (${todayKey()})?`)) return;
    setCreating('all');
    let count = 0;
    for (const plan of eligible) {
      try {
        const res = await getNextId('chuyen_di');
        await createRecord('chuyen_di', {
          Id: res.nextId, ngay_tao: todayStr(), ngay_chuyen_di: todayStr(),
          gio_lay_hang: plan.gio_lay_hang, trang_thai: 'Chờ lấy hàng',
          ma_khach_hang: plan.ma_khach_hang, kenh_hang: plan.kenh_hang,
          loai_hinh: plan.loai_hinh, ma_bang_gia: plan.ma_bang_gia,
          bien_kiem_soat: plan.bien_kiem_soat, tai_trong: plan.tai_trong,
          ma_tai_xe: plan.ma_tai_xe, dia_chi_lay_hang: plan.dia_chi_lay_hang,
          dia_chi_tra_hang: plan.dia_chi_tra_hang,
          sdt_app_kh: '', bks_app_kh: '', mat_khau: '',
          ghi_chu: `Tạo từ KH: ${plan.ten_ke_hoach}`,
          don_vi_van_chuyen: plan.don_vi_van_chuyen, chung_tu: '',
          doanh_thu: plan.doanh_thu,
        });
        count++;
      } catch (e) { /* skip failed */ }
    }
    toast.success(`Đã tạo ${count}/${eligible.length} chuyến thành công!`);
    setCreating(null);
  }

  if (loading) return <div className="loading-center"><div className="spinner" /></div>;

  const activePlans = data.filter(p => p.trang_thai === 'active').length;
  const readyPlans = data.filter(p => canCreateTrip(p)).length;
  const todayPlans = data.filter(p => canCreateTrip(p) && isScheduledToday(p)).length;
  const noPricePlans = data.filter(p => p.trang_thai === 'active' && !Number(p.doanh_thu)).length;

  return (
    <>
      {/* Stats */}
      <div className="stats-grid" style={{ marginBottom: 20 }}>
        <div className="stat-card">
          <div className="stat-icon blue"><Clock size={24} /></div>
          <div className="stat-info"><h4>{activePlans}</h4><p>Kế hoạch hoạt động</p></div>
        </div>
        <div className="stat-card">
          <div className="stat-icon green"><CheckCircle2 size={24} /></div>
          <div className="stat-info"><h4>{readyPlans}</h4><p>Sẵn sàng tạo chuyến</p></div>
        </div>
        <div className="stat-card" style={{ cursor: 'pointer', border: todayPlans > 0 ? '1px solid var(--success)' : undefined }}
          onClick={todayPlans > 0 ? createAllTripsToday : undefined}>
          <div className="stat-icon cyan"><Play size={24} /></div>
          <div className="stat-info"><h4>{todayPlans}</h4><p>Chạy hôm nay ({todayKey()}) — Bấm để tạo</p></div>
        </div>
        {noPricePlans > 0 && (
          <div className="stat-card">
            <div className="stat-icon red"><AlertCircle size={24} /></div>
            <div className="stat-info"><h4>{noPricePlans}</h4><p>Chưa có giá</p></div>
          </div>
        )}
      </div>

      <div className="card">
        <div className="card-header">
          <div className="toolbar" style={{ flex: 1 }}>
            <div className="search-box">
              <Search />
              <input placeholder="Tìm kiếm..." value={search} onChange={e => setSearch(e.target.value)} />
            </div>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            {todayPlans > 0 && (
              <button className="btn btn-success" onClick={createAllTripsToday} disabled={creating === 'all'}>
                <Play size={18} /> {creating === 'all' ? 'Đang tạo...' : `Tạo ${todayPlans} chuyến hôm nay`}
              </button>
            )}
            <button className="btn btn-primary" onClick={openCreate}><Plus size={18} /> Thêm kế hoạch</button>
          </div>
        </div>

        <div className="table-wrapper">
          <table>
            <thead><tr>
              <th>Mã</th><th>Tên kế hoạch</th><th>Khách hàng</th><th>Tuyến đường</th>
              <th>Doanh thu</th><th>Lịch chạy</th><th>Trạng thái</th><th style={{ width: 130 }}>Thao tác</th>
            </tr></thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr><td colSpan={8}><div className="empty-state"><p>Chưa có kế hoạch nào</p></div></td></tr>
              ) : filtered.map(r => {
                const ready = canCreateTrip(r);
                const scheduledToday = isScheduledToday(r);
                return (
                  <tr key={r.Id} style={{ opacity: r.trang_thai === 'inactive' ? 0.5 : 1 }}>
                    <td style={{ fontWeight: 600, color: 'var(--accent)' }}>{r.Id}</td>
                    <td style={{ fontWeight: 500 }}>{r.ten_ke_hoach}</td>
                    <td style={{ maxWidth: 140, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}
                      title={getCustomerName(r.ma_khach_hang)}>
                      {getCustomerName(r.ma_khach_hang)}
                    </td>
                    <td style={{ maxWidth: 180, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {r.dia_chi_lay_hang} → {r.dia_chi_tra_hang}
                    </td>
                    <td>
                      {Number(r.doanh_thu) > 0 ? (
                        <span style={{ fontWeight: 600 }}>{fmt(r.doanh_thu)}đ</span>
                      ) : (
                        <span className="badge badge-danger"><AlertCircle size={12} /> Chưa có giá</span>
                      )}
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: 3, flexWrap: 'wrap' }}>
                        {DAYS.map(d => {
                          const active = (r.thu_trong_tuan || '').includes(d.key);
                          const isToday = d.key === todayKey();
                          return (
                            <span key={d.key} style={{
                              display: 'inline-block', width: 26, height: 22, lineHeight: '22px',
                              textAlign: 'center', fontSize: '0.7rem', fontWeight: 600,
                              borderRadius: 4,
                              background: active ? (isToday ? 'var(--success)' : 'var(--accent)') : 'var(--bg-input)',
                              color: active ? '#fff' : 'var(--text-muted)',
                              border: isToday ? '2px solid var(--success)' : 'none',
                            }}>
                              {d.label}
                            </span>
                          );
                        })}
                      </div>
                    </td>
                    <td>
                      <span className={`badge ${r.trang_thai === 'active' ? 'badge-success' : 'badge-default'}`}>
                        {r.trang_thai === 'active' ? 'Hoạt động' : 'Tắt'}
                      </span>
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: 4 }}>
                        {ready && scheduledToday && (
                          <button className="btn-icon" title="Tạo chuyến hôm nay"
                            style={{ color: 'var(--success)', borderColor: 'var(--success)' }}
                            onClick={() => createTripFromPlan(r)} disabled={creating === r.Id}>
                            {creating === r.Id ? <Clock size={16} /> : <Play size={16} />}
                          </button>
                        )}
                        <button className="btn-icon" title="Sửa" onClick={() => openEdit(r)}><Pencil size={16} /></button>
                        <button className="btn-icon danger" title="Xóa" onClick={() => handleDelete(r)}><Trash2 size={16} /></button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <Modal title={editItem ? `Sửa ${form.Id}` : 'Tạo kế hoạch mới'}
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
                <label>Mã kế hoạch</label>
                <input className="form-control" value={form.Id} readOnly style={{ opacity: 0.6 }} />
              </div>
              <div className="form-group">
                <label>Trạng thái</label>
                <select className="form-control" value={form.trang_thai} onChange={e => setForm({ ...form, trang_thai: e.target.value })}>
                  <option value="active">Hoạt động</option>
                  <option value="inactive">Tắt</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label>Tên kế hoạch <span className="required">*</span></label>
              <input className="form-control" value={form.ten_ke_hoach}
                onChange={e => setForm({ ...form, ten_ke_hoach: e.target.value })} required
                placeholder="VD: Giao hàng ABC hàng ngày" />
            </div>

            <div className="form-group">
              <label>Lịch chạy trong tuần</label>
              <div style={{ display: 'flex', gap: 6, marginTop: 6 }}>
                {DAYS.map(d => {
                  const active = (form.thu_trong_tuan || '').includes(d.key);
                  return (
                    <button key={d.key} type="button" onClick={() => toggleDay(d.key)}
                      style={{
                        width: 40, height: 34, border: '1px solid var(--border)',
                        borderRadius: 6, cursor: 'pointer', fontWeight: 600, fontSize: '0.82rem',
                        background: active ? 'var(--accent)' : 'var(--bg-input)',
                        color: active ? '#fff' : 'var(--text-muted)',
                        transition: 'all 0.15s ease',
                      }}>
                      {d.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Khách hàng <span className="required">*</span></label>
                <select className="form-control" value={form.ma_khach_hang}
                  onChange={e => handleCustomerChange(e.target.value)} required>
                  <option value="">-- Chọn khách hàng --</option>
                  {customers.map(c => <option key={c.Id} value={c.Id}>{c.Id} - {c.ten_khach_hang}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label>Kênh hàng</label>
                <select className="form-control" value={form.kenh_hang}
                  onChange={e => setForm({ ...form, kenh_hang: e.target.value })}>
                  <option value="">-- Chọn --</option>
                  {CHANNELS.map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Bảng giá {form.ma_khach_hang && <span style={{ fontSize: '0.75rem', color: 'var(--accent)' }}>({filteredPrices.length})</span>}</label>
                <select className="form-control" value={form.ma_bang_gia || ''} onChange={e => handlePriceChange(e.target.value)}
                  disabled={!form.ma_khach_hang}>
                  <option value="">{form.ma_khach_hang ? '-- Chọn bảng giá --' : '-- Chọn KH trước --'}</option>
                  {filteredPrices.map(p => <option key={p.Id} value={p.Id}>{p.ten_bang_gia} ({fmt(p.don_gia)}đ)</option>)}
                </select>
              </div>
              <div className="form-group">
                <label>Doanh thu (VND) <span className="required">*</span></label>
                <input type="number" className="form-control" value={form.doanh_thu}
                  onChange={e => setForm({ ...form, doanh_thu: e.target.value })}
                  style={{ borderColor: !Number(form.doanh_thu) ? 'var(--danger)' : undefined }} />
                {!Number(form.doanh_thu) && (
                  <span style={{ fontSize: '0.75rem', color: 'var(--danger)', marginTop: 4, display: 'block' }}>
                    ⚠ Phải cấu hình doanh thu để tạo chuyến tự động
                  </span>
                )}
              </div>
            </div>

            <div className="form-row-3">
              <div className="form-group">
                <label>Phương tiện <span className="required">*</span></label>
                <select className="form-control" value={form.bien_kiem_soat}
                  onChange={e => handleVehicleChange(e.target.value)} required>
                  <option value="">-- Chọn xe --</option>
                  {vehicles.map(v => <option key={v.Id} value={v.bien_kiem_soat}>{v.bien_kiem_soat} ({v.loai_hinh})</option>)}
                </select>
              </div>
              <div className="form-group">
                <label>Tải trọng</label>
                <input className="form-control" value={form.tai_trong} readOnly style={{ opacity: 0.6 }} />
              </div>
              <div className="form-group">
                <label>Tài xế</label>
                <select className="form-control" value={form.ma_tai_xe}
                  onChange={e => setForm({ ...form, ma_tai_xe: e.target.value })}>
                  <option value="">-- Chọn --</option>
                  {staff.map(s => <option key={s.Id} value={s.Id}>{s.ten_nhan_vien}</option>)}
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Giờ lấy hàng</label>
                <input type="time" className="form-control" value={form.gio_lay_hang}
                  onChange={e => setForm({ ...form, gio_lay_hang: e.target.value })} />
              </div>
              <div className="form-group">
                <label>Đơn vị vận chuyển</label>
                <input className="form-control" value={form.don_vi_van_chuyen}
                  onChange={e => setForm({ ...form, don_vi_van_chuyen: e.target.value })} />
              </div>
            </div>

            <div className="form-group">
              <label>Địa chỉ lấy hàng</label>
              <input className="form-control" value={form.dia_chi_lay_hang}
                onChange={e => setForm({ ...form, dia_chi_lay_hang: e.target.value })} />
            </div>
            <div className="form-group">
              <label>Địa chỉ trả hàng</label>
              <input className="form-control" value={form.dia_chi_tra_hang}
                onChange={e => setForm({ ...form, dia_chi_tra_hang: e.target.value })} />
            </div>
          </form>
        </Modal>
      )}
    </>
  );
}
