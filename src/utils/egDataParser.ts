import JSZip from 'jszip';

export interface EGPhoto {
  photo_id: string;
  plot_id: string;
  captured_ms?: number;
  local_time?: string;
  lat: number;
  lon: number;
  accuracy_m?: number;
  fix_ms?: number;
  provider?: string;
  officer?: string;
  remote_id?: number | string;
  position?: string;
  edge_distance_m?: number;
  file?: string;
  bytes?: number;
  width?: number;
  height?: number;
  imageUrl?: string;
  plotName?: string;
  plotColor?: string;
}

export interface EGPlot {
  plot_id: string;
  rev?: number;
  edit?: string;
  name: string;
  color: string;
  closed?: boolean;
  /** GeoJSON ring in [lon, lat] order */
  coordinates: [number, number][];
  owner_first?: string;
  owner_last?: string;
  damage?: number;
  damage_unit?: string;
  area_m2?: number;
  area_rai?: number;
  updated_ms?: number;
  metadata_pending?: boolean;
  active?: boolean;
  photo_count: number;
  photos: EGPhoto[];
}

export interface EGDataset {
  sourceName: string;
  schema?: string;
  exported_ms?: number;
  readme?: string;
  plots: EGPlot[];
  photos: EGPhoto[];
  plotsGeoJSON: GeoJSON.FeatureCollection<GeoJSON.Polygon>;
  photosGeoJSON: GeoJSON.FeatureCollection<GeoJSON.Point>;
  bounds: [[number, number], [number, number]] | null;
  objectUrls: string[];
}

export interface LegacyMarkerData {
  id: string;
  lng: number;
  lat: number;
  status?: string;
  color?: string;
}

export type EGParseResult =
  | { kind: 'eg-dataset'; dataset: EGDataset }
  | { kind: 'draw-geojson'; geojson: GeoJSON.FeatureCollection }
  | { kind: 'legacy-markers'; markers: LegacyMarkerData[] };

export interface PhotoLocationGroup {
  key: string;
  lon: number;
  lat: number;
  photos: EGPhoto[];
}

function normalizePath(p: string): string {
  return p.replace(/\\/g, '/').replace(/^\.?\//, '');
}

function ensureClosedRing(ring: [number, number][]): [number, number][] {
  if (ring.length < 3) return ring;
  const first = ring[0];
  const last = ring[ring.length - 1];
  if (first[0] !== last[0] || first[1] !== last[1]) {
    return [...ring, [first[0], first[1]]];
  }
  return ring;
}

function computeBounds(
  plots: EGPlot[],
  photos: EGPhoto[]
): [[number, number], [number, number]] | null {
  let minLng = Infinity;
  let minLat = Infinity;
  let maxLng = -Infinity;
  let maxLat = -Infinity;

  const extend = (lng: number, lat: number) => {
    if (!Number.isFinite(lng) || !Number.isFinite(lat)) return;
    if (lng < minLng) minLng = lng;
    if (lat < minLat) minLat = lat;
    if (lng > maxLng) maxLng = lng;
    if (lat > maxLat) maxLat = lat;
  };

  for (const plot of plots) {
    for (const [lng, lat] of plot.coordinates) {
      extend(lng, lat);
    }
  }
  for (const photo of photos) {
    extend(photo.lon, photo.lat);
  }

  if (!Number.isFinite(minLng)) return null;
  return [
    [minLng, minLat],
    [maxLng, maxLat],
  ];
}

function buildFeatureCollections(plots: EGPlot[], photos: EGPhoto[]) {
  const plotsGeoJSON: GeoJSON.FeatureCollection<GeoJSON.Polygon> = {
    type: 'FeatureCollection',
    features: plots
      .filter((p) => p.coordinates.length >= 4)
      .map((p) => ({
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
          owner_first: p.owner_first ?? '',
          owner_last: p.owner_last ?? '',
          damage: p.damage ?? null,
          damage_unit: p.damage_unit ?? '',
          area_m2: p.area_m2 ?? null,
          area_rai: p.area_rai ?? null,
          updated_ms: p.updated_ms ?? null,
          photo_count: p.photo_count,
          active: p.active ?? true,
        },
      })),
  };

  const photosGeoJSON: GeoJSON.FeatureCollection<GeoJSON.Point> = {
    type: 'FeatureCollection',
    features: photos
      .filter((ph) => Number.isFinite(ph.lon) && Number.isFinite(ph.lat))
      .map((ph) => ({
        type: 'Feature',
        id: ph.photo_id,
        geometry: {
          type: 'Point',
          coordinates: [ph.lon, ph.lat],
        },
        properties: {
          photo_id: ph.photo_id,
          plot_id: ph.plot_id,
          local_time: ph.local_time ?? '',
          officer: ph.officer ?? '',
          position: ph.position ?? '',
          file: ph.file ?? '',
        },
      })),
  };

  return { plotsGeoJSON, photosGeoJSON };
}

