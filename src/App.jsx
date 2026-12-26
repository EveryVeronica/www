import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import About from './components/About';
import Vision from './components/Vision';
import CommunityRole from './components/CommunityRole';
import OrbitMap from './components/OrbitMap';
import Home from './components/Home';
import logo from './assets/images/logo.jpg';
import './App.css';

const AppShell = () => {
  const { pathname } = useLocation();
  const isMapPage = pathname === '/orbit-map';

  return (
    <div
      className={`app flex flex-col eg-page-bg text-slate-100 ${
        isMapPage ? 'h-screen overflow-hidden' : 'min-h-screen'
      }`}
    >
      <Header />

      {/* Main Content Area */}
      {isMapPage ? (
        <main className="flex-1 min-h-0 w-full flex">
          <Routes>
            <Route path="/orbit-map" element={<OrbitMap />} />
          </Routes>
        </main>
      ) : (
        <>
          <main className="flex-1 w-full">
            <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/vision" element={<Vision />} />
                <Route path="/community-role" element={<CommunityRole />} />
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
  <footer className="mt-10 bg-[#06130d] border-t border-emerald-400/15 text-slate-200">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        {/* ข้อมูลพื้นฐาน */}
        <div className="md:col-span-6 space-y-4">
          <div className="flex items-center gap-3">
            <img
              src={logo}
              alt="Elephant Guard"
              className="h-10 w-10 rounded-lg object-cover ring-1 ring-emerald-300/25"
            />
            <div>
              <h2 className="text-lg font-bold text-white leading-tight">Elephant Guard</h2>
              <p className="text-xs text-emerald-300/90">
                ร่วมแก้ปัญหาช้างกับคน เพื่ออนาคตที่ยั่งยืน
              </p>
            </div>
          </div>
          <p className="text-sm sm:text-base leading-relaxed text-slate-300">
            ก่อตั้งขึ้นจากการรวมตัวของ{' '}
            <strong className="text-white font-semibold">
              นักพัฒนาอิสระ, อาสาสมัคร และผู้นำชุมชน
            </strong>{' '}
            ในพื้นที่{' '}
            <strong className="text-emerald-200 font-semibold">
              บ้านเขาไม้นวล หมู่ 18 ต.ระบำ อ.ลานสัก จ.อุทัยธานี
            </strong>{' '}
            ซึ่งเป็นพื้นที่ที่ประสบปัญหาความขัดแย้งระหว่างคนกับช้างป่าอย่างต่อเนื่อง
          </p>
        </div>

        {/* เมนูลัด */}
        <div className="md:col-span-2 space-y-3">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-emerald-300">
            เมนูลัด
          </h3>
          <ul className="space-y-2 text-sm text-slate-300">
            <li>
              <Link to="/" className="hover:text-emerald-300 transition">
                หน้าแรก
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-emerald-300 transition">
                เกี่ยวกับเรา
              </Link>
            </li>
            <li>
              <Link to="/vision" className="hover:text-emerald-300 transition">
                วิสัยทัศน์
              </Link>
            </li>
            <li>
              <Link to="/community-role" className="hover:text-emerald-300 transition">
                นวัตกรรม
              </Link>
            </li>
            <li>
              <Link to="/orbit-map" className="hover:text-emerald-300 transition">
                เชื่อมกับเทคโนโลยี
              </Link>
            </li>
          </ul>
        </div>

        {/* ช่องทางการติดต่อ */}
        <div className="md:col-span-4 space-y-3">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-emerald-300">
            ช่องทางการติดต่อ
          </h3>
          <ul className="space-y-2.5 text-sm text-slate-300">
            <li>
              <span className="font-semibold text-white">ที่อยู่ :</span> บ้านเขาไม้นวล ม.18 ต.ระบำ
              อ.ลานสัก จ.อุทัยธานี 61160
            </li>
            <li>
              <span className="font-semibold text-white">โทรศัพท์ :</span>{' '}
              <a href="tel:0841754724" className="hover:text-emerald-300 transition">
                084-1754724
              </a>
            </li>
            <li>
              <span className="font-semibold text-white">อีเมล :</span>{' '}
              <a
                href="mailto:veronica.in.th@gmail.com"
                className="hover:text-emerald-300 transition"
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

      <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400">
        <span>© {new Date().getFullYear()} Elephant Guard • บ้านเขาไม้นวล จ.อุทัยธานี</span>
        <span>พัฒนาเพื่อการอยู่ร่วมกันอย่างยั่งยืนระหว่างคนกับช้างป่า</span>
      </div>
    </div>
  </footer>
);

export default App;
