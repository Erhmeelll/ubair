import { AqiTier, DistrictReading, TrendSeriesPoint } from '../types/airQuality';

export const ULAANBAATAR_CENTER = { lat: 47.9184, lng: 106.9177 };

// Sample demonstration readings for 6 Ulaanbaatar districts (clearly labeled as sample data in the UI)
export const DISTRICT_READINGS: DistrictReading[] = [
  {
    id: 'khan-uul',
    nameMn: 'Хан-Уул',
    nameEn: 'Khan-Uul',
    zoneMn: 'Богд хан уул орчим · Өмнөд бүс',
    zoneEn: 'Near Bogd Khan Mt. · South Zone',
    lat: 47.8936,
    lng: 106.8992,
    aqi: 44,
    pm25: 10.6,
    pm10: 21.4,
    temperature: -8,
    humidity: 54,
    windKmh: 12,
  },
  {
    id: 'sukhbaatar',
    nameMn: 'Сүхбаатар',
    nameEn: 'Sukhbaatar',
    zoneMn: 'Төв талбай орчим · Төв бүс',
    zoneEn: 'City Center · Central Zone',
    lat: 47.9212,
    lng: 106.9186,
    aqi: 68,
    pm25: 20.1,
    pm10: 36.8,
    temperature: -9,
    humidity: 58,
    windKmh: 9,
  },
  {
    id: 'bayangol',
    nameMn: 'Баянгол',
    nameEn: 'Bayangol',
    zoneMn: 'Төмөр зам · Баруун төв бүс',
    zoneEn: 'Railway Area · West-Central Zone',
    lat: 47.9167,
    lng: 106.8722,
    aqi: 86,
    pm25: 28.4,
    pm10: 49.2,
    temperature: -10,
    humidity: 60,
    windKmh: 7,
  },
  {
    id: 'chingeltei',
    nameMn: 'Чингэлтэй',
    nameEn: 'Chingeltei',
    zoneMn: 'Хайлааст орчим · Хойд бүс',
    zoneEn: 'Khailaast Slope · North Zone',
    lat: 47.9395,
    lng: 106.9053,
    aqi: 118,
    pm25: 42.6,
    pm10: 71.0,
    temperature: -11,
    humidity: 63,
    windKmh: 5,
  },
  {
    id: 'bayanzurkh',
    nameMn: 'Баянзүрх',
    nameEn: 'Bayanzurkh',
    zoneMn: 'Шар хад орчим · Зүүн бүс',
    zoneEn: 'Shar Khad · East Zone',
    lat: 47.9175,
    lng: 106.9689,
    aqi: 104,
    pm25: 36.8,
    pm10: 62.5,
    temperature: -10,
    humidity: 61,
    windKmh: 6,
  },
  {
    id: 'songinokhairkhan',
    nameMn: 'Сонгинохайрхан',
    nameEn: 'Songinokhairkhan',
    zoneMn: 'Толгойт орчим · Баруун бүс',
    zoneEn: 'Tolgoit · West Zone',
    lat: 47.9261,
    lng: 106.8225,
    aqi: 134,
    pm25: 49.2,
    pm10: 81.4,
    temperature: -12,
    humidity: 65,
    windKmh: 4,
  },
];

export const TREND_24H: TrendSeriesPoint[] = [
  { labelMn: '00:00', labelEn: '00:00', aqi: 108, pm25: 38.4, pm10: 64.0 },
  { labelMn: '04:00', labelEn: '04:00', aqi: 96, pm25: 33.2, pm10: 56.5 },
  { labelMn: '08:00', labelEn: '08:00', aqi: 118, pm25: 42.1, pm10: 70.2 },
  { labelMn: '12:00', labelEn: '12:00', aqi: 74, pm25: 23.0, pm10: 41.8 },
  { labelMn: '16:00', labelEn: '16:00', aqi: 66, pm25: 19.4, pm10: 35.1 },
  { labelMn: '20:00', labelEn: '20:00', aqi: 102, pm25: 36.0, pm10: 60.4 },
  { labelMn: 'Одоо', labelEn: 'Now', aqi: 92, pm25: 31.3, pm10: 53.7 },
];

