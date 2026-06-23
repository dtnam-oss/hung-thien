import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';
import { Toaster } from 'react-hot-toast';
import { useState, useEffect } from 'react';
import { Sun, Moon, PanelLeftClose, PanelLeftOpen } from 'lucide-react';

const pageTitles = {
  '/': 'Tổng quan',
  '/chuyen-di': 'Quản lý Chuyến đi',
  '/ke-hoach': 'Kế hoạch chuyến đi',
  '/khach-hang': 'Quản lý Khách hàng',
  '/phuong-tien': 'Quản lý Phương tiện',
  '/bang-gia': 'Quản lý Bảng giá',
  '/nhan-vien': 'Quản lý Nhân viên',
  '/cau-hinh': 'Cấu hình hệ thống',
};

export default function Layout() {
  const { pathname } = useLocation();
  const title = pageTitles[pathname] || 'TMS';

  const [theme, setTheme] = useState(() => localStorage.getItem('tms-theme') || 'dark');
  const [collapsed, setCollapsed] = useState(() => localStorage.getItem('tms-sidebar') !== 'open');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('tms-theme', theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('tms-sidebar', collapsed ? 'collapsed' : 'open');
  }, [collapsed]);

  const toggleTheme = () => setTheme(t => t === 'dark' ? 'light' : 'dark');
  const toggleSidebar = () => setCollapsed(c => !c);

  const toastStyle = theme === 'dark'
    ? { background: '#1a2236', color: '#f1f5f9', border: '1px solid #1e293b' }
    : { background: '#ffffff', color: '#0f172a', border: '1px solid #e2e8f0' };

  return (
    <div className="app-layout">
      <Toaster position="top-right" toastOptions={{ className: 'toast-custom', style: toastStyle }} />
      <Sidebar collapsed={collapsed} onToggleCollapse={toggleSidebar} />
      <div className={`main-area ${collapsed ? 'sidebar-collapsed' : ''}`}>
        <header className="topbar">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <button className="theme-toggle collapse-toggle" onClick={toggleSidebar}
              title={collapsed ? 'Mở menu' : 'Thu gọn menu'}>
              {collapsed ? <PanelLeftOpen size={18} /> : <PanelLeftClose size={18} />}
            </button>
            <h2>{title}</h2>
          </div>
          <div className="topbar-right">
            <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
              {new Date().toLocaleDateString('vi-VN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            </span>
            <button className="theme-toggle" onClick={toggleTheme}
              title={theme === 'dark' ? 'Chế độ sáng' : 'Chế độ tối'}>
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </div>
        </header>
        <main className="page-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
