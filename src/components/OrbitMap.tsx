import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import mapboxgl from 'mapbox-gl';
import MapboxDraw from '@mapbox/mapbox-gl-draw';
import '@mapbox/mapbox-gl-draw/dist/mapbox-gl-draw.css';
import 'mapbox-gl/dist/mapbox-gl.css';
import {
  EGDataset,
  EGPhoto,
  EGPlot,
  LegacyMarkerData,
  PhotoLocationGroup,
  formatAreaRai,
  formatThaiDate,
  groupPhotosByLocation,
  parseEGFile,
  revokeEGDatasetUrls,
} from '../utils/egDataParser';

mapboxgl.accessToken =
  'pk.eyJ1IjoidmVyb25pY2EwMSIsImEiOiJjbWhheDM4dXEwOXRhMmtvYXVrcDU4Y3I4In0.5DFxKBnJwZFbDe4KeFb1XA';

const BASE_AREA_COORDINATES: [number, number][] = [
  [99.44171944273307, 15.434479276914814],
  [99.44043186100407, 15.433513939171391],
  [99.4372129066789, 15.436065179173184],
  [99.4364260511773, 15.437237360010016],
  [99.43435161394547, 15.438340582981652],
  [99.4353530664032, 15.438961143326623],
  [99.4366406481322, 15.439857504991437],
  [99.43656911581434, 15.441719166841992],
  [99.43213411207796, 15.443373963347653],
  [99.43091806266682, 15.441236515373461],
  [99.43027427180095, 15.441512316349275],
  [99.42898669007195, 15.440271209068484],
  [99.42669765588522, 15.440753862781861],
  [99.4256246711098, 15.440133307800735],
  [99.42426555706152, 15.440615961836173],
  [99.42126119969242, 15.44220181718623],
  [99.42068894114584, 15.444890848547885],
  [99.42283491069554, 15.44578718458574],
  [99.42376483083405, 15.445994030813594],
  [99.42426555706152, 15.449441437568566],
  [99.42519547720008, 15.45102722542552],
  [99.42655459124819, 15.45075143710487],
  [99.42769910834159, 15.45137196031122],
  [99.42805676993345, 15.452337214940357],
  [99.42884362543492, 15.452957733400666],
  [99.42877209311712, 15.45385403456136],
  [99.42698378515792, 15.45454349435613],
  [99.42633999429341, 15.454819277632282],
  [99.42662759994931, 15.457949574557816],
  [99.42608155735729, 15.45863375072004],
  [99.42542630624763, 15.459581067830214],
  [99.42542630624763, 15.460159981709268],
  [99.42619076587692, 15.46031786703179],
  [99.4273920595785, 15.459160038538371],
  [99.42799270642837, 15.45826534845159],
  [99.42892097883498, 15.457949574557816],
  [99.43143277475593, 15.458423235218987],
  [99.4330162982721, 15.45826534845159],
  [99.43274327697713, 15.459423181946136],
  [99.43405021070339, 15.461670291907723],
  [99.4340821250567, 15.462470033230744],
  [99.43296512270331, 15.462808384400319],
  [99.43264597917369, 15.462193200045164],
  [99.43143323376154, 15.462439274006911],
  [99.4311140902318, 15.462839143570434],
  [99.43018857399721, 15.462900661895873],
  [99.42926305776143, 15.463208253251267],
  [99.42836945587908, 15.463331289665675],
  [99.42798648364266, 15.46314673501604],
  [99.42753968270205, 15.463392807844954],
  [99.42731628223112, 15.464192542518134],
  [99.42776308317292, 15.465176827107143],
  [99.42811414105483, 15.46563820889746],
  [99.42843328458446, 15.465915037478283],
  [99.42868859940756, 15.465822761325768],
  [99.42865668505544, 15.465023032947897],
  [99.42913540034937, 15.464930756397905],
  [99.42993325917303, 15.464346337293051],
  [99.43057154623239, 15.464038747627924],
  [99.4315608911736, 15.464192542518134],
  [99.43248640740944, 15.464284819397037],
  [99.43389063893909, 15.463977229640534],
  [99.43475232646824, 15.463884952624625],
  [99.4361045859514, 15.465816416795619],
  [99.4359378618172, 15.466579678669078],
  [99.4351459221815, 15.46774465189334],
  [99.43422893944546, 15.468748933895156],
  [99.43277010327438, 15.46919081643344],
  [99.43181143950437, 15.469230987526174],
  [99.43101949986868, 15.468949789711061],
  [99.43018587919909, 15.46919081643344],
  [99.42989411196601, 15.469713040034122],
  [99.4301441981666, 15.470436116692142],
  [99.43064437056779, 15.47115919082458],
  [99.43118622400289, 15.471601068217524],
  [99.43185881480008, 15.472634034862352],
  [99.4327804074494, 15.473248936292578],
  [99.4334538790007, 15.473214775149614],
  [99.43497805145824, 15.473966318984282],
  [99.43490715971649, 15.473146452847956],
  [99.43533251016964, 15.47290732461272],
  [99.43671489914362, 15.472565712368976],
  [99.43749470830818, 15.472360744752365],
  [99.43951512296195, 15.47171167929369],
  [99.4390897725088, 15.470516027068484],
  [99.43962146057521, 15.4701060875732],
  [99.44029493212645, 15.46996944089399],
  [99.44064939083785, 15.469627823801943],
  [99.44128741651758, 15.469388691502019],
  [99.44282820836753, 15.46633643093449],
  [99.44608131417795, 15.46509537014785],
  [99.44804673227185, 15.465226008475952],
  [99.44994437732726, 15.46555260393508],
  [99.4519775684584, 15.466271112131551],
  [99.45689615383128, 15.458196627242742],
  [99.4565197911387, 15.45427891355611],
  [99.45441216006236, 15.44934539097136],
  [99.45185289375405, 15.44673347853984],
  [99.44962836707333, 15.446821518173266],
  [99.44780416539663, 15.44747274233471],
  [99.4458448376696, 15.446886640682123],
  [99.44476382926854, 15.445714432405737],
  [99.44199324034071, 15.441605536309638],
  [99.44199324034071, 15.437656990782145],
  [99.44232763851949, 15.435158892555847],
  [99.44171944273307, 15.434479276914814],
];

