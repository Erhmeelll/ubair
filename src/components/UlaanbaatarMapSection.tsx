import { useEffect, useState } from 'react';
import {
  AdvancedMarker,
  APILoadingStatus,
  APIProvider,
  InfoWindow,
  Map as GoogleMap,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  useMap,
} from '@vis.gl/react-google-maps';
import { DistrictReading, Language } from '../types/airQuality';
import { getAqiMeta, ULAANBAATAR_CENTER } from '../data/airQualityData';
import { getCopy } from '../i18n/translations';

interface UlaanbaatarMapSectionProps {
  lang: Language;
  districts: DistrictReading[];
  activeDistrictId: string;
  onSelectDistrict: (id: string) => void;
}

interface DistrictMarkerProps {
  district: DistrictReading;
  lang: Language;
  isSelected: boolean;
  onSelect: () => void;
  onClose: () => void;
}

function DistrictMarker({
  district,
  lang,
  isSelected,
  onSelect,
  onClose,
}: DistrictMarkerProps) {
  const [markerRef, marker] = useAdvancedMarkerRef();
  const meta = getAqiMeta(district.aqi);
  const t = getCopy(lang);
  const name = lang === 'mn' ? district.nameMn : district.nameEn;

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={{ lat: district.lat, lng: district.lng }}
        onClick={onSelect}
        title={`${name} — AQI ${district.aqi}`}
        zIndex={isSelected ? 30 : 10}
      >
        <div
          className={`px-2.5 py-1 rounded-lg font-mono-tabular text-xs font-bold text-white shadow-md border-2 transition-transform cursor-pointer ${
            isSelected ? 'scale-110 border-white ring-2 ring-[#263238]/30' : 'border-white/90 hover:scale-105'
          }`}
          style={{ backgroundColor: meta.color }}
        >
          {district.aqi}
        </div>
      </AdvancedMarker>

      {isSelected && marker && (
        <InfoWindow anchor={marker} maxWidth={260} onCloseClick={onClose}>
          <div className="p-1 text-[#263238]">
            <div className="font-display font-bold text-sm mb-0.5">{name}</div>
            <div className="text-[11px] text-[#546E7A] mb-2">
              {lang === 'mn' ? district.zoneMn : district.zoneEn}
            </div>
            <div className="flex items-baseline justify-between gap-3 py-1.5 border-y border-[#263238]/10 mb-2">
              <div>
                <span className="text-[11px] text-[#546E7A] block">{t.map.aqiShort}</span>
                <span
                  className="font-mono-tabular text-lg font-bold"
                  style={{ color: meta.color }}
                >
                  {district.aqi}
                </span>
              </div>
              <div>
                <span className="text-[11px] text-[#546E7A] block">PM2.5</span>
                <span className="font-mono-tabular text-sm font-semibold">
                  {district.pm25} µg/m³
                </span>
              </div>
              <div>
                <span className="text-[11px] text-[#546E7A] block">PM10</span>
                <span className="font-mono-tabular text-sm font-semibold">
                  {district.pm10} µg/m³
                </span>
              </div>
            </div>
            <div className="text-[11px] font-semibold mb-1" style={{ color: meta.color }}>
              {lang === 'mn' ? meta.labelMn : meta.labelEn}
            </div>
            <div className="text-[11px] text-[#546E7A]">
              {t.map.sampleBadge}
            </div>
          </div>
        </InfoWindow>
      )}
    </>
  );
}

function MapCameraSync({ selectedDistrict }: { selectedDistrict: DistrictReading | null }) {
  const map = useMap();

  useEffect(() => {
    if (!map || !selectedDistrict) return;
    map.panTo({ lat: selectedDistrict.lat, lng: selectedDistrict.lng });
  }, [map, selectedDistrict]);

  return null;
}

