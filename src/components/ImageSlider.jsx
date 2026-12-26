import { useEffect, useState } from 'react';
import _01 from '../assets/images/activity/01.jpg';
import _02 from '../assets/images/activity/02.jpg';
import _03 from '../assets/images/activity/03.jpg';
import _04 from '../assets/images/activity/04.jpg';
import _05 from '../assets/images/activity/05.jpg';
import _06 from '../assets/images/activity/06.jpg';
import _07 from '../assets/images/activity/07.jpg';
import _08 from '../assets/images/activity/08.jpg';
import _09 from '../assets/images/activity/09.jpg';
import _10 from '../assets/images/activity/10.jpg';
import _11 from '../assets/images/activity/11.jpg';

const images = [
  { src: _01, caption: 'เปิดโครงการเพื่อทดสอบระบบและทีมอาสา' },
  { src: _02, caption: 'นาย ธเนศ เนียมหอม หัวหน้าทีม Elephant Guard' },
  { src: _03, caption: 'สมาชิก ทีม Elephant Guard' },
  { src: _04, caption: 'ท่านกำนันตำบลระบำเยี่ยมชมระบบของเรา' },
  { src: _05, caption: 'ระบบรั้วเซ็นเซอร์เตือนภัยช้างป่า EG-02' },
  { src: _06, caption: 'สื่อมวลชนกำลังบันทึกภาพ' },
  { src: _07, caption: 'โครงการ Elephant Guard ร่วมแก้ปัญหาช้างกับคน เพื่ออนาคตที่ยั่งยืน' },
  { src: _08, caption: 'การติดตั้ง node' },
  { src: _09, caption: 'ดร.ศุภกิจ วินิตพรสวรรค์ มาดูการสาธิตการทำงานของระบบ' },
  { src: _10, caption: 'ดร.ศุภกิจ วินิตพรสวรรค์ มาดูการสาธิตการทำงานของระบบ' },
  { src: _11, caption: 'ดร.ศุภกิจ วินิตพรสวรรค์ มาดูการสาธิตการทำงานของระบบ' },
];

export default function ImageSlider() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  const nextSlide = () => setCurrent((prev) => (prev + 1) % images.length);
  const prevSlide = () => setCurrent((prev) => (prev - 1 + images.length) % images.length);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [paused]);

  return (
    <section
      aria-label="ภาพกิจกรรมโครงการ Elephant Guard"
      className="relative w-full overflow-hidden rounded-2xl shadow-2xl ring-1 ring-white/15 bg-black"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Slides */}
      <div className="relative h-[320px] sm:h-[440px] lg:h-[520px] w-full">
        {images.map((image, index) => {
          const active = index === current;
          return (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                active ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
              }`}
            >
              <img
                src={image.src}
                alt={image.caption}
                className="w-full h-full object-cover"
              />
              {/* Bottom readability gradient */}
              <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />
            </div>
          );
        })}

        {/* Slide counter */}
        <div className="absolute top-4 right-4 z-20 px-3 py-1 rounded-full bg-black/55 backdrop-blur-md text-xs font-medium text-white/90 border border-white/15">
          {current + 1} / {images.length}
        </div>

        {/* Caption bar */}
        <div className="absolute inset-x-0 bottom-0 z-20 px-5 sm:px-8 pb-5 pt-4 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <p className="text-white text-sm sm:text-lg font-medium leading-snug drop-shadow max-w-3xl">
            {images[current].caption}
          </p>

          {/* Pagination dots */}
          <div className="flex items-center gap-1.5 shrink-0">
            {images.map((_, index) => (
              <button
                key={index}
                type="button"
                aria-label={`ไปยังภาพที่ ${index + 1}`}
                onClick={() => setCurrent(index)}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  index === current
                    ? 'w-6 bg-emerald-400'
                    : 'w-2 bg-white/45 hover:bg-white/80'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Prev & Next buttons */}
        <button
          type="button"
          aria-label="ภาพก่อนหน้า"
          onClick={prevSlide}
          className="absolute top-1/2 left-3 sm:left-5 z-20 -translate-y-1/2 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-black/45 hover:bg-black/75 backdrop-blur-sm text-white border border-white/20 flex items-center justify-center transition cursor-pointer"
        >
          ❮
        </button>
        <button
          type="button"
          aria-label="ภาพถัดไป"
          onClick={nextSlide}
          className="absolute top-1/2 right-3 sm:right-5 z-20 -translate-y-1/2 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-black/45 hover:bg-black/75 backdrop-blur-sm text-white border border-white/20 flex items-center justify-center transition cursor-pointer"
        >
          ❯
        </button>
      </div>
    </section>
  );
}
