import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import ChuyenDi from './pages/ChuyenDi';
import KeHoach from './pages/KeHoach';
import KhachHang from './pages/KhachHang';
import PhuongTien from './pages/PhuongTien';
import BangGia from './pages/BangGia';
import NhanVien from './pages/NhanVien';
import CauHinh from './pages/CauHinh';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="chuyen-di" element={<ChuyenDi />} />
          <Route path="ke-hoach" element={<KeHoach />} />
          <Route path="khach-hang" element={<KhachHang />} />
          <Route path="phuong-tien" element={<PhuongTien />} />
          <Route path="bang-gia" element={<BangGia />} />
          <Route path="nhan-vien" element={<NhanVien />} />
          <Route path="cau-hinh" element={<CauHinh />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
