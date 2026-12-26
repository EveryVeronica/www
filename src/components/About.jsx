import React from 'react';
import ImageGrid from './ImageGrid';
import _00 from '../assets/images/about/00.jpg';

function About() {
  return (
    <div className="eg-surface-dark rounded-2xl overflow-hidden shadow-2xl">
      {/* Featured Story Card */}
      <div className="p-6 sm:p-8 lg:p-10 pb-2">
        <article className="eg-card-light rounded-2xl overflow-hidden text-slate-800">
          {/* Top Hero Image */}
          <div className="relative w-full h-64 sm:h-80 overflow-hidden bg-slate-900">
            <img
              src={_00}
              alt="ทีมงาน Elephant Guard ลงพื้นที่"
              className="w-full h-full object-cover object-top"
            />
            <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/50 to-transparent" />
          </div>

          {/* Bottom Content */}
          <div className="flex flex-col md:flex-row">
            {/* Date Badge Box (preserves original July 1 motif) */}
            <div className="flex flex-row md:flex-col items-center justify-center gap-3 md:gap-1 px-6 py-5 md:py-8 bg-emerald-950 text-emerald-50 md:w-1/4 shrink-0">
              <span className="text-xs uppercase tracking-widest text-emerald-300/90 font-semibold">
                ก่อตั้งโครงการ
              </span>
              <div className="text-xl md:text-2xl font-bold uppercase tracking-wide text-amber-300">
                July
              </div>
              <div className="text-4xl md:text-6xl font-bold leading-none text-white">1</div>
            </div>

            {/* Text Content */}
            <div className="p-6 sm:p-8 md:w-3/4 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-widest text-emerald-700">
                About Elephant Guard
              </p>
              <h1 className="text-3xl sm:text-4xl font-bold leading-tight text-slate-900">
                เกี่ยวกับเรา
              </h1>
              <p className="text-base sm:text-lg leading-relaxed text-slate-600">
                <strong className="text-slate-900 font-semibold">Elephant Guard</strong>{' '}
                ก่อตั้งขึ้นจากความตระหนักถึงปัญหาความขัดแย้งระหว่างคนกับช้างป่าที่ทวีความรุนแรงขึ้นในหลายพื้นที่
                เราเชื่อมั่นว่าด้วยนวัตกรรมและพลังของชุมชน
                เราสามารถสร้างสมดุลและทางออกที่ยั่งยืนให้กับการอยู่ร่วมกันของคนและสัตว์ป่าได้
              </p>
            </div>
          </div>
        </article>
      </div>

      {/* Field Photo Gallery */}
      <ImageGrid />
    </div>
  );
}

export default About;
