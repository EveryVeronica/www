import React, { useEffect } from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  useLocation,
} from 'react-router-dom';
import Navbar from './components/Navbar';
import About from './components/About';
import Vision from './components/Vision';
import CommunityRole from './components/CommunityRole';
import OrbitMap from './components/OrbitMap';
import Home from './components/Home';
import Contact from './components/Contact';
import logo from './assets/images/logo.jpg';
import './App.css';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

const AppShell = () => {
  const { pathname } = useLocation();
  const isMapPage = pathname === '/orbit-map';

  return (
    <div
      className={`app flex flex-col eg-page-bg text-slate-100 ${
        isMapPage ? 'h-screen overflow-hidden' : 'min-h-screen'
      }`}
    >
      <ScrollToTop />
      <Header />

      {isMapPage ? (
        <main className="flex-1 min-h-0 w-full flex">
          <Routes>
            <Route path="/orbit-map" element={<OrbitMap />} />
          </Routes>
        </main>
      ) : (
        <>
          <main className="flex-1 w-full">
            <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/vision" element={<Vision />} />
                <Route path="/community-role" element={<CommunityRole />} />
                <Route path="/products" element={<CommunityRole />} />
                <Route path="/contact" element={<Contact />} />
              </Routes>
            </div>
          </main>
          <Footer />
        </>
      )}
    </div>
  );
};

const App = () => (
  <Router>
    <AppShell />
  </Router>
);

const Header = () => (
  <header className="shrink-0">
    <Navbar />
  </header>
);

const Footer = () => (
  <footer className="mt-10 bg-[#05110b] border-t border-white/10 text-slate-200">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        {/* ข้อมูลแบรนด์ */}
        <div className="md:col-span-5 space-y-4">
          <div className="flex items-center gap-3">
            <img
              src={logo}
              alt="Elephant Guard"
              className="h-11 w-11 rounded-xl object-cover ring-1 ring-[#d8a359]/40"
            />
            <div>
              <h2 className="text-lg font-bold text-white leading-tight">Elephant Guard</h2>
              <p className="text-xs text-[#e5b775]">
                ร่วมแก้ปัญหาช้างกับคน เพื่ออนาคตที่ยั่งยืน
              </p>
            </div>
          </div>
          <p className="text-sm leading-relaxed text-slate-300">
            ผู้นำด้านการพัฒนาระบบตรวจจับและแจ้งเตือนช้างป่าอัจฉริยะ (EG-Node, แม่ข่าย EG-01/EG-02,
            ระบบแจ้งเตือน SMS และแผนที่ดาวเทียม 3 มิติ Orbit-Map) ก่อตั้งโดยทีมนักพัฒนาอิสระ
            อาสาสมัคร และผู้นำชุมชน บ้านเขาไม้นวล ม.18 ต.ระบำ อ.ลานสัก จ.อุทัยธานี
          </p>
        </div>

        {/* โซลูชันและเมนู */}
        <div className="md:col-span-3 space-y-3">
          <h3 className="text-xs font-mono font-semibold uppercase tracking-wider text-[#e5b775]">
            ผลิตภัณฑ์และข้อมูล
          </h3>
          <ul className="space-y-2 text-sm text-slate-300">
            <li>
              <Link to="/" className="hover:text-[#e5b775] transition">
                หน้าแรก
              </Link>
            </li>
            <li>
              <Link to="/community-role" className="hover:text-[#e5b775] transition">
                ผลิตภัณฑ์และแพ็กเกจติดตั้ง
              </Link>
            </li>
            <li>
              <Link to="/orbit-map" className="hover:text-[#e5b775] transition">
                ระบบแผนที่ Orbit-Map 3D
              </Link>
            </li>
            <li>
              <Link to="/vision" className="hover:text-[#e5b775] transition">
                วิสัยทัศน์และผลลัพธ์โครงการ
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-[#e5b775] transition">
                เกี่ยวกับเราและคณะที่ปรึกษา
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-[#e5b775] transition">
                ขอใบเสนอราคา / นัดสาธิตระบบ
              </Link>
            </li>
          </ul>
        </div>

        {/* ช่องทางการติดต่อ */}
        <div className="md:col-span-4 space-y-3">
          <h3 className="text-xs font-mono font-semibold uppercase tracking-wider text-[#e5b775]">
            ศูนย์ประสานงานโครงการ
          </h3>
          <ul className="space-y-2.5 text-sm text-slate-300">
            <li>
              <span className="font-semibold text-white">ที่อยู่ :</span> บ้านเขาไม้นวล ม.18 ต.ระบำ
              อ.ลานสัก จ.อุทัยธานี 61160
            </li>
            <li>
              <span className="font-semibold text-white">โทรศัพท์ :</span>{' '}
              <a
                href="tel:0841754724"
                className="font-mono text-[#e5b775] hover:underline transition"
              >
                084-1754724
              </a>
            </li>
            <li>
              <span className="font-semibold text-white">อีเมล :</span>{' '}
              <a
                href="mailto:veronica.in.th@gmail.com"
                className="hover:text-[#e5b775] transition"
              >
                veronica.in.th@gmail.com
              </a>
            </li>
            <li>
              <span className="font-semibold text-white">Facebook Page :</span>{' '}
              <a
                href="https://www.facebook.com/profile.php?id=61577859430483"
                className="text-emerald-300 underline decoration-emerald-400/50 underline-offset-4 hover:text-emerald-200 transition"
                target="_blank"
                rel="noopener noreferrer"
              >
                ร่วมแก้ปัญหาช้างกับคน Elephant Guard
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400">
        <span>© {new Date().getFullYear()} Elephant Guard • บ้านเขาไม้นวล อ.ลานสัก จ.อุทัยธานี</span>
        <span>นวัตกรรมเพื่อความปลอดภัยของชุมชนและการอนุรักษ์สัตว์ป่าอย่างยั่งยืน</span>
      </div>
    </div>
  </footer>
);

export default App;