function findImageUrl(
  fileRef: string | undefined,
  photoId: string | undefined,
  imageMap: Map<string, string>
): string | undefined {
  if (fileRef) {
    const clean = normalizePath(fileRef);
    const direct = imageMap.get(clean);
    if (direct) return direct;

    // Fallback: match by suffix (in case ZIP has a top-level folder)
    for (const [key, url] of imageMap.entries()) {
      if (key.endsWith('/' + clean) || key.endsWith(clean)) {
        return url;
      }
    }
  }
  if (photoId) {
    for (const [key, url] of imageMap.entries()) {
      if (key.includes(photoId)) {
        return url;
      }
    }
  }
  return undefined;
}

function parseFromDataJson(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  data: any,
  sourceName: string,
  imageMap: Map<string, string>,
  objectUrls: string[],
  readme?: string
): EGDataset {
  const plots: EGPlot[] = [];
  const allPhotos: EGPhoto[] = [];

  const rawPlots = Array.isArray(data.plots) ? data.plots : [];
  for (const raw of rawPlots) {
    // data.json stores pts in [latitude, longitude] order
    const ring: [number, number][] = Array.isArray(raw.pts)
      ? raw.pts
          .filter((pt: unknown) => Array.isArray(pt) && pt.length >= 2)
          .map((pt: [number, number]) => [Number(pt[1]), Number(pt[0])] as [number, number])
      : [];

    const plotColor = raw.color || '#22c55e';
    const plotName = raw.name || `แปลง ${raw.plot_id?.slice(0, 6) ?? ''}`;
    const rawPhotos = Array.isArray(raw.photos) ? raw.photos : [];

    const photos: EGPhoto[] = rawPhotos.map((ph: Record<string, unknown>, idx: number) => {
      const photoId = String(ph.photo_id ?? `${raw.plot_id}-photo-${idx}`);
      const fileRef = typeof ph.file === 'string' ? ph.file : undefined;
      return {
        photo_id: photoId,
        plot_id: String(ph.plot_id ?? raw.plot_id ?? ''),
        captured_ms: typeof ph.captured_ms === 'number' ? ph.captured_ms : undefined,
        local_time: typeof ph.local_time === 'string' ? ph.local_time : undefined,
        lat: Number(ph.lat),
        lon: Number(ph.lon),
        accuracy_m: typeof ph.accuracy_m === 'number' ? ph.accuracy_m : undefined,
        fix_ms: typeof ph.fix_ms === 'number' ? ph.fix_ms : undefined,
        provider: typeof ph.provider === 'string' ? ph.provider : undefined,
        officer: typeof ph.officer === 'string' ? ph.officer : undefined,
        remote_id:
          typeof ph.remote_id === 'number' || typeof ph.remote_id === 'string'
            ? ph.remote_id
            : undefined,
        position: typeof ph.position === 'string' ? ph.position : undefined,
        edge_distance_m: typeof ph.edge_distance_m === 'number' ? ph.edge_distance_m : undefined,
        file: fileRef,
        bytes: typeof ph.bytes === 'number' ? ph.bytes : undefined,
        width: typeof ph.width === 'number' ? ph.width : undefined,
        height: typeof ph.height === 'number' ? ph.height : undefined,
        imageUrl: findImageUrl(fileRef, photoId, imageMap),
        plotName,
        plotColor,
      };
    });

    allPhotos.push(...photos);

    plots.push({
      plot_id: String(raw.plot_id ?? `plot-${plots.length + 1}`),
      rev: typeof raw.rev === 'number' ? raw.rev : undefined,
      edit: typeof raw.edit === 'string' ? raw.edit : undefined,
      name: plotName,
      color: plotColor,
      closed: Boolean(raw.closed ?? true),
      coordinates: ensureClosedRing(ring),
      owner_first: typeof raw.owner_first === 'string' ? raw.owner_first : undefined,
      owner_last: typeof raw.owner_last === 'string' ? raw.owner_last : undefined,
      damage: typeof raw.damage === 'number' ? raw.damage : undefined,
      damage_unit: typeof raw.damage_unit === 'string' ? raw.damage_unit : undefined,
      area_m2: typeof raw.area_m2 === 'number' ? raw.area_m2 : undefined,
      area_rai: typeof raw.area_rai === 'number' ? raw.area_rai : undefined,
      updated_ms: typeof raw.updated_ms === 'number' ? raw.updated_ms : undefined,
      metadata_pending: Boolean(raw.metadata_pending),
      active: raw.active !== false,
      photo_count: photos.length,
      photos,
    });
  }

  const { plotsGeoJSON, photosGeoJSON } = buildFeatureCollections(plots, allPhotos);
  return {
    sourceName,
    schema: typeof data.schema === 'string' ? data.schema : undefined,
    exported_ms: typeof data.exported_ms === 'number' ? data.exported_ms : undefined,
    readme,
    plots,
    photos: allPhotos,
    plotsGeoJSON,
    photosGeoJSON,
    bounds: computeBounds(plots, allPhotos),
    objectUrls,
  };
}

