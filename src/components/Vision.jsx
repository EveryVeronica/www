import React from 'react';
import { Link } from 'react-router-dom';

const impacts = [
  {
    num: '01',
    title: 'ความเสียหายทางเศรษฐกิจต่อพืชผลหลัก',
    body: 'ช้างป่าเข้าทำลายและกินพืชผลทางการเกษตร เช่น ข้าว ข้าวโพด อ้อย มันสำปะหลัง และกล้วย ส่งผลให้เกษตรกรสูญเสียรายได้หลักของครอบครัวและเสี่ยงต่อภาวะหนี้สินสะสม',
    accent: 'border-[#d8a359]',
    titleColor: 'text-[#e5b775]',
  },
  {
    num: '02',
    title: 'อันตรายต่อชีวิตและทรัพย์สินในยามวิกาล',
    body: 'เหตุการณ์ช้างป่าเข้าใกล้บ้านเรือนหรือสวนเกษตรมักเกิดขึ้นในเวลากลางคืนที่ทัศนวิสัยต่ำ หากไม่มีระบบเตือนล่วงหน้า อาจเกิดการเผชิญหน้าระยะประชิดที่นำไปสู่การบาดเจ็บหรือสูญเสียชีวิต',
    accent: 'border-emerald-400',
    titleColor: 'text-emerald-200',
  },
  {
    num: '03',
    title: 'ความเหนื่อยล้าและความวิตกกังวลของชุมชน',
    body: 'ชาวบ้านต้องอดหลับอดนอนออกเวรยามเฝ้าไร่นาตลอดคืน เกิดความเครียดสะสม ไม่กล้าออกไปประกอบอาชีพในฤดูที่ช้างออกหากิน บั่นทอนคุณภาพชีวิตของทั้งหมู่บ้าน',
    accent: 'border-sky-400',
    titleColor: 'text-sky-200',
  },
  {
    num: '04',
    title: 'ความเสี่ยงต่อการสูญเสียสัตว์ป่าอนุรักษ์',
    body: 'เมื่อเกษตรกรรู้สึกสิ้นหวังและไร้เครื่องมือป้องกัน อาจนำไปสู่มาตรการตอบโต้ที่รุนแรง เช่น กับดักหรือรั้วไฟฟ้าแรงสูง ซึ่งผิดกฎหมายและสร้างความสูญเสียต่อประชากรช้างป่าและระบบนิเวศ',
    accent: 'border-rose-400',
    titleColor: 'text-rose-300',
  },
];

const comparisonRows = [
  {
    aspect: 'การเฝ้าระวังแนวป่า',
    before: 'คนเดินลาดตระเวนหรือจุดประทัดเฝ้าทั้งคืน เสี่ยงอันตรายและครอบคลุมพื้นที่ได้จำกัด',
    after: 'โหนดเสาเชือก EG-Node เฝ้าระวังอัตโนมัติ 24 ชม. แจ้งเตือนทันทีเมื่อช้างผ่านแนวเขต',
  },
  {
    aspect: 'ความเร็วในการรับรู้เหตุ',
    before: 'มักรู้ตัวเมื่อช้างเข้าเหยียบย่ำในแปลงเกษตรแล้ว ทำให้เสียหายหนักก่อนชุดผลักดันมาถึง',
    after: 'ไซเรนแม่ข่าย EG-02 และ SMS แจ้งพิกัดโหนดภายในไม่กี่วินาที สกัดกั้นได้ตั้งแต่แนวชายป่า',
  },
  {
    aspect: 'หลักฐานพื้นที่เสียหาย',
    before: 'ประเมินด้วยสายตา ขาดพิกัดแปลงและภาพถ่ายยืนยันตำแหน่งที่แม่นยำสำหรับการยื่นเรื่องภาครัฐ',
    after: 'ระบบ EG-DATA V05 & Orbit-Map คำนวณพื้นที่ไร่/ตร.ม. พร้อมออกรายงานภาพถ่าย GPS ขนาด A4',
  },
  {
    aspect: 'ความยั่งยืนระยะยาว',
    before: 'พึ่งพาอุปกรณ์ราคาแพงจากภายนอก เมื่อชำรุดไม่มีช่างดูแลจนระบบถูกปล่อยทิ้ง',
    after: 'ออกแบบร่วมกับชุมชน ดูแลเปลี่ยนแบตเตอรี่และบำรุงรักษาเองได้ ขยายผลสู่หมู่บ้านข้างเคียงได้จริง',
  },
];

