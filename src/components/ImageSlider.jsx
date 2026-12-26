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
  { src: _01, tag: 'เปิดตัวระบบและทีมอาสา', caption: 'เปิดโครงการทดสอบระบบเตือนภัยและทีมอาสา ณ บ้านเขาไม้นวล อ.ลานสัก จ.อุทัยธานี' },
  { src: _04, tag: 'การรับรองระดับท้องถิ่น', caption: 'กำนันตำบลระบำเยี่ยมชมและทดสอบชุดเสาเชือกเตือนภัยร่วมกับทีมงาน' },
  { src: _09, tag: 'สาธิตต่อผู้เชี่ยวชาญสัตว์ป่า', caption: 'ดร.ศุภกิจ วินิตพรสวรรค์ ลงพื้นที่ดูการสาธิตการทำงานของระบบเซนเซอร์ชายป่าจริง' },
  { src: _05, tag: 'ฮาร์ดแวร์ EG-02 พร้อมติดตั้ง', caption: 'ชุดแม่ข่ายเตือนภัยช้างป่า EG-02 พร้อมโหนดสนามและแบตเตอรี่สำรองไฟ 12V' },
  { src: _08, tag: 'ติดตั้งจริงในแนวป่า', caption: 'การติดตั้งชุดโหนดตรวจจับตามด่านช้างและแนวรอยต่อพื้นที่เกษตรกรรม' },
  { src: _02, tag: 'ผู้นำปฏิบัติการภาคสนาม', caption: 'นายธเนศ เนียมหอม หัวหน้าทีม Elephant Guard ผู้นำการพัฒนาในพื้นที่หมู่ 18' },
  { src: _03, tag: 'กำลังพลอาสาชุมชน', caption: 'สมาชิกทีมอาสา Elephant Guard พร้อมปฏิบัติการเฝ้าระวังและผลักดันอย่างปลอดภัย' },
  { src: _06, tag: 'ความสนใจจากสื่อมวลชน', caption: 'สื่อมวลชนลงพื้นที่บันทึกภาพนวัตกรรมชุมชนเพื่อการอนุรักษ์อย่างยั่งยืน' },
  { src: _07, tag: 'เครือข่ายความร่วมมือ', caption: 'ความร่วมมือระหว่างนักพัฒนาอิสระ ผู้นำชุมชน และหน่วยงานอนุรักษ์ในพื้นที่' },
  { src: _10, tag: 'ทดสอบภาคสนาม', caption: 'การตรวจสอบแนวสายเชือกและรัศมีสัญญาณวิทยุร่วมกับคณะผู้เชี่ยวชาญ' },
  { src: _11, tag: 'บูรณาการความรู้จริง', caption: 'แลกเปลี่ยนข้อมูลพฤติกรรมช้างป่าเพื่อปรับแต่งตำแหน่งโหนดให้แม่นยำสูงสุด' },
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
    }, 5500);
    return () => clearInterval(timer);
  }, [paused]);

  return (
    <div
      aria-label="ภาพปฏิบัติการจริงโครงการ Elephant Guard"
      className="relative w-full h-full min-h-[320px] sm:min-h-[420px] overflow-hidden rounded-2xl shadow-2xl ring-1 ring-white/15 bg-black"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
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
            <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />
          </div>
        );
      })}

      {/* Top Metadata Strip */}
      <div className="absolute top-3.5 inset-x-3.5 z-20 flex items-center justify-between gap-2">
        <span className="px-3 py-1 rounded-md bg-black/65 backdrop-blur-md text-[11px] font-semibold text-[#e5b775] border border-white/15">
          {images[current].tag}
        </span>
        <span className="px-2.5 py-1 rounded-md bg-black/65 backdrop-blur-md text-xs font-mono text-white/90 border border-white/15">
          {String(current + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
        </span>
      </div>

      {/* Caption & Dots */}
      <div className="absolute inset-x-0 bottom-0 z-20 px-4 sm:px-6 pb-4 pt-4 space-y-2.5">
        <p className="text-white text-sm sm:text-base font-medium leading-snug drop-shadow">
          {images[current].caption}
        </p>
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            {images.map((_, index) => (
              <button
                key={index}
                type="button"
                aria-label={`ไปยังภาพที่ ${index + 1}`}
                onClick={() => setCurrent(index)}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                  index === current
                    ? 'w-6 bg-[#d8a359]'
                    : 'w-1.5 bg-white/45 hover:bg-white/80'
                }`}
              />
            ))}
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              aria-label="ภาพก่อนหน้า"
              onClick={prevSlide}
              className="w-8 h-8 rounded-lg bg-black/55 hover:bg-black/80 text-white text-xs border border-white/20 flex items-center justify-center transition cursor-pointer"
            >
              ❮
            </button>
            <button
              type="button"
              aria-label="ภาพถัดไป"
              onClick={nextSlide}
              className="w-8 h-8 rounded-lg bg-black/55 hover:bg-black/80 text-white text-xs border border-white/20 flex items-center justify-center transition cursor-pointer"
            >
              ❯
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