function parseFromGeoJSONPair(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  plotsFc: any | null,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  photosFc: any | null,
  sourceName: string,
  imageMap: Map<string, string>,
  objectUrls: string[],
  readme?: string
): EGDataset {
  const plotMap = new Map<string, EGPlot>();
  const plots: EGPlot[] = [];
  const photos: EGPhoto[] = [];

  if (plotsFc && Array.isArray(plotsFc.features)) {
    for (const f of plotsFc.features) {
      if (f?.geometry?.type !== 'Polygon') continue;
      const props = f.properties || {};
      const ring = (f.geometry.coordinates?.[0] || []).map(
        (c: [number, number]) => [Number(c[0]), Number(c[1])] as [number, number]
      );
      const plot: EGPlot = {
        plot_id: String(props.plot_id ?? f.id ?? `plot-${plots.length + 1}`),
        rev: typeof props.rev === 'number' ? props.rev : undefined,
        edit: typeof props.edit === 'string' ? props.edit : undefined,
        name: String(props.name || `แปลง ${plots.length + 1}`),
        color: String(props.color || '#22c55e'),
        closed: Boolean(props.closed ?? true),
        coordinates: ensureClosedRing(ring),
        owner_first: typeof props.owner_first === 'string' ? props.owner_first : undefined,
        owner_last: typeof props.owner_last === 'string' ? props.owner_last : undefined,
        damage: typeof props.damage === 'number' ? props.damage : undefined,
        damage_unit: typeof props.damage_unit === 'string' ? props.damage_unit : undefined,
        area_m2: typeof props.area_m2 === 'number' ? props.area_m2 : undefined,
        area_rai: typeof props.area_rai === 'number' ? props.area_rai : undefined,
        updated_ms: typeof props.updated_ms === 'number' ? props.updated_ms : undefined,
        metadata_pending: Boolean(props.metadata_pending),
        active: props.active !== false,
        photo_count: typeof props.photo_count === 'number' ? props.photo_count : 0,
        photos: [],
      };
      plots.push(plot);
      plotMap.set(plot.plot_id, plot);
    }
  }

  if (photosFc && Array.isArray(photosFc.features)) {
    for (const f of photosFc.features) {
      if (f?.geometry?.type !== 'Point') continue;
      const props = f.properties || {};
      const [lon, lat] = f.geometry.coordinates || [];
      const plotId = String(props.plot_id ?? '');
      const photoId = String(props.photo_id ?? f.id ?? `photo-${photos.length + 1}`);
      const fileRef = typeof props.file === 'string' ? props.file : undefined;
      const parentPlot = plotMap.get(plotId);

      const photo: EGPhoto = {
        photo_id: photoId,
        plot_id: plotId,
        captured_ms: typeof props.captured_ms === 'number' ? props.captured_ms : undefined,
        local_time: typeof props.local_time === 'string' ? props.local_time : undefined,
        lat: Number(props.lat ?? lat),
        lon: Number(props.lon ?? lon),
        accuracy_m: typeof props.accuracy_m === 'number' ? props.accuracy_m : undefined,
        fix_ms: typeof props.fix_ms === 'number' ? props.fix_ms : undefined,
        provider: typeof props.provider === 'string' ? props.provider : undefined,
        officer: typeof props.officer === 'string' ? props.officer : undefined,
        remote_id:
          typeof props.remote_id === 'number' || typeof props.remote_id === 'string'
            ? props.remote_id
            : undefined,
        position: typeof props.position === 'string' ? props.position : undefined,
        edge_distance_m:
          typeof props.edge_distance_m === 'number' ? props.edge_distance_m : undefined,
        file: fileRef,
        bytes: typeof props.bytes === 'number' ? props.bytes : undefined,
        width: typeof props.width === 'number' ? props.width : undefined,
        height: typeof props.height === 'number' ? props.height : undefined,
        imageUrl: findImageUrl(fileRef, photoId, imageMap),
        plotName: parentPlot?.name,
        plotColor: parentPlot?.color,
      };

      photos.push(photo);
      if (parentPlot) {
        parentPlot.photos.push(photo);
        parentPlot.photo_count = parentPlot.photos.length;
      }
    }
  }

  const { plotsGeoJSON, photosGeoJSON } = buildFeatureCollections(plots, photos);
  return {
    sourceName,
    readme,
    plots,
    photos,
    plotsGeoJSON,
    photosGeoJSON,
    bounds: computeBounds(plots, photos),
    objectUrls,
  };
}

