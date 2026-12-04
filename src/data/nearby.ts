import type { Locale } from "./site";

type Translation = [string, string, string, string];
interface Attraction {
  slug: string;
  name: string;
  address: string;
  image: string;
  imageSource?: string;
  map: string;
  source: string;
  summary: Translation;
  about: Translation;
  visit: Translation;
  hours?: Translation;
}

export const nearbyLocales = ["es", "en", "it", "zh"] as const;
export const nearbyPath = (locale: Locale, slug?: string) =>
  `${locale === "es" ? "" : "/" + locale}/nearby/${slug ? slug + "/" : ""}`;
export const nearbyAlternates = (origin: string, slug?: string) => [
  ...nearbyLocales.map((locale) => ({ href: origin + nearbyPath(locale, slug), hreflang: locale === "zh" ? "zh-CN" : locale })),
  { href: origin + nearbyPath("es", slug), hreflang: "x-default" },
];

export const nearby: Attraction[] = [
  {
    "slug": "reserva-florofaunistica",
    "name": "Reserva Florofaunística",
    "address": "Rincón del Este · Camino al Filo",
    "image": "/images/nearby/reserva-florofaunistica.webp",
    "imageSource": "https://villademerlo.gob.ar/assets/img/rincon.jpg",
    "map": "https://maps.app.goo.gl/Jm3AsH4EF2XqJ4Dt5",
    "source": "https://villademerlo.tur.ar/circuitos/",
    "summary": [
      "Una reserva municipal entre el arroyo, la ladera y el hábitat del águila mora.",
      "A municipal reserve beside a mountain stream, with slopes and habitat for the black-chested buzzard-eagle.",
      "Una riserva comunale tra torrente, pendio e habitat dell’aquila mora.",
      "东林孔的市立保护区，沿山溪和坡地观察黑胸鵟雕的栖息环境。"
    ],
    "about": [
      "La Municipalidad de Villa de Merlo administra el área protegida. Desde el ingreso se puede conocer el sector del arroyo; el Salto del Tabaquillo requiere contratar un guía habilitado.",
      "Villa de Merlo municipality manages the protected area. Start with the stream near the entrance. Hire a licensed guide for Salto del Tabaquillo.",
      "Il Comune di Villa de Merlo gestisce l’area protetta. Dall’ingresso si raggiunge il torrente. Per il Salto del Tabaquillo serve una guida abilitata.",
      "保护区由梅洛市政府管理。入园后可先游览溪边，前往塔瓦基约瀑布须聘请持证向导。"
    ],
    "visit": [
      "Subí por Camino al Filo desde Rincón del Este. Para una visita corta, recorré el arroyo y mirá la ladera desde el sendero. Fotografialo desde un punto firme, sin pisar roca mojada.",
      "Drive up Camino al Filo from Rincón del Este. On a short visit, walk by the stream and look back at the slope from the trail. Photograph the water from stable ground.",
      "Sali lungo il Camino al Filo da Rincón del Este. Per una visita breve, costeggia il torrente e osserva il pendio dal sentiero. Fotografa l’acqua da un appoggio stabile.",
      "从东林孔沿 Camino al Filo 上山。短游可沿溪行走，从步道回看坡地。拍溪流时选稳固落脚处，避开湿滑岩石。"
    ]
  },
  {
    "slug": "el-viejo-molino",
    "name": "Reserva Natural El Viejo Molino",
    "address": "Piedra Blanca Arriba · Villa de Merlo",
    "image": "/images/nearby/el-viejo-molino.webp",
    "imageSource": "https://villademerlo.gob.ar/assets/img/viejo-molino.webp",
    "map": "https://maps.app.goo.gl/dkA773ommVLs8zuX9",
    "source": "https://villademerlo.tur.ar/circuitos/",
    "summary": [
      "Sombra, arroyo y restos del antiguo molino harinero de Merlo.",
      "A shaded stream and the foundations of Merlo’s old flour mill.",
      "Ombra, torrente e resti dell’antico mulino di Merlo.",
      "树荫、山溪和梅洛旧面粉磨坊遗址。"
    ],
    "about": [
      "Es una reserva municipal. Entre la vegetación de ribera quedan los cimientos del antiguo molino harinero, una huella del aprovechamiento del agua en Piedra Blanca.",
      "The municipality manages this riverside reserve. The old flour mill foundations show how Piedra Blanca once put the stream to work.",
      "Il Comune gestisce questa riserva fluviale. Le fondamenta del mulino ricordano come Piedra Blanca utilizzava l’acqua del torrente.",
      "这座市立保护区保留着旧面粉磨坊的地基，记录了白石区利用溪水带动磨坊的历史。"
    ],
    "visit": [
      "Buscá el acceso en Piedra Blanca Arriba junto a la Casa del Bicentenario. Seguí la orilla por terreno bajo y prestá atención a las ruinas. Para la foto, encuadrá el arroyo entre los troncos desde el sendero.",
      "Use the Piedra Blanca Arriba entrance by Casa del Bicentenario. Follow the low path along the bank and look for the ruins. Frame the stream between tree trunks from the path.",
      "Entra da Piedra Blanca Arriba, accanto alla Casa del Bicentenario. Segui la riva sul terreno basso e cerca le rovine. Dal sentiero inquadra il torrente tra i tronchi.",
      "从白石上区 Casa del Bicentenario 旁的入口进入。沿低处的溪岸小径寻找磨坊遗迹，拍照时可用两侧树干框住水面。"
    ]
  },
  {
    "slug": "mogote-bayo",
    "name": "Reserva Provincial Mogote Bayo",
    "address": "Avenida de los Césares · Rincón del Este",
    "image": "/images/nearby/mogote-bayo.webp",
    "imageSource": "https://villademerlo.gob.ar/assets/img/mogote-bayo.jpg",
    "map": "https://maps.app.goo.gl/shwaSRKBMVzc1Lvw7",
    "source": "https://villademerlo.tur.ar/circuitos/",
    "summary": [
      "Senderos autoguiados para ver cómo cambia la sierra por encima de Merlo.",
      "Self-guided trails through the changing landscape above Merlo.",
      "Sentieri autoguidati per osservare il paesaggio sopra Merlo.",
      "沿自助步道观察梅洛山坡随高度变化的植被与景观。"
    ],
    "about": [
      "Mogote Bayo es un área protegida provincial. Turismo municipal publica recorridos de 40 minutos, una hora o tres horas ida y vuelta. La elección se hace en el ingreso, según el tiempo y el desnivel que quieras asumir.",
      "Mogote Bayo is a provincial reserve. The municipal tourism office lists round trips of 40 minutes, one hour and three hours. Choose at the entrance based on your time and preferred climb.",
      "Mogote Bayo è una riserva provinciale. L’ufficio turistico indica percorsi di 40 minuti, un’ora o tre ore tra andata e ritorno. Scegli all’ingresso in base al tempo e al dislivello.",
      "莫戈特巴约是省级保护区。市旅游局列有往返约 40 分钟、1 小时和 3 小时的路线。到入口后按时间和可接受的爬升选线。"
    ],
    "visit": [
      "Desde Villa de Merlo, seguí la Avenida de los Césares hacia Rincón del Este. Leé el plano en el ingreso y usá los claros del sendero para fotografiar el valle; guardá margen para volver antes del cierre.",
      "Follow Avenida de los Césares toward Rincón del Este. Read the trail map at the entrance, use openings along the trail for valley photos and leave time to return before closing.",
      "Segui Avenida de los Césares verso Rincón del Este. Leggi la mappa all’ingresso, fotografa la valle dalle radure del sentiero e calcola il rientro prima della chiusura.",
      "从梅洛沿 Avenida de los Césares 前往东林孔。先读入口路线图，再从步道开阔处拍河谷，并留足闭园前返程的时间。"
    ],
    "hours": [
      "Viernes a domingo y feriados, ingreso de 9:30 a 15:00; cierre a las 17:00.",
      "Fri–Sun and public holidays, entry 9:30–15:00; closes at 17:00.",
      "Da venerdì a domenica e festivi, ingresso 9:30–15:00; chiusura alle 17:00.",
      "周五至周日及节假日 9:30–15:00 入园，17:00 闭园。"
    ]
  },
  {
    "slug": "pasos-malos",
    "name": "Arroyo Pasos Malos",
    "address": "Camino a Pasos Malos · Villa de Merlo",
    "image": "/images/nearby/pasos-malos.webp",
    "imageSource": "https://villademerlo.tur.ar/wp-content/uploads/2025/06/pasos-malos-op.jpg",
    "map": "https://www.google.com/maps/search/?api=1&query=Arroyo%20Pasos%20Malos%2C%20Villa%20de%20Merlo%2C%20San%20Luis%2C%20Argentina",
    "source": "https://villademerlo.tur.ar/circuitos/",
    "summary": [
      "Un arroyo encajado entre laderas, con un acceso corto desde el camino asfaltado.",
      "A stream between steep hillsides, a short walk from the paved approach.",
      "Un torrente tra pendii ripidi, a breve distanza dalla strada asfaltata.",
      "一条夹在陡坡间的山溪，从铺装道路可短距离步行抵达。"
    ],
    "about": [
      "Las quebradas dificultaban el paso de los primeros pobladores y dieron nombre al lugar. El arroyo es la parada de acceso directo; los recorridos hacia Cascada Olvidada o Cerro Cabeza del Indio son salidas más largas.",
      "The ravines made travel difficult for early settlers, giving the spot its name. The stream is the easy stop. Cascada Olvidada and Cerro Cabeza del Indio call for longer outings.",
      "Le gole rendevano difficile il passaggio ai primi abitanti e hanno dato il nome al luogo. Il torrente è la tappa più vicina; Cascada Olvidada e Cerro Cabeza del Indio richiedono escursioni più lunghe.",
      "早期居民穿越深沟时通行困难，地名由此而来。溪段适合短停，去隐瀑或印第安头像山则要另外安排徒步。"
    ],
    "visit": [
      "Tomá el camino asfaltado hacia Pasos Malos y bajá a la orilla por el acceso marcado. Mirá cómo se encaja el cauce entre las rocas. Para encuadrar el agua, quedate en un tramo seco de la ribera.",
      "Take the paved road to Pasos Malos and use the marked approach to the bank. Look for the way the channel cuts between rocks. Photograph the water from a dry stretch of the bank.",
      "Raggiungi Pasos Malos sulla strada asfaltata e usa l’accesso segnalato alla riva. Osserva come l’acqua scorre tra le rocce. Fotografa il torrente da un tratto asciutto della sponda.",
      "沿铺装路前往 Pasos Malos，从标识入口下到溪岸。观察水流怎样穿过岩石间的狭槽，从干燥岸段拍摄水面。"
    ]
  },
  {
    "slug": "museo-lolma",
    "name": "Museo Lolma",
    "address": "Avenida Fermín Romero · Villa de Merlo",
    "image": "/images/nearby/museo-lolma.webp",
    "imageSource": "https://villademerlo.gob.ar/assets/img/museo-lolma.jpg",
    "map": "https://www.google.com/maps/search/?api=1&query=Museo%20Lolma%2C%20Villa%20de%20Merlo%2C%20San%20Luis%2C%20Argentina",
    "source": "https://villademerlo.gob.ar/mi-ciudad/turismo-y-cultura/index.php",
    "summary": [
      "Objetos cotidianos de la antigua villa y un fósil hallado en Pasos Malos.",
      "Everyday objects from old Merlo and a fossil found at Pasos Malos.",
      "Oggetti della Merlo di un tempo e un fossile scoperto a Pasos Malos.",
      "从老梅洛的生活用品看到帕索斯马洛斯出土的化石。"
    ],
    "about": [
      "El nombre remite al algarrobal en el habla camiare. En las salas se conservan vajillas, cámaras, radios y restos de un gliptodonte encontrados en la zona de Pasos Malos. La Municipalidad publica su información de visita.",
      "The name means a grove of carob trees in the Camiare language. Its rooms hold tableware, cameras, radios and glyptodont remains found near Pasos Malos. The municipality publishes visitor information.",
      "Il nome significa boschetto di carrubi nella lingua camiare. Le sale conservano stoviglie, macchine fotografiche, radio e resti di gliptodonte trovati presso Pasos Malos. Il Comune pubblica le informazioni per la visita.",
      "馆名在卡米亚雷语中指角豆树林。馆内收藏餐具、相机、收音机，以及在帕索斯马洛斯一带发现的雕齿兽遗骸。市政府发布参观资料。"
    ],
    "visit": [
      "Situá el museo por Avenida Fermín Romero. Empezá por las piezas domésticas y reservá un momento para observar la armadura del gliptodonte. Preguntá en recepción por las fotos en sala.",
      "Find the museum on Avenida Fermín Romero. Start with the household objects and spend a moment looking at the glyptodont’s armour. Ask reception about photography in the galleries.",
      "Raggiungi il museo su Avenida Fermín Romero. Parti dagli oggetti domestici, poi osserva la corazza del gliptodonte. Chiedi all’ingresso se puoi fotografare nelle sale.",
      "从 Avenida Fermín Romero 找到博物馆。先看生活器物，再细看雕齿兽的骨甲。馆内拍摄前可先问接待人员。"
    ],
    "hours": [
      "Lunes a viernes, 8:00–20:00, según la ficha municipal.",
      "Monday to Friday, 8:00–20:00, according to the municipality.",
      "Da lunedì a venerdì, 8:00–20:00, secondo il Comune.",
      "市政府公布的开放时间为周一至周五 8:00–20:00。"
    ]
  },
  {
    "slug": "casa-del-bicentenario",
    "name": "Casa del Bicentenario",
    "address": "Piedra Blanca Arriba · Villa de Merlo",
    "image": "/images/nearby/casa-del-bicentenario.webp",
    "imageSource": "https://agenciasanluis.com/wp-content/uploads/2026/05/Casa-del-Bicentenario-1-1.jpg",
    "map": "https://www.google.com/maps/search/?api=1&query=Casa%20del%20Bicentenario%2C%20Villa%20de%20Merlo%2C%20San%20Luis%2C%20Argentina",
    "source": "https://villademerlo.gob.ar/mi-ciudad/turismo-y-cultura/index.php",
    "summary": [
      "La sede cultural de Piedra Blanca Arriba, junto a la entrada de El Viejo Molino.",
      "Piedra Blanca Arriba’s cultural venue, beside the entrance to El Viejo Molino.",
      "Il centro culturale di Piedra Blanca Arriba, accanto all’ingresso di El Viejo Molino.",
      "白石上区的文化活动场所，就在旧磨坊保护区入口旁。"
    ],
    "about": [
      "Inaugurada en 2011 dentro de la red nacional de Casas del Bicentenario, la sede presta espacio para exposiciones, talleres y actividades comunitarias. La Municipalidad publica su agenda cultural.",
      "Opened in 2011 as part of Argentina’s Bicentennial Houses network, the venue hosts exhibitions, workshops and community events. The municipality publishes its cultural programme.",
      "Inaugurato nel 2011 nella rete nazionale delle Case del Bicentenario, il centro ospita mostre, laboratori e attività comunitarie. Il Comune pubblica il programma culturale.",
      "文化馆于 2011 年启用，是阿根廷两百周年文化馆网络的一员，举办展览、工作坊和社区活动。活动日程由市政府发布。"
    ],
    "visit": [
      "Llegá por el acceso a El Viejo Molino en Piedra Blanca Arriba. Consultá la cartelera antes de entrar y fotografiá la fachada desde el acceso. Combiná la sala con un paseo por el arroyo.",
      "Approach via the El Viejo Molino entrance in Piedra Blanca Arriba. Check the programme, photograph the front from the approach, then pair the visit with a walk by the stream.",
      "Arriva dall’ingresso di El Viejo Molino a Piedra Blanca Arriba. Controlla il programma, fotografa la facciata dall’accesso e abbina la visita a una passeggiata lungo il torrente.",
      "从白石上区旧磨坊保护区入口抵达。进馆前先看当天的活动安排，在入口拍下正面，参观后可接着沿溪走一段。"
    ],
    "hours": [
      "Lunes a viernes, 8:00–20:00, según la ficha municipal.",
      "Monday to Friday, 8:00–20:00, according to the municipality.",
      "Da lunedì a venerdì, 8:00–20:00, secondo il Comune.",
      "市政府公布的开放时间为周一至周五 8:00–20:00。"
    ]
  }
];

