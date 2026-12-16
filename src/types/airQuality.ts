export type Language = 'mn' | 'en';

export type AqiTier = 'good' | 'moderate' | 'sensitive' | 'unhealthy' | 'hazardous';

export interface DistrictReading {
  id: string;
  nameMn: string;
  nameEn: string;
  zoneMn: string;
  zoneEn: string;
  lat: number;
  lng: number;
  aqi: number;
  pm25: number;
  pm10: number;
  temperature: number;
  humidity: number;
  windKmh: number;
}

export interface TrendSeriesPoint {
  labelMn: string;
  labelEn: string;
  aqi: number;
  pm25: number;
  pm10: number;
}

export interface DemoUser {
  name: string;
  email: string;
  districtId: string;
}
