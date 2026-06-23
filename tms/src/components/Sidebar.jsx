import { NavLink } from 'react-router-dom';
import { Truck, Users, CarFront, DollarSign, UserCog, LayoutDashboard, Menu, X, Settings2, CalendarClock } from 'lucide-react';
import { useState } from 'react';

export default function Sidebar({ collapsed, onToggleCollapse }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const links = [
    { to: '/', icon: <LayoutDashboard />, label: 'Tổng quan' },
  ];

  const modules = [
    { to: '/chuyen-di', icon: <Truck />, label: 'Chuyến đi' },
    { to: '/ke-hoach', icon: <CalendarClock />, label: 'Kế hoạch' },
    { to: '/khach-hang', icon: <Users />, label: 'Khách hàng' },
    { to: '/phuong-tien', icon: <CarFront />, label: 'Phương tiện' },
    { to: '/bang-gia', icon: <DollarSign />, label: 'Bảng giá' },
    { to: '/nhan-vien', icon: <UserCog />, label: 'Nhân viên' },
  ];

  const sidebarClass = [
    'sidebar',
    collapsed ? 'collapsed' : '',
    mobileOpen ? 'open' : '',
  ].filter(Boolean).join(' ');

  return (
    <>
      <button className="btn-icon mobile-toggle" onClick={() => setMobileOpen(true)}
        style={{ position: 'fixed', top: 14, left: 14, zIndex: 200 }}>
        <Menu />
      </button>

      {mobileOpen && <div className="modal-overlay" style={{ zIndex: 99 }} onClick={() => setMobileOpen(false)} />}

      <aside className={sidebarClass}>
        <div className="sidebar-brand">
          <div className="logo">T</div>
          <div>
            <h1>TMS</h1>
            <span>Quản lý vận tải</span>
          </div>
          <button className="btn-icon mobile-toggle" onClick={() => setMobileOpen(false)}
            style={{ marginLeft: 'auto' }}>
            <X />
          </button>
        </div>

        <nav className="sidebar-nav">
          {links.map(l => (
            <NavLink key={l.to} to={l.to} end className={({ isActive }) => isActive ? 'active' : ''}
              onClick={() => setMobileOpen(false)} title={l.label}>
              {l.icon} <span>{l.label}</span>
            </NavLink>
          ))}

          <div className="nav-section">
            <div className="nav-section-title">Modules</div>
            {modules.map(l => (
              <NavLink key={l.to} to={l.to} className={({ isActive }) => isActive ? 'active' : ''}
                onClick={() => setMobileOpen(false)} title={l.label}>
                {l.icon} <span>{l.label}</span>
              </NavLink>
            ))}
          </div>

          <div className="nav-section">
            <div className="nav-section-title">Hệ thống</div>
            <NavLink to="/cau-hinh" className={({ isActive }) => isActive ? 'active' : ''}
              onClick={() => setMobileOpen(false)} title="Cấu hình">
              <Settings2 /> <span>Cấu hình</span>
            </NavLink>
          </div>
        </nav>
      </aside>
    </>
  );
}