function InteractiveVectorMapFallback({
  lang,
  districts,
  activeDistrictId,
  onSelectDistrict,
  notice,
}: {
  lang: Language;
  districts: DistrictReading[];
  activeDistrictId: string;
  onSelectDistrict: (id: string) => void;
  notice?: string;
}) {
  const t = getCopy(lang);
  // Project lat/lng cleanly onto a 0..100 SVG box for Ulaanbaatar basin
  const minLat = 47.88;
  const maxLat = 47.95;
  const minLng = 106.80;
  const maxLng = 106.99;

  return (
    <div className="relative w-full h-full bg-gradient-to-br from-[#E8F5E9] via-[#F5F9F5] to-[#E3F2FD] flex flex-col justify-between p-5">
      {notice && (
        <div className="text-xs text-[#546E7A] bg-white/90 border border-[#263238]/10 rounded-lg px-3 py-2 self-start z-10">
          {notice}
        </div>
      )}

      <svg
        viewBox="0 0 800 440"
        className="w-full h-full max-h-[380px] select-none"
        role="img"
        aria-label={t.map.sectionTitle}
      >
        {/* Subtle topographic basin contours & Tuul River curve */}
        <path
          d="M 40 310 Q 220 270 400 295 T 760 250"
          fill="none"
          stroke="#90CAF9"
          strokeWidth="12"
          strokeLinecap="round"
          opacity="0.55"
        />
        <ellipse
          cx="400"
          cy="220"
          rx="320"
          ry="145"
          fill="none"
          stroke="#81C784"
          strokeWidth="1.5"
          strokeDasharray="6 6"
          opacity="0.45"
        />

        {districts.map((d) => {
          const x = 90 + ((d.lng - minLng) / (maxLng - minLng)) * 620;
          const y = 370 - ((d.lat - minLat) / (maxLat - minLat)) * 300;
          const meta = getAqiMeta(d.aqi);
          const isSelected = d.id === activeDistrictId;
          const name = lang === 'mn' ? d.nameMn : d.nameEn;

          return (
            <g
              key={d.id}
              transform={`translate(${x}, ${y})`}
              onClick={() => onSelectDistrict(d.id)}
              className="cursor-pointer"
            >
              {isSelected && (
                <circle r="28" fill={meta.color} opacity="0.16" />
              )}
              <circle
                r={isSelected ? 20 : 16}
                fill={meta.color}
                stroke="#FFFFFF"
                strokeWidth="3"
              />
              <text
                textAnchor="middle"
                dy="4"
                fill="#FFFFFF"
                fontSize="11"
                fontWeight="700"
                fontFamily="IBM Plex Mono, monospace"
              >
                {d.aqi}
              </text>
              <text
                y={isSelected ? 34 : 30}
                textAnchor="middle"
                fill="#263238"
                fontSize="12"
                fontWeight={isSelected ? '700' : '600'}
                fontFamily="Noto Sans, sans-serif"
              >
                {name}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

function GoogleMapCanvas({
  lang,
  districts,
  activeDistrictId,
  onSelectDistrict,
  quotaExceeded,
}: {
  lang: Language;
  districts: DistrictReading[];
  activeDistrictId: string;
  onSelectDistrict: (id: string) => void;
  quotaExceeded: boolean;
}) {
  const status = useApiLoadingStatus();
  const [openInfoId, setOpenInfoId] = useState<string | null>(activeDistrictId);
  const t = getCopy(lang);

  useEffect(() => {
    setOpenInfoId(activeDistrictId);
  }, [activeDistrictId]);

  const selectedDistrict =
    districts.find((d) => d.id === activeDistrictId) ?? districts[0] ?? null;

  if (
    quotaExceeded ||
    status === APILoadingStatus.FAILED ||
    status === APILoadingStatus.AUTH_FAILURE
  ) {
    return (
      <InteractiveVectorMapFallback
        lang={lang}
        districts={districts}
        activeDistrictId={activeDistrictId}
        onSelectDistrict={onSelectDistrict}
        notice={t.map.fallbackNotice}
      />
    );
  }

  return (
    <div className="relative w-full h-full">
      {status === APILoadingStatus.LOADING && (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-[#E8F5E9]/70 text-sm font-medium text-[#263238]">
          {t.map.loadingMap}
        </div>
      )}
      <GoogleMap
        mapId="DEMO_MAP_ID"
        defaultCenter={ULAANBAATAR_CENTER}
        defaultZoom={11.8}
        gestureHandling="cooperative"
        internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
        style={{ width: '100%', height: '100%' }}
      >
        <MapCameraSync selectedDistrict={selectedDistrict} />
        {districts.map((district) => (
          <DistrictMarker
            key={district.id}
            district={district}
            lang={lang}
            isSelected={openInfoId === district.id}
            onSelect={() => {
              onSelectDistrict(district.id);
              setOpenInfoId(district.id);
            }}
            onClose={() => setOpenInfoId(null)}
          />
        ))}
      </GoogleMap>
    </div>
  );
}

export function UlaanbaatarMapSection({
  lang,
  districts,
  activeDistrictId,
  onSelectDistrict,
}: UlaanbaatarMapSectionProps) {
  const [quotaExceeded, setQuotaExceeded] = useState(false);
  const t = getCopy(lang);
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

  useEffect(() => {
    const handler = () => setQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handler);
    return () => window.removeEventListener('gmp-quota-exceeded', handler);
  }, []);

  const effectiveDistrictId =
    activeDistrictId === 'all' ? districts[1]?.id ?? districts[0].id : activeDistrictId;

  const activeDistrict =
    districts.find((d) => d.id === effectiveDistrictId) ?? districts[0];
  const activeMeta = getAqiMeta(activeDistrict.aqi);

  return (
    <section id="map" className="py-16 sm:py-20 bg-white border-y border-[#263238]/8">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
          <div className="max-w-2xl">
            <h2
              style={{ textWrap: 'balance' }}
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#263238] mb-2"
            >
              {t.map.sectionTitle}
            </h2>
            <p className="text-sm sm:text-base text-[#546E7A] leading-relaxed">
              {t.map.sectionSubtitle}
            </p>
          </div>

          <div className="text-xs text-[#546E7A] shrink-0">
            {t.map.sampleBadge}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Interactive Map Canvas */}
          <div className="lg:col-span-8 rounded-2xl overflow-hidden border border-[#263238]/12 shadow-sm h-[420px] lg:h-[520px]">
            {apiKey && !quotaExceeded ? (
              <APIProvider apiKey={apiKey} libraries={['marker']} region="MN">
                <GoogleMapCanvas
                  lang={lang}
                  districts={districts}
                  activeDistrictId={effectiveDistrictId}
                  onSelectDistrict={onSelectDistrict}
                  quotaExceeded={quotaExceeded}
                />
              </APIProvider>
            ) : (
              <InteractiveVectorMapFallback
                lang={lang}
                districts={districts}
                activeDistrictId={effectiveDistrictId}
                onSelectDistrict={onSelectDistrict}
                notice={quotaExceeded ? t.map.fallbackNotice : undefined}
              />
            )}
          </div>

          {/* Synchronized District Comparison Panel */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-4">
            <div className="eco-card rounded-2xl p-5 flex-1 flex flex-col justify-between bg-[#F5F9F5]">
              <div>
                <div className="flex items-center justify-between text-xs text-[#546E7A] mb-3">
                  <span className="font-semibold text-[#263238]">
                    {t.map.districtListTitle}
                  </span>
                  <span>{t.map.aqiShort} · PM2.5</span>
                </div>

                <div className="divide-y divide-[#263238]/8">
                  {districts.map((d) => {
                    const meta = getAqiMeta(d.aqi);
                    const isActive = d.id === effectiveDistrictId;
                    return (
                      <button
                        key={d.id}
                        type="button"
                        onClick={() => onSelectDistrict(d.id)}
                        className={`w-full py-3 px-3 -mx-1 rounded-xl flex items-center justify-between gap-3 text-left transition-colors cursor-pointer ${
                          isActive
                            ? 'bg-white shadow-xs ring-1 ring-[#2E7D32]/25'
                            : 'hover:bg-white/70'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="text-sm font-semibold text-[#263238] truncate">
                            {lang === 'mn' ? d.nameMn : d.nameEn}
                          </div>
                          <div className="text-xs text-[#546E7A] truncate">
                            {lang === 'mn' ? meta.labelMn : meta.labelEn}
                          </div>
                        </div>

                        <div className="flex items-baseline gap-3 shrink-0 font-mono-tabular">
                          <span className="text-xs text-[#546E7A]">
                            {d.pm25} µg/m³
                          </span>
                          <span
                            className="text-sm font-bold min-w-[2.2rem] text-right"
                            style={{ color: meta.color }}
                          >
                            {d.aqi}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Active District Brief */}
              <div className="mt-4 pt-4 border-t border-[#263238]/10">
                <div className="flex items-center justify-between text-xs text-[#546E7A] mb-1">
                  <span>{t.map.selectedLabel}</span>
                  <span className="font-mono-tabular">
                    PM10 {activeDistrict.pm10} µg/m³
                  </span>
                </div>
                <div className="text-sm font-bold text-[#263238] mb-1">
                  {lang === 'mn' ? activeDistrict.nameMn : activeDistrict.nameEn}
                </div>
                <p className="text-xs text-[#546E7A] leading-relaxed">
                  {lang === 'mn' ? activeMeta.adviceMn : activeMeta.adviceEn}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
