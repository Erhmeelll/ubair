import { Language } from '../types/airQuality';

export const TRANSLATIONS = {
  mn: {
    brand: 'UB AIR',
    nav: {
      airQuality: 'Агаарын чанар',
      map: 'Газрын зураг',
      statistics: 'Статистик',
      health: 'Зөвлөмж',
      eco: 'Эко Монгол',
      about: 'Бидний тухай',
      login: 'Нэвтрэх',
      logout: 'Гарах',
    },
    hero: {
      eyebrow: 'Улаанбаатар · Байгаль орчны хяналтын платформ',
      title: 'Цэвэр агаар – Эрүүл Монгол',
      subtitle:
        'Агаарын чанараа хянаж, хүрээлэн буй орчноо хамгаалж, эрүүл ирээдүйг хамтдаа бүтээе.',
      ctaPrimary: 'Агаарын чанар харах',
      ctaSecondary: 'Газрын зураг үзэх',
      stripCityAvg: 'Хотын дундаж AQI',
      stripCleanest: 'Хамгийн цэвэр бүс',
      stripDistricts: 'Хяналтын дүүрэг',
      stripSampleTag: 'Жишээ өгөгдөл',
    },
    live: {
      sectionTitle: 'Агаарын чанарын үзүүлэлт',
      sectionSubtitle:
        'Улаанбаатар хотын дүүргүүдийн агаарын чанар болон цаг уурын үндсэн үзүүлэлтүүд.',
      sampleNotice: 'Туршилтын жишээ өгөгдөл (бодит цагийн мэдрэгчийн бус)',
      allDistricts: 'Нийт дундаж',
      aqiLabel: 'Агаарын чанарын индекс (AQI)',
      pm25Label: 'Нарийн ширхэгт тоосонцор (PM2.5)',
      pm10Label: 'Том ширхэгт тоосонцор (PM10)',
      tempLabel: 'Агаарын температур',
      humidityLabel: 'Агаарын чийгшил',
      windLabel: 'Салхины хурд',
      scaleTitle: 'AQI шатлал',
      healthGuidance: 'Эрүүл мэндийн зөвлөмж',
      updatedAt: 'Шинэчилсэн: 10:00 (УБ)',
    },
    map: {
      sectionTitle: 'Улаанбаатарын агаарын чанарын газрын зураг',
      sectionSubtitle:
        'Дүүрэг тус бүрийн байршил дээр дарж PM2.5, PM10 болон эрүүл мэндийн зөвлөмжийг харьцуулан харна уу.',
      districtListTitle: 'Дүүргүүдийн харьцуулалт',
      selectedLabel: 'Сонгогдсон цэг',
      viewOnMap: 'Газрын зурагт харах',
      sampleBadge: 'Жишээ өгөгдөл',
      loadingMap: 'Google Maps ачаалж байна...',
      fallbackNotice:
        'Google Maps түр ачаалагдаагүй тул дүүргийн харьцуулах горимоор харуулж байна.',
      aqiShort: 'AQI',
      windUnit: 'км/ц',
    },
    stats: {
      sectionTitle: 'Статистик ба чиг хандлага',
      sectionSubtitle:
        'Өдөр тутмын болон долоо хоногийн тоосонцрын өөрчлөлт, дүүрэг хоорондын харьцуулалт.',
      range24h: '24 цаг',
      range7d: '7 хоног',
      trendChartTitle: 'PM2.5 ба PM10 чиг хандлага (µg/m³)',
      districtChartTitle: 'Дүүргүүдийн AQI харьцуулалт',
      sampleDatasetNote: 'Жишээ статистик өгөгдөл',
    },
    health: {
      sectionTitle: 'Эрүүл мэндийн зөвлөмж',
      sectionSubtitle:
        'Сонгосон дүүргийн AQI түвшинд нийцүүлсэн өдөр тутмын эрүүл мэндийг хамгаалах зөвлөмжүүд.',
      scaleTableTitle: 'Агаарын чанарын индексийн (AQI) эрүүл мэндийн шатлал',
      scaleTableNote: 'Үндэсний болон ДЭМБ-ын жишигт суурилав',
      cards: {
        generalTitle: 'Нийт иргэдэд',
        generalNormal:
          'Агаарын чанар хэвийн үед гадаа алхах, гүйх болон өдөр тутмын гадаах ажлаа саадгүй гүйцэтгэх боломжтой.',
        generalElevated:
          'Гадаах хүнд дасгал хөдөлгөөний хугацааг богиносгож, гол замын ачаалал ихтэй хэсгээр удаан алхахаас зайлсхийгээрэй.',
        sensitiveTitle: 'Хүүхэд ба ахмад настан',
        sensitiveNormal:
          'Эмзэг бүлгийн иргэд урт хугацаагаар ачаалал авахдаа биеийн байдлаа ажиглаж, ус сайн уухыг зөвлөнө.',
        sensitiveElevated:
          'Хүүхэд, ахмад настан, зүрх ба амьсгалын замын архаг өвчтэй хүмүүс гадаа гарахдаа N95/KN95 амны хаалт зүүнэ үү.',
        indoorTitle: 'Дотоод орчны агаар',
        indoorNormal:
          'Өдрийн цэвэрхэн цагаар цонхоо 10–15 минут нээж байгалийн агаар сэлгэлт хийхэд тохиромжтой.',
        indoorElevated:
          'Цонх, салхивчийг нягт хааж, HEPA шүүлтүүртэй агаар цэвэршүүлэгч ашиглан доторх PM2.5-ийг бууруулна уу.',
        timingTitle: 'Улаанбаатарын оргил цаг',
        timingBody:
          'Хөндийн уур амьсгалын онцлогоос шалтгаалан 07:00–10:00 болон 19:00–23:00 цагт тоосонцор ихэсдэг тул 12:00–16:00 цагт агаарт гарах нь илүү тохиромжтой.',
      },
    },
    sources: {
      sectionTitle: 'Мэдээллийн эх үүсвэр ба стандарт',
      sectionSubtitle:
        'Агаарын чанарын ангилал, тоосонцрын босго хэмжээ болон зураглалд ашигласан албан ёсны эх сурвалжууд.',
      transparencyNote: 'Жишээ өгөгдөл нь эдгээр стандартын дагуу загварчлагдсан',
      items: [
        {
          category: 'Үндэсний сүлжээ',
          name: 'Agaar.mn — Агаарын чанарын мэдээллийн сан',
          description:
            'Цаг уур, орчны шинжилгээний газар (ЦУОШГ)-ын Улаанбаатар хотын хэмжилтийн цэгүүд болон үндэсний AQI индекс.',
          url: 'https://agaar.mn',
        },
        {
          category: 'Эрүүл мэндийн босго',
          name: 'ДЭМБ — Дэлхийн агаарын чанарын удирдамж (WHO AQG)',
          description:
            'PM2.5 (24 цагийн дундаж 15 µg/m³) болон PM10 (24 цагийн дундаж 45 µg/m³)-ийн эрүүл мэндэд аюулгүй жишиг хэмжээ.',
          url: 'https://www.who.int/publications/i/item/9789240034228',
        },
        {
          category: 'Индексийн аргачлал',
          name: 'US EPA AirNow — AQI тооцооллын стандарт',
          description:
            '0–500 хоорондох Агаарын чанарын индексийн өнгөний ангилал болон эмзэг бүлгийн сэрэмжлүүлгийн аргачлал.',
          url: 'https://www.airnow.gov/aqi/aqi-basics/',
        },
        {
          category: 'Газрын зургийн давхарга',
          name: 'Google Maps Platform',
          description:
            'Улаанбаатар хотын дүүргүүдийн байршил, хэмжилтийн цэгийн интерактив газрын зураглал.',
          url: 'https://developers.google.com/maps',
        },
      ],
    },
    eco: {
      sectionTitle: 'Байгалиа хамгаалъя – Ирээдүйгээ бүтээе',
      sectionSubtitle:
        'Өдөр тутмын зөв дадал, ногоон шийдэл бүр маргаашийн цэвэр агаарт бодит хувь нэмэр оруулна.',
      cards: [
        {
          kicker: 'Эрүүл мэндийн хамгаалалт',
          title: 'Тоосонцрын оргил цагийг зөв тооцоолох',
          body: 'Өглөө болон оройн оргил ачааллын үед AQI индексийг шалгаж, эмзэг бүлгийн хүмүүсийг хамгаалах нь уушгины эрүүл мэндийг хадгална.',
          alt: 'Туул голын хөндий ба Монголын цэвэр байгаль',
        },
        {
          kicker: 'Ногоон хот ба хөдөлгөөн',
          title: 'Эко тээвэр ба эрчим хүчний хэмнэлт',
          body: 'Нийтийн тээвэр, явган болон дугуйн замыг дэмжих, дулаалга ба цэвэр халаалтын шийдэлд шилжих нь хотын утааг бууруулах үндэс юм.',
          alt: 'Ногоон байгууламжтай орчин үеийн эко хот',
        },
        {
          kicker: 'Ойжуулалт ба ирээдүй',
          title: 'Ойн зурвас ба ногоон бүсийг өргөжүүлэх',
          body: 'Нэг нас гүйцсэн нарс, шинэс мод жилд хэдэн арван килограмм нарийн тоосонцрыг шүүж, хотын бичил уур амьсгалыг сэргээдэг.',
          alt: 'Монголын нарсан ойн цэлмэг тэнгэр',
        },
      ],
    },
    future: {
      title: 'Эрүүл орчин – Эрүүл ирээдүй',
      description: 'Өнөөдрийн бидний сонголт маргаашийн Монголын агаарыг тодорхойлно.',
      ctaAlerts: 'Мэдэгдэл захиалах',
      ctaExplore: 'Дүүргийн мэдээлэл харах',
    },
    auth: {
      loginTab: 'Нэвтрэх',
      registerTab: 'Бүртгүүлэх',
      titleLogin: 'UB Air системд нэвтрэх',
      titleRegister: 'Агаарын чанарын мэдэгдэлд бүртгүүлэх',
      nameLabel: 'Таны нэр',
      emailLabel: 'Имэйл хаяг',
      passwordLabel: 'Нууц үг',
      districtLabel: 'Хянах үндсэн дүүрэг',
      submitLogin: 'Нэвтрэх',
      submitRegister: 'Бүртгэл үүсгэх',
      close: 'Хаах',
      demoHint: 'Хөтөч дээр хадгалагддаг туршилтын хэрэглэгчийн бүртгэл.',
      welcomePrefix: 'Сайн байна уу,',
      savedNotice: 'Таны сонгосон дүүрэг болон мэдэгдлийн тохиргоо хадгалагдлаа.',
    },
    footer: {
      tagline: 'Цэвэр агаар – Эрүүл Монгол. Ил тод орчны мэдээлэл ба ногоон ирээдүйн төлөө.',
      platformTitle: 'Платформ',
      resourcesTitle: 'Мэдээллийн стандарт',
      aqiInfo: 'ДЭМБ ба үндэсний AQI шатлалд суурилсан загвар.',
      mapsAttribution: 'Газрын зургийн давхарга: Google Maps Platform',
      rights: 'UB Air – Eco Mongolia',
    },
  },
  en: {
    brand: 'UB AIR',
    nav: {
      airQuality: 'Air Quality',
      map: 'Map',
      statistics: 'Statistics',
      health: 'Health',
      eco: 'Eco Mongolia',
      about: 'About',
      login: 'Sign In',
      logout: 'Sign Out',
    },
    hero: {
      eyebrow: 'Ulaanbaatar · Environmental Monitoring Platform',
      title: 'Clean Air – Healthy Mongolia',
      subtitle:
        'Monitor your air quality, protect our natural environment, and build a healthier future together.',
      ctaPrimary: 'View Air Quality',
      ctaSecondary: 'Explore Map',
      stripCityAvg: 'City Average AQI',
      stripCleanest: 'Cleanest District',
      stripDistricts: 'Monitored Districts',
      stripSampleTag: 'Sample Data',
    },
    live: {
      sectionTitle: 'Air Quality Metrics',
      sectionSubtitle:
        'Key air pollution and meteorological indicators across Ulaanbaatar districts.',
      sampleNotice: 'Demonstration sample data (not live sensor telemetry)',
      allDistricts: 'City Average',
      aqiLabel: 'Air Quality Index (AQI)',
      pm25Label: 'Fine Particulate Matter (PM2.5)',
      pm10Label: 'Coarse Particulate Matter (PM10)',
      tempLabel: 'Air Temperature',
      humidityLabel: 'Relative Humidity',
      windLabel: 'Wind Speed',
      scaleTitle: 'AQI Scale',
      healthGuidance: 'Health Guidance',
      updatedAt: 'Updated: 10:00 (ULAT)',
    },
    map: {
      sectionTitle: 'Ulaanbaatar Air Quality Map',
      sectionSubtitle:
        'Select any district marker on the map to inspect PM2.5, PM10, and tailored health guidance.',
      districtListTitle: 'District Comparison',
      selectedLabel: 'Selected Station',
      viewOnMap: 'Focus on Map',
      sampleBadge: 'Sample Data',
      loadingMap: 'Loading Google Maps...',
      fallbackNotice:
        'Map tiles unavailable right now; showing interactive district comparison mode.',
      aqiShort: 'AQI',
      windUnit: 'km/h',
    },
    stats: {
      sectionTitle: 'Statistics & Trends',
      sectionSubtitle:
        'Daily and weekly particulate trends paired with cross-district air quality comparisons.',
      range24h: '24 Hours',
      range7d: '7 Days',
      trendChartTitle: 'PM2.5 & PM10 Concentration Trends (µg/m³)',
      districtChartTitle: 'District AQI Comparison',
      sampleDatasetNote: 'Sample statistical dataset',
    },
    health: {
      sectionTitle: 'Health Recommendations',
      sectionSubtitle:
        'Actionable daily health guidance tailored to the selected district’s current AQI level.',
      scaleTableTitle: 'Air Quality Index (AQI) Health Reference Scale',
      scaleTableNote: 'Aligned with WHO & national AQI guidelines',
      cards: {
        generalTitle: 'General Public',
        generalNormal:
          'Air quality is comfortable for outdoor walking, running, and regular daily commuting.',
        generalElevated:
          'Shorten strenuous outdoor workouts and avoid prolonged time near congested roadside corridors.',
        sensitiveTitle: 'Children & Older Adults',
        sensitiveNormal:
          'Sensitive groups can enjoy normal outdoor activity while staying hydrated and pacing heavy exertion.',
        sensitiveElevated:
          'Children, older adults, and people with heart or lung conditions should wear a well-fitted N95/KN95 mask outdoors.',
        indoorTitle: 'Indoor Air Care',
        indoorNormal:
          'Open windows for 10–15 minutes during midday clear hours to refresh indoor airflow naturally.',
        indoorElevated:
          'Keep windows sealed during peak haze and run an indoor HEPA air purifier to lower fine PM2.5 indoors.',
        timingTitle: 'Ulaanbaatar Peak Hours',
        timingBody:
          'Because winter valley inversions trap smoke between 07:00–10:00 and 19:00–23:00, midday hours (12:00–16:00) usually offer cleaner outdoor air.',
      },
    },
    sources: {
      sectionTitle: 'Data Sources & Standards',
      sectionSubtitle:
        'Authoritative environmental, health, and mapping references used for air quality thresholds and guidance.',
      transparencyNote: 'Sample figures are modeled against these standards',
      items: [
        {
          category: 'National Network',
          name: 'Agaar.mn — Mongolia Air Quality Portal',
          description:
            'National Agency for Meteorology and Environmental Monitoring (NAMEM) monitoring stations and Mongolia AQI framework.',
          url: 'https://agaar.mn',
        },
        {
          category: 'Health Thresholds',
          name: 'WHO — Global Air Quality Guidelines',
          description:
            'Recommended 24-hour guideline limits for PM2.5 (15 µg/m³) and PM10 (45 µg/m³) to protect public health.',
          url: 'https://www.who.int/publications/i/item/9789240034228',
        },
        {
          category: 'Index Methodology',
          name: 'US EPA AirNow — AQI Basics',
          description:
            'Standardized 0–500 Air Quality Index color scale and sensitive-group health advisory definitions.',
          url: 'https://www.airnow.gov/aqi/aqi-basics/',
        },
        {
          category: 'Mapping Platform',
          name: 'Google Maps Platform',
          description:
            'Interactive geospatial rendering of Ulaanbaatar district monitoring points.',
          url: 'https://developers.google.com/maps',
        },
      ],
    },
    eco: {
      sectionTitle: 'Protect Nature – Build Our Future',
      sectionSubtitle:
        'Daily awareness and sustainable urban choices create measurable improvements in the air we share.',
      cards: [
        {
          kicker: 'Health Protection',
          title: 'Plan Around Peak Particulate Hours',
          body: 'Checking AQI during morning and evening inversion hours helps protect children, seniors, and sensitive groups from fine dust exposure.',
          alt: 'Clean Mongolian river valley and green hills',
        },
        {
          kicker: 'Green Urban Mobility',
          title: 'Clean Transport & Home Efficiency',
          body: 'Expanding pedestrian greenways, clean public transit, and insulated clean-heating homes directly lowers winter urban emissions.',
          alt: 'Eco-friendly green urban park and cycling path',
        },
        {
          kicker: 'Forest Stewardship',
          title: 'Growing Urban Forest Belts',
          body: 'Native pine and larch windbreaks capture airborne particulates while cooling and restoring Ulaanbaatar’s surrounding mountain basin.',
          alt: 'Sunlit Mongolian pine and larch forest canopy',
        },
      ],
    },
    future: {
      title: 'Healthy Environment – Healthy Future',
      description: 'The choices we make today define the air Mongolia breathes tomorrow.',
      ctaAlerts: 'Subscribe to Alerts',
      ctaExplore: 'Compare Districts',
    },
    auth: {
      loginTab: 'Sign In',
      registerTab: 'Register',
      titleLogin: 'Sign in to UB Air',
      titleRegister: 'Register for Air Quality Alerts',
      nameLabel: 'Full Name',
      emailLabel: 'Email Address',
      passwordLabel: 'Password',
      districtLabel: 'Primary District to Monitor',
      submitLogin: 'Sign In',
      submitRegister: 'Create Account',
      close: 'Close',
      demoHint: 'Local browser session for testing district alert preferences.',
      welcomePrefix: 'Welcome,',
      savedNotice: 'Your monitored district and alert preferences have been saved.',
    },
    footer: {
      tagline: 'Clean Air – Healthy Mongolia. Transparent environmental data for a greener future.',
      platformTitle: 'Platform',
      resourcesTitle: 'Data & Attribution',
      aqiInfo: 'Modeled on WHO & national AQI threshold guidelines.',
      mapsAttribution: 'Map Layer: Google Maps Platform',
      rights: 'UB Air – Eco Mongolia',
    },
  },
} as const;

export function getCopy(lang: Language) {
  return TRANSLATIONS[lang];
}