export async function parseEGFile(file: File): Promise<EGParseResult> {
  const lowerName = file.name.toLowerCase();

  // 1. Handle ZIP package (EG-DATA-*.zip)
  if (lowerName.endsWith('.zip') || file.type === 'application/zip' || file.type === 'application/x-zip-compressed') {
    const zip = await JSZip.loadAsync(file);
    const imageMap = new Map<string, string>();
    const objectUrls: string[] = [];

    let dataJsonEntry: JSZip.JSZipObject | null = null;
    let plotsGeoEntry: JSZip.JSZipObject | null = null;
    let photosGeoEntry: JSZip.JSZipObject | null = null;
    let readmeEntry: JSZip.JSZipObject | null = null;

    const imageEntries: { path: string; entry: JSZip.JSZipObject }[] = [];

    zip.forEach((relativePath, entry) => {
      if (entry.dir) return;
      const clean = normalizePath(relativePath);
      const base = clean.split('/').pop()?.toLowerCase() ?? '';

      if (base === 'data.json') {
        dataJsonEntry = entry;
      } else if (base === 'plots.geojson') {
        plotsGeoEntry = entry;
      } else if (base === 'photos.geojson') {
        photosGeoEntry = entry;
      } else if (base === 'readme.txt') {
        readmeEntry = entry;
      } else if (/\.(jpe?g|png|webp|gif)$/i.test(base)) {
        imageEntries.push({ path: clean, entry });
      }
    });

    // Extract image blobs -> Object URLs
    for (const { path, entry } of imageEntries) {
      const blob = await entry.async('blob');
      const url = URL.createObjectURL(blob);
      imageMap.set(path, url);
      objectUrls.push(url);
    }

    const readme = readmeEntry
      ? await (readmeEntry as JSZip.JSZipObject).async('string')
      : undefined;

    if (dataJsonEntry) {
      const rawText = await (dataJsonEntry as JSZip.JSZipObject).async('string');
      const dataJson = JSON.parse(rawText);
      const dataset = parseFromDataJson(dataJson, file.name, imageMap, objectUrls, readme);
      return { kind: 'eg-dataset', dataset };
    }

    if (plotsGeoEntry || photosGeoEntry) {
      const plotsFc = plotsGeoEntry
        ? JSON.parse(await (plotsGeoEntry as JSZip.JSZipObject).async('string'))
        : null;
      const photosFc = photosGeoEntry
        ? JSON.parse(await (photosGeoEntry as JSZip.JSZipObject).async('string'))
        : null;
      const dataset = parseFromGeoJSONPair(
        plotsFc,
        photosFc,
        file.name,
        imageMap,
        objectUrls,
        readme
      );
      return { kind: 'eg-dataset', dataset };
    }

    // Clean up if nothing recognizable was found
    objectUrls.forEach((u) => URL.revokeObjectURL(u));
    throw new Error('ไม่พบไฟล์ data.json, plots.geojson หรือ photos.geojson ในไฟล์ ZIP');
  }

  // 2. Handle JSON / GeoJSON / TXT files
  const text = await file.text();
  const parsed = JSON.parse(text);

  // Case A: data.json from Elephant Guard
  if (
    parsed &&
    typeof parsed === 'object' &&
    !Array.isArray(parsed) &&
    (String(parsed.schema || '').startsWith('ElephantGuard') || Array.isArray(parsed.plots))
  ) {
    const dataset = parseFromDataJson(parsed, file.name, new Map(), []);
    return { kind: 'eg-dataset', dataset };
  }

  // Case B: GeoJSON FeatureCollection
  if (parsed && parsed.type === 'FeatureCollection' && Array.isArray(parsed.features)) {
    const hasEGPlot = parsed.features.some(
      (f: { geometry?: { type?: string }; properties?: Record<string, unknown> }) =>
        f?.geometry?.type === 'Polygon' && f?.properties && 'plot_id' in f.properties
    );
    const hasEGPhoto = parsed.features.some(
      (f: { geometry?: { type?: string }; properties?: Record<string, unknown> }) =>
        f?.geometry?.type === 'Point' && f?.properties && 'photo_id' in f.properties
    );

    if (hasEGPlot || hasEGPhoto) {
      const dataset = parseFromGeoJSONPair(
        hasEGPlot ? parsed : null,
        hasEGPhoto ? parsed : null,
        file.name,
        new Map(),
        []
      );
      return { kind: 'eg-dataset', dataset };
    }

    return { kind: 'draw-geojson', geojson: parsed };
  }

  // Case C: Legacy marker array [{ lng, lat, id, status, color }]
  if (Array.isArray(parsed) && parsed.length > 0 && 'lng' in parsed[0] && 'lat' in parsed[0]) {
    return { kind: 'legacy-markers', markers: parsed };
  }

  throw new Error('รูปแบบไฟล์ไม่รองรับ (รองรับ .zip ของ Elephant Guard, .geojson, .json, .txt)');
}

