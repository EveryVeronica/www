import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  deploymentPackages,
  flagshipProducts,
} from '../data/productsData';
import SystemFlowDiagram from './SystemFlowDiagram';

function CommunityRole() {
  const [lightboxImg, setLightboxImg] = useState(null);

  // Interactive Deployment Estimator State
  const [perimeterKm, setPerimeterKm] = useState(4);
  const [corridorCount, setCorridorCount] = useState(4);
  const [orgType, setOrgType] = useState('village'); // 'farm' | 'village' | 'agency'

  const recommendation = useMemo(() => {
    const recommendedNodes = Math.max(corridorCount, Math.ceil(perimeterKm * 1.5));
    const masterCount = orgType === 'farm' && recommendedNodes <= 3 ? 0 : 1;
    const tacticalCount =
      orgType === 'agency'
        ? Math.max(1, Math.ceil(recommendedNodes / 5))
        : masterCount === 0
        ? 1
        : recommendedNodes >= 7
        ? 1
        : 0;
    const includeSms = orgType !== 'farm' || recommendedNodes >= 4;
    const includeFullGis = orgType === 'agency' || recommendedNodes >= 5;

    const packageLabel =
      orgType === 'agency' || recommendedNodes >= 9
        ? 'ชุดศูนย์บัญชาการระดับตำบลและหน่วยงาน (Subdistrict & Agency Command)'
        : masterCount >= 1
        ? 'ชุดป้องกันแนวป่าระดับหมู่บ้าน (Village Shield System)'
        : 'ชุดเฝ้าระวังแนวเขตจุดเสี่ยง (Spot Perimeter Kit)';

    return {
      recommendedNodes,
      masterCount,
      tacticalCount,
      includeSms,
      includeFullGis,
      packageLabel,
    };
  }, [perimeterKm, corridorCount, orgType]);

  const quoteQuery = useMemo(() => {
    const params = new URLSearchParams({
      org: orgType,
      km: String(perimeterKm),
      zones: String(corridorCount),
      nodes: String(recommendation.recommendedNodes),
      pkg: recommendation.packageLabel,
    });
    return `/contact?${params.toString()}`;
  }, [orgType, perimeterKm, corridorCount, recommendation]);

  return (
    <div className="space-y-12 sm:space-y-16 pb-4">
      {/* 1. CATALOG HERO */}
      <section className="eg-surface-dark rounded-3xl p-6 sm:p-10 lg:p-12 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="space-y-3 max-w-3xl">
          <p className="text-xs font-mono uppercase tracking-widest text-[#e5b775]">
            Elephant Guard Product &amp; Solution Catalog
          </p>
          <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-white leading-tight">
            ผลิตภัณฑ์ฮาร์ดแวร์ภาคสนาม และซอฟต์แวร์แผนที่เตือนภัยช้างป่า
          </h1>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            ทุกอุปกรณ์ได้รับการออกแบบ ทดสอบ และปรับปรุงจากสภาพป่าจริงในพื้นที่บ้านเขาไม้นวล อ.ลานสัก
            จ.อุทัยธานี เพื่อให้ทนทาน ใช้งานง่าย ซ่อมบำรุงได้ในท้องถิ่น และเชื่อมโยงข้อมูลพิกัดครบวงจร
          </p>
        </div>

        <div className="flex flex-wrap gap-3 shrink-0">
          <a
            href="#estimator"
            className="eg-btn-brass px-5 py-3 rounded-xl font-bold text-sm shadow-lg"
          >
            คำนวณชุดติดตั้งตามพื้นที่ ↓
          </a>
          <Link
            to="/orbit-map"
            className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/15 text-white border border-white/15 font-semibold text-sm transition"
          >
            เปิดระบบ Orbit-Map 3D
          </Link>
        </div>
      </section>

      {/* 2. DETAILED PRODUCT LINEUP */}
      <section className="space-y-8">
        {flagshipProducts.map((prod, index) => (
          <article
            key={prod.id}
            id={prod.id}
            className="eg-surface-stone rounded-3xl overflow-hidden p-6 sm:p-8 lg:p-10"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Product Visuals */}
              <div
                className={`lg:col-span-5 space-y-3 ${
                  index % 2 === 1 ? 'lg:order-2' : ''
                }`}
              >
                <button
                  type="button"
                  onClick={() => setLightboxImg({ src: prod.image, title: prod.name })}
                  className="group relative block w-full aspect-[4/3] rounded-2xl overflow-hidden bg-slate-900 shadow-md cursor-pointer"
                >
                  <img
                    src={prod.image}
                    alt={prod.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-md bg-[#091b12]/90 text-[#e5b775] font-mono text-xs font-semibold">
                    {prod.sku}
                  </span>
                  <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-md bg-black/65 text-white text-[11px]">
                    คลิกเพื่อขยายภาพ
                  </span>
                </button>

                {prod.secondaryImage && (
                  <div className="flex items-center gap-3 bg-white rounded-xl p-2.5 border border-slate-200">
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxImg({
                          src: prod.secondaryImage,
                          title: `${prod.name} (รายละเอียดอุปกรณ์)`,
                        })
                      }
                      className="w-20 h-16 rounded-lg overflow-hidden shrink-0 bg-slate-900 cursor-pointer"
                    >
                      <img
                        src={prod.secondaryImage}
                        alt={`${prod.name} มุมที่ 2`}
                        className="w-full h-full object-cover hover:scale-105 transition"
                      />
                    </button>
                    <div className="text-xs text-slate-600 leading-snug">
                      <strong className="text-slate-900 block">ภาพจากอุปกรณ์และสนามจริง</strong>
                      คลิกที่ภาพย่อเพื่อตรวจสอบรายละเอียดงานประกอบและหน้าจอแสดงผล
                    </div>
                  </div>
                )}
              </div>

              {/* Product Specifications & Value */}
              <div
                className={`lg:col-span-7 space-y-6 ${
                  index % 2 === 1 ? 'lg:order-1' : ''
                }`}
              >
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-emerald-800 bg-emerald-900/10 px-2.5 py-1 rounded-md">
                      {prod.categoryTh}
                    </span>
                    <span className="text-xs font-mono text-slate-500">{prod.category}</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 leading-snug">
                    {prod.name}
                  </h2>
                  <p className="text-base text-slate-600 leading-relaxed">{prod.tagline}</p>
                </div>

                {/* Key Capabilities */}
                <div className="space-y-2.5">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900">
                    จุดเด่นและขีดความสามารถหลัก
                  </h3>
                  <ul className="space-y-2">
                    {prod.highlights.map((hl, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2.5 text-sm sm:text-base text-slate-700"
                      >
                        <span className="w-5 h-5 rounded-full bg-emerald-800 text-white text-xs flex items-center justify-center shrink-0 mt-0.5">
                          ✓
                        </span>
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Spec Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  {prod.specs.map((sp) => (
                    <div
                      key={sp.label}
                      className="rounded-xl bg-white border border-slate-200/90 px-4 py-3"
                    >
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                        {sp.label}
                      </div>
                      <div className="text-sm font-mono font-semibold text-slate-900 mt-0.5">
                        {sp.value}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Actions */}
                <div className="pt-2 flex flex-wrap gap-3">
                  <Link
                    to={`/contact?product=${encodeURIComponent(prod.sku)}`}
                    className="px-5 py-2.5 rounded-xl bg-[#0b2418] hover:bg-[#153c2a] text-white text-sm font-semibold transition"
                  >
                    สอบถามสเปก / ขอใบเสนอราคารุ่นนี้ →
                  </Link>
                  {prod.id === 'orbit-map-v05' && (
                    <Link
                      to="/orbit-map"
                      className="px-5 py-2.5 rounded-xl eg-btn-brass text-sm font-bold"
                    >
                      ทดลองใช้งาน Orbit-Map ทันที
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </article>
        ))}
      </section>

      {/* 3. INTERACTIVE SYSTEM CONFIGURATOR / ESTIMATOR */}
      <section
        id="estimator"
        className="eg-surface-dark rounded-3xl p-6 sm:p-10 lg:p-12 space-y-8 scroll-mt-24"
      >
        <div className="max-w-3xl space-y-2">
          <p className="text-xs font-mono uppercase tracking-widest text-[#e5b775]">
            Interactive System Sizing Tool
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-white">
            ประเมินชุดอุปกรณ์เบื้องต้นตามลักษณะพื้นที่ของคุณ
          </h2>
          <p className="text-sm sm:text-base text-slate-300">
            ปรับขนาดแนวเขตและจำนวนด่านช้างเพื่อดูโครงสร้างระบบที่แนะนำ ก่อนส่งให้ทีมงานช่วยสำรวจหน้างานจริง
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Controls */}
          <div className="lg:col-span-7 rounded-2xl bg-white/[0.04] border border-white/10 p-6 space-y-6">
            {/* Org Type */}
            <div className="space-y-2.5">
              <label className="block text-sm font-semibold text-white">
                1. ลักษณะหน่วยงาน / พื้นที่ใช้งาน
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {[
                  { id: 'farm', label: 'สวนเกษตร / ไร่เอกชน' },
                  { id: 'village', label: 'หมู่บ้าน / ชุมชนชายป่า' },
                  { id: 'agency', label: 'อบต. / อุทยานฯ / CSR' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setOrgType(opt.id)}
                    className={`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-semibold border transition cursor-pointer ${
                      orgType === opt.id
                        ? 'bg-[#d8a359] text-[#081911] border-[#d8a359]'
                        : 'bg-white/5 text-slate-200 border-white/15 hover:bg-white/10'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Perimeter Length Slider */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <label htmlFor="perimeter-range" className="font-semibold text-white">
                  2. ระยะแนวเขตรอยต่อป่าโดยประมาณ
                </label>
                <span className="font-mono font-bold text-[#e5b775]">{perimeterKm} กิโลเมตร</span>
              </div>
              <input
                id="perimeter-range"
                type="range"
                min={1}
                max={15}
                value={perimeterKm}
                onChange={(e) => setPerimeterKm(Number(e.target.value))}
                className="w-full accent-[#d8a359] cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-slate-400 font-mono">
                <span>1 กม. (เฉพาะจุด)</span>
                <span>8 กม. (ระดับหมู่บ้าน)</span>
                <span>15 กม. (ระดับตำบล)</span>
              </div>
            </div>

            {/* Elephant Corridors Slider */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <label htmlFor="corridor-range" className="font-semibold text-white">
                  3. จำนวนช่องทางด่านช้าง / จุดเสี่ยงหลัก
                </label>
                <span className="font-mono font-bold text-[#e5b775]">{corridorCount} จุดเสี่ยง</span>
              </div>
              <input
                id="corridor-range"
                type="range"
                min={1}
                max={12}
                value={corridorCount}
                onChange={(e) => setCorridorCount(Number(e.target.value))}
                className="w-full accent-[#d8a359] cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-slate-400 font-mono">
                <span>1 จุด</span>
                <span>6 จุด</span>
                <span>12 จุด</span>
              </div>
            </div>
          </div>

          {/* Recommendation Output */}
          <div className="lg:col-span-5 rounded-2xl bg-[#102e20] border border-[#d8a359]/40 p-6 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="text-xs font-mono uppercase tracking-widest text-[#e5b775]">
                ชุดโครงสร้างระบบที่แนะนำ
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-white leading-snug">
                {recommendation.packageLabel}
              </h3>

              <div className="space-y-2.5 pt-1 text-sm">
                <div className="flex items-center justify-between py-2 border-b border-white/10">
                  <span className="text-slate-300">โหนดเสาเชือกภาคสนาม (EG-Node)</span>
                  <span className="font-mono font-bold text-white">
                    {recommendation.recommendedNodes} ชุด
                  </span>
                </div>
                {recommendation.masterCount > 0 && (
                  <div className="flex items-center justify-between py-2 border-b border-white/10">
                    <span className="text-slate-300">ตู้แม่ข่ายหลัก + ไซเรน (EG-02)</span>
                    <span className="font-mono font-bold text-white">
                      {recommendation.masterCount} ตู้
                    </span>
                  </div>
                )}
                {recommendation.tacticalCount > 0 && (
                  <div className="flex items-center justify-between py-2 border-b border-white/10">
                    <span className="text-slate-300">เครื่องรับจุดสกัดย่อย (EG-01)</span>
                    <span className="font-mono font-bold text-white">
                      {recommendation.tacticalCount} เครื่อง
                    </span>
                  </div>
                )}
                <div className="flex items-center justify-between py-2 border-b border-white/10">
                  <span className="text-slate-300">ระบบแจ้งเตือน SMS + RSSI</span>
                  <span className="font-mono font-semibold text-emerald-300">
                    {recommendation.includeSms ? 'รวมในชุดแนะนำ' : 'เลือกติดตั้งเพิ่มได้'}
                  </span>
                </div>
                <div className="flex items-center justify-between py-2">
                  <span className="text-slate-300">Orbit-Map 3D &amp; รายงาน A4</span>
                  <span className="font-mono font-semibold text-emerald-300">
                    {recommendation.includeFullGis ? 'เต็มรูปแบบ (ระดับหน่วยงาน)' : 'พร้อมผังขอบเขตพื้นที่'}
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-2.5">
              <Link
                to={quoteQuery}
                className="w-full py-3 px-4 rounded-xl eg-btn-brass font-bold text-sm text-center block shadow-lg"
              >
                ส่งสเปกนี้เพื่อขอใบเสนอราคา / นัดสำรวจพื้นที่ →
              </Link>
              <p className="text-[11px] text-slate-400 text-center">
                * จำนวนโหนดจริงปรับตามสภาพภูมิประเทศและแนวทึบของป่าจากการสำรวจหน้างาน
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. ARCHITECTURE DIAGRAM & PACKAGES */}
      <SystemFlowDiagram />

      {/* 5. PACKAGE COMPARISON CARDS */}
      <section className="eg-surface-stone rounded-3xl p-6 sm:p-10 space-y-6">
        <div className="space-y-1">
          <p className="text-xs font-mono font-semibold uppercase tracking-widest text-[#996722]">
            Standard Packages
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
            แพ็กเกจมาตรฐานพร้อมอบรมทีมปฏิบัติการในพื้นที่
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {deploymentPackages.map((pkg) => (
            <div
              key={pkg.id}
              className="eg-card-stone rounded-2xl p-6 flex flex-col justify-between space-y-5"
            >
              <div className="space-y-3">
                <span className="inline-block px-2.5 py-1 rounded bg-emerald-900/10 text-emerald-900 text-xs font-semibold">
                  {pkg.badge}
                </span>
                <h3 className="text-lg font-bold text-slate-900">{pkg.name}</h3>
                <p className="text-xs sm:text-sm text-slate-600">{pkg.idealFor}</p>
                <ul className="space-y-2 text-xs sm:text-sm text-slate-700 pt-2">
                  {pkg.includes.map((inc, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-emerald-700 font-bold">✓</span>
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <Link
                to={`/contact?package=${pkg.id}`}
                className="w-full py-2.5 px-4 rounded-xl bg-[#0b2418] hover:bg-[#143827] text-white text-center text-sm font-semibold transition"
              >
                ขอใบเสนอราคาแพ็กเกจนี้
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Lightbox Modal for Hardware Inspection */}
      {lightboxImg && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxImg(null)}
        >
          <div
            className="bg-[#091c13] border border-white/15 rounded-2xl shadow-2xl max-w-4xl w-full overflow-hidden text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-3.5 border-b border-white/10 flex items-center justify-between gap-3">
              <span className="font-semibold text-sm sm:text-base truncate">
                {lightboxImg.title}
              </span>
              <button
                type="button"
                onClick={() => setLightboxImg(null)}
                className="px-3 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-xs cursor-pointer shrink-0"
              >
                ✕ ปิด
              </button>
            </div>
            <div className="bg-black flex items-center justify-center p-4">
              <img
                src={lightboxImg.src}
                alt={lightboxImg.title}
                className="max-h-[76vh] w-auto object-contain rounded"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default CommunityRole;