const EMPTY_FC: GeoJSON.FeatureCollection = {
  type: 'FeatureCollection',
  features: [],
};

function getPlotBounds(plot: EGPlot): [[number, number], [number, number]] | null {
  if (!plot.coordinates.length) return null;
  let minLng = Infinity;
  let minLat = Infinity;
  let maxLng = -Infinity;
  let maxLat = -Infinity;
  for (const [lng, lat] of plot.coordinates) {
    if (lng < minLng) minLng = lng;
    if (lat < minLat) minLat = lat;
    if (lng > maxLng) maxLng = lng;
    if (lat > maxLat) maxLat = lat;
  }
  return [
    [minLng, minLat],
    [maxLng, maxLat],
  ];
}

const OrbitMap: React.FC = () => {
  const mapContainer = useRef<HTMLDivElement>(null);
  const drawRef = useRef<MapboxDraw | null>(null);
  const mapRef = useRef<mapboxgl.Map | null>(null);
  const photoMarkersRef = useRef<mapboxgl.Marker[]>([]);
  const legacyMarkersRef = useRef<mapboxgl.Marker[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [mapLoaded, setMapLoaded] = useState(false);
  const [savedGeoJSON, setSavedGeoJSON] = useState<string | null>(null);
  const [dataset, setDataset] = useState<EGDataset | null>(null);
  const [selectedPlotId, setSelectedPlotId] = useState<string | null>(null);
  const [lightboxState, setLightboxState] = useState<{
    photos: EGPhoto[];
    index: number;
  } | null>(null);

  const [showPlots, setShowPlots] = useState(true);
  const [showLabels, setShowLabels] = useState(true);
  const [showPhotos, setShowPhotos] = useState(true);
  const [showBaseArea, setShowBaseArea] = useState(true);
  const [panelOpen, setPanelOpen] = useState(true);

  const [isLoading, setIsLoading] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: 'success' | 'error' | 'info';
    text: string;
  } | null>(null);

  const photoGroups = useMemo<PhotoLocationGroup[]>(
    () => (dataset ? groupPhotosByLocation(dataset.photos) : []),
    [dataset]
  );

  const selectedPlot = useMemo<EGPlot | null>(
    () => dataset?.plots.find((p) => p.plot_id === selectedPlotId) ?? null,
    [dataset, selectedPlotId]
  );

  const totalAreaRai = useMemo(() => {
    if (!dataset) return 0;
    return dataset.plots.reduce((sum, p) => sum + (p.area_rai ?? 0), 0);
  }, [dataset]);

  // Revoke Object URLs on unmount
  const datasetRef = useRef<EGDataset | null>(null);
  datasetRef.current = dataset;
  useEffect(() => {
    return () => {
      revokeEGDatasetUrls(datasetRef.current);
    };
  }, []);

  // Initialize Mapbox map
  useEffect(() => {
    if (!mapContainer.current) return;

    const map = new mapboxgl.Map({
      container: mapContainer.current,
      style: 'mapbox://styles/mapbox/satellite-v9',
      center: [99.4377, 15.4526],
      zoom: 14,
      maxZoom: 18,
      pitch: 45,
      bearing: -20,
      antialias: true,
      attributionControl: false,
    });

    mapRef.current = map;
    map.addControl(new mapboxgl.NavigationControl(), 'top-right');

    map.on('load', () => {
      // 3D Terrain
      map.addSource('mapbox-dem', {
        type: 'raster-dem',
        url: 'mapbox://mapbox.terrain-rgb',
        tileSize: 512,
        maxzoom: 16,
      });
      map.setTerrain({ source: 'mapbox-dem', exaggeration: 1 });

      map.setLight({
        anchor: 'map',
        color: '#ffffff',
        intensity: 0.45,
        position: [1.15, 210, 30],
      });

      // Base boundary polygon (เดิม)
      map.addSource('maine', {
        type: 'geojson',
        data: {
          type: 'Feature',
          geometry: {
            type: 'Polygon',
            coordinates: [BASE_AREA_COORDINATES],
          },
          properties: {},
        },
      });

      map.addLayer({
        id: 'maine-fill',
        type: 'fill',
        source: 'maine',
        paint: {
          'fill-color': 'rgba(238, 255, 0, 0.12)',
        },
      });

      map.addLayer({
        id: 'maine-outline',
        type: 'line',
        source: 'maine',
        paint: {
          'line-color': 'rgba(0, 255, 213, 0.85)',
          'line-width': 2,
          'line-dasharray': [3, 2],
        },
      });

      // Default station marker
      new mapboxgl.Marker({ color: '#15ff00' })
        .setLngLat([99.43807400871279, 15.452610873330363])
        .setPopup(
          new mapboxgl.Popup({ offset: 30 }).setHTML(
            '<div style="color:#111;font-size:13px;"><strong>ID: 01</strong><br/>สถานะ: ออนไลน์</div>'
          )
        )
        .addTo(map);

      // Imported Elephant Guard Plots source & layers
      map.addSource('eg-plots', {
        type: 'geojson',
        data: EMPTY_FC,
      });

      map.addLayer({
        id: 'eg-plots-fill',
        type: 'fill',
        source: 'eg-plots',
        paint: {
          'fill-color': ['coalesce', ['get', 'color'], '#22c55e'],
          'fill-opacity': 0.3,
        },
      });

      map.addLayer({
        id: 'eg-plots-outline',
        type: 'line',
        source: 'eg-plots',
        paint: {
          'line-color': ['coalesce', ['get', 'color'], '#22c55e'],
          'line-width': 3,
        },
      });

      map.addLayer({
        id: 'eg-plots-labels',
        type: 'symbol',
        source: 'eg-plots',
        layout: {
          'text-field': ['get', 'name'],
          'text-size': 14,
          'text-font': ['Open Sans Bold', 'Arial Unicode MS Bold'],
          'text-anchor': 'center',
          'text-allow-overlap': false,
        },
        paint: {
          'text-color': '#ffffff',
          'text-halo-color': 'rgba(0, 0, 0, 0.85)',
          'text-halo-width': 2,
        },
      });

      // Interactive cursor & click on imported plots
      map.on('mouseenter', 'eg-plots-fill', () => {
        map.getCanvas().style.cursor = 'pointer';
      });
      map.on('mouseleave', 'eg-plots-fill', () => {
        map.getCanvas().style.cursor = '';
      });
      map.on('click', 'eg-plots-fill', (e) => {
        const feature = e.features?.[0];
        const plotId = feature?.properties?.plot_id;
        if (plotId) {
          setSelectedPlotId(String(plotId));
          setPanelOpen(true);
        }
      });

      setMapLoaded(true);
    });

    const draw = new MapboxDraw({
      displayControlsDefault: false,
      controls: {
        point: true,
        line_string: true,
        polygon: true,
        trash: true,
      },
      defaultMode: 'simple_select',
    });

    drawRef.current = draw;
    map.addControl(draw, 'top-right');

    const syncDrawData = () => {
      const geojsonStr = JSON.stringify(draw.getAll());
      localStorage.setItem('polygonData', geojsonStr);
      setSavedGeoJSON(geojsonStr);
    };

    map.on('draw.create', syncDrawData);
    map.on('draw.update', syncDrawData);
    map.on('draw.delete', syncDrawData);

    return () => {
      photoMarkersRef.current.forEach((m) => m.remove());
      photoMarkersRef.current = [];
      legacyMarkersRef.current.forEach((m) => m.remove());
      legacyMarkersRef.current = [];
      map.remove();
      mapRef.current = null;
    };
  }, []);

  // Sync imported plots GeoJSON to Mapbox source
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapLoaded) return;

    const source = map.getSource('eg-plots') as mapboxgl.GeoJSONSource | undefined;
    if (source) {
      source.setData(dataset ? dataset.plotsGeoJSON : EMPTY_FC);
    }
  }, [dataset, mapLoaded]);

  // Highlight selected plot on map
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapLoaded) return;
    if (!map.getLayer('eg-plots-fill') || !map.getLayer('eg-plots-outline')) return;

    if (selectedPlotId) {
      map.setPaintProperty('eg-plots-fill', 'fill-opacity', [
        'case',
        ['==', ['get', 'plot_id'], selectedPlotId],
        0.52,
        0.24,
      ]);
      map.setPaintProperty('eg-plots-outline', 'line-width', [
        'case',
        ['==', ['get', 'plot_id'], selectedPlotId],
        4.5,
        2.5,
      ]);
    } else {
      map.setPaintProperty('eg-plots-fill', 'fill-opacity', 0.3);
      map.setPaintProperty('eg-plots-outline', 'line-width', 3);
    }
  }, [selectedPlotId, mapLoaded]);

  // Layer visibility toggles
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapLoaded) return;

    const setVis = (id: string, visible: boolean) => {
      if (map.getLayer(id)) {
        map.setLayoutProperty(id, 'visibility', visible ? 'visible' : 'none');
      }
    };

    setVis('eg-plots-fill', showPlots);
    setVis('eg-plots-outline', showPlots);
    setVis('eg-plots-labels', showPlots && showLabels);
    setVis('maine-fill', showBaseArea);
    setVis('maine-outline', showBaseArea);
  }, [showPlots, showLabels, showBaseArea, mapLoaded]);

  // Render grouped photo markers on the map
  useEffect(() => {
    const map = mapRef.current;
    // Clear existing photo markers
    photoMarkersRef.current.forEach((m) => m.remove());
    photoMarkersRef.current = [];

    if (!map || !mapLoaded || !showPhotos || photoGroups.length === 0) return;

    for (const group of photoGroups) {
      const firstPhoto = group.photos[0];
      const accent = firstPhoto.plotColor || '#f59e0b';
      const count = group.photos.length;

      const wrapper = document.createElement('button');
      wrapper.type = 'button';
      wrapper.title = `${firstPhoto.plotName || 'จุดถ่ายภาพ'} (${count} ภาพ)`;
      wrapper.style.position = 'relative';
      wrapper.style.width = '40px';
      wrapper.style.height = '40px';
      wrapper.style.borderRadius = '50%';
      wrapper.style.border = `3px solid ${accent}`;
      wrapper.style.background = '#111827';
      wrapper.style.boxShadow = '0 4px 12px rgba(0,0,0,0.55)';
      wrapper.style.cursor = 'pointer';
      wrapper.style.padding = '0';
      wrapper.style.overflow = 'visible';
      wrapper.style.display = 'flex';
      wrapper.style.alignItems = 'center';
      wrapper.style.justifyContent = 'center';

      if (firstPhoto.imageUrl) {
        const img = document.createElement('img');
        img.src = firstPhoto.imageUrl;
        img.alt = firstPhoto.photo_id;
        img.style.width = '100%';
        img.style.height = '100%';
        img.style.objectFit = 'cover';
        img.style.borderRadius = '50%';
        wrapper.appendChild(img);
      } else {
        wrapper.innerHTML = `<span style="color:#fff;font-size:16px;">📷</span>`;
      }

      if (count > 1) {
        const badge = document.createElement('span');
        badge.textContent = String(count);
        badge.style.position = 'absolute';
        badge.style.top = '-6px';
        badge.style.right = '-6px';
        badge.style.minWidth = '20px';
        badge.style.height = '20px';
        badge.style.padding = '0 5px';
        badge.style.borderRadius = '9999px';
        badge.style.background = '#ef4444';
        badge.style.color = '#ffffff';
        badge.style.fontSize = '11px';
        badge.style.fontWeight = '700';
        badge.style.display = 'flex';
        badge.style.alignItems = 'center';
        badge.style.justifyContent = 'center';
        badge.style.border = '2px solid #ffffff';
        badge.style.boxShadow = '0 2px 6px rgba(0,0,0,0.4)';
        wrapper.appendChild(badge);
      }

      wrapper.addEventListener('click', (ev) => {
        ev.stopPropagation();
        if (firstPhoto.plot_id) {
          setSelectedPlotId(firstPhoto.plot_id);
        }
        setLightboxState({ photos: group.photos, index: 0 });
      });

      const marker = new mapboxgl.Marker({ element: wrapper })
        .setLngLat([group.lon, group.lat])
        .addTo(map);

      photoMarkersRef.current.push(marker);
    }
  }, [photoGroups, showPhotos, mapLoaded]);

  const fitToBounds = useCallback((bounds: [[number, number], [number, number]] | null) => {
    const map = mapRef.current;
    if (!map || !bounds) return;
    map.fitBounds(bounds, {
      padding: { top: 70, bottom: 70, left: panelOpen ? 360 : 70, right: 70 },
      maxZoom: 16,
      duration: 900,
    });
  }, [panelOpen]);

  const handleImportFile = useCallback(
    async (file: File) => {
      setIsLoading(true);
      setStatusMessage(null);
      try {
        const result = await parseEGFile(file);

        if (result.kind === 'eg-dataset') {
          revokeEGDatasetUrls(datasetRef.current);
          setDataset(result.dataset);
          setSelectedPlotId(result.dataset.plots[0]?.plot_id ?? null);
          setShowPlots(true);
          setShowPhotos(true);
          setPanelOpen(true);

          if (result.dataset.bounds) {
            fitToBounds(result.dataset.bounds);
          }

          setStatusMessage({
            type: 'success',
            text: `นำเข้าสำเร็จ: ${result.dataset.plots.length} แปลง, ${result.dataset.photos.length} ภาพถ่าย`,
          });
        } else if (result.kind === 'draw-geojson') {
          drawRef.current?.set(result.geojson);
          drawRef.current?.changeMode('simple_select');
          setSavedGeoJSON(JSON.stringify(result.geojson));
          setStatusMessage({
            type: 'success',
            text: `โหลด GeoJSON เข้าสู่เครื่องมือวาดเรียบร้อย (${result.geojson.features.length} รายการ)`,
          });
        } else if (result.kind === 'legacy-markers') {
          const map = mapRef.current;
          if (map) {
            result.markers.forEach((m: LegacyMarkerData) => {
              const el = document.createElement('div');
              el.style.width = '10px';
              el.style.height = '10px';
              el.style.borderRadius = '50%';
              el.style.background = m.color || '#b3ff00';
              el.style.boxShadow = `0 0 10px ${m.color || '#b3ff00'}`;
              el.style.cursor = 'pointer';

              const marker = new mapboxgl.Marker({ element: el })
                .setLngLat([m.lng, m.lat])
                .setPopup(
                  new mapboxgl.Popup({ offset: 25 }).setHTML(
                    `<div style="color:#111;"><strong>ID: ${m.id}</strong><br/>${m.status || 'ออนไลน์'}</div>`
                  )
                )
                .addTo(map);
              legacyMarkersRef.current.push(marker);
            });
          }
          setStatusMessage({
            type: 'success',
            text: `โหลดหมุด Marker เรียบร้อย (${result.markers.length} จุด)`,
          });
        }
      } catch (err) {
        console.error('Import error:', err);
        setStatusMessage({
          type: 'error',
          text: err instanceof Error ? err.message : 'ไม่สามารถอ่านไฟล์ที่เลือกได้',
        });
      } finally {
        setIsLoading(false);
      }
    },
    [fitToBounds]
  );

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      void handleImportFile(file);
    }
    e.target.value = '';
  };

  const handleClearImported = () => {
    revokeEGDatasetUrls(datasetRef.current);
    setDataset(null);
    setSelectedPlotId(null);
    setLightboxState(null);
    setStatusMessage({ type: 'info', text: 'ล้างข้อมูลที่นำเข้าแล้ว' });
  };

  const handleSelectPlot = (plot: EGPlot) => {
    setSelectedPlotId(plot.plot_id);
    const bounds = getPlotBounds(plot);
    if (bounds) {
      fitToBounds(bounds);
    }
  };

  const downloadGeoJSON = () => {
    const dataToSave =
      savedGeoJSON ||
      (dataset ? JSON.stringify(dataset.plotsGeoJSON, null, 2) : null);
    if (!dataToSave) return;
    const blob = new Blob([dataToSave], { type: 'application/geo+json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = dataset ? 'eg-plots.geojson' : 'polygon.geojson';
    a.click();
    URL.revokeObjectURL(url);
  };

  // Drag & Drop handlers
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    if (!isDragging) setIsDragging(true);
  };
  const handleDragLeave = (e: React.DragEvent) => {
    if (e.currentTarget === e.target) setIsDragging(false);
  };
  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      void handleImportFile(file);
    }
  };

  // Keyboard navigation in lightbox
  useEffect(() => {
    if (!lightboxState) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxState(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxState((prev) =>
          prev ? { ...prev, index: (prev.index + 1) % prev.photos.length } : null
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxState((prev) =>
          prev
            ? { ...prev, index: (prev.index - 1 + prev.photos.length) % prev.photos.length }
            : null
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxState]);

  const activeLightboxPhoto = lightboxState
    ? lightboxState.photos[lightboxState.index]
    : null;

  return (
    <div
      className="relative w-full h-[84vh] min-h-[600px] bg-[#06130d] overflow-hidden rounded-2xl shadow-2xl ring-1 ring-white/15"
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      {/* Mapbox Canvas */}
      <div ref={mapContainer} className="w-full h-full" />

      {/* Drag & Drop Overlay */}
      {isDragging && (
        <div className="absolute inset-0 z-40 bg-emerald-950/85 border-4 border-dashed border-emerald-400 flex flex-col items-center justify-center text-white pointer-events-none">
          <div className="text-4xl mb-2">📦</div>
          <div className="text-xl font-bold">วางไฟล์ข้อมูล Elephant Guard ที่นี่</div>
          <div className="text-sm text-emerald-200 mt-1">
            รองรับไฟล์ .zip (EG-DATA), .geojson, .json, .txt
          </div>
        </div>
      )}

      {/* Hidden File Input */}
      <input
        ref={fileInputRef}
        type="file"
        accept=".zip,.geojson,.json,.txt"
        onChange={handleFileInputChange}
        className="hidden"
        data-testid="eg-file-input"
      />

      {/* Toggle Panel Button when collapsed */}
      {!panelOpen && (
        <button
          type="button"
          onClick={() => setPanelOpen(true)}
          className="absolute top-3 left-3 z-20 bg-[#081c13]/92 hover:bg-[#0d2a1d] text-white border border-emerald-400/35 rounded-xl px-3.5 py-2 text-sm font-semibold shadow-lg flex items-center gap-2 cursor-pointer"
        >
          <span>🗺️</span>
          <span>แผงควบคุม Orbit-Map</span>
          {dataset && (
            <span className="bg-emerald-500 text-slate-950 text-xs font-bold px-1.5 py-0.5 rounded-full">
              {dataset.plots.length}
            </span>
          )}
        </button>
      )}

      {/* Left Control & Data Sidebar */}
      {panelOpen && (
        <aside className="absolute top-3 left-3 bottom-3 z-20 w-[330px] max-w-[calc(100vw-24px)] bg-[#081c13]/92 backdrop-blur-md text-slate-100 border border-emerald-400/20 rounded-xl shadow-2xl flex flex-col overflow-hidden">
          {/* Header */}
          <div className="px-4 py-3 bg-emerald-950/90 border-b border-emerald-800/70 flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-emerald-300 leading-tight">
                Orbit-Map • Elephant Guard
              </h2>
              <p className="text-[11px] text-slate-300">
                นำเข้าและแสดงผลแปลงเกษตร + ภาพถ่ายภาคสนาม
              </p>
            </div>
            <button
              type="button"
              onClick={() => setPanelOpen(false)}
              title="ซ่อนแผงควบคุม"
              className="text-slate-300 hover:text-white px-2 py-1 rounded hover:bg-slate-800 cursor-pointer text-sm"
            >
              ✕
            </button>
          </div>

          {/* Scrollable Body */}
          <div className="flex-1 overflow-y-auto p-3 space-y-3 text-sm">
            {/* Import Action Area */}
            <div className="space-y-2">
              <button
                type="button"
                disabled={isLoading}
                onClick={() => fileInputRef.current?.click()}
                className="w-full py-2.5 px-3 rounded-lg bg-emerald-500 hover:bg-emerald-400 disabled:opacity-60 text-slate-950 font-bold text-sm transition flex items-center justify-center gap-2 cursor-pointer shadow"
              >
                <span>{isLoading ? '⏳' : '📂'}</span>
                <span>
                  {isLoading
                    ? 'กำลังอ่านไฟล์ข้อมูล...'
                    : 'นำเข้าข้อมูล (.zip / .geojson / .json)'}
                </span>
              </button>
              <p className="text-[11px] text-slate-400 text-center">
                หรือลากไฟล์ EG-DATA-*.zip มาวางบนแผนที่ได้ทันที
              </p>

              {statusMessage && (
                <div
                  className={`px-3 py-2 rounded-lg text-xs border ${
                    statusMessage.type === 'error'
                      ? 'bg-red-950/80 border-red-500/60 text-red-200'
                      : statusMessage.type === 'success'
                      ? 'bg-emerald-950/80 border-emerald-500/60 text-emerald-200'
                      : 'bg-slate-800/90 border-slate-600 text-slate-200'
                  }`}
                >
                  {statusMessage.text}
                </div>
              )}
            </div>

            {/* Imported Dataset Summary & Controls */}
            {dataset && (
              <>
                <div className="bg-slate-800/80 border border-slate-700 rounded-lg p-3 space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-emerald-300 truncate" title={dataset.sourceName}>
                        📦 {dataset.sourceName}
                      </div>
                      {dataset.exported_ms && (
                        <div className="text-[11px] text-slate-400">
                          ส่งออกเมื่อ: {formatThaiDate(dataset.exported_ms)}
                        </div>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={handleClearImported}
                      className="text-[11px] text-rose-300 hover:text-rose-200 hover:underline shrink-0 cursor-pointer"
                    >
                      ล้างข้อมูล
                    </button>
                  </div>

                  {/* Stats Grid */}
                  <div className="grid grid-cols-3 gap-1.5 pt-1">
                    <div className="bg-slate-900/80 rounded p-2 text-center">
                      <div className="text-base font-bold text-white">{dataset.plots.length}</div>
                      <div className="text-[10px] text-slate-400">แปลง</div>
                    </div>
                    <div className="bg-slate-900/80 rounded p-2 text-center">
                      <div className="text-base font-bold text-amber-300">
                        {dataset.photos.length}
                      </div>
                      <div className="text-[10px] text-slate-400">ภาพถ่าย</div>
                    </div>
                    <div className="bg-slate-900/80 rounded p-2 text-center">
                      <div className="text-xs font-bold text-sky-300 leading-tight mt-0.5">
                        {totalAreaRai.toLocaleString('th-TH', { maximumFractionDigits: 1 })}
                      </div>
                      <div className="text-[10px] text-slate-400">ไร่รวม</div>
                    </div>
                  </div>

                  {/* Layer Toggles */}
                  <div className="grid grid-cols-2 gap-1.5 pt-1 text-xs">
                    <label className="flex items-center gap-1.5 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={showPlots}
                        onChange={(e) => setShowPlots(e.target.checked)}
                        className="accent-emerald-500"
                      />
                      <span>แสดงแปลง</span>
                    </label>
                    <label className="flex items-center gap-1.5 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={showPhotos}
                        onChange={(e) => setShowPhotos(e.target.checked)}
                        className="accent-emerald-500"
                      />
                      <span>จุดถ่ายภาพ</span>
                    </label>
                    <label className="flex items-center gap-1.5 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={showLabels}
                        onChange={(e) => setShowLabels(e.target.checked)}
                        className="accent-emerald-500"
                      />
                      <span>ชื่อแปลง</span>
                    </label>
                    <label className="flex items-center gap-1.5 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={showBaseArea}
                        onChange={(e) => setShowBaseArea(e.target.checked)}
                        className="accent-emerald-500"
                      />
                      <span>ขอบเขตเดิม</span>
                    </label>
                  </div>

                  {dataset.bounds && (
                    <button
                      type="button"
                      onClick={() => fitToBounds(dataset.bounds)}
                      className="w-full py-1.5 px-2 rounded bg-slate-700 hover:bg-slate-600 text-xs font-medium text-white cursor-pointer"
                    >
                      🎯 ซูมดูข้อมูลทั้งหมด
                    </button>
                  )}
                </div>

                {/* Plot List */}
                <div className="space-y-2">
                  <div className="text-xs font-semibold text-slate-300 uppercase tracking-wide">
                    รายการแปลง ({dataset.plots.length})
                  </div>

                  {dataset.plots.map((plot) => {
                    const isSelected = plot.plot_id === selectedPlotId;
                    const ownerName = [plot.owner_first, plot.owner_last]
                      .filter(Boolean)
                      .join(' ');
                    return (
                      <div
                        key={plot.plot_id}
                        onClick={() => handleSelectPlot(plot)}
                        className={`rounded-lg border p-2.5 cursor-pointer transition ${
                          isSelected
                            ? 'bg-slate-800 border-emerald-400 shadow-md'
                            : 'bg-slate-800/50 border-slate-700/80 hover:bg-slate-800/90'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2 min-w-0">
                            <span
                              className="w-3.5 h-3.5 rounded-sm shrink-0 border border-white/40"
                              style={{ backgroundColor: plot.color }}
                            />
                            <span className="font-bold text-white truncate">{plot.name}</span>
                          </div>
                          {plot.photo_count > 0 && (
                            <span className="text-[11px] bg-amber-500/20 text-amber-300 border border-amber-500/40 px-1.5 py-0.5 rounded-full shrink-0">
                              📷 {plot.photo_count}
                            </span>
                          )}
                        </div>

                        <div className="mt-1.5 text-xs text-slate-300 space-y-0.5">
                          {ownerName && <div>เจ้าของ: {ownerName}</div>}
                          <div>พื้นที่: {formatAreaRai(plot.area_rai)}</div>
                          {plot.damage != null && (
                            <div className="text-rose-300 font-semibold">
                              ความเสียหาย: {plot.damage} {plot.damage_unit || ''}
                            </div>
                          )}
                        </div>

                        {/* Expanded details + photo thumbnails for selected plot */}
                        {isSelected && (
                          <div className="mt-2.5 pt-2 border-t border-slate-700 space-y-2">
                            <div className="text-[11px] text-slate-400 space-y-0.5">
                              <div>รหัสแปลง: {plot.plot_id}</div>
                              {plot.area_m2 != null && (
                                <div>
                                  พื้นที่ (ตร.ม.):{' '}
                                  {Math.round(plot.area_m2).toLocaleString('th-TH')} ตร.ม.
                                </div>
                              )}
                              {plot.updated_ms && (
                                <div>อัปเดต: {formatThaiDate(plot.updated_ms)}</div>
                              )}
                            </div>

                            {plot.photos.length > 0 && (
                              <div>
                                <div className="text-[11px] font-semibold text-amber-300 mb-1.5">
                                  ภาพถ่ายในแปลง ({plot.photos.length} ภาพ) — คลิกเพื่อขยาย
                                </div>
                                <div className="grid grid-cols-2 gap-1.5">
                                  {plot.photos.map((ph, idx) => (
                                    <button
                                      key={ph.photo_id}
                                      type="button"
                                      onClick={(ev) => {
                                        ev.stopPropagation();
                                        mapRef.current?.flyTo({
                                          center: [ph.lon, ph.lat],
                                          zoom: 16,
                                          duration: 700,
                                        });
                                        setLightboxState({ photos: plot.photos, index: idx });
                                      }}
                                      className="group relative rounded overflow-hidden border border-slate-600 hover:border-amber-400 bg-slate-950 aspect-[3/4] cursor-pointer"
                                    >
                                      {ph.imageUrl ? (
                                        <img
                                          src={ph.imageUrl}
                                          alt={ph.photo_id}
                                          className="w-full h-full object-cover group-hover:scale-105 transition"
                                        />
                                      ) : (
                                        <div className="w-full h-full flex items-center justify-center text-slate-400 text-xs">
                                          📷 ไม่มีไฟล์ภาพ
                                        </div>
                                      )}
                                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 to-transparent px-1.5 py-1 text-[10px] text-left text-slate-200 truncate">
                                        {ph.local_time?.split(' ')[1] || `#${idx + 1}`}
                                      </div>
                                    </button>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </>
            )}

            {/* Empty State Hint */}
            {!dataset && (
              <div className="bg-slate-800/50 border border-slate-700/70 rounded-lg p-3 text-xs text-slate-300 space-y-1.5">
                <div className="font-semibold text-emerald-300">รูปแบบไฟล์ที่รองรับ:</div>
                <ul className="list-disc pl-4 space-y-1 text-slate-400">
                  <li>
                    <strong className="text-slate-200">EG-DATA-*.zip</strong> —
                    แสดงขอบเขตแปลงเกษตร ข้อมูลเจ้าของ ความเสียหาย และภาพถ่ายรายงานบนแผนที่
                  </li>
                  <li>
                    <strong className="text-slate-200">data.json / plots.geojson / photos.geojson</strong>
                  </li>
                  <li>
                    <strong className="text-slate-200">GeoJSON / Marker JSON (.txt, .json)</strong> เดิม
                  </li>
                </ul>
              </div>
            )}
          </div>

          {/* Footer Actions */}
          <div className="px-3 py-2.5 bg-slate-950/90 border-t border-slate-800 flex items-center gap-2">
            <button
              type="button"
              disabled={!savedGeoJSON && !dataset}
              onClick={downloadGeoJSON}
              className="flex-1 py-1.5 px-2.5 rounded bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-xs font-medium text-emerald-300 border border-slate-700 cursor-pointer"
            >
              💾 ดาวน์โหลด GeoJSON
            </button>
            {selectedPlot && (
              <button
                type="button"
                onClick={() => handleSelectPlot(selectedPlot)}
                className="py-1.5 px-2.5 rounded bg-slate-800 hover:bg-slate-700 text-xs text-white border border-slate-700 cursor-pointer"
                title="ซูมไปที่แปลงที่เลือก"
              >
                📍
              </button>
            )}
          </div>
        </aside>
      )}

      {/* Photo Lightbox Modal */}
      {lightboxState && activeLightboxPhoto && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxState(null)}
        >
          <div
            className="bg-slate-900 border border-slate-700 rounded-xl shadow-2xl max-w-4xl w-full max-h-[92vh] flex flex-col overflow-hidden text-white"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="px-4 py-3 bg-slate-950 border-b border-slate-800 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <div className="font-bold text-sm text-emerald-300 truncate">
                  📷 {activeLightboxPhoto.plotName || 'ภาพถ่ายภาคสนาม'}{' '}
                  <span className="text-slate-400 font-normal">
                    ({lightboxState.index + 1} / {lightboxState.photos.length})
                  </span>
                </div>
                <div className="text-xs text-slate-400 truncate">
                  {activeLightboxPhoto.local_time ||
                    formatThaiDate(activeLightboxPhoto.captured_ms)}{' '}
                  • เจ้าหน้าที่: {activeLightboxPhoto.officer || '-'}
                  {activeLightboxPhoto.remote_id != null
                    ? ` (Remote #${activeLightboxPhoto.remote_id})`
                    : ''}
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                {activeLightboxPhoto.imageUrl && (
                  <a
                    href={activeLightboxPhoto.imageUrl}
                    download={`${activeLightboxPhoto.photo_id}.jpg`}
                    className="px-2.5 py-1 rounded bg-emerald-600 hover:bg-emerald-500 text-xs font-semibold text-white"
                  >
                    ⬇ บันทึกภาพ
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setLightboxState(null)}
                  className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-xs cursor-pointer"
                >
                  ✕ ปิด
                </button>
              </div>
            </div>

            {/* Modal Image Body */}
            <div className="relative flex-1 bg-black flex items-center justify-center overflow-auto min-h-[300px]">
              {activeLightboxPhoto.imageUrl ? (
                <img
                  src={activeLightboxPhoto.imageUrl}
                  alt={activeLightboxPhoto.photo_id}
                  className="max-h-[68vh] w-auto object-contain"
                />
              ) : (
                <div className="text-slate-400 text-sm p-8">
                  ไม่พบไฟล์ภาพในชุดข้อมูล (นำเข้าไฟล์ .zip เพื่อแสดงภาพถ่าย)
                </div>
              )}

              {lightboxState.photos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxState((prev) =>
                        prev
                          ? {
                              ...prev,
                              index:
                                (prev.index - 1 + prev.photos.length) % prev.photos.length,
                            }
                          : null
                      )
                    }
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/70 hover:bg-black text-white text-xl flex items-center justify-center cursor-pointer border border-white/20"
                  >
                    ‹
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxState((prev) =>
                        prev
                          ? { ...prev, index: (prev.index + 1) % prev.photos.length }
                          : null
                      )
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/70 hover:bg-black text-white text-xl flex items-center justify-center cursor-pointer border border-white/20"
                  >
                    ›
                  </button>
                </>
              )}
            </div>

            {/* Modal Metadata Footer */}
            <div className="px-4 py-2.5 bg-slate-950 border-t border-slate-800 grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs text-slate-300">
              <div>
                <span className="text-slate-500">พิกัด: </span>
                <span>
                  {activeLightboxPhoto.lat.toFixed(6)}, {activeLightboxPhoto.lon.toFixed(6)}
                </span>
              </div>
              <div>
                <span className="text-slate-500">ความแม่นยำ GPS: </span>
                <span>
                  {activeLightboxPhoto.accuracy_m != null
                    ? `±${activeLightboxPhoto.accuracy_m.toFixed(1)} ม.`
                    : '-'}
                </span>
              </div>
              <div>
                <span className="text-slate-500">ตำแหน่ง: </span>
                <span>
                  {activeLightboxPhoto.position === 'inside'
                    ? 'ภายในแปลง'
                    : activeLightboxPhoto.position === 'outside'
                    ? 'ภายนอกแปลง'
                    : activeLightboxPhoto.position || '-'}
                </span>
              </div>
              <div>
                <span className="text-slate-500">ห่างขอบแปลง: </span>
                <span>
                  {activeLightboxPhoto.edge_distance_m != null
                    ? `${activeLightboxPhoto.edge_distance_m.toFixed(1)} ม.`
                    : '-'}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default OrbitMap;
