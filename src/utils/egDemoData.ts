import { EGDataset, EGPhoto, EGPlot } from './egDataParser';

export interface SensorNodeInfo {
  id: string;
  code: string;
  zone: string;
  name: string;
  lng: number;
  lat: number;
  rssi: number;
  batteryV: number;
  isServer?: boolean;
}

export const PERIMETER_SENSOR_NODES: SensorNodeInfo[] = [
  {
    id: 'server-eg02',
    code: 'EG-02',
    zone: 'COMMAND HQ',
    name: 'แม่ข่ายหลัก EG-02 ศูนย์บ้านเขาไม้นวล',
    lng: 99.438074,
    lat: 15.452611,
    rssi: 0,
    batteryV: 12.8,
    isServer: true,
  },
  {
    id: 'node-01',
    code: 'NODE 01',
    zone: 'ZONE A',
    name: 'ด่านชายป่าทิศใต้ (เสาเชือก A1)',
    lng: 99.424266,
    lat: 15.440616,
    rssi: -79,
    batteryV: 12.6,
  },
  {
    id: 'node-02',
    code: 'NODE 02',
    zone: 'ZONE A',
    name: 'แนวไร่มันสำปะหลัง (เสาเชือก A2)',
    lng: 99.421261,
    lat: 15.444891,
    rssi: -82,
    batteryV: 12.5,
  },
  {
    id: 'node-03',
    code: 'NODE 03',
    zone: 'ZONE B',
    name: 'ช่องด่านห้วยลึก (เสาเชือก B1)',
    lng: 99.425195,
    lat: 15.451027,
    rssi: -84,
    batteryV: 12.6,
  },
  {
    id: 'node-04',
    code: 'NODE 04',
    zone: 'ZONE B',
    name: 'แนวสวนเกษตรเชิงเขา (เสาเชือก B2)',
    lng: 99.42634,
    lat: 15.45795,
    rssi: -86,
    batteryV: 12.4,
  },
  {
    id: 'node-05',
    code: 'NODE 05',
    zone: 'ZONE C',
    name: 'ด่านชายป่าทิศเหนือ (เสาเชือก C1)',
    lng: 99.428369,
    lat: 15.463331,
    rssi: -87,
    batteryV: 12.5,
  },
];