export const TREND_7D: TrendSeriesPoint[] = [
  { labelMn: 'Дав', labelEn: 'Mon', aqi: 104, pm25: 36.5, pm10: 61.2 },
  { labelMn: 'Мяг', labelEn: 'Tue', aqi: 92, pm25: 31.0, pm10: 52.8 },
  { labelMn: 'Лха', labelEn: 'Wed', aqi: 78, pm25: 24.8, pm10: 44.0 },
  { labelMn: 'Пүр', labelEn: 'Thu', aqi: 112, pm25: 39.8, pm10: 66.5 },
  { labelMn: 'Баа', labelEn: 'Fri', aqi: 98, pm25: 34.1, pm10: 57.4 },
  { labelMn: 'Бям', labelEn: 'Sat', aqi: 64, pm25: 18.6, pm10: 33.9 },
  { labelMn: 'Ням', labelEn: 'Sun', aqi: 58, pm25: 15.9, pm10: 29.5 },
];

export interface AqiMeta {
  tier: AqiTier;
  color: string;
  softBg: string;
  borderColor: string;
  labelMn: string;
  labelEn: string;
  adviceMn: string;
  adviceEn: string;
}

export function getAqiMeta(aqi: number): AqiMeta {
  if (aqi <= 50) {
    return {
      tier: 'good',
      color: '#2E7D32',
      softBg: '#E8F5E9',
      borderColor: 'rgba(46, 125, 50, 0.25)',
      labelMn: 'Сайн',
      labelEn: 'Good',
      adviceMn: 'Агаарын чанар цэвэр, гадаа алхах болон спортоор хичээллэхэд тохиромжтой.',
      adviceEn: 'Air quality is clean and ideal for outdoor walks and exercise.',
    };
  }
  if (aqi <= 100) {
    return {
      tier: 'moderate',
      color: '#C67F00',
      softBg: '#FFF8E1',
      borderColor: 'rgba(198, 127, 0, 0.28)',
      labelMn: 'Дунд зэрэг',
      labelEn: 'Moderate',
      adviceMn: 'Ихэнх хүмүүст хэвийн. Хэт мэдрэг хүмүүс удаан хугацаагаар гадаа ачаалал авахаас сэргийлнэ үү.',
      adviceEn: 'Acceptable for most people; unusually sensitive groups should pace prolonged outdoor exertion.',
    };
  }
  if (aqi <= 150) {
    return {
      tier: 'sensitive',
      color: '#D85A00',
      softBg: '#FFF3E0',
      borderColor: 'rgba(216, 90, 0, 0.28)',
      labelMn: 'Мэдрэмтгий бүлэгт сөрөг',
      labelEn: 'Unhealthy for Sensitive Groups',
      adviceMn: 'Хүүхэд, ахмад настан, амьсгалын замын эмзэг бүлгийн иргэд гадаа гарахдаа амны хаалт зүүхийг зөвлөж байна.',
      adviceEn: 'Children, older adults, and people with respiratory conditions should wear a mask outdoors.',
    };
  }
  if (aqi <= 200) {
    return {
      tier: 'unhealthy',
      color: '#C62828',
      softBg: '#FFEBEE',
      borderColor: 'rgba(198, 40, 40, 0.28)',
      labelMn: 'Муу',
      labelEn: 'Unhealthy',
      adviceMn: 'Гадаах идэвхтэй хөдөлгөөнийг багасгаж, дотор агаар цэвэршүүлэгч ашиглана уу.',
      adviceEn: 'Reduce vigorous outdoor activity and keep indoor air filtration active.',
    };
  }
  return {
    tier: 'hazardous',
    color: '#6A1B9A',
    softBg: '#F3E5F5',
    borderColor: 'rgba(106, 27, 154, 0.28)',
    labelMn: 'Маш муу / Аюултай',
    labelEn: 'Hazardous',
    adviceMn: 'Онц шаардлагагүй бол гадаа гарахгүй байх, N95 стандартын амны хаалт заавал хэрэглэнэ үү.',
    adviceEn: 'Avoid outdoor exposure when possible and wear a certified N95 respirator if going outside.',
  };
}

export function getCitySummary(readings: DistrictReading[]) {
  const count = readings.length || 1;
  const sum = readings.reduce(
    (acc, r) => ({
      aqi: acc.aqi + r.aqi,
      pm25: acc.pm25 + r.pm25,
      pm10: acc.pm10 + r.pm10,
      temperature: acc.temperature + r.temperature,
      humidity: acc.humidity + r.humidity,
    }),
    { aqi: 0, pm25: 0, pm10: 0, temperature: 0, humidity: 0 }
  );

  return {
    aqi: Math.round(sum.aqi / count),
    pm25: Number((sum.pm25 / count).toFixed(1)),
    pm10: Number((sum.pm10 / count).toFixed(1)),
    temperature: Math.round(sum.temperature / count),
    humidity: Math.round(sum.humidity / count),
  };
}
