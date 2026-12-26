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
  exportEGDatasetCSV,
  formatAreaRai,
  formatThaiDate,
  groupPhotosByLocation,
  parseEGFile,
  revokeEGDatasetUrls,
} from '../utils/egDataParser';
import {
  PERIMETER_SENSOR_NODES,
  SensorNodeInfo,
  createDemoEGDataset,
} from '../utils/egDemoData';

mapboxgl.accessToken =
  'pk.eyJ1IjoidmVyb25pY2EwMSIsImEiOiJjbWhheDM4dXEwOXRhMmtvYXVrcDU4Y3I4In0.5DFxKBnJwZFbDe4KeFb1XA';

const HQ_CENTER: [number, number] = [99.4377, 15.4526];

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
  const sensorMarkersRef = useRef<mapboxgl.Marker[]>([]);
  const legacyMarkersRef = useRef<mapboxgl.Marker[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [mapLoaded, setMapLoaded] = useState(false);
  const [is3DView, setIs3DView] = useState(true);
  const [savedGeoJSON, setSavedGeoJSON] = useState<string | null>(null);
  const [dataset, setDataset] = useState<EGDataset | null>(null);
  const [selectedPlotId, setSelectedPlotId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'plots' | 'photos' | 'sensors'>('plots');
  const [activePhotoSet, setActivePhotoSet] = useState<EGPhoto[]>([]);
  const [activePhotoIndex, setActivePhotoIndex] = useState<number>(0);

  // Sensor simulation state
  const [showSensors, setShowSensors] = useState(true);
  const [alertNodeId, setAlertNodeId] = useState<string | null>(null);

  const [showPlots, setShowPlots] = useState(true);
  const [showLabels, setShowLabels] = useState(true);
  const [showPhotos, setShowPhotos] = useState(true);
  const [showBaseArea, setShowBaseArea] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(true);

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

  const totalAreaRai = useMemo(() => {
    if (!dataset) return 0;
    return dataset.plots.reduce((sum, p) => sum + (p.area_rai ?? 0), 0);
  }, [dataset]);

  const totalDamageRai = useMemo(() => {
    if (!dataset) return 0;
    return dataset.plots.reduce((sum, p) => sum + (p.damage ?? 0), 0);
  }, [dataset]);

  const alertNode = useMemo<SensorNodeInfo | null>(
    () => PERIMETER_SENSOR_NODES.find((n) => n.id === alertNodeId) ?? null,
    [alertNodeId]
  );

  const displayedPhotos = activePhotoSet.length > 0 ? activePhotoSet : dataset?.photos ?? [];
  const activePhoto = displayedPhotos[activePhotoIndex] ?? null;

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
      center: HQ_CENTER,
      zoom: 13.8,
      maxZoom: 18,
      pitch: 48,
      bearing: -18,
      antialias: true,
      attributionControl: false,
    });

    mapRef.current = map;
    map.addControl(new mapboxgl.NavigationControl(), 'top-right');

    const resizeObserver = new ResizeObserver(() => {
      map.resize();
    });
    resizeObserver.observe(mapContainer.current);

    map.on('load', () => {
      // 3D Terrain
      map.addSource('mapbox-dem', {
        type: 'raster-dem',
        url: 'mapbox://mapbox.terrain-rgb',
        tileSize: 512,
        maxzoom: 16,
      });
      map.setTerrain({ source: 'mapbox-dem', exaggeration: 1.1 });

      map.setLight({
        anchor: 'map',
        color: '#ffffff',
        intensity: 0.45,
        position: [1.15, 210, 30],
      });

      // Base boundary polygon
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
          'fill-color': 'rgba(216, 163, 89, 0.10)',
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

      // Simulated RF Signal Link line source (Node -> Server EG-02)
      map.addSource('eg-rf-link', {
        type: 'geojson',
        data: EMPTY_FC,
      });

      map.addLayer({
        id: 'eg-rf-link-line',
        type: 'line',
        source: 'eg-rf-link',
        paint: {
          'line-color': '#ef4444',
          'line-width': 3,
          'line-dasharray': [2, 2],
        },
      });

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
          'text-size': 13,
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
          setActiveTab('plots');
          setSidebarOpen(true);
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
      resizeObserver.disconnect();
      photoMarkersRef.current.forEach((m) => m.remove());
      photoMarkersRef.current = [];
      sensorMarkersRef.current.forEach((m) => m.remove());
      sensorMarkersRef.current = [];
      legacyMarkersRef.current.forEach((m) => m.remove());
      legacyMarkersRef.current = [];
      map.remove();
      mapRef.current = null;
    };
  }, []);

  // Sync imported plots GeoJSON
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapLoaded) return;
    const source = map.getSource('eg-plots') as mapboxgl.GeoJSONSource | undefined;
    if (source) {
      source.setData(dataset ? dataset.plotsGeoJSON : EMPTY_FC);
    }
  }, [dataset, mapLoaded]);

  // Highlight selected plot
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

  // Layer visibility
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

  // Render Perimeter Sensor Nodes & RF Alert Vector
  useEffect(() => {
    const map = mapRef.current;
    sensorMarkersRef.current.forEach((m) => m.remove());
    sensorMarkersRef.current = [];

    if (!map || !mapLoaded) return;

    const rfSource = map.getSource('eg-rf-link') as mapboxgl.GeoJSONSource | undefined;
    const serverNode = PERIMETER_SENSOR_NODES.find((n) => n.isServer);

    if (rfSource) {
      if (showSensors && alertNode && serverNode && !alertNode.isServer) {
        rfSource.setData({
          type: 'FeatureCollection',
          features: [
            {
              type: 'Feature',
              geometry: {
                type: 'LineString',
                coordinates: [
                  [alertNode.lng, alertNode.lat],
                  [serverNode.lng, serverNode.lat],
                ],
              },
              properties: {},
            },
          ],
        });
      } else {
        rfSource.setData(EMPTY_FC);
      }
    }

    if (!showSensors) return;

    for (const node of PERIMETER_SENSOR_NODES) {
      const isTriggered = node.id === alertNodeId;
      const isServerAlert = node.isServer && Boolean(alertNodeId);

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.title = `${node.code}: ${node.name}`;
      btn.style.display = 'flex';
      btn.style.alignItems = 'center';
      btn.style.gap = '4px';
      btn.style.padding = node.isServer ? '4px 8px' : '3px 7px';
      btn.style.borderRadius = '9999px';
      btn.style.fontFamily = 'JetBrains Mono, monospace';
      btn.style.fontSize = '10px';
      btn.style.fontWeight = '700';
      btn.style.cursor = 'pointer';
      btn.style.boxShadow = '0 4px 10px rgba(0,0,0,0.55)';

      if (isTriggered || isServerAlert) {
        btn.style.background = '#dc2626';
        btn.style.color = '#ffffff';
        btn.style.border = '2px solid #fecaca';
      } else if (node.isServer) {
        btn.style.background = '#d8a359';
        btn.style.color = '#081911';
        btn.style.border = '2px solid #ffffff';
      } else {
        btn.style.background = '#092216';
        btn.style.color = '#86efac';
        btn.style.border = '1.5px solid #22c55e';
      }

      btn.textContent = node.code;

      btn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        setActiveTab('sensors');
        setSidebarOpen(true);
        if (!node.isServer) {
          setAlertNodeId((prev) => (prev === node.id ? null : node.id));
        }
        map.flyTo({ center: [node.lng, node.lat], zoom: 15.2, duration: 750 });
      });

      const marker = new mapboxgl.Marker({ element: btn })
        .setLngLat([node.lng, node.lat])
        .addTo(map);
      sensorMarkersRef.current.push(marker);
    }
  }, [showSensors, alertNodeId, alertNode, mapLoaded]);

  // Render grouped photo markers
  useEffect(() => {
    const map = mapRef.current;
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
      wrapper.style.width = '38px';
      wrapper.style.height = '38px';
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
        wrapper.innerHTML = `<span style="color:#fff;font-size:15px;">📷</span>`;
      }

      if (count > 1) {
        const badge = document.createElement('span');
        badge.textContent = String(count);
        badge.style.position = 'absolute';
        badge.style.top = '-6px';
        badge.style.right = '-6px';
        badge.style.minWidth = '19px';
        badge.style.height = '19px';
        badge.style.padding = '0 4px';
        badge.style.borderRadius = '9999px';
        badge.style.background = '#ef4444';
        badge.style.color = '#ffffff';
        badge.style.fontSize = '11px';
        badge.style.fontWeight = '700';
        badge.style.display = 'flex';
        badge.style.alignItems = 'center';
        badge.style.justifyContent = 'center';
        badge.style.border = '2px solid #ffffff';
        wrapper.appendChild(badge);
      }

      wrapper.addEventListener('click', (ev) => {
        ev.stopPropagation();
        if (firstPhoto.plot_id) {
          setSelectedPlotId(firstPhoto.plot_id);
        }
        setActivePhotoSet(group.photos);
        setActivePhotoIndex(0);
        setActiveTab('photos');
        setSidebarOpen(true);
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
      padding: 55,
      maxZoom: 16,
      duration: 850,
    });
  }, []);

  const toggle3DMode = () => {
    const map = mapRef.current;
    if (!map) return;
    const next = !is3DView;
    setIs3DView(next);
    if (next) {
      map.setTerrain({ source: 'mapbox-dem', exaggeration: 1.1 });
      map.easeTo({ pitch: 48, bearing: -18, duration: 700 });
    } else {
      map.setTerrain(null);
      map.easeTo({ pitch: 0, bearing: 0, duration: 700 });
    }
  };

  const resetToHQ = () => {
    mapRef.current?.flyTo({
      center: HQ_CENTER,
      zoom: 13.8,
      pitch: is3DView ? 48 : 0,
      bearing: is3DView ? -18 : 0,
      duration: 800,
    });
  };

  const handleLoadDemoDataset = () => {
    revokeEGDatasetUrls(datasetRef.current);
    const demo = createDemoEGDataset();
    setDataset(demo);
    setSelectedPlotId(demo.plots[0]?.plot_id ?? null);
    setActivePhotoSet(demo.photos);
    setActivePhotoIndex(0);
    setActiveTab('plots');
    setShowPlots(true);
    setShowPhotos(true);
    setSidebarOpen(true);
    fitToBounds(demo.bounds);
    setStatusMessage({
      type: 'success',
      text: 'โหลดข้อมูลสาธิต 3 แปลงเกษตร พร้อมตัวอย่างรายงานภาพถ่าย A4 เรียบร้อย',
    });
  };

  const handleTriggerAlertDemo = (nodeId = 'node-03') => {
    const target = PERIMETER_SENSOR_NODES.find((n) => n.id === nodeId);
    setShowSensors(true);
    setAlertNodeId(nodeId);
    setActiveTab('sensors');
    setSidebarOpen(true);
    if (target) {
      mapRef.current?.flyTo({
        center: [target.lng, target.lat],
        zoom: 14.7,
        pitch: 54,
        bearing: -28,
        duration: 900,
      });
    }
  };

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
          setActivePhotoSet(result.dataset.photos);
          setActivePhotoIndex(0);
          setActiveTab('plots');
          setShowPlots(true);
          setShowPhotos(true);
          setSidebarOpen(true);

          if (result.dataset.bounds) {
            fitToBounds(result.dataset.bounds);
          }

          setStatusMessage({
            type: 'success',
            text: `นำเข้าสำเร็จ: ${result.dataset.plots.length} แปลง, ${result.dataset.photos.length} ภาพ`,
          });
        } else if (result.kind === 'draw-geojson') {
          drawRef.current?.set(result.geojson);
          drawRef.current?.changeMode('simple_select');
          setSavedGeoJSON(JSON.stringify(result.geojson));
          setStatusMessage({
            type: 'success',
            text: `โหลด GeoJSON เรียบร้อย (${result.geojson.features.length} รายการ)`,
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
            text: `โหลด Marker เรียบร้อย (${result.markers.length} จุด)`,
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
    setActivePhotoSet([]);
    setActivePhotoIndex(0);
    setActiveTab('plots');
    setStatusMessage({ type: 'info', text: 'ล้างข้อมูลแปลงที่นำเข้าแล้ว' });
  };

  const handleSelectPlot = (plot: EGPlot) => {
    setSelectedPlotId(plot.plot_id);
    const bounds = getPlotBounds(plot);
    if (bounds) {
      fitToBounds(bounds);
    }
  };

  const openDockedPhoto = (photos: EGPhoto[], index: number) => {
    const target = photos[index];
    setActivePhotoSet(photos);
    setActivePhotoIndex(index);
    setActiveTab('photos');
    setSidebarOpen(true);
    if (target && Number.isFinite(target.lon) && Number.isFinite(target.lat)) {
      mapRef.current?.flyTo({
        center: [target.lon, target.lat],
        zoom: 16,
        duration: 650,
      });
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

  const LayerChip = ({
    label,
    checked,
    onToggle,
  }: {
    label: string;
    checked: boolean;
    onToggle: () => void;
  }) => (
    <button
      type="button"
      onClick={onToggle}
      className={`px-2.5 py-1 rounded-md text-xs font-medium transition cursor-pointer border ${
        checked
          ? 'bg-emerald-500/20 text-emerald-200 border-emerald-400/40'
          : 'bg-white/5 text-slate-400 border-white/10 hover:text-slate-200'
      }`}
    >
      {label}
    </button>
  );

  return (
    <div
      className="relative flex flex-col lg:flex-row w-full h-full min-h-0 bg-[#06130d] overflow-hidden"
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      {/* Hidden File Input */}
      <input
        ref={fileInputRef}
        type="file"
        accept=".zip,.geojson,.json,.txt"
        onChange={handleFileInputChange}
        className="hidden"
        data-testid="eg-file-input"
      />

      {/* DOCKED LEFT COMMAND PANEL */}
      {sidebarOpen ? (
        <aside className="w-full lg:w-[350px] xl:w-[375px] shrink-0 max-h-[45vh] lg:max-h-none lg:h-full bg-[#071810] text-slate-100 border-b lg:border-b-0 lg:border-r border-white/10 flex flex-col overflow-hidden">
          {/* Primary Action Bar */}
          <div className="p-2.5 bg-[#0a2117] border-b border-white/10 flex items-center gap-1.5">
            <button
              type="button"
              disabled={isLoading}
              onClick={() => fileInputRef.current?.click()}
              className="flex-1 py-2 px-3 rounded-lg eg-btn-brass disabled:opacity-60 font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <span>{isLoading ? '⏳' : '📂'}</span>
              <span>{isLoading ? 'กำลังอ่านไฟล์...' : 'นำเข้าไฟล์ EG-DATA (.zip)'}</span>
            </button>
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              title="พับแถบด้านข้างเพื่อดูแผนที่เต็มจอ"
              className="px-2.5 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white border border-white/10 cursor-pointer text-xs"
            >
              ◀
            </button>
          </div>

          {/* Status Message */}
          {statusMessage && (
            <div
              className={`px-3 py-1.5 text-xs border-b ${
                statusMessage.type === 'error'
                  ? 'bg-red-950/90 border-red-500/40 text-red-200'
                  : statusMessage.type === 'success'
                  ? 'bg-emerald-950/90 border-emerald-500/30 text-emerald-200'
                  : 'bg-slate-900 border-white/10 text-slate-300'
              }`}
            >
              {statusMessage.text}
            </div>
          )}

          {/* Layer Chips Strip */}
          <div className="px-3 py-2 bg-[#081b12] border-b border-white/10 flex flex-wrap items-center gap-1.5">
            <LayerChip
              label="โหนดเสาเชือก"
              checked={showSensors}
              onToggle={() => setShowSensors((v) => !v)}
            />
            <LayerChip
              label="ขอบเขตชุมชน"
              checked={showBaseArea}
              onToggle={() => setShowBaseArea((v) => !v)}
            />
            {dataset && (
              <>
                <LayerChip
                  label="แปลงเกษตร"
                  checked={showPlots}
                  onToggle={() => setShowPlots((v) => !v)}
                />
                <LayerChip
                  label="จุดถ่ายภาพ"
                  checked={showPhotos}
                  onToggle={() => setShowPhotos((v) => !v)}
                />
                <LayerChip
                  label="ชื่อแปลง"
                  checked={showLabels}
                  onToggle={() => setShowLabels((v) => !v)}
                />
              </>
            )}
          </div>

          {/* Workspace Mode Tabs */}
          <div className="grid grid-cols-3 border-b border-white/10 text-xs font-semibold bg-[#06150e]">
            <button
              type="button"
              onClick={() => setActiveTab('plots')}
              className={`py-2 text-center transition cursor-pointer border-b-2 ${
                activeTab === 'plots'
                  ? 'border-[#d8a359] text-[#e5b775] bg-white/[0.04]'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              แปลงเกษตร {dataset ? `(${dataset.plots.length})` : ''}
            </button>
            <button
              type="button"
              onClick={() => {
                if (dataset && activePhotoSet.length === 0) {
                  setActivePhotoSet(dataset.photos);
                  setActivePhotoIndex(0);
                }
                setActiveTab('photos');
              }}
              className={`py-2 text-center transition cursor-pointer border-b-2 ${
                activeTab === 'photos'
                  ? 'border-[#d8a359] text-[#e5b775] bg-white/[0.04]'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              ใบรายงาน {dataset ? `(${dataset.photos.length})` : ''}
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('sensors')}
              className={`py-2 text-center transition cursor-pointer border-b-2 ${
                activeTab === 'sensors'
                  ? 'border-red-400 text-red-200 bg-red-500/10'
                  : alertNodeId
                  ? 'border-transparent text-red-300 font-bold'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              โหนดเตือนภัย (5)
            </button>
          </div>

          {/* TAB BODY */}
          <div className="flex-1 overflow-y-auto p-3 space-y-3">
            {/* TAB 1: PLOTS */}
            {activeTab === 'plots' && (
              <>
                {dataset ? (
                  <div className="space-y-2.5">
                    {/* Dataset Summary Card */}
                    <div className="rounded-xl bg-white/[0.04] border border-white/10 p-2.5 space-y-2">
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span
                          className="font-semibold text-[#e5b775] truncate"
                          title={dataset.sourceName}
                        >
                          📦 {dataset.sourceName}
                        </span>
                        <div className="flex items-center gap-2 shrink-0">
                          {dataset.bounds && (
                            <button
                              type="button"
                              onClick={() => fitToBounds(dataset.bounds)}
                              className="text-emerald-300 hover:underline cursor-pointer"
                            >
                              ซูมดูทั้งหมด
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={handleClearImported}
                            className="text-rose-300 hover:underline cursor-pointer"
                          >
                            ล้าง
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-1.5 text-center text-xs">
                        <div className="bg-black/30 rounded-lg py-1.5 px-1">
                          <div className="font-mono font-bold text-white">
                            {dataset.plots.length}
                          </div>
                          <div className="text-[10px] text-slate-400">แปลงทั้งหมด</div>
                        </div>
                        <div className="bg-black/30 rounded-lg py-1.5 px-1">
                          <div className="font-mono font-bold text-emerald-300">
                            {totalAreaRai.toLocaleString('th-TH', { maximumFractionDigits: 1 })}
                          </div>
                          <div className="text-[10px] text-slate-400">พื้นที่รวม (ไร่)</div>
                        </div>
                        <div className="bg-black/30 rounded-lg py-1.5 px-1">
                          <div className="font-mono font-bold text-rose-300">
                            {totalDamageRai.toLocaleString('th-TH', { maximumFractionDigits: 1 })}
                          </div>
                          <div className="text-[10px] text-slate-400">เสียหาย (ไร่)</div>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-1.5 pt-0.5">
                        <button
                          type="button"
                          onClick={() => exportEGDatasetCSV(dataset)}
                          className="py-1.5 px-2 rounded-lg bg-emerald-600/30 hover:bg-emerald-600/45 text-emerald-100 border border-emerald-400/30 text-[11px] font-semibold cursor-pointer"
                        >
                          📊 ส่งออกตาราง CSV
                        </button>
                        <button
                          type="button"
                          onClick={downloadGeoJSON}
                          className="py-1.5 px-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-200 border border-white/10 text-[11px] font-semibold cursor-pointer"
                        >
                          💾 บันทึก GeoJSON
                        </button>
                      </div>
                    </div>

                    {/* Plot Items */}
                    {dataset.plots.map((plot) => {
                      const isSelected = plot.plot_id === selectedPlotId;
                      const ownerName = [plot.owner_first, plot.owner_last]
                        .filter(Boolean)
                        .join(' ');
                      return (
                        <div
                          key={plot.plot_id}
                          onClick={() => handleSelectPlot(plot)}
                          className={`rounded-xl border p-2.5 cursor-pointer transition ${
                            isSelected
                              ? 'bg-[#102e20] border-[#d8a359]/70'
                              : 'bg-white/[0.03] border-white/10 hover:bg-white/[0.06]'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2 min-w-0">
                              <span
                                className="w-3 h-3 rounded-sm shrink-0 border border-white/40"
                                style={{ backgroundColor: plot.color }}
                              />
                              <span className="font-bold text-sm text-white truncate">
                                {plot.name}
                              </span>
                            </div>
                            {plot.photo_count > 0 && (
                              <span className="text-[11px] text-[#e5b775] font-mono shrink-0">
                                📷 {plot.photo_count}
                              </span>
                            )}
                          </div>

                          <div className="mt-1 text-xs text-slate-300 space-y-0.5">
                            {ownerName && <div>ผู้ดูแล: {ownerName}</div>}
                            <div>พื้นที่: {formatAreaRai(plot.area_rai)}</div>
                            {plot.damage != null && plot.damage > 0 && (
                              <div className="text-rose-300 font-semibold">
                                ความเสียหาย: {plot.damage} {plot.damage_unit || 'ไร่'}
                              </div>
                            )}
                          </div>

                          {isSelected && (
                            <div className="mt-2 pt-2 border-t border-white/10 space-y-2">
                              <div className="text-[11px] text-slate-400 font-mono space-y-0.5">
                                <div>ID: {plot.plot_id}</div>
                                {plot.area_m2 != null && (
                                  <div>
                                    {Math.round(plot.area_m2).toLocaleString('th-TH')} ตร.ม.
                                  </div>
                                )}
                              </div>

                              {plot.photos.length > 0 && (
                                <div className="grid grid-cols-4 gap-1.5">
                                  {plot.photos.map((ph, idx) => (
                                    <button
                                      key={ph.photo_id}
                                      type="button"
                                      onClick={(ev) => {
                                        ev.stopPropagation();
                                        openDockedPhoto(plot.photos, idx);
                                      }}
                                      className="rounded overflow-hidden border border-white/20 hover:border-[#d8a359] bg-black aspect-[3/4] cursor-pointer"
                                      title="คลิกเพื่อเปิดดูใบรายงานในแท็บใบรายงาน"
                                    >
                                      {ph.imageUrl ? (
                                        <img
                                          src={ph.imageUrl}
                                          alt={ph.photo_id}
                                          className="w-full h-full object-cover"
                                        />
                                      ) : (
                                        <span className="text-xs text-slate-400">📷</span>
                                      )}
                                    </button>
                                  ))}
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  /* Empty State with 1-Click Demo Loader */
                  <div className="space-y-3">
                    <div className="rounded-xl border border-dashed border-[#d8a359]/40 bg-[#0d261a] p-4 text-center space-y-2.5">
                      <div className="text-xs font-semibold text-[#e5b775]">
                        นำเข้าชุดข้อมูลภาคสนาม Elephant Guard V05
                      </div>
                      <p className="text-xs text-slate-300 leading-relaxed">
                        ลากไฟล์ <span className="font-mono text-white">EG-DATA-*.zip</span>,{' '}
                        <span className="font-mono text-white">data.json</span> หรือ{' '}
                        <span className="font-mono text-white">.geojson</span> มาวางบนหน้านี้เพื่อแสดงผังแปลงและใบรายงานภาพถ่าย
                      </p>
                      <button
                        type="button"
                        id="load-demo-dataset-btn"
                        onClick={handleLoadDemoDataset}
                        className="w-full py-2 px-3 rounded-lg bg-emerald-600/30 hover:bg-emerald-600/45 text-emerald-100 border border-emerald-400/40 text-xs font-semibold transition cursor-pointer"
                      >
                        ✨ ทดลองโหลดข้อมูลแปลงสาธิต (1 คลิก)
                      </button>
                    </div>

                    <div className="rounded-xl bg-white/[0.03] border border-white/10 p-3.5 space-y-2 text-xs">
                      <div className="font-semibold text-white">
                        โหมดสาธิตระบบเตือนภัยเสาเชือก (Live Demo)
                      </div>
                      <p className="text-slate-400 leading-relaxed">
                        จำลองเหตุการณ์เมื่อช้างป่าเดินผ่านแนวเสาเชือก Zone B เพื่อดูการทำงานของโหนดและแม่ข่าย EG-02 บนแผนที่ 3 มิติ
                      </p>
                      <button
                        type="button"
                        onClick={() => handleTriggerAlertDemo('node-03')}
                        className="w-full py-2 px-3 rounded-lg bg-rose-600/25 hover:bg-rose-600/40 text-rose-200 border border-rose-400/35 font-semibold cursor-pointer transition"
                      >
                        🚨 จำลองสัญญาณเตือนภัย Node 03
                      </button>
                    </div>
                  </div>
                )}
              </>
            )}

            {/* TAB 2: DOCKED PHOTO / A4 REPORT INSPECTOR */}
            {activeTab === 'photos' && (
              <>
                {activePhoto ? (
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-[#e5b775] truncate">
                        {activePhoto.plotName || 'ใบรายงานภาคสนาม'} ({activePhotoIndex + 1}/
                        {displayedPhotos.length})
                      </span>
                      {displayedPhotos.length > 1 && (
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() =>
                              openDockedPhoto(
                                displayedPhotos,
                                (activePhotoIndex - 1 + displayedPhotos.length) %
                                  displayedPhotos.length
                              )
                            }
                            className="px-2 py-0.5 rounded bg-white/10 hover:bg-white/20 cursor-pointer"
                          >
                            ‹
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              openDockedPhoto(
                                displayedPhotos,
                                (activePhotoIndex + 1) % displayedPhotos.length
                              )
                            }
                            className="px-2 py-0.5 rounded bg-white/10 hover:bg-white/20 cursor-pointer"
                          >
                            ›
                          </button>
                        </div>
                      )}
                    </div>

                    <div className="rounded-xl overflow-hidden bg-black border border-white/15">
                      {activePhoto.imageUrl ? (
                        <a
                          href={activePhoto.imageUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          title="คลิกเพื่อเปิดเอกสารขนาดเต็มในแท็บใหม่"
                        >
                          <img
                            src={activePhoto.imageUrl}
                            alt={activePhoto.photo_id}
                            className="w-full max-h-[42vh] object-contain bg-white"
                          />
                        </a>
                      ) : (
                        <div className="p-6 text-center text-xs text-slate-400">
                          ไม่มีไฟล์ภาพในชุดข้อมูล
                        </div>
                      )}
                    </div>

                    <div className="bg-white/[0.03] border border-white/10 rounded-xl p-2.5 text-xs text-slate-300 space-y-1">
                      <div>
                        <span className="text-slate-400">เวลาบันทึก: </span>
                        {activePhoto.local_time || formatThaiDate(activePhoto.captured_ms)}
                      </div>
                      <div>
                        <span className="text-slate-400">ผู้บันทึก: </span>
                        {activePhoto.officer || '-'}
                        {activePhoto.remote_id != null ? ` (#${activePhoto.remote_id})` : ''}
                      </div>
                      <div className="font-mono text-[11px]">
                        <span className="text-slate-400 font-sans">พิกัด: </span>
                        {activePhoto.lat.toFixed(6)}, {activePhoto.lon.toFixed(6)}
                        {activePhoto.accuracy_m != null
                          ? ` (±${activePhoto.accuracy_m.toFixed(1)} ม.)`
                          : ''}
                      </div>
                      <div>
                        <span className="text-slate-400">การตรวจสอบขอบเขต: </span>
                        {activePhoto.position === 'inside'
                          ? '✓ อยู่ภายในเขตแปลง'
                          : activePhoto.position === 'outside'
                          ? 'ภายนอกเขตแปลง'
                          : activePhoto.position || '-'}
                        {activePhoto.edge_distance_m != null
                          ? ` (ห่างขอบ ${activePhoto.edge_distance_m.toFixed(1)} ม.)`
                          : ''}
                      </div>
                    </div>

                    {activePhoto.imageUrl && (
                      <div className="flex gap-2">
                        <a
                          href={activePhoto.imageUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 text-center py-1.5 rounded-lg bg-white/10 hover:bg-white/15 text-xs text-white"
                        >
                          เปิดขนาดเต็ม
                        </a>
                        <a
                          href={activePhoto.imageUrl}
                          download={`${activePhoto.photo_id}.jpg`}
                          className="flex-1 text-center py-1.5 rounded-lg eg-btn-brass text-xs font-bold"
                        >
                          ⬇ บันทึกใบรายงาน
                        </a>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="text-center py-8 space-y-3 text-xs text-slate-400">
                    <p>ยังไม่มีใบรายงานภาพถ่ายที่นำเข้า</p>
                    <button
                      type="button"
                      onClick={handleLoadDemoDataset}
                      className="px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/15 text-white font-semibold cursor-pointer"
                    >
                      โหลดตัวอย่างใบรายงานสาธิต
                    </button>
                  </div>
                )}
              </>
            )}

            {/* TAB 3: PERIMETER SENSOR NODES & LIVE ALERT SIMULATION */}
            {activeTab === 'sensors' && (
              <div className="space-y-3 text-xs">
                {alertNode ? (
                  <div className="rounded-xl bg-rose-950/80 border border-rose-400/50 p-3 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-rose-200">
                        🚨 แจ้งเตือนจำลอง: {alertNode.code} ({alertNode.zone})
                      </span>
                      <button
                        type="button"
                        onClick={() => setAlertNodeId(null)}
                        className="px-2 py-0.5 rounded bg-white/15 hover:bg-white/25 text-white text-[11px] cursor-pointer"
                      >
                        รีเซ็ตปกติ
                      </button>
                    </div>
                    <div className="text-rose-100">{alertNode.name}</div>
                    <div className="rounded-lg bg-black/45 p-2 font-mono text-[11px] text-emerald-300 space-y-1">
                      <div>&gt; Alert! {alertNode.code} triggered with RSSI {alertNode.rssi}.</div>
                      <div>&gt; EG-02 Master Siren: ACTIVE</div>
                      <div>&gt; SMS Dispatched to Patrol Team Moo 18</div>
                    </div>
                  </div>
                ) : (
                  <div className="rounded-xl bg-emerald-950/40 border border-emerald-400/25 p-3 flex items-center justify-between gap-2">
                    <div>
                      <div className="font-semibold text-emerald-200">สถานะแนวเสาเชือก: ปกติ</div>
                      <div className="text-[11px] text-slate-400">
                        คลิกเลือกโหนดด้านล่างเพื่อจำลองเหตุช้างผ่านแนวเชือก
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleTriggerAlertDemo('node-03')}
                      className="px-2.5 py-1.5 rounded-lg bg-rose-600/30 hover:bg-rose-600/45 text-rose-200 border border-rose-400/40 font-semibold shrink-0 cursor-pointer"
                    >
                      ทดสอบเตือนภัย
                    </button>
                  </div>
                )}

                <div className="space-y-2">
                  {PERIMETER_SENSOR_NODES.map((node) => {
                    const isTriggered = node.id === alertNodeId;
                    return (
                      <div
                        key={node.id}
                        onClick={() => {
                          mapRef.current?.flyTo({
                            center: [node.lng, node.lat],
                            zoom: 15.2,
                            duration: 700,
                          });
                        }}
                        className={`rounded-xl border p-2.5 cursor-pointer transition ${
                          isTriggered
                            ? 'bg-rose-950/60 border-rose-400'
                            : node.isServer
                            ? 'bg-[#132f21] border-[#d8a359]/50'
                            : 'bg-white/[0.03] border-white/10 hover:bg-white/[0.06]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono font-bold text-white">
                            {node.code} • <span className="text-[#e5b775]">{node.zone}</span>
                          </span>
                          {!node.isServer && (
                            <button
                              type="button"
                              onClick={(ev) => {
                                ev.stopPropagation();
                                if (isTriggered) {
                                  setAlertNodeId(null);
                                } else {
                                  handleTriggerAlertDemo(node.id);
                                }
                              }}
                              className={`px-2 py-0.5 rounded text-[10px] font-semibold cursor-pointer ${
                                isTriggered
                                  ? 'bg-white/20 text-white'
                                  : 'bg-rose-500/20 hover:bg-rose-500/35 text-rose-200'
                              }`}
                            >
                              {isTriggered ? 'ยกเลิกเตือน' : 'จำลองทริกเกอร์'}
                            </button>
                          )}
                        </div>
                        <div className="text-slate-300 mt-0.5">{node.name}</div>
                        <div className="mt-1 flex items-center gap-3 font-mono text-[11px] text-slate-400">
                          <span>Batt: {node.batteryV}V</span>
                          {!node.isServer && <span>RSSI: {node.rssi} dBm</span>}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </aside>
      ) : (
        /* Slim Docked Rail when Collapsed */
        <div className="shrink-0 bg-[#071810] border-b lg:border-b-0 lg:border-r border-white/10 flex lg:flex-col items-center justify-between lg:justify-start gap-2 p-1.5">
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            title="ขยายแผงควบคุม"
            className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-[#e5b775] text-xs font-bold cursor-pointer"
          >
            ▶
          </button>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            title="นำเข้าข้อมูล EG-DATA (.zip)"
            className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-[#e5b775] text-sm cursor-pointer"
          >
            📂
          </button>
        </div>
      )}

      {/* RIGHT WORKSPACE: DOCKED TOP TELEMETRY BAR + UNOBSTRUCTED MAP CANVAS */}
      <div className="flex-1 min-w-0 min-h-0 h-full flex flex-col">
        {/* Slim Docked Top Bar (never floats over map!) */}
        <div className="shrink-0 px-3 py-1.5 bg-[#081b12] border-b border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2.5 min-w-0">
            <span
              className={`inline-block w-2 h-2 rounded-full shrink-0 ${
                alertNode ? 'bg-red-500' : 'bg-emerald-400'
              }`}
            />
            {alertNode ? (
              <span className="font-semibold text-rose-300 truncate">
                แจ้งเตือนจำลอง: {alertNode.code} ({alertNode.name}) • ส่งสัญญาณไป EG-02 แล้ว
              </span>
            ) : (
              <span className="text-slate-300 truncate">
                <strong className="text-white">ศูนย์ต้นแบบบ้านเขาไม้นวล</strong> • แม่ข่าย EG-02 &amp; โหนดเสาเชือก 5 จุด
              </span>
            )}
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={toggle3DMode}
              className="px-2.5 py-1 rounded bg-white/5 hover:bg-white/10 text-slate-200 border border-white/10 font-mono text-[11px] cursor-pointer"
            >
              {is3DView ? 'มุมมอง: 3D ภูมิประเทศ' : 'มุมมอง: 2D แผนที่'}
            </button>
            <button
              type="button"
              onClick={resetToHQ}
              className="px-2.5 py-1 rounded bg-white/5 hover:bg-white/10 text-slate-200 border border-white/10 text-[11px] cursor-pointer"
            >
              ศูนย์เขาไม้นวล
            </button>
            <span className="hidden sm:inline-block px-2 py-1 rounded bg-emerald-950/80 text-emerald-300 border border-emerald-500/25 text-[11px]">
              ประมวลผลในเครื่อง 100%
            </span>
          </div>
        </div>

        {/* Map Canvas */}
        <div className="relative flex-1 min-w-0 min-h-0">
          <div ref={mapContainer} className="w-full h-full" />

          {isDragging && (
            <div className="absolute inset-0 z-30 bg-emerald-950/85 border-4 border-dashed border-[#d8a359] flex flex-col items-center justify-center text-white pointer-events-none">
              <div className="text-3xl mb-1">📦</div>
              <div className="text-lg font-bold">วางไฟล์ EG-DATA (.zip / .geojson) เพื่อแสดงผล</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default OrbitMap;
