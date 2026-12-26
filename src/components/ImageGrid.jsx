import React, { useEffect, useState } from 'react';
import _01 from '../assets/images/about/01.jpg';
import _02 from '../assets/images/about/02.jpg';
import _03 from '../assets/images/about/03.jpg';
import _04 from '../assets/images/about/04.jpg';
import _05 from '../assets/images/about/05.jpg';
import _06 from '../assets/images/about/06.jpg';

const galleryImages = [
  { src: _01, alt: 'ภาพกิจกรรมลงพื้นที่ Elephant Guard 1' },
  { src: _02, alt: 'ภาพกิจกรรมลงพื้นที่ Elephant Guard 2' },
  { src: _03, alt: 'ภาพกิจกรรมลงพื้นที่ Elephant Guard 3' },
  { src: _04, alt: 'ภาพกิจกรรมลงพื้นที่ Elephant Guard 4' },
  { src: _05, alt: 'ภาพกิจกรรมลงพื้นที่ Elephant Guard 5' },
  { src: _06, alt: 'ภาพกิจกรรมลงพื้นที่ Elephant Guard 6' },
];

const ImageGrid = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight')
        setActiveIndex((prev) => (prev + 1) % galleryImages.length);
      if (e.key === 'ArrowLeft')
        setActiveIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex]);

  const Tile = ({ index, className }) => (
    <button
      type="button"
      onClick={() => setActiveIndex(index)}
      className={`group relative block w-full overflow-hidden rounded-xl bg-slate-900 ring-1 ring-white/10 shadow-lg cursor-pointer ${className}`}
    >
      <img
        src={galleryImages[index].src}
        alt={galleryImages[index].alt}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
    </button>
  );

  return (
    <section className="p-6 sm:p-8 lg:p-10 space-y-5">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-emerald-300">
            Field Gallery
          </p>
          <h2 className="text-xl sm:text-2xl font-bold text-white mt-1">
            ภาพบรรยากาศการลงพื้นที่
          </h2>
        </div>
        <span className="text-xs text-slate-400 hidden sm:inline">คลิกที่ภาพเพื่อขยาย</span>
      </div>

      {/* Preserves the original asymmetric 1-large + 2-stacked + 3-bottom mosaic */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
        <div className="md:col-span-6">
          <Tile index={0} className="h-64 md:h-[416px]" />
        </div>
        <div className="md:col-span-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 gap-4">
          <Tile index={1} className="h-52 md:h-[200px]" />
          <Tile index={2} className="h-52 md:h-[200px]" />
        </div>
        <div className="md:col-span-4">
          <Tile index={3} className="h-48 sm:h-56" />
        </div>
        <div className="md:col-span-4">
          <Tile index={4} className="h-48 sm:h-56" />
        </div>
        <div className="md:col-span-4">
          <Tile index={5} className="h-48 sm:h-56" />
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative max-w-4xl w-full flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              className="self-end mb-3 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-medium cursor-pointer"
            >
              ✕ ปิด ({activeIndex + 1}/{galleryImages.length})
            </button>
            <div className="relative w-full flex items-center justify-center">
              <img
                src={galleryImages[activeIndex].src}
                alt={galleryImages[activeIndex].alt}
                className="max-h-[78vh] w-auto rounded-xl shadow-2xl object-contain"
              />
              <button
                type="button"
                aria-label="ภาพก่อนหน้า"
                onClick={() =>
                  setActiveIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length)
                }
                className="absolute left-2 sm:left-4 w-10 h-10 rounded-full bg-black/65 hover:bg-black text-white flex items-center justify-center border border-white/20 cursor-pointer"
              >
                ❮
              </button>
              <button
                type="button"
                aria-label="ภาพถัดไป"
                onClick={() => setActiveIndex((prev) => (prev + 1) % galleryImages.length)}
                className="absolute right-2 sm:right-4 w-10 h-10 rounded-full bg-black/65 hover:bg-black text-white flex items-center justify-center border border-white/20 cursor-pointer"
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

export default ImageGrid;