export function groupPhotosByLocation(photos: EGPhoto[]): PhotoLocationGroup[] {
  const groups = new Map<string, PhotoLocationGroup>();

  for (const photo of photos) {
    if (!Number.isFinite(photo.lon) || !Number.isFinite(photo.lat)) continue;
    const key = `${photo.lon.toFixed(6)},${photo.lat.toFixed(6)}`;
    const existing = groups.get(key);
    if (existing) {
      existing.photos.push(photo);
    } else {
      groups.set(key, {
        key,
        lon: photo.lon,
        lat: photo.lat,
        photos: [photo],
      });
    }
  }

  // Sort photos inside each group chronologically
  for (const g of groups.values()) {
    g.photos.sort((a, b) => (a.captured_ms ?? 0) - (b.captured_ms ?? 0));
  }

  return Array.from(groups.values());
}

export function revokeEGDatasetUrls(dataset: EGDataset | null) {
  if (!dataset) return;
  for (const url of dataset.objectUrls) {
    URL.revokeObjectURL(url);
  }
}

export function formatThaiDate(ms?: number, fallback?: string): string {
  if (fallback) return fallback;
  if (!ms) return '-';
  try {
    return new Date(ms).toLocaleString('th-TH', {
      dateStyle: 'medium',
      timeStyle: 'short',
    });
  } catch {
    return String(ms);
  }
}

export function formatAreaRai(rai?: number): string {
  if (rai == null || !Number.isFinite(rai)) return '-';
  return `${rai.toLocaleString('th-TH', { maximumFractionDigits: 2 })} ไร่`;
}

export function exportEGDatasetCSV(dataset: EGDataset): void {
  const headers = [
    'รหัสแปลง (plot_id)',
    'ชื่อแปลง/พืชผล',
    'ชื่อเจ้าของ',
    'พื้นที่ (ไร่)',
    'พื้นที่ (ตร.ม.)',
    'ความเสียหาย',
    'หน่วยความเสียหาย',
    'จำนวนภาพถ่าย (ภาพ)',
    'เวลาอัปเดตล่าสุด',
  ];

  const escapeCsv = (val: unknown): string => {
    const str = val == null ? '' : String(val);
    if (/[",\n]/.test(str)) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  };

  const rows = dataset.plots.map((p) => {
    const owner = [p.owner_first, p.owner_last].filter(Boolean).join(' ') || '-';
    return [
      p.plot_id,
      p.name,
      owner,
      p.area_rai != null ? p.area_rai.toFixed(2) : '',
      p.area_m2 != null ? p.area_m2.toFixed(1) : '',
      p.damage ?? 0,
      p.damage_unit || 'ไร่',
      p.photo_count,
      formatThaiDate(p.updated_ms),
    ]
      .map(escapeCsv)
      .join(',');
  });

  // Prepend UTF-8 BOM so Microsoft Excel renders Thai characters cleanly
  const csvContent = '\uFEFF' + [headers.map(escapeCsv).join(','), ...rows].join('\r\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `elephant-guard-report-${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}
