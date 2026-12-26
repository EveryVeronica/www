import React from 'react';
import { Link } from 'react-router-dom';
import ImageSlider from './ImageSlider';
import SystemFlowDiagram from './SystemFlowDiagram';
import {
  deploymentPackages,
  flagshipProducts,
  whyIndispensable,
} from '../data/productsData';
import logo from '../assets/images/logo.jpg';
import imgCommunity from '../assets/images/organization/community.jpg';
import imgJersey from '../assets/images/innovation/11.jpg';

const impactStats = [
  {
    value: '24 / 7',
    label: 'เฝ้าระวังอัตโนมัติไร้รอยต่อ',
    sub: 'ทำงานตลอดคืนและทุกสภาพอากาศชายป่า',
  },
  {
    value: '< 5 วินาที',
    label: 'แจ้งเตือนไซเรน & SMS ฉับไว',
    sub: 'ส่งรหัส Node พร้อมค่าความแรงสัญญาณ RSSI',
  },
  {
    value: 'A4 • 300 DPI',
    label: 'รายงานพิกัดแปลงมาตรฐานราชการ',
    sub: 'คำนวณพื้นที่ไร่/ตร.ม. พร้อมภาพถ่ายยืนยัน GPS',
  },
  {
    value: '100% อนุรักษ์',
    label: 'ปลอดภัยทั้งคนและช้างป่า',
    sub: 'ลดการปะทะรุนแรง สร้างการอยู่ร่วมกันอย่างยั่งยืน',
  },
];

const trustedSectors = [
  'องค์การบริหารส่วนตำบล (อบต.) และเทศบาลพื้นที่รอยต่อป่า',
  'เขตรักษาพันธุ์สัตว์ป่า อุทยานแห่งชาติ และหน่วยพิทักษ์ป่า',
  'กลุ่มเกษตรกร สหกรณ์การเกษตร และสวนเกษตรแปลงใหญ่',
  'มูลนิธิอนุรักษ์ธรรมชาติ และโครงการ CSR ภาคเอกชน',
];

