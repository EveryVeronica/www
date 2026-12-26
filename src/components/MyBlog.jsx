import React from 'react';
import { Link } from 'react-router-dom';
import _private from '../assets/images/organization/private.jpg';
import _community from '../assets/images/organization/community.jpg';

const communityPillars = [
  {
    num: '01',
    title: 'การสำรวจและวางแผนอย่างแม่นยำ',
    body: 'ชุมชนมีความรู้และประสบการณ์เชิงพื้นที่ รู้จักเส้นทางที่ช้างมักใช้ และจุดเสี่ยงต่าง ๆ ซึ่งจะช่วยให้การติดตั้งระบบมีประสิทธิภาพสูงสุด',
  },
  {
    num: '02',
    title: 'การติดตั้งและบำรุงรักษาระบบในพื้นที่',
    body: 'อาสาสมัครชุมชนสามารถร่วมในการติดตั้งอุปกรณ์ และดูแลรักษาระบบเบื้องต้น ลดภาระการพึ่งพาหน่วยงานภายนอก',
  },
  {
    num: '03',
    title: 'การรับมืออย่างมีประสิทธิภาพ',
    body: 'ชาวบ้านที่ผ่านการฝึกอบรมจะสามารถรับแจ้งเตือนและปฏิบัติการผลักดันช้างในพื้นที่ของตนได้อย่างปลอดภัย ทันท่วงที และลดความเสี่ยงของการเผชิญหน้าโดยไม่พร้อม',
  },
  {
    num: '04',
    title: 'ความยั่งยืนของโครงการ',
    body: 'การถ่ายทอดองค์ความรู้และเทคนิคให้กับชุมชนในระยะยาว จะทำให้ชุมชนสามารถดูแลระบบได้ด้วยตนเอง ลดการพึ่งพาภายนอก และขยายผลสู่หมู่บ้านใกล้เคียงได้ในอนาคต',
  },
];

function MyBlog() {
  return (
    <section className="eg-surface-dark rounded-2xl overflow-hidden shadow-2xl">
      {/* Intro Banner */}
      <div className="px-6 py-8 sm:px-10 sm:py-10 border-b border-emerald-400/15">
        <div className="max-w-4xl space-y-4">
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-emerald-300">
            Elephant Guard • บ้านเขาไม้นวล จ.อุทัยธานี
          </p>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-snug">
            ร่วมแก้ปัญหาช้างกับคน เพื่ออนาคตที่ยั่งยืน
          </h1>
          <p className="text-base sm:text-lg text-emerald-50/85 leading-relaxed">
            เราเป็นกลุ่มอาสาภาคเอกชน ทำกิจกรรมเพื่อสร้างประโยชน์ให้ชุมชน
            พร้อมนำนวัตกรรมและเทคโนโลยีมาทดลองใช้ เพื่อแก้ปัญหาต่าง ๆ อย่างสร้างสรรค์
          </p>
          <div className="pt-2 flex flex-wrap gap-3">
            <Link
              to="/orbit-map"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold text-sm transition shadow-lg"
            >
              <span>เปิดแผนที่ Orbit-Map</span>
              <span aria-hidden="true">→</span>
            </Link>
            <Link
              to="/community-role"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-white font-medium text-sm border border-white/15 transition"
            >
              <span>ดูนวัตกรรมทั้งหมด</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Two-Column Feature Cards */}
      <div className="p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-start">
        {/* Card 1: องค์กรเอกชนอิสระ */}
        <article className="eg-card-light rounded-2xl overflow-hidden text-slate-800 flex flex-col h-full transition-transform duration-300 hover:-translate-y-1">
          <div className="relative h-60 sm:h-64 overflow-hidden bg-slate-100">
            <img
              src={_private}
              alt="องค์กรเอกชนอิสระ Elephant Guard"
              className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
            />
            <span className="absolute top-4 left-4 px-3 py-1 rounded-lg bg-emerald-950/85 backdrop-blur-sm text-emerald-200 text-xs font-semibold">
              เทคโนโลยี IoT 24 ชั่วโมง
            </span>
          </div>

          <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                องค์กรเอกชนอิสระ
              </h2>
              <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                <strong className="text-emerald-800 font-semibold">
                  เทคโนโลยี IoT (Internet of Things)
                </strong>{' '}
                จะเข้ามาช่วยในเรื่องของการตรวจจับและแจ้งเตือนช้างป่าได้อย่างรวดเร็วและแม่นยำ
                ซึ่งจะช่วยแก้ไขข้อจำกัดของระบบเดิม ได้แก่ การแจ้งเตือนล่าช้า
                และการเฝ้าระวังที่ไม่ครอบคลุมตลอด 24 ชั่วโมง
                ทำให้เจ้าหน้าที่และชุมชนมีเวลาเตรียมรับมือและผลักดันช้างได้อย่างทันท่วงที
                ลดความเสียหายต่อพืชผล ทรัพย์สิน และอันตรายต่อชีวิต
              </p>
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-medium text-slate-500">
              <span>JULY 1, 2025</span>
              <Link
                to="/community-role"
                className="text-emerald-700 hover:text-emerald-900 font-semibold"
              >
                ดูรายละเอียดระบบ →
              </Link>
            </div>
          </div>
        </article>

        {/* Card 2: เครือข่ายชุมชน */}
        <article className="eg-card-light rounded-2xl overflow-hidden text-slate-800 flex flex-col h-full transition-transform duration-300 hover:-translate-y-1">
          <div className="relative h-60 sm:h-64 overflow-hidden bg-slate-100">
            <img
              src={_community}
              alt="เครือข่ายชุมชน Elephant Guard"
              className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
            />
            <span className="absolute top-4 left-4 px-3 py-1 rounded-lg bg-emerald-950/85 backdrop-blur-sm text-emerald-200 text-xs font-semibold">
              พลังการมีส่วนร่วมของชุมชน
            </span>
          </div>

          <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900">เครือข่ายชุมชน</h2>
              <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                โครงการ Elephant Guard ไม่เพียงใช้เทคโนโลยี
                แต่เน้นการบูรณาการความร่วมมือจากชุมชนเป็นสำคัญ
                โดยการมีส่วนร่วมของชาวบ้านจะช่วยในด้านต่าง ๆ ดังนี้:
              </p>

              <ol className="space-y-3.5 pt-1">
                {communityPillars.map((item) => (
                  <li key={item.num} className="flex gap-3.5 items-start">
                    <span className="shrink-0 w-7 h-7 rounded-lg bg-emerald-100 text-emerald-900 font-bold text-xs flex items-center justify-center mt-0.5">
                      {item.num}
                    </span>
                    <div className="space-y-0.5">
                      <h3 className="font-semibold text-slate-900 text-sm sm:text-base">
                        {item.title}
                      </h3>
                      <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                        {item.body}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-medium text-slate-500">
              <span>JULY 1, 2025</span>
              <Link
                to="/about"
                className="text-emerald-700 hover:text-emerald-900 font-semibold"
              >
                เกี่ยวกับทีมงาน →
              </Link>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}

export default MyBlog;
