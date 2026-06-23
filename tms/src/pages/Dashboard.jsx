import { useEffect, useState } from 'react';
import { Truck, Users, CarFront, DollarSign, UserCog, TrendingUp, Clock, CheckCircle2, XCircle, AlertCircle } from 'lucide-react';
import { fetchSheet } from '../services/api';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [recentTrips, setRecentTrips] = useState([]);
  const [customerMap, setCustomerMap] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboard();
  }, []);

  async function loadDashboard() {
    try {
      const [trips, customers, vehicles, prices, staff] = await Promise.all([
        fetchSheet('chuyen_di'),
        fetchSheet('khach_hang'),
        fetchSheet('phuong_tien'),
        fetchSheet('bang_gia'),
        fetchSheet('nhan_vien'),
      ]);

      const tripData = trips.data || [];
      const completed = tripData.filter(t => t.trang_thai === 'Hoàn thành').length;
      const inProgress = tripData.filter(t => t.trang_thai === 'Đang giao').length;
      const waiting = tripData.filter(t => t.trang_thai === 'Chờ lấy hàng').length;
      const cancelled = tripData.filter(t => t.trang_thai === 'Đã hủy').length;
      const totalRevenue = tripData.reduce((s, t) => s + (Number(t.doanh_thu) || 0), 0);

      setStats({
        totalTrips: tripData.length,
        completed, inProgress, waiting, cancelled, totalRevenue,
        totalCustomers: (customers.data || []).length,
        totalVehicles: (vehicles.data || []).length,
        totalPrices: (prices.data || []).length,
        totalStaff: (staff.data || []).length,
      });
      const cMap = {};
      (customers.data || []).forEach(c => { cMap[c.Id] = c.ten_khach_hang; });
      setCustomerMap(cMap);
      setRecentTrips(tripData.slice(-5).reverse());
    } catch (err) {
      console.error('Dashboard load error:', err);
    } finally {
      setLoading(false);
    }
  }

  if (loading) return <div className="loading-center"><div className="spinner" /></div>;
  if (!stats) return <div className="empty-state"><p>Không thể tải dữ liệu</p></div>;

  const fmt = n => new Intl.NumberFormat('vi-VN').format(n);

  const statusBadge = (s) => {
    const map = {
      'Hoàn thành': 'badge-success',
      'Đang giao': 'badge-info',
      'Chờ lấy hàng': 'badge-warning',
      'Đã hủy': 'badge-danger',
    };
    return <span className={`badge ${map[s] || 'badge-default'}`}>{s}</span>;
  };

  return (
    <>
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon blue"><Truck size={24} /></div>
          <div className="stat-info"><h4>{stats.totalTrips}</h4><p>Tổng chuyến đi</p></div>
        </div>
        <div className="stat-card">
          <div className="stat-icon green"><CheckCircle2 size={24} /></div>
          <div className="stat-info"><h4>{stats.completed}</h4><p>Hoàn thành</p></div>
        </div>
        <div className="stat-card">
          <div className="stat-icon cyan"><Clock size={24} /></div>
          <div className="stat-info"><h4>{stats.inProgress + stats.waiting}</h4><p>Đang xử lý</p></div>
        </div>
        <div className="stat-card">
          <div className="stat-icon amber"><TrendingUp size={24} /></div>
          <div className="stat-info"><h4>{fmt(stats.totalRevenue)}đ</h4><p>Tổng doanh thu</p></div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 28 }}>
        <div className="card">
          <div className="card-header"><h3>Tài nguyên hệ thống</h3></div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            {[
              { icon: <Users size={18} />, label: 'Khách hàng', count: stats.totalCustomers, to: '/khach-hang', cls: 'blue' },
              { icon: <CarFront size={18} />, label: 'Phương tiện', count: stats.totalVehicles, to: '/phuong-tien', cls: 'green' },
              { icon: <DollarSign size={18} />, label: 'Bảng giá', count: stats.totalPrices, to: '/bang-gia', cls: 'amber' },
              { icon: <UserCog size={18} />, label: 'Nhân viên', count: stats.totalStaff, to: '/nhan-vien', cls: 'cyan' },
            ].map(r => (
              <Link key={r.to} to={r.to} style={{ textDecoration: 'none' }}>
                <div className="stat-card" style={{ cursor: 'pointer' }}>
                  <div className={`stat-icon ${r.cls}`}>{r.icon}</div>
                  <div className="stat-info"><h4>{r.count}</h4><p>{r.label}</p></div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        <div className="card">
          <div className="card-header"><h3>Phân bố trạng thái</h3></div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {[
              { label: 'Hoàn thành', count: stats.completed, color: 'var(--success)', pct: stats.totalTrips ? (stats.completed / stats.totalTrips * 100) : 0 },
              { label: 'Đang giao', count: stats.inProgress, color: 'var(--info)', pct: stats.totalTrips ? (stats.inProgress / stats.totalTrips * 100) : 0 },
              { label: 'Chờ lấy hàng', count: stats.waiting, color: 'var(--warning)', pct: stats.totalTrips ? (stats.waiting / stats.totalTrips * 100) : 0 },
              { label: 'Đã hủy', count: stats.cancelled, color: 'var(--danger)', pct: stats.totalTrips ? (stats.cancelled / stats.totalTrips * 100) : 0 },
            ].map(s => (
              <div key={s.label}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                  <span style={{ fontSize: '0.85rem' }}>{s.label}</span>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{s.count} ({Math.round(s.pct)}%)</span>
                </div>
                <div style={{ height: 6, background: 'var(--bg-input)', borderRadius: 3, overflow: 'hidden' }}>
                  <div style={{ height: '100%', width: `${s.pct}%`, background: s.color, borderRadius: 3, transition: 'width 0.5s ease' }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <h3>Chuyến đi gần đây</h3>
          <Link to="/chuyen-di" className="btn btn-ghost btn-sm">Xem tất cả</Link>
        </div>
        <div className="table-wrapper">
          <table>
            <thead><tr>
              <th>Mã</th><th>Ngày</th><th>Khách hàng</th><th>Tuyến đường</th><th>Trạng thái</th><th>Doanh thu</th>
            </tr></thead>
            <tbody>
              {recentTrips.map(t => (
                <tr key={t.Id}>
                  <td style={{ fontWeight: 600, color: 'var(--accent)' }}>{t.Id}</td>
                  <td>{t.ngay_chuyen_di}</td>
                  <td>{customerMap[t.ma_khach_hang] || t.ma_khach_hang}</td>
                  <td style={{ maxWidth: 250, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {t.dia_chi_lay_hang} → {t.dia_chi_tra_hang}
                  </td>
                  <td>{statusBadge(t.trang_thai)}</td>
                  <td style={{ fontWeight: 600 }}>{fmt(t.doanh_thu || 0)}đ</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
