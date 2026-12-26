import React, { useEffect, useState } from 'react';
import _01 from '../assets/images/innovation/01.jpg';
import _02 from '../assets/images/innovation/02.jpg';
import _03 from '../assets/images/innovation/03.jpg';
import _04 from '../assets/images/innovation/04.jpg';
import _05 from '../assets/images/innovation/05.jpg';
import _06 from '../assets/images/innovation/06.jpg';
import _07 from '../assets/images/innovation/07.jpg';
import _08 from '../assets/images/innovation/08.jpg';
import _09 from '../assets/images/innovation/09.jpg';
import _10 from '../assets/images/innovation/10.jpg';
import _11 from '../assets/images/innovation/11.jpg';

const cards = [
  { id: 1, image: _01, date: '2025-01-05', description: 'ปัญหาและความจำเป็น' },
  { id: 2, image: _02, date: '2025-01-05', description: 'แนะนำระบบแจ้งเตือนอัจฉริยะ' },
  { id: 3, image: _03, date: '2025-01-05', description: 'ระบบแจ้งเตือนเสาเชือกอัจฉริยะ ( EG )' },
  { id: 4, image: _04, date: '2025-01-05', description: 'ตัวรับสัญญาณ Server ( EG-01 )' },
  { id: 5, image: _05, date: '2025-01-05', description: 'ระบบเตือนภัยช้างอัจฉริยะ ( EG-02 )' },
  { id: 6, image: _06, date: '2025-01-05', description: 'ตัวรับสัญญาณ Server ( EG-02 )' },
  { id: 7, image: _07, date: '2025-01-05', description: 'ระบบเตือนภัยช้างอัจฉริยะ ( EG-02 )' },
  { id: 8, image: _08, date: '2025-01-05', description: 'ระบบส่ง SMS' },
  { id: 9, image: _09, date: '2025-01-05', description: 'ระบบเตือนภัยช้างอัจฉริยะ ( Node )' },
  { id: 10, image: _10, date: '2025-01-05', description: 'ระบบ Orbit-Map' },
  { id: 11, image: _11, date: '2025-01-05', description: 'ทีมอาสา' },
];

const formatThaiDate = (isoDate) =>
  new Date(isoDate).toLocaleDateString('th-TH', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

const CardGrid = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') setActiveIndex((prev) => (prev + 1) % cards.length);
      if (e.key === 'ArrowLeft')
        setActiveIndex((prev) => (prev - 1 + cards.length) % cards.length);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex]);

  return (
    <section className="p-6 sm:p-8 lg:p-10 space-y-8">
      {/* Section Header */}
      <header className="max-w-3xl space-y-2">
        <p className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-emerald-300">
          Innovation &amp; Hardware
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold text-white leading-tight">
          นวัตกรรมและระบบเตือนภัยช้างป่า
        </h1>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
          รวมอุปกรณ์และระบบตรวจจับ แจ้งเตือน และแผนที่ติดตามที่พัฒนาขึ้นโดยทีมอาสา Elephant Guard
          (คลิกที่ภาพเพื่อขยายดูรายละเอียด)
        </p>
      </header>

      {/* 3-Column Card Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {cards.map((card, index) => (
          <article
            key={card.id}
            onClick={() => setActiveIndex(index)}
            className="group eg-card-light rounded-2xl overflow-hidden text-slate-800 flex flex-col cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
          >
            <div className="relative aspect-[4/3] bg-slate-100 overflow-hidden border-b border-slate-100">
              <img
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                src={card.image}
                alt={card.description}
              />
              <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-md bg-emerald-950/85 text-emerald-200 text-xs font-mono font-semibold">
                {String(card.id).padStart(2, '0')}
              </span>
            </div>

            <div className="p-5 flex-1 flex flex-col justify-between space-y-2">
              <h2 className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-emerald-800 transition-colors">
                {card.description}
              </h2>
              <time className="block text-xs text-slate-500" dateTime={card.date}>
                {formatThaiDate(card.date)}
              </time>
            </div>
          </article>
        ))}
      </div>

      {/* Lightbox Modal */}
      {activeIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="bg-slate-950 border border-white/15 rounded-2xl shadow-2xl max-w-4xl w-full overflow-hidden text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-3.5 border-b border-white/10 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <span className="text-xs font-mono text-emerald-300 mr-2">
                  #{String(cards[activeIndex].id).padStart(2, '0')}
                </span>
                <span className="font-semibold text-sm sm:text-base">
                  {cards[activeIndex].description}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                className="px-3 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-xs cursor-pointer shrink-0"
              >
                ✕ ปิด
              </button>
            </div>

            <div className="relative bg-black flex items-center justify-center p-3 sm:p-5">
              <img
                src={cards[activeIndex].image}
                alt={cards[activeIndex].description}
                className="max-h-[75vh] w-auto object-contain rounded"
              />
              <button
                type="button"
                aria-label="ก่อนหน้า"
                onClick={() =>
                  setActiveIndex((prev) => (prev - 1 + cards.length) % cards.length)
                }
                className="absolute left-3 w-10 h-10 rounded-full bg-black/70 hover:bg-black text-white flex items-center justify-center border border-white/20 cursor-pointer"
              >
                ❮
              </button>
              <button
                type="button"
                aria-label="ถัดไป"
                onClick={() => setActiveIndex((prev) => (prev + 1) % cards.length)}
                className="absolute right-3 w-10 h-10 rounded-full bg-black/70 hover:bg-black text-white flex items-center justify-center border border-white/20 cursor-pointer"
              >
                ❯
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default CardGrid;