export const nearbyLabels = {
  es: { title: "Qué visitar cerca de Villa de Merlo", directory: "Lugares cercanos", about: "Sobre el lugar", access: "Cómo llegar y qué ver", facts: "Datos de la visita", address: "Ubicación", hours: "Horarios", fees: "Tarifas y actividades", source: "Información turística y foto", reviews: "Opiniones de visitantes", map: "Ver ubicación y opiniones en Google Maps", home: "Volver al inicio", languages: "Idiomas", legal: "Enlaces legales", tips: "Preguntas frecuentes" },
  en: { title: "Places to visit near Villa de Merlo", directory: "Nearby attractions", about: "About this place", access: "Getting there and what to see", facts: "Visitor information", address: "Location", hours: "Opening hours", fees: "Admission and activities", source: "Visitor information and photo", reviews: "Visitor reviews", map: "View location and reviews on Google Maps", home: "Back to home", languages: "Languages", legal: "Legal links", tips: "Frequently asked questions" },
  it: { title: "Luoghi da visitare vicino a Villa de Merlo", directory: "Attrazioni nei dintorni", about: "Il luogo", access: "Come arrivare e cosa vedere", facts: "Informazioni per la visita", address: "Posizione", hours: "Orari", fees: "Ingresso e attività", source: "Informazioni turistiche e foto", reviews: "Recensioni dei visitatori", map: "Posizione e recensioni su Google Maps", home: "Torna alla home", languages: "Lingue", legal: "Link legali", tips: "Domande frequenti" },
  zh: { title: "梅洛镇周边景点", directory: "周边游览", about: "关于景点", access: "交通与游览重点", facts: "基本信息", address: "位置", hours: "开放时间", fees: "门票与活动", source: "旅游资料与实景照片来源", reviews: "游客评价", map: "在 Google 地图查看位置与评价", home: "返回首页", languages: "语言", legal: "法律页面", tips: "常见问题" },
};