function Vision() {
  return (
    <div className="space-y-12 pb-6">
      {/* 1. HEC RATIONALE */}
      <article className="eg-surface-dark rounded-3xl overflow-hidden p-6 sm:p-10 lg:p-12 space-y-8">
        <header className="max-w-4xl space-y-4">
          <p className="text-xs font-mono uppercase tracking-widest text-[#e5b775]">
            Vision &amp; Rationale • Human–Elephant Conflict (HEC)
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold text-white leading-tight">
            วิสัยทัศน์การอยู่ร่วมกันอย่างยั่งยืน ด้วยระบบเตือนภัยล่วงหน้าและข้อมูลที่ตรวจสอบได้
          </h1>
          <p className="text-base sm:text-lg leading-relaxed text-slate-200/90">
            ปัญหาความขัดแย้งระหว่างคนกับช้างป่า (Human-Elephant Conflict: HEC) ในพื้นที่ตำบลระบำ
            อำเภอลานสัก จังหวัดอุทัยธานี และพื้นที่รอยต่อป่าอนุรักษ์ทั่วประเทศ
            กำลังทวีความรุนแรงขึ้นจากการขยายตัวของประชากรช้างป่าที่ออกหากินในเขตเกษตรกรรม
            การแก้ปัญหาอย่างยั่งยืนจึงไม่อาจพึ่งพาเพียงแรงกายของชาวบ้าน แต่ต้องใช้{' '}
            <strong className="text-white font-semibold">
              ระบบแจ้งเตือนล่วงหน้า (Early Warning System)
            </strong>{' '}
            ที่แม่นยำ ปลอดภัย และสอดคล้องกับหลักการอนุรักษ์
          </p>
        </header>

        {/* 4 Core Impacts */}
        <section className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-bold text-white">
            4 มิติของปัญหาที่เราเข้าไปปลดล็อก
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {impacts.map((item) => (
              <div
                key={item.num}
                className={`rounded-2xl bg-white/[0.04] border border-white/10 border-l-4 ${item.accent} p-6 space-y-2`}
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
      </article>

      {/* 2. BEFORE VS AFTER COMPARISON */}
      <section className="eg-surface-stone rounded-3xl p-6 sm:p-10 lg:p-12 space-y-6">
        <div className="max-w-3xl space-y-2">
          <p className="text-xs font-mono font-semibold uppercase tracking-widest text-[#996722]">
            Measurable Transformation
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
            ความแตกต่างก่อนและหลังติดตั้งระบบ Elephant Guard
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b-2 border-slate-900/15 text-xs font-mono uppercase text-slate-600">
                <th className="py-3.5 pr-4 w-1/5">มิติการดำเนินงาน</th>
                <th className="py-3.5 px-4 w-2/5 text-rose-800">รูปแบบการเฝ้าระวังแบบเดิม</th>
                <th className="py-3.5 pl-4 w-2/5 text-emerald-900">เมื่อใช้ระบบ Elephant Guard</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-900/10">
              {comparisonRows.map((row) => (
                <tr key={row.aspect} className="align-top">
                  <td className="py-4 pr-4 font-bold text-slate-900">{row.aspect}</td>
                  <td className="py-4 px-4 text-slate-600">{row.before}</td>
                  <td className="py-4 pl-4 font-medium text-emerald-950 bg-emerald-900/[0.04] rounded-lg">
                    {row.after}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="pt-4 flex flex-wrap items-center justify-between gap-4 border-t border-slate-900/10">
          <p className="text-sm text-slate-700 font-medium">
            ต้องการนำโมเดล Elephant Guard ไปประยุกต์ใช้ในตำบลหรือหน่วยงานของคุณ?
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/community-role"
              className="px-5 py-2.5 rounded-xl bg-[#0b2418] hover:bg-[#143827] text-white font-semibold text-sm transition"
            >
              ดูชุดอุปกรณ์และแพ็กเกจ →
            </Link>
            <Link
              to="/contact"
              className="px-5 py-2.5 rounded-xl eg-btn-brass font-bold text-sm"
            >
              ปรึกษาทีมงานของเรา
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Vision;
