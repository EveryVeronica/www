import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import logo from '../assets/images/logo.jpg';

const orgLabels = {
  farm: 'สวนเกษตร / ไร่เอกชน',
  village: 'หมู่บ้าน / ชุมชนชายป่า',
  agency: 'อบต. / เทศบาล / อุทยานฯ / CSR',
};

export default function Contact() {
  const [searchParams] = useSearchParams();

  const initialOrg = orgLabels[searchParams.get('org')] || 'อบต. / เทศบาล / หน่วยงานภาครัฐ';
  const initialSummary = useMemo(() => {
    const parts = [];
    if (searchParams.get('pkg')) parts.push(`แพ็กเกจที่สนใจ: ${searchParams.get('pkg')}`);
    if (searchParams.get('package')) parts.push(`รหัสแพ็กเกจ: ${searchParams.get('package')}`);
    if (searchParams.get('product')) parts.push(`รุ่นอุปกรณ์ที่สนใจ: ${searchParams.get('product')}`);
    if (searchParams.get('km')) parts.push(`ระยะแนวเขตประมาณ: ${searchParams.get('km')} กม.`);
    if (searchParams.get('zones')) parts.push(`จุดเสี่ยงด่านช้าง: ${searchParams.get('zones')} จุด`);
    if (searchParams.get('nodes')) parts.push(`จำนวนโหนดแนะนำเบื้องต้น: ${searchParams.get('nodes')} ชุด`);
    return parts.join('\n');
  }, [searchParams]);

  const [contactName, setContactName] = useState('');
  const [organization, setOrganization] = useState('');
  const [sector, setSector] = useState(initialOrg);
  const [phone, setPhone] = useState('');
  const [locationArea, setLocationArea] = useState('');
  const [inquiryType, setInquiryType] = useState('ขอใบเสนอราคาและนัดสำรวจพื้นที่ติดตั้ง');
  const [notes, setNotes] = useState(initialSummary);
  const [copied, setCopied] = useState(false);

  const formattedBrief = useMemo(() => {
    return [
      'เรื่อง: ติดต่อขอรับคำปรึกษา / ใบเสนอราคาระบบเตือนภัยช้างป่า Elephant Guard',
      `รูปแบบการติดต่อ: ${inquiryType}`,
      `ชื่อผู้ติดต่อ: ${contactName || '-'}`,
      `หน่วยงาน/ชุมชน: ${organization || '-'} (${sector})`,
      `พื้นที่เป้าหมาย (ตำบล/อำเภอ/จังหวัด): ${locationArea || '-'}`,
      `เบอร์โทรศัพท์ติดต่อกลับ: ${phone || '-'}`,
      notes ? `\nรายละเอียดความต้องการ:\n${notes}` : '',
    ]
      .filter(Boolean)
      .join('\n');
  }, [inquiryType, contactName, organization, sector, locationArea, phone, notes]);

  const mailtoHref = useMemo(() => {
    const subject = encodeURIComponent(
      `[Elephant Guard] ${inquiryType} - ${organization || contactName || 'ผู้สนใจระบบ'}`
    );
    const body = encodeURIComponent(formattedBrief);
    return `mailto:veronica.in.th@gmail.com?subject=${subject}&body=${body}`;
  }, [inquiryType, organization, contactName, formattedBrief]);

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(formattedBrief);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="space-y-10 pb-6">
      {/* Header */}
      <section className="eg-surface-dark rounded-3xl p-6 sm:p-10 lg:p-12">
        <div className="max-w-3xl space-y-3">
          <p className="text-xs font-mono uppercase tracking-widest text-[#e5b775]">
            Consultation • Field Survey • Quotation
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold text-white leading-tight">
            ติดต่อทีมงาน นัดสาธิตระบบ หรือขอใบเสนอราคาโครงการ
          </h1>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            เราพร้อมให้คำปรึกษาตั้งแต่การสำรวจด่านช้าง ออกแบบจุดวางโหนดเสาเชือกและแม่ข่าย
            ไปจนถึงการอบรมชุดเฝ้าระวังและการใช้งานระบบแผนที่รายงานความเสียหาย Orbit-Map
          </p>
        </div>
      </section>

      {/* Main Split: Direct Contact Info + Structured Brief Builder */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Direct Channels */}
        <aside className="lg:col-span-5 eg-surface-dark rounded-3xl p-6 sm:p-8 space-y-6">
          <div className="flex items-center gap-3.5 pb-5 border-b border-white/10">
            <img
              src={logo}
              alt="Elephant Guard"
              className="w-12 h-12 rounded-xl object-cover ring-1 ring-[#d8a359]/40"
            />
            <div>
              <h2 className="text-lg font-bold text-white">ศูนย์ปฏิบัติการ Elephant Guard</h2>
              <p className="text-xs text-[#e5b775]">บ้านเขาไม้นวล อ.ลานสัก จ.อุทัยธานี</p>
            </div>
          </div>

          <div className="space-y-4 text-sm">
            <div className="rounded-xl bg-white/[0.04] border border-white/10 p-4 space-y-1">
              <div className="text-xs font-mono uppercase text-slate-400">โทรศัพท์สายตรง</div>
              <a
                href="tel:0841754724"
                className="text-xl font-mono font-bold text-[#e5b775] hover:underline block"
              >
                084-1754724
              </a>
              <div className="text-xs text-slate-300">
                ฝ่ายประสานงานโครงการและหัวหน้าทีมภาคสนาม
              </div>
            </div>

            <div className="rounded-xl bg-white/[0.04] border border-white/10 p-4 space-y-1">
              <div className="text-xs font-mono uppercase text-slate-400">อีเมลทางการ</div>
              <a
                href="mailto:veronica.in.th@gmail.com"
                className="text-base font-mono font-semibold text-white hover:text-[#e5b775] transition block"
              >
                veronica.in.th@gmail.com
              </a>
              <div className="text-xs text-slate-300">
                สำหรับส่งหนังสือเชิญ ขอใบเสนอราคา และเอกสารโครงการ
              </div>
            </div>

            <div className="rounded-xl bg-white/[0.04] border border-white/10 p-4 space-y-1.5">
              <div className="text-xs font-mono uppercase text-slate-400">Facebook Page</div>
              <a
                href="https://www.facebook.com/profile.php?id=61577859430483"
                target="_blank"
                rel="noopener noreferrer"
                className="text-base font-semibold text-emerald-300 hover:text-emerald-200 underline underline-offset-4 block"
              >
                ร่วมแก้ปัญหาช้างกับคน Elephant Guard →
              </a>
              <div className="text-xs text-slate-300">
                ติดตามภารกิจภาคสนามและทักแชทสอบถามทีมงานโดยตรง
              </div>
            </div>

            <div className="rounded-xl bg-white/[0.04] border border-white/10 p-4 space-y-1">
              <div className="text-xs font-mono uppercase text-slate-400">ที่ตั้งศูนย์ต้นแบบ</div>
              <div className="text-sm font-medium text-white">
                บ้านเขาไม้นวล หมู่ 18 ตำบลระบำ อำเภอลานสัก จังหวัดอุทัยธานี 61160
              </div>
              <div className="text-xs text-slate-400">
                เปิดรับคณะดูงานจาก อบต. หน่วยงานอนุรักษ์ และองค์กรที่สนใจ (กรุณานัดหมายล่วงหน้า)
              </div>
            </div>
          </div>
        </aside>

        {/* Project Inquiry & Quote Builder */}
        <section className="lg:col-span-7 eg-surface-stone rounded-3xl p-6 sm:p-8 lg:p-10 space-y-6">
          <div className="space-y-1 border-b border-slate-900/10 pb-4">
            <p className="text-xs font-mono font-semibold uppercase tracking-widest text-[#996722]">
              Project Brief Generator
            </p>
            <h2 className="text-2xl font-bold text-slate-900">
              แจ้งข้อมูลพื้นที่เพื่อขอใบเสนอราคาหรือนัดสาธิตระบบ
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              กรอกข้อมูลเบื้องต้นด้านล่างเพื่อส่งอีเมลถึงทีมงานทันที หรือคัดลอกข้อความสรุปส่งทางแชทเพจ
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <div className="space-y-1.5">
              <label htmlFor="contact-name" className="font-semibold text-slate-800 block">
                ชื่อ - นามสกุล ผู้ติดต่อ
              </label>
              <input
                id="contact-name"
                type="text"
                value={contactName}
                onChange={(e) => setContactName(e.target.value)}
                placeholder="เช่น นายสมชาย ใจดี"
                className="w-full rounded-xl bg-white border border-slate-300 px-3.5 py-2.5 text-slate-900 focus:outline-none focus:border-emerald-700"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="contact-phone" className="font-semibold text-slate-800 block">
                เบอร์โทรศัพท์ติดต่อกลับ
              </label>
              <input
                id="contact-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="เช่น 08x-xxx-xxxx"
                className="w-full rounded-xl bg-white border border-slate-300 px-3.5 py-2.5 text-slate-900 focus:outline-none focus:border-emerald-700"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="contact-org" className="font-semibold text-slate-800 block">
                ชื่อหน่วยงาน / ชุมชน / บริษัท
              </label>
              <input
                id="contact-org"
                type="text"
                value={organization}
                onChange={(e) => setOrganization(e.target.value)}
                placeholder="เช่น อบต. ... / วิสาหกิจชุมชน ..."
                className="w-full rounded-xl bg-white border border-slate-300 px-3.5 py-2.5 text-slate-900 focus:outline-none focus:border-emerald-700"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="contact-sector" className="font-semibold text-slate-800 block">
                ประเภทหน่วยงาน
              </label>
              <select
                id="contact-sector"
                value={sector}
                onChange={(e) => setSector(e.target.value)}
                className="w-full rounded-xl bg-white border border-slate-300 px-3.5 py-2.5 text-slate-900 focus:outline-none focus:border-emerald-700"
              >
                <option>อบต. / เทศบาล / หน่วยงานภาครัฐ</option>
                <option>อุทยานแห่งชาติ / เขตรักษาพันธุ์สัตว์ป่า</option>
                <option>หมู่บ้าน / ชุมชนชายป่า</option>
                <option>สวนเกษตร / ไร่เอกชน / สหกรณ์</option>
                <option>มูลนิธิ / โครงการ CSR ภาคเอกชน</option>
              </select>
            </div>

            <div className="sm:col-span-2 space-y-1.5">
              <label htmlFor="contact-area" className="font-semibold text-slate-800 block">
                พื้นที่เป้าหมาย (หมู่บ้าน / ตำบล / อำเภอ / จังหวัด)
              </label>
              <input
                id="contact-area"
                type="text"
                value={locationArea}
                onChange={(e) => setLocationArea(e.target.value)}
                placeholder="ระบุพื้นที่ที่ประสบปัญหาช้างป่าเพื่อประเมินสภาพภูมิประเทศ"
                className="w-full rounded-xl bg-white border border-slate-300 px-3.5 py-2.5 text-slate-900 focus:outline-none focus:border-emerald-700"
              />
            </div>

            <div className="sm:col-span-2 space-y-1.5">
              <label htmlFor="contact-type" className="font-semibold text-slate-800 block">
                เรื่องที่ต้องการติดต่อ
              </label>
              <select
                id="contact-type"
                value={inquiryType}
                onChange={(e) => setInquiryType(e.target.value)}
                className="w-full rounded-xl bg-white border border-slate-300 px-3.5 py-2.5 text-slate-900 focus:outline-none focus:border-emerald-700"
              >
                <option>ขอใบเสนอราคาและนัดสำรวจพื้นที่ติดตั้ง</option>
                <option>นัดหมายชมการสาธิตระบบแจ้งเตือนและ Orbit-Map</option>
                <option>ติดต่อศึกษาดูงาน ณ ศูนย์ต้นแบบบ้านเขาไม้นวล</option>
                <option>ร่วมสนับสนุนโครงการ CSR / ความร่วมมือด้านอนุรักษ์</option>
              </select>
            </div>

            <div className="sm:col-span-2 space-y-1.5">
              <label htmlFor="contact-notes" className="font-semibold text-slate-800 block">
                รายละเอียดสเปกหรือปัญหาในพื้นที่เพิ่มเติม
              </label>
              <textarea
                id="contact-notes"
                rows={4}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="ระบุจำนวนจุดเสี่ยง ชนิดพืชผล หรือขอบเขตงานที่ต้องการ..."
                className="w-full rounded-xl bg-white border border-slate-300 px-3.5 py-2.5 text-slate-900 focus:outline-none focus:border-emerald-700"
              />
            </div>
          </div>

          {/* Preview & Send Actions */}
          <div className="rounded-2xl bg-[#eeece3] border border-slate-900/10 p-4 space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-700">ข้อความสรุปพร้อมส่งให้ทีมงาน:</span>
              {copied && (
                <span className="text-emerald-800 font-bold">✓ คัดลอกข้อความเรียบร้อยแล้ว</span>
              )}
            </div>
            <pre className="text-xs text-slate-700 whitespace-pre-wrap font-sans bg-white/80 rounded-xl p-3 border border-slate-200 max-h-40 overflow-y-auto">
              {formattedBrief}
            </pre>

            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href={mailtoHref}
                id="send-email-brief"
                className="px-5 py-3 rounded-xl bg-[#0b2418] hover:bg-[#143827] text-white font-bold text-sm transition shadow"
              >
                ส่งทางอีเมลทันที (veronica.in.th@gmail.com)
              </a>
              <button
                type="button"
                id="copy-brief-btn"
                onClick={handleCopyBrief}
                className="px-5 py-3 rounded-xl eg-btn-brass font-bold text-sm cursor-pointer"
              >
                {copied ? '✓ คัดลอกแล้ว' : 'คัดลอกข้อความเพื่อส่งแชทเพจ'}
              </button>
              <a
                href="https://www.facebook.com/profile.php?id=61577859430483"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-3 rounded-xl bg-white hover:bg-slate-50 text-slate-900 border border-slate-300 font-semibold text-sm transition"
              >
                เปิด Facebook Page →
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
