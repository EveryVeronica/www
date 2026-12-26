import React from 'react';
import {
  advisoryBoard,
  communityCoordinators,
  fieldPatrolTeam,
} from '../data/teamData';

function getThaiInitial(fullName) {
  const cleaned = fullName.replace(/^(นาย|นางสาว|นาง|ดร\.)\s*/, '').trim();
  return cleaned.charAt(0) || 'EG';
}

function Avatar({ image, name, size = 'md' }) {
  const dims =
    size === 'lg'
      ? 'w-20 h-20 text-xl'
      : size === 'sm'
      ? 'w-12 h-12 text-sm'
      : 'w-16 h-16 text-lg';

  if (image) {
    return (
      <img
        src={image}
        alt={name}
        className={`${dims} rounded-full object-cover ring-2 ring-[#d8a359]/50 shadow-md shrink-0 bg-slate-800`}
      />
    );
  }

  return (
    <div
      aria-hidden="true"
      className={`${dims} rounded-full bg-[#102e20] text-[#e5b775] ring-1 ring-[#d8a359]/40 font-bold flex items-center justify-center shrink-0`}
    >
      {getThaiInitial(name)}
    </div>
  );
}

const TeamSection = () => {
  return (
    <section className="space-y-10">
      {/* 1. Honorary Advisory Board */}
      <div className="eg-surface-stone rounded-3xl p-6 sm:p-10 space-y-6">
        <div className="border-b border-slate-900/10 pb-4 space-y-1">
          <p className="text-xs font-mono font-semibold uppercase tracking-widest text-[#996722]">
            Advisory &amp; Institutional Partners
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
            คณะที่ปรึกษากิตติมศักดิ์และผู้ทรงคุณวุฒิ
          </h2>
          <p className="text-sm text-slate-600">
            ความร่วมมือระหว่างผู้นำท้องถิ่น หน่วยงานอนุรักษ์สัตว์ป่า มูลนิธิ และผู้เชี่ยวชาญด้านเทคโนโลยี
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {advisoryBoard.map((member) => (
            <div
              key={member.name}
              className="eg-card-stone rounded-2xl p-5 flex items-center gap-4"
            >
              <Avatar image={member.image} name={member.name} size="lg" />
              <div className="min-w-0 space-y-0.5">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-emerald-800">
                  {member.role}
                </div>
                <h3 className="text-base font-bold text-slate-900 truncate">{member.name}</h3>
                <p className="text-xs text-slate-600 leading-snug">{member.affiliation}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 2. Operations Leadership & Community Coordinators */}
      <div className="eg-surface-dark rounded-3xl p-6 sm:p-10 space-y-8">
        <div className="border-b border-white/10 pb-4 space-y-1">
          <p className="text-xs font-mono uppercase tracking-widest text-[#e5b775]">
            Command &amp; Community Coordination
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-white">
            ผู้นำปฏิบัติการและฝ่ายประสานงานชุมชน
          </h2>
          <p className="text-sm text-slate-300">
            แกนนำหลักในการเชื่อมโยงเทคโนโลยีเข้ากับวิถีชุมชนและการปฏิบัติงานร่วมกับองค์กรปกครองส่วนท้องถิ่น
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {communityCoordinators.map((member) => (
            <div
              key={member.name}
              className={`rounded-2xl p-5 flex items-center gap-4 border ${
                member.lead
                  ? 'bg-[#123524] border-[#d8a359]/60 shadow-lg'
                  : 'bg-white/[0.04] border-white/10'
              }`}
            >
              <Avatar image={member.image} name={member.name} size="md" />
              <div className="min-w-0 space-y-0.5">
                <div className="text-xs font-semibold text-[#e5b775]">{member.role}</div>
                <h3 className="text-base font-bold text-white truncate">{member.name}</h3>
                <p className="text-xs text-slate-300">{member.affiliation}</p>
              </div>
            </div>
          ))}
        </div>

        {/* 3. Field Patrol Force */}
        <div className="pt-4 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <h3 className="text-xl font-bold text-white">
                หน่วยปฏิบัติการอาสาภาคสนาม ({fieldPatrolTeam.length} นาย)
              </h3>
              <p className="text-xs sm:text-sm text-slate-400">
                เครือข่ายชุดเฝ้าระวัง ติดตั้งบำรุงรักษาโหนด และผลักดันช้างป่าประจำพื้นที่ หมู่ 18 • หมู่ 15 • หมู่ 3
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5">
            {fieldPatrolTeam.map((member) => (
              <div
                key={member.name}
                className="rounded-xl bg-white/[0.03] border border-white/10 px-3.5 py-3 flex items-center gap-3"
              >
                <Avatar image={member.image} name={member.name} size="sm" />
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-white truncate">{member.name}</div>
                  <div className="text-xs text-slate-400">
                    {member.role} • <span className="text-emerald-300">{member.area}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TeamSection;