function buildSampleReportSvgDataUri(params: {
  plotId: string;
  cropName: string;
  ownerName: string;
  areaRai: string;
  damageRai: string;
  lat: string;
  lon: string;
  officer: string;
  dateStr: string;
}): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="620" height="877" viewBox="0 0 620 877">
    <rect width="620" height="877" fill="#ffffff"/>
    <rect x="24" y="24" width="572" height="829" fill="none" stroke="#1e293b" stroke-width="1.5"/>
    <rect x="380" y="40" width="196" height="30" fill="#f8fafc" stroke="#334155" stroke-width="1"/>
    <text x="478" y="60" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#0f172a">รหัสแปลง : ${params.plotId}</text>
    <text x="310" y="112" text-anchor="middle" font-family="sans-serif" font-size="22" font-weight="bold" fill="#0f172a">รายงานภาพถ่ายแปลงเกษตร (ชุดสาธิต)</text>

    <rect x="40" y="140" width="540" height="26" fill="#cbd5e1"/>
    <text x="52" y="158" font-family="sans-serif" font-size="13" font-weight="bold" fill="#0f172a">๑. ข้อมูลการบันทึกภาพภาคสนาม</text>
    <rect x="40" y="166" width="540" height="30" fill="none" stroke="#475569"/>
    <text x="54" y="186" font-family="sans-serif" font-size="12" fill="#1e293b">วันที่บันทึก : ${params.dateStr}   |   เขตเวลา : UTC+07:00   |   ระบบ : Elephant Guard V05</text>

    <rect x="40" y="212" width="540" height="26" fill="#cbd5e1"/>
    <text x="52" y="230" font-family="sans-serif" font-size="13" font-weight="bold" fill="#0f172a">๒. แผนภาพจำลองจุดตรวจความเสียหายชายป่า</text>
    <rect x="40" y="238" width="540" height="240" fill="#0c2419" stroke="#475569"/>
    <polygon points="150,430 190,295 360,280 460,365 390,450" fill="rgba(34,197,94,0.28)" stroke="#22c55e" stroke-width="3"/>
    <circle cx="295" cy="365" r="10" fill="#ef4444" stroke="#ffffff" stroke-width="2.5"/>
    <text x="312" y="370" font-family="monospace" font-size="12" fill="#fde68a">GPS Verified (${params.lat}, ${params.lon})</text>
    <text x="310" y="462" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#a7f3d0">ภาพตัวอย่างใบรายงานมาตรฐาน A4 (เมื่อนำเข้าไฟล์ .ZIP จริงจะแสดงภาพถ่ายหน้างานจริง)</text>

    <rect x="40" y="498" width="320" height="26" fill="#cbd5e1"/>
    <text x="52" y="516" font-family="sans-serif" font-size="13" font-weight="bold" fill="#0f172a">๓. ข้อมูลแปลงเกษตร</text>
    <rect x="40" y="524" width="320" height="128" fill="none" stroke="#475569"/>
    <text x="54" y="548" font-family="sans-serif" font-size="12" fill="#0f172a">ชนิดพืช : ${params.cropName}</text>
    <text x="54" y="576" font-family="sans-serif" font-size="12" fill="#0f172a">ผู้ดูแลแปลง : ${params.ownerName}</text>
    <text x="54" y="604" font-family="sans-serif" font-size="12" fill="#0f172a">พื้นที่แปลง : ${params.areaRai} ไร่</text>
    <text x="54" y="632" font-family="sans-serif" font-size="12" font-weight="bold" fill="#b91c1c">ความเสียหายที่สำรวจพบ : ${params.damageRai} ไร่</text>

    <rect x="376" y="498" width="204" height="26" fill="#cbd5e1"/>
    <text x="388" y="516" font-family="sans-serif" font-size="13" font-weight="bold" fill="#0f172a">๔. ผังแปลง WGS84</text>
    <rect x="376" y="524" width="204" height="128" fill="#f8fafc" stroke="#475569"/>
    <polygon points="430,630 448,555 510,548 542,592 508,636" fill="rgba(56,189,248,0.25)" stroke="#0284c7" stroke-width="2.5"/>
    <circle cx="485" cy="590" r="6" fill="#dc2626"/>

    <rect x="40" y="672" width="540" height="26" fill="#cbd5e1"/>
    <text x="52" y="690" font-family="sans-serif" font-size="13" font-weight="bold" fill="#0f172a">๕. ตำแหน่งพิกัดและเจ้าหน้าที่ผู้บันทึก</text>
    <rect x="40" y="698" width="540" height="64" fill="none" stroke="#475569"/>
    <text x="54" y="722" font-family="sans-serif" font-size="12" fill="#0f172a">พิกัดจุดถ่ายภาพ (WGS84) : ${params.lat}, ${params.lon}   |   ความแม่นยำ GPS : ±4.8 ม.</text>
    <text x="54" y="748" font-family="sans-serif" font-size="12" fill="#0f172a">เจ้าหน้าที่ผู้บันทึก : ${params.officer}   |   สถานะตำแหน่ง : ภายในเขตแปลง</text>

    <text x="450" y="812" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#334155">ลงชื่อ .......................................... ผู้บันทึกข้อมูล</text>
    <text x="450" y="832" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#334155">( ${params.officer} )</text>
  </svg>`;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export function createDemoEGDataset(): EGDataset {
  const now = Date.now();

  const photo1Url = buildSampleReportSvgDataUri({
    plotId: 'DEMO-PLOT-01',
    cropName: 'ข้าวนาปี (แปลงสาธิต)',
    ownerName: 'ศูนย์เรียนรู้ชุมชนบ้านเขาไม้นวล',
    areaRai: '48.50',
    damageRai: '2.0',
    lat: '15.451820',
    lon: '99.433450',
    officer: 'ชุดสำรวจ EG หมู่ 18',
    dateStr: '25 ธ.ค. 2569 เวลา 22:54 น.',
  });

  const photo2Url = buildSampleReportSvgDataUri({
    plotId: 'DEMO-PLOT-02',
    cropName: 'ข้าวโพดเลี้ยงสัตว์ (แปลงสาธิต)',
    ownerName: 'กลุ่มเกษตรกรชายป่าระบำ',
    areaRai: '62.25',
    damageRai: '3.5',
    lat: '15.444910',
    lon: '99.429120',
    officer: 'ชุดสำรวจ EG หมู่ 18',
    dateStr: '25 ธ.ค. 2569 เวลา 23:12 น.',
  });

  const demoPhotosPlot1: EGPhoto[] = [
    {
      photo_id: 'demo-photo-01',
      plot_id: 'DEMO-PLOT-01',
      captured_ms: now - 3600_000,
      local_time: '2026-12-25 22:54:29 +07:00',
      lat: 15.45182,
      lon: 99.43345,
      accuracy_m: 4.8,
      officer: 'ชุดสำรวจ EG หมู่ 18',
      remote_id: 201,
      position: 'inside',
      edge_distance_m: 118.4,
      imageUrl: photo1Url,
      plotName: 'แปลงสาธิต 1 - ข้าวนาปี',
      plotColor: '#22c55e',
    },
  ];

  const demoPhotosPlot2: EGPhoto[] = [
    {
      photo_id: 'demo-photo-02',
      plot_id: 'DEMO-PLOT-02',
      captured_ms: now - 1800_000,
      local_time: '2026-12-25 23:12:10 +07:00',
      lat: 15.44491,
      lon: 99.42912,
      accuracy_m: 5.1,
      officer: 'ชุดสำรวจ EG หมู่ 18',
      remote_id: 202,
      position: 'inside',
      edge_distance_m: 94.2,
      imageUrl: photo2Url,
      plotName: 'แปลงสาธิต 2 - ข้าวโพด',
      plotColor: '#38bdf8',
    },
  ];

  const plots: EGPlot[] = [
    {
      plot_id: 'DEMO-PLOT-01',
      name: 'แปลงสาธิต 1 - ข้าวนาปี',
      color: '#22c55e',
      closed: true,
      coordinates: [
        [99.4305, 15.4495],
        [99.4368, 15.4492],
        [99.4374, 15.4545],
        [99.4312, 15.4548],
        [99.4305, 15.4495],
      ],
      owner_first: 'ศูนย์เรียนรู้ชุมชน',
      owner_last: 'บ้านเขาไม้นวล',
      damage: 2.0,
      damage_unit: 'ไร่',
      area_rai: 48.5,
      area_m2: 77600,
      updated_ms: now,
      active: true,
      photo_count: 1,
      photos: demoPhotosPlot1,
    },
    {
      plot_id: 'DEMO-PLOT-02',
      name: 'แปลงสาธิต 2 - ข้าวโพด',
      color: '#38bdf8',
      closed: true,
      coordinates: [
        [99.4262, 15.4424],
        [99.4328, 15.4421],
        [99.4332, 15.4474],
        [99.4268, 15.4476],
        [99.4262, 15.4424],
      ],
      owner_first: 'กลุ่มเกษตรกร',
      owner_last: 'ต.ระบำ',
      damage: 3.5,
      damage_unit: 'ไร่',
      area_rai: 62.25,
      area_m2: 99600,
      updated_ms: now,
      active: true,
      photo_count: 1,
      photos: demoPhotosPlot2,
    },
    {
      plot_id: 'DEMO-PLOT-03',
      name: 'แปลงสาธิต 3 - มันสำปะหลังชายป่า',
      color: '#f59e0b',
      closed: true,
      coordinates: [
        [99.4288, 15.4568],
        [99.4348, 15.4565],
        [99.4351, 15.4612],
        [99.4292, 15.4615],
        [99.4288, 15.4568],
      ],
      owner_first: 'เครือข่ายเฝ้าระวัง',
      owner_last: 'โซนเหนือ',
      damage: 0,
      damage_unit: 'ไร่',
      area_rai: 39.0,
      area_m2: 62400,
      updated_ms: now,
      active: true,
      photo_count: 0,
      photos: [],
    },
  ];

  const allPhotos = [...demoPhotosPlot1, ...demoPhotosPlot2];

  return {
    sourceName: 'ชุดข้อมูลสาธิต (Demo บ้านเขาไม้นวล)',
    schema: 'ElephantGuard.Plots/1 (Demo)',
    exported_ms: now,
    plots,
    photos: allPhotos,
    plotsGeoJSON: {
      type: 'FeatureCollection',
      features: plots.map((p) => ({
        type: 'Feature',
        id: p.plot_id,
        geometry: {
          type: 'Polygon',
          coordinates: [p.coordinates],
        },
        properties: {
          plot_id: p.plot_id,
          name: p.name,
          color: p.color,
          area_rai: p.area_rai,
          damage: p.damage,
          photo_count: p.photo_count,
        },
      })),
    },
    photosGeoJSON: {
      type: 'FeatureCollection',
      features: allPhotos.map((ph) => ({
        type: 'Feature',
        id: ph.photo_id,
        geometry: {
          type: 'Point',
          coordinates: [ph.lon, ph.lat],
        },
        properties: {
          photo_id: ph.photo_id,
          plot_id: ph.plot_id,
        },
      })),
    },
    bounds: [
      [99.421, 15.4405],
      [99.439, 15.4635],
    ],
    objectUrls: [],
  };
}
