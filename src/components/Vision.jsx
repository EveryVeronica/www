import React from 'react';
import { Link } from 'react-router-dom';

const impacts = [
  {
    num: '01',
    title: 'ความเสียหายทางเศรษฐกิจ',
    body: 'ช้างป่าเข้าทำลายและกินพืชผลทางการเกษตร เช่น กล้วย อ้อย มันสำปะหลัง และข้าวโพด ส่งผลให้เกษตรกรขาดรายได้และไม่สามารถประกอบอาชีพได้อย่างมั่นคง',
    accent: 'border-amber-400/70',
    titleColor: 'text-amber-200',
  },
  {
    num: '02',
    title: 'อันตรายต่อชีวิตและทรัพย์สิน',
    body: 'มีรายงานเหตุการณ์ช้างป่าเผชิญหน้ากับชาวบ้าน โดยเฉพาะในเวลากลางคืน บางกรณีนำไปสู่การบาดเจ็บ สูญเสียชีวิต หรือทรัพย์สินเสียหาย',
    accent: 'border-emerald-400/70',
    titleColor: 'text-emerald-200',
  },
  {
    num: '03',
    title: 'ความหวาดกลัวและผลกระทบทางจิตใจของชุมชน',
    body: 'ชาวบ้านจำนวนมากเกิดความวิตกกังวล ไม่กล้าออกไปทำไร่ทำสวนในบางช่วงเวลา โดยเฉพาะฤดูที่ช้างมักออกหากิน ส่งผลต่อการดำเนินชีวิตของประชาชน และบั่นทอนความมั่นคงปลอดภัยของชุมชนในภาพรวม',
    accent: 'border-sky-400/70',
    titleColor: 'text-sky-200',
  },
  {
    num: '04',
    title: 'แนวโน้มการแก้ปัญหาที่ไม่เหมาะสม',
    body: 'ความรู้สึกหมดหวังของชาวบ้านอาจนำไปสู่การตอบโต้ด้วยวิธีที่รุนแรง เช่น การวางยา ยิง หรือทำร้ายช้าง ซึ่งไม่เพียงขัดต่อหลักกฎหมายและหลักจริยธรรมในการอนุรักษ์ แต่ยังส่งผลต่อภาพลักษณ์ของชุมชน และทำลายความพยายามในการอนุรักษ์ทรัพยากรธรรมชาติอย่างยั่งยืน',
    accent: 'border-rose-400/80',
    titleColor: 'text-rose-300',
  },
];

function Vision() {
  return (
    <article className="eg-surface-dark rounded-2xl overflow-hidden shadow-2xl p-6 sm:p-10 lg:p-12 space-y-8">
      {/* Header */}
      <header className="max-w-4xl space-y-4">
        <p className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-emerald-300">
          Human–Elephant Conflict (HEC) • ต.ระบำ อ.ลานสัก จ.อุทัยธานี
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold text-amber-50 leading-tight">
          หลักการและเหตุผล
        </h1>
        <p className="text-base sm:text-lg leading-relaxed text-slate-200/90">
          ปัญหาความขัดแย้งระหว่างคนกับช้างป่า (Human-Elephant Conflict: HEC) ในพื้นที่ตำบลระบำ
          อำเภอลานสัก จังหวัดอุทัยธานี
          เป็นหนึ่งในปัญหาที่ส่งผลกระทบอย่างรุนแรงต่อทั้งชีวิตและทรัพย์สินของประชาชนในพื้นที่
          รวมถึงส่งผลต่อความพยายามในการอนุรักษ์สัตว์ป่า โดยเฉพาะ{' '}
          <strong className="text-white font-semibold">&ldquo;ช้างป่า&rdquo;</strong>{' '}
          ที่มีจำนวนเพิ่มขึ้นและกระจายเข้าสู่พื้นที่เกษตรกรรมและชุมชนอย่างต่อเนื่อง
        </p>
      </header>

      {/* Impacts Grid */}
      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-semibold text-white">ผลกระทบที่สำคัญ ได้แก่</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {impacts.map((item) => (
            <div
              key={item.num}
              className={`rounded-xl bg-white/[0.04] border border-white/10 border-l-4 ${item.accent} p-5 sm:p-6 space-y-2 transition-colors hover:bg-white/[0.07]`}
            >
              <div className="flex items-center gap-2.5">
                <span className="text-xs font-mono text-slate-400">{item.num}</span>
                <h3 className={`text-base sm:text-lg font-bold ${item.titleColor}`}>
                  {item.title}
                </h3>
              </div>
              <p className="text-sm sm:text-base leading-relaxed text-slate-300">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Conclusion Callout */}
      <section className="rounded-2xl bg-emerald-900/45 border border-emerald-400/25 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2 max-w-3xl">
          <h2 className="text-lg sm:text-xl font-bold text-emerald-200">
            ทางออกด้วยระบบแจ้งเตือนล่วงหน้า (Early Warning System)
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-emerald-50/90">
            ด้วยเหตุนี้ จึงมีความจำเป็นอย่างยิ่งที่จะต้องจัดทำระบบการแจ้งเตือน (Early Warning
            System) สำหรับการติดตาม ตรวจจับ และแจ้งเตือนการเคลื่อนไหวของช้างป่า
            เพื่อป้องกันเหตุการณ์ที่ไม่คาดคิด ลดความเสี่ยง และเสริมสร้างความมั่นคงให้กับชุมชน
          </p>
        </div>
        <div className="flex flex-wrap gap-3 shrink-0">
          <Link
            to="/community-role"
            className="px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold text-sm transition shadow"
          >
            ดูระบบนวัตกรรม →
          </Link>
          <Link
            to="/orbit-map"
            className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-white font-medium text-sm border border-white/15 transition"
          >
            เปิดแผนที่ Orbit-Map
          </Link>
        </div>
      </section>
    </article>
  );
}

export default Vision;
