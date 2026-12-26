import React from 'react';
import { workflowSteps } from '../data/productsData';

export default function SystemFlowDiagram() {
  return (
    <section className="eg-surface-dark rounded-2xl p-6 sm:p-10 space-y-8">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-white/10 pb-6">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-mono uppercase tracking-widest text-[#e5b775]">
            End-to-End Early Warning Architecture
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-white leading-tight">
            สถาปัตยกรรมการทำงาน 5 ขั้นตอน ตั้งแต่ชายป่าถึงศูนย์บัญชาการ
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-slate-300 max-w-md">
          ออกแบบให้ทำงานสอดประสานกันโดยอัตโนมัติ แม้ในคืนเดือนมืดหรือพื้นที่หุบเขาที่สัญญาณอินเทอร์เน็ตเข้าไม่ถึง
        </p>
      </div>

      {/* Clean Vector Operational Schematic */}
      <div className="w-full overflow-x-auto pb-2">
        <svg
          viewBox="0 0 1000 185"
          className="w-full min-w-[720px] h-auto"
          role="img"
          aria-label="แผนผังการทำงานระบบแจ้งเตือนช้างป่าอัจฉริยะ Elephant Guard 5 ขั้นตอน"
        >
          {/* Connection Trunk */}
          <line
            x1="110"
            y1="86"
            x2="890"
            y2="86"
            stroke="#d8a359"
            strokeWidth="2"
            strokeDasharray="6 6"
            strokeOpacity="0.65"
          />

          {/* Step 1: Zone A/B/C Trip Rope */}
          <g transform="translate(30, 22)">
            <rect width="160" height="128" rx="14" fill="#102e20" stroke="#2a5c43" strokeWidth="1.5" />
            <text x="80" y="26" textAnchor="middle" fill="#e5b775" fontSize="11" fontFamily="JetBrains Mono, monospace">
              ZONE A / B / C
            </text>
            {/* Posts & Trip wire icon */}
            <line x1="48" y1="45" x2="48" y2="92" stroke="#f3f5f3" strokeWidth="4" strokeLinecap="round" />
            <line x1="112" y1="45" x2="112" y2="92" stroke="#f3f5f3" strokeWidth="4" strokeLinecap="round" />
            <line x1="48" y1="64" x2="112" y2="64" stroke="#22c55e" strokeWidth="2.5" />
            <circle cx="80" cy="64" r="6" fill="#d8a359" />
            <text x="80" y="114" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="600">
              1. แนวเสาเชือกชายป่า
            </text>
          </g>

          {/* Step 2: RF Node */}
          <g transform="translate(230, 22)">
            <rect width="160" height="128" rx="14" fill="#102e20" stroke="#2a5c43" strokeWidth="1.5" />
            <text x="80" y="26" textAnchor="middle" fill="#e5b775" fontSize="11" fontFamily="JetBrains Mono, monospace">
              EG-NODE RF
            </text>
            <rect x="62" y="54" width="36" height="34" rx="5" fill="#1e4633" stroke="#94a3b8" strokeWidth="2" />
            <line x1="80" y1="38" x2="80" y2="54" stroke="#f3f5f3" strokeWidth="2.5" />
            <path d="M96 44 A14 14 0 0 1 96 62" fill="none" stroke="#22c55e" strokeWidth="2" />
            <path d="M103 39 A22 22 0 0 1 103 67" fill="none" stroke="#22c55e" strokeWidth="1.8" strokeOpacity="0.7" />
            <text x="80" y="114" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="600">
              2. ส่งวิทยุระยะไกล
            </text>
          </g>

          {/* Step 3: Master Server EG-02 */}
          <g transform="translate(430, 22)">
            <rect width="160" height="128" rx="14" fill="#133826" stroke="#d8a359" strokeWidth="1.8" />
            <text x="80" y="26" textAnchor="middle" fill="#e5b775" fontSize="11" fontFamily="JetBrains Mono, monospace">
              SERVER EG-02
            </text>
            <rect x="50" y="56" width="60" height="34" rx="5" fill="#e2e8f0" />
            <rect x="57" y="64" width="24" height="14" rx="2" fill="#0ea5e9" />
            <circle cx="96" cy="73" r="6" fill="#dc2626" />
            {/* Beacon on top */}
            <path d="M73 44 H87 L89 56 H71 Z" fill="#ef4444" />
            <text x="80" y="114" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="600">
              3. แม่ข่าย &amp; ไซเรนดัง
            </text>
          </g>

          {/* Step 4: SMS Alert */}
          <g transform="translate(630, 22)">
            <rect width="160" height="128" rx="14" fill="#102e20" stroke="#2a5c43" strokeWidth="1.5" />
            <text x="80" y="26" textAnchor="middle" fill="#e5b775" fontSize="11" fontFamily="JetBrains Mono, monospace">
              SMS + RSSI
            </text>
            <rect x="64" y="42" width="32" height="48" rx="5" fill="#0f172a" stroke="#cbd5e1" strokeWidth="2" />
            <rect x="69" y="51" width="22" height="10" rx="2" fill="#22c55e" />
            <rect x="69" y="65" width="18" height="6" rx="1.5" fill="#64748b" />
            <text x="80" y="114" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="600">
              4. แจ้ง SMS ทันที
            </text>
          </g>

          {/* Step 5: Patrol & Orbit-Map */}
          <g transform="translate(830, 22)">
            <rect width="150" height="128" rx="14" fill="#102e20" stroke="#2a5c43" strokeWidth="1.5" />
            <text x="75" y="26" textAnchor="middle" fill="#e5b775" fontSize="11" fontFamily="JetBrains Mono, monospace">
              ORBIT-MAP V05
            </text>
            <polygon
              points="52,82 66,48 96,54 102,80 72,88"
              fill="rgba(34,197,94,0.28)"
              stroke="#22c55e"
              strokeWidth="2"
            />
            <circle cx="77" cy="68" r="5" fill="#f59e0b" stroke="#fff" strokeWidth="1.5" />
            <text x="75" y="114" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="600">
              5. ผลักดัน &amp; รายงาน
            </text>
          </g>
        </svg>
      </div>

      {/* 5 Detailed Step Columns */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {workflowSteps.map((item) => (
          <div
            key={item.step}
            className="rounded-xl bg-white/[0.04] border border-white/10 p-4 space-y-2 flex flex-col justify-between"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="w-7 h-7 rounded-lg bg-[#d8a359]/20 text-[#e5b775] font-mono font-bold text-xs flex items-center justify-center">
                  0{item.step}
                </span>
                <span className="text-[10px] font-mono text-emerald-300/80 tracking-wider">
                  {item.zone}
                </span>
              </div>
              <h3 className="text-sm sm:text-base font-bold text-white leading-snug">
                {item.title}
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">{item.detail}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