function Home() {
  return (
    <div className="space-y-12 sm:space-y-16 pb-4">
      {/* 1. EXECUTIVE FLAGSHIP HERO */}
      <section className="eg-surface-dark rounded-3xl p-6 sm:p-10 lg:p-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Copy */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
            <div className="space-y-5">
              <div className="flex items-center gap-3">
                <img
                  src={logo}
                  alt="ตราโล่ Elephant Guard"
                  className="w-11 h-11 rounded-xl object-cover ring-1 ring-[#d8a359]/40"
                />
                <div>
                  <div className="text-xs font-mono uppercase tracking-widest text-[#e5b775]">
                    ELEPHANT GUARD • FIELD-PROVEN HEC SOLUTION
                  </div>
                  <div className="text-xs text-slate-300">
                    ต้นแบบปฏิบัติการจริง บ้านเขาไม้นวล ม.18 ต.ระบำ อ.ลานสัก จ.อุทัยธานี
                  </div>
                </div>
              </div>

              <h1 className="text-3xl sm:text-4xl xl:text-[38px] font-bold text-white leading-[1.25]">
                ระบบเตือนภัยช้างป่าอัจฉริยะ
                <span className="block text-[#f3dfb9] mt-1">
                  และบริหารจัดการพื้นที่ครบวงจร
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-200/90 leading-relaxed">
                เปลี่ยนการเฝ้ายามที่เสี่ยงอันตรายและล่าช้า ให้เป็นระบบป้องกันเชิงรุกด้วย{' '}
                <strong className="text-white font-semibold">
                  โหนดเสาเชือกภาคสนาม แม่ข่ายไซเรนไร้สาย ระบบแจ้งเตือน SMS และแผนที่ดาวเทียม 3 มิติ
                  Orbit-Map
                </strong>{' '}
                ออกแบบและพิสูจน์แล้วจากสนามจริงขอบป่าห้วยขาแข้ง พร้อมถ่ายทอดให้ชุมชนดูแลพึ่งพาตนเองได้ยั่งยืน
              </p>
            </div>

            <div className="space-y-5 pt-2">
              <div className="flex flex-wrap gap-3">
                <Link
                  to="/community-role"
                  id="hero-cta-products"
                  className="eg-btn-brass px-6 py-3 rounded-xl font-bold text-sm sm:text-base shadow-lg inline-flex items-center gap-2"
                >
                  <span>ดูชุดผลิตภัณฑ์และแพ็กเกจ</span>
                  <span aria-hidden="true">→</span>
                </Link>
                <Link
                  to="/orbit-map"
                  id="hero-cta-orbitmap"
                  className="px-5 py-3 rounded-xl bg-emerald-600/25 hover:bg-emerald-600/35 text-emerald-100 border border-emerald-400/30 font-semibold text-sm sm:text-base transition inline-flex items-center gap-2"
                >
                  <span>ทดลองระบบ Orbit-Map 3D</span>
                </Link>
                <Link
                  to="/contact"
                  id="hero-cta-contact"
                  className="px-5 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-slate-200 border border-white/15 font-medium text-sm sm:text-base transition"
                >
                  นัดสาธิตระบบ / ขอใบเสนอราคา
                </Link>
              </div>

              <div className="pt-4 border-t border-white/10 text-xs text-slate-300 flex flex-wrap items-center gap-x-5 gap-y-1.5">
                <span>✓ ทดสอบร่วมกับผู้นำชุมชนและที่ปรึกษาด้านสัตว์ป่า</span>
                <span>✓ ซ่อมบำรุงง่ายในพื้นที่จริง</span>
                <span>✓ รองรับรายงานความเสียหายมาตรฐานราชการ</span>
              </div>
            </div>
          </div>

          {/* Right Field Carousel */}
          <div className="lg:col-span-6 min-h-[340px]">
            <ImageSlider />
          </div>
        </div>

        {/* Metrics Strip */}
        <div className="mt-8 pt-8 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {impactStats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl bg-white/[0.035] border border-white/10 px-5 py-4 space-y-1"
            >
              <div className="text-2xl sm:text-3xl font-bold font-mono text-[#e5b775]">
                {stat.value}
              </div>
              <div className="text-sm font-semibold text-white">{stat.label}</div>
              <div className="text-xs text-slate-400">{stat.sub}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 2. PRODUCT LINEUP SHOWCASE (Warm Stone High-Contrast Surface) */}
      <section className="eg-surface-stone rounded-3xl p-6 sm:p-10 lg:p-12 space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-slate-900/10 pb-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-mono font-semibold uppercase tracking-widest text-[#996722]">
              Hardware &amp; GIS Software Suite
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0c2217] leading-tight">
              ผลิตภัณฑ์และระบบเทคโนโลยีที่ออกแบบมาเพื่องานสนามจริง
            </h2>
          </div>
          <Link
            to="/community-role"
            className="self-start lg:self-auto px-5 py-2.5 rounded-xl bg-[#0c2419] hover:bg-[#143827] text-white text-sm font-semibold transition"
          >
            ดูสเปกทั้งหมดและคำนวณชุดติดตั้ง →
          </Link>
        </div>

        {/* 5 Flagship Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {flagshipProducts.map((prod, idx) => (
            <article
              key={prod.id}
              className={`eg-card-stone rounded-2xl overflow-hidden flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1 ${
                idx === 0 ? 'md:col-span-2 lg:col-span-2' : ''
              }`}
            >
              <div className={idx === 0 ? 'grid grid-cols-1 md:grid-cols-12 h-full' : 'flex flex-col h-full'}>
                <div
                  className={`relative bg-slate-900 overflow-hidden ${
                    idx === 0 ? 'md:col-span-6 min-h-[260px]' : 'aspect-[16/10]'
                  }`}
                >
                  <img
                    src={prod.image}
                    alt={prod.name}
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-[#091b12]/90 text-[#e5b775] font-mono text-xs font-semibold">
                    {prod.sku}
                  </span>
                </div>

                <div
                  className={`p-6 flex flex-col justify-between space-y-4 ${
                    idx === 0 ? 'md:col-span-6' : 'flex-1'
                  }`}
                >
                  <div className="space-y-2.5">
                    <div className="text-xs font-semibold text-emerald-800 uppercase tracking-wide">
                      {prod.categoryTh}
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-slate-900 leading-snug">
                      {prod.name}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{prod.tagline}</p>
                    <ul className="pt-2 space-y-1.5 text-xs sm:text-sm text-slate-700">
                      {prod.highlights.slice(0, idx === 0 ? 4 : 2).map((hl, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-emerald-700 font-bold mt-0.5">•</span>
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3 text-xs">
                    <span className="font-mono text-slate-500 truncate">{prod.specs[0].value}</span>
                    <Link
                      to={prod.id === 'orbit-map-v05' ? '/orbit-map' : '/community-role'}
                      className="font-bold text-emerald-800 hover:text-emerald-950 shrink-0 whitespace-nowrap"
                    >
                      {prod.id === 'orbit-map-v05' ? 'เปิดระบบจริง →' : 'ดูรายละเอียด →'}
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 3. 5-STEP END-TO-END ARCHITECTURE */}
      <SystemFlowDiagram />

      {/* 4. WHY CUSTOMERS CANNOT DO WITHOUT US ("ทำไมลูกค้าและหน่วยงานจึงขาดเราไม่ได้") */}
      <section className="eg-surface-dark rounded-3xl p-6 sm:p-10 lg:p-12 space-y-8">
        <div className="max-w-3xl space-y-2">
          <p className="text-xs font-mono uppercase tracking-widest text-[#e5b775]">
            Our Unfair Advantage &amp; Identity
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-tight">
            ทำไมหน่วยงาน ท้องถิ่น และชุมชน จึงเลือก Elephant Guard
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            เราไม่ได้เป็นเพียงผู้ขายอุปกรณ์อิเล็กทรอนิกส์ แต่คือผู้สร้าง{' '}
            <strong className="text-white">“ระบบนิเวศความปลอดภัยชุมชนชายป่า”</strong>{' '}
            ที่ปิดจุดบอดของการแก้ปัญหาช้างป่าแบบเดิมได้ครบทุกมิติ
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {whyIndispensable.map((item) => (
            <div
              key={item.num}
              className="rounded-2xl bg-white/[0.04] border border-white/10 p-6 space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <span className="px-2.5 py-1 rounded-md bg-[#d8a359] text-[#081911] font-mono font-bold text-xs">
                    {item.num}
                  </span>
                  <h3 className="text-lg font-bold text-white leading-snug">{item.title}</h3>
                </div>

                <div className="rounded-xl bg-rose-950/35 border border-rose-400/20 px-4 py-3 text-xs sm:text-sm text-rose-100/90">
                  <strong className="text-rose-300 block mb-0.5">ข้อจำกัดเดิมที่พบบ่อย:</strong>
                  {item.problem}
                </div>

                <div className="rounded-xl bg-emerald-950/50 border border-emerald-400/25 px-4 py-3 text-xs sm:text-sm text-emerald-50/95">
                  <strong className="text-emerald-300 block mb-0.5">โซลูชัน Elephant Guard:</strong>
                  {item.solution}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Identity Strip: Technology + Community Soul */}
        <div className="pt-4 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-5 grid grid-cols-2 gap-3">
            <img
              src={imgCommunity}
              alt="เครือข่ายชุมชน Elephant Guard"
              className="rounded-2xl h-48 w-full object-cover ring-1 ring-white/15"
            />
            <img
              src={imgJersey}
              alt="เครื่องแบบทีมอาสา Elephant Guard บ้านเขาไม้นวล"
              className="rounded-2xl h-48 w-full object-cover bg-white p-1 ring-1 ring-white/15"
            />
          </div>
          <div className="lg:col-span-7 space-y-3">
            <div className="text-xs font-mono uppercase tracking-widest text-emerald-300">
              Khaomainuan Village Heritage • จิตวิญญาณคนหน้าด่าน
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-white">
              “เทคโนโลยีที่สร้างโดยคนในพื้นที่ เพื่อคนในพื้นที่ และส่งต่อได้ทั่วประเทศ”
            </h3>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              เบื้องหลังทุกแผงวงจรและทุกบรรทัดโค้ดของ Elephant Guard คือนักพัฒนาอิสระ ผู้นำท้องถิ่น
              และทีมอาสาชุดผลักดันช้างบ้านเขาไม้นวล หมู่ 18 หมู่ 15 และหมู่ 3 ต.ระบำ
              ร่วมกับคณะที่ปรึกษาจากเขตรักษาพันธุ์สัตว์ป่าห้วยขาแข้ง อบต.ระบำ และมูลนิธิสืบนาคะเสถียร
            </p>
            <div className="pt-1">
              <Link
                to="/about"
                className="text-sm font-semibold text-[#e5b775] hover:text-[#f0ca91] underline underline-offset-4"
              >
                รู้จักทีมงานและคณะที่ปรึกษาทั้งหมดของเรา →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. DEPLOYMENT PACKAGES & CONSULTATION CTA */}
      <section className="eg-surface-stone rounded-3xl p-6 sm:p-10 lg:p-12 space-y-8">
        <div className="max-w-3xl space-y-2">
          <p className="text-xs font-mono font-semibold uppercase tracking-widest text-[#996722]">
            Turnkey Deployment Models
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0c2217]">
            รูปแบบการติดตั้งที่ยืดหยุ่นตามขนาดพื้นที่และภารกิจของหน่วยงาน
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {deploymentPackages.map((pkg) => (
            <div
              key={pkg.id}
              className={`rounded-2xl p-6 flex flex-col justify-between space-y-6 ${
                pkg.featured
                  ? 'bg-[#0b2418] text-white shadow-2xl ring-2 ring-[#d8a359]'
                  : 'eg-card-stone'
              }`}
            >
              <div className="space-y-4">
                <span
                  className={`inline-block px-3 py-1 rounded-md text-xs font-semibold ${
                    pkg.featured
                      ? 'bg-[#d8a359] text-[#091911]'
                      : 'bg-emerald-900/10 text-emerald-900'
                  }`}
                >
                  {pkg.badge}
                </span>
                <h3
                  className={`text-xl font-bold leading-snug ${
                    pkg.featured ? 'text-white' : 'text-slate-900'
                  }`}
                >
                  {pkg.name}
                </h3>
                <p
                  className={`text-xs sm:text-sm leading-relaxed ${
                    pkg.featured ? 'text-slate-300' : 'text-slate-600'
                  }`}
                >
                  {pkg.idealFor}
                </p>
                <ul
                  className={`space-y-2 pt-2 text-xs sm:text-sm ${
                    pkg.featured ? 'text-slate-200' : 'text-slate-700'
                  }`}
                >
                  {pkg.includes.map((inc, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className={pkg.featured ? 'text-[#e5b775]' : 'text-emerald-700'}>
                        ✓
                      </span>
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-current/10 flex items-center justify-between gap-2">
                <span
                  className={`text-xs font-mono ${
                    pkg.featured ? 'text-[#e5b775]' : 'text-slate-500'
                  }`}
                >
                  {pkg.recommendedNodes}
                </span>
                <Link
                  to={`/contact?package=${pkg.id}`}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition ${
                    pkg.featured
                      ? 'eg-btn-brass'
                      : 'bg-[#0c2419] hover:bg-[#163d2b] text-white'
                  }`}
                >
                  ขอรายละเอียดชุดนี้ →
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom B2G / B2B Callout */}
        <div className="rounded-2xl bg-[#eeece3] border border-slate-900/10 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <h3 className="text-lg sm:text-xl font-bold text-slate-900">
              พร้อมรองรับหน่วยงานภาครัฐ ท้องถิ่น และโครงการ CSR เอกชน
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs sm:text-sm text-slate-700">
              {trustedSectors.map((sec, idx) => (
                <li key={idx} className="flex items-center gap-2">
                  <span className="text-emerald-700 font-bold">●</span>
                  <span>{sec}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              to="/contact"
              className="px-6 py-3 rounded-xl bg-[#0b2418] hover:bg-[#143827] text-white font-bold text-sm transition shadow"
            >
              นัดสำรวจพื้นที่ / ขอใบเสนอราคา
            </Link>
            <a
              href="tel:0841754724"
              className="px-5 py-3 rounded-xl bg-white hover:bg-slate-50 text-slate-900 border border-slate-300 font-semibold text-sm transition"
            >
              โทร 084-1754724
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
