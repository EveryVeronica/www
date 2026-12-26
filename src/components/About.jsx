import React from 'react';
import { Link } from 'react-router-dom';
import ImageGrid from './ImageGrid';
import TeamSection from './TeamSection';
import _00 from '../assets/images/about/00.jpg';
import imgOrgBanner from '../assets/images/organization/b.jpg';
import imgJersey from '../assets/images/innovation/11.jpg';

function About() {
  return (
    <div className="space-y-12 pb-6">
      {/* 1. BRAND ORIGIN STORY */}
      <section className="eg-surface-dark rounded-3xl overflow-hidden shadow-2xl">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-6 min-h-[280px] sm:min-h-[360px] relative bg-slate-900">
            <img
              src={_00}
              alt="ทีมอาสา Elephant Guard บ้านเขาไม้นวล"
              className="w-full h-full object-cover object-top"
            />
            <div className="absolute bottom-4 left-4 px-3.5 py-2 rounded-xl bg-[#071810]/90 backdrop-blur-md border border-[#d8a359]/40">
              <div className="text-[10px] font-mono uppercase tracking-widest text-[#e5b775]">
                FOUNDED • JULY 1
              </div>
              <div className="text-xs font-semibold text-white">
                บ้านเขาไม้นวล ม.18 ต.ระบำ อ.ลานสัก จ.อุทัยธานี
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 p-6 sm:p-10 lg:p-12 flex flex-col justify-center space-y-5">
            <p className="text-xs font-mono uppercase tracking-widest text-[#e5b775]">
              Our Identity &amp; Origin
            </p>
            <h1 className="text-3xl sm:text-4xl font-bold text-white leading-tight">
              เกิดจากการลงมือทำจริงของคนหน้าด่านขอบป่าห้วยขาแข้ง
            </h1>
            <p className="text-base text-slate-300 leading-relaxed">
              <strong className="text-white font-semibold">Elephant Guard</strong>{' '}
              ก่อตั้งขึ้นจากการรวมตัวของนักพัฒนาอิสระ อาสาสมัคร และผู้นำชุมชนในพื้นที่ตำบลระบำ
              อำเภอลานสัก จังหวัดอุทัยธานี ซึ่งเผชิญปัญหาความขัดแย้งระหว่างคนกับช้างป่าอย่างต่อเนื่องทุกฤดูกาลเก็บเกี่ยว
            </p>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              เพราะเราอาศัยอยู่ในพื้นที่จริง เราจึงรู้ดีว่าอุปกรณ์แบบใดที่ทนต่อสภาพป่าร้อนชื้น
              สัญญาณแบบใดที่ส่งถึงหมู่บ้านได้จริงในคืนฝนตก และข้อมูลแบบใดที่ชาวบ้านกับหน่วยงานรัฐต้องการใช้ร่วมกัน
              นั่นคือจุดกำเนิดของชุดเสาเชือกอัจฉริยะ แม่ข่าย EG-02 และระบบแผนที่ Orbit-Map
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                to="/community-role"
                className="eg-btn-brass px-5 py-2.5 rounded-xl font-bold text-sm"
              >
                ดูผลิตภัณฑ์ที่เราพัฒนา →
              </Link>
              <Link
                to="/contact"
                className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-white border border-white/15 font-medium text-sm transition"
              >
                ติดต่อศึกษาดูงาน / ปรึกษาโครงการ
              </Link>
            </div>
          </div>
        </div>

        {/* Identity Emblem & Field Uniform */}
        <div className="border-t border-white/10 p-6 sm:p-8 lg:px-12 bg-white/[0.02] grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-5 flex gap-3">
            <img
              src={imgOrgBanner}
              alt="ความร่วมมือด้านการอนุรักษ์มรดกโลกห้วยขาแข้ง"
              className="w-1/2 h-36 object-cover rounded-xl ring-1 ring-white/15"
            />
            <img
              src={imgJersey}
              alt="เสื้อทีมอาสา Elephant Guard Khaomainuan Village"
              className="w-1/2 h-36 object-cover rounded-xl bg-white p-1 ring-1 ring-white/15"
            />
          </div>
          <div className="md:col-span-7 space-y-1.5">
            <h2 className="text-lg sm:text-xl font-bold text-[#e5b775]">
              สัญลักษณ์แห่งความรับผิดชอบร่วมกันของชุมชน
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              ตราโล่ช้างสายฟ้าสีเขียวของ Elephant Guard สื่อถึงการปกป้องทั้งสองฝั่งไปพร้อมกัน —
              ปกป้องชีวิตและพืชผลของเกษตรกรด้วยเทคโนโลยีไฟฟ้าสื่อสารความเร็วสูง และปกป้องชีวิตช้างป่าไม่ให้ถูกทำร้ายจากการเผชิญหน้าโดยไม่ทันตั้งตัว
            </p>
          </div>
        </div>
      </section>

      {/* 2. FULL ADVISORY BOARD & FIELD TEAM DIRECTORY */}
      <TeamSection />

      {/* 3. FIELD GALLERY */}
      <div className="eg-surface-dark rounded-3xl overflow-hidden">
        <ImageGrid />
      </div>
    </div>
  );
}

export default About;
