import type { Locale } from "./site";

type Translation = [string, string, string, string];
interface Attraction {
  slug: string;
  name: string;
  address: string;
  image: string;
  imageSource?: string;
  province?: string;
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
    "slug": "plaza-sobremonte",
    "name": "Plaza Fundacional Marqués de Sobremonte",
    "address": "Calle Juan de Videla · Centro histórico · Villa de Merlo",
    "image": "/images/nearby/merlo-plaza.webp",
    "imageSource": "https://reportesanluis.com.ar/wp-content/uploads/2024/08/WhatsApp-Image-2024-08-29-at-11.28.50.jpeg",
    "map": "https://www.google.com/maps/search/?api=1&query=Plaza%20Fundacional%20Marqu%C3%A9s%20de%20Sobremonte%2C%20Calle%20Juan%20de%20Videla%20%C2%B7%20Centro%20hist%C3%B3rico%20%C2%B7%20Villa%20de%20Merlo%2C%20San%20Luis%2C%20Argentina",
    "source": "https://villademerlo.tur.ar/wp-content/uploads/2025/10/Manual-de-bases-VDM-2025.pdf#page=41",
    "summary": [
      "La plaza fundacional frente a la capilla histórica de Merlo.",
      "Merlo’s founding square faces the historic chapel.",
      "La piazza della fondazione si affaccia sulla cappella storica di Merlo.",
      "梅洛建镇广场，与玫瑰圣母历史小堂相对。"
    ],
    "about": [
      "La reforma de 2024 renovó el alumbrado y agregó rampas y bancos al espacio de las fiestas patronales y el carnaval.",
      "The 2024 renovation renewed the lighting and added ramps and benches to the square that hosts patron saint festivities and carnival.",
      "Nel 2024 sono stati rinnovati i lampioni e aggiunti rampe e panchine alla piazza delle feste patronali e del carnevale.",
      "这里举办主保圣人庆典和嘉年华，2024 年整修更新了照明，增设坡道和长椅。"
    ],
    "visit": [
      "Entrá a pie por Juan de Videla. Recorré el paseo central y salí hacia la capilla por el lado de Presbítero Becerra.",
      "Enter on foot from Juan de Videla. Follow the central path and leave toward the chapel on the Presbítero Becerra side.",
      "Entra a piedi da Juan de Videla. Percorri il viale centrale e raggiungi la cappella dal lato di Presbítero Becerra.",
      "从胡安·德维德拉街步行进入，走过中央步道，再从贝塞拉神父街一侧前往小堂。"
    ]
  },
  {
    "slug": "biblioteca-lugones",
    "name": "Biblioteca Popular Leopoldo Lugones",
    "address": "Avenida de los Incas 2503 · Piedra Blanca Arriba · Villa de Merlo",
    "image": "/images/nearby/merlo-lugones.webp",
    "imageSource": "https://visitarsanluis.com/localidad/villa-de-merlo/biblioteca-popular-leopoldo-lugones",
    "map": "https://www.google.com/maps/search/?api=1&query=Biblioteca%20Popular%20Leopoldo%20Lugones%2C%20Avenida%20de%20los%20Incas%202503%20%C2%B7%20Piedra%20Blanca%20Arriba%20%C2%B7%20Villa%20de%20Merlo%2C%20San%20Luis%2C%20Argentina",
    "source": "https://biblioteca-lugones-piedra-blanca.webnode.es/contactanos/",
    "summary": [
      "Una biblioteca popular en una antigua casa de adobe de Piedra Blanca.",
      "A community library in an old adobe house in Piedra Blanca.",
      "Una biblioteca popolare in un’antica casa di adobe a Piedra Blanca.",
      "梅洛白石上区一座设在土坯老屋里的民众图书馆。"
    ],
    "about": [
      "La casa de 1840 almacenaba harina del molino cercano. La biblioteca abrió en 1995 y conserva el techo de cañas sostenido por vigas de algarrobo.",
      "The 1840 house stored flour for the nearby mill. The library opened in 1995 and retains its cane roof and carob-wood beams.",
      "La casa del 1840 custodiva la farina del mulino vicino. La biblioteca ha aperto nel 1995 e conserva il tetto di canne e le travi di carrubo.",
      "1840 年建成的土坯屋曾为附近磨坊存放面粉。图书馆于 1995 年开放，屋顶仍可见芦苇和角豆木梁。"
    ],
    "visit": [
      "Buscá la casa rosada en Avenida de los Incas 2503, frente a la capilla. Visitá primero la biblioteca si está abierta y seguí a pie hacia El Viejo Molino.",
      "Find the pink house at Avenida de los Incas 2503, opposite the chapel. Visit the library first if it is open, then walk to El Viejo Molino.",
      "Cerca la casa rosa al 2503 di Avenida de los Incas, di fronte alla cappella. Visita prima la biblioteca se è aperta, poi prosegui a piedi verso El Viejo Molino.",
      "在印加大道 2503 号找小堂对面的粉色老屋。开放时先参观图书馆，再步行前往旧磨坊保护区。"
    ]
  },
  {
    "slug": "capilla-fatima",
    "name": "Capilla Nuestra Señora de Fátima",
    "address": "Avenida de los Incas · frente a Biblioteca Lugones · Piedra Blanca Arriba · Villa de Merlo",
    "image": "/images/nearby/merlo-fatima.webp",
    "imageSource": "https://tripin.travel/iglesias-capillas-merlo/",
    "map": "https://www.google.com/maps/search/?api=1&query=Capilla%20Nuestra%20Se%C3%B1ora%20de%20F%C3%A1tima%2C%20Avenida%20de%20los%20Incas%20%C2%B7%20frente%20a%20Biblioteca%20Lugones%20%C2%B7%20Piedra%20Blanca%20Arriba%20%C2%B7%20Villa%20de%20Merlo%2C%20San%20Luis%2C%20Argentina",
    "source": "https://villademerlo.tur.ar/experiencias-de-fe/",
    "summary": [
      "Una capilla de barrio frente a la Biblioteca Lugones, en Piedra Blanca Arriba.",
      "A neighbourhood chapel opposite Biblioteca Lugones in Piedra Blanca Arriba.",
      "Una cappella di quartiere di fronte alla Biblioteca Lugones, a Piedra Blanca Arriba.",
      "梅洛白石上区卢戈内斯图书馆对面的法蒂玛圣母小堂。"
    ],
    "about": [
      "El proyecto vecinal comenzó en 1945. La imagen de Fátima llegó en 1972 y la reforma de 1992–1993 dio al edificio sus líneas coloniales.",
      "The neighbourhood project began in 1945. The image of Our Lady of Fátima arrived in 1972, and the 1992–93 renovation gave the building its colonial lines.",
      "Il progetto dei residenti iniziò nel 1945. L’immagine della Madonna di Fatima arrivò nel 1972 e il restauro del 1992–93 diede all’edificio le linee coloniali.",
      "居民于 1945 年发起建堂，1972 年迎来圣母像，1992 至 1993 年的翻修改成了如今的殖民风格。"
    ],
    "visit": [
      "Tomá Avenida de los Incas hasta la Biblioteca Lugones. Cruzá hacia la capilla para reconocer el arco de entrada y el campanario.",
      "Follow Avenida de los Incas to Biblioteca Lugones. Cross to the chapel and look for its arched entrance and bell tower.",
      "Segui Avenida de los Incas fino alla Biblioteca Lugones. Attraversa verso la cappella per osservare l’arco d’ingresso e il campanile.",
      "沿印加大道到卢戈内斯图书馆，过街即可看到小堂的拱形入口和钟楼。"
    ]
  },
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
  },
  {
    "slug": "museo-kurteff",
    "name": "Museo Kurteff",
    "address": "Av. de los Césares 2370 · Rincón del Este",
    "source": "https://www.museokurteff.org.ar/",
    "imageSource": "https://www.museokurteff.org.ar/img/el-maestro-senala-el-camino-lo-demas-depende-de-nosotros_jorgekurteff.jpg",
    "image": "/images/nearby/museo-kurteff.webp",
    "map": "https://www.google.com/maps/search/?api=1&query=Museo%20Kurteff%20Av.%20de%20los%20C%C3%A9sares%202370%20%C2%B7%20Rinc%C3%B3n%20del%20Este%2C%20Villa%20de%20Merlo%2C%20San%20Luis%2C%20Argentina",
    "summary": [
      "Esculturas en metal de Jorge Kurteff, al pie de las sierras.",
      "Metal sculptures by Jorge Kurteff at the foot of the hills.",
      "Sculture in metallo di Jorge Kurteff ai piedi delle sierras.",
      "在梅洛山脚看豪尔赫·库尔特夫的金属雕塑。"
    ],
    "about": [
      "El museo reúne la obra del escultor búlgaro Jorge Kurteff. Fijate en cómo las superficies de cobre y bronce reflejan la luz y en las piezas realizadas con metal recuperado de la Segunda Guerra Mundial.",
      "The museum brings together the work of Bulgarian sculptor Jorge Kurteff. Notice how copper and bronze surfaces catch the light, and look for pieces made from metal salvaged from the Second World War.",
      "Il museo raccoglie le opere dello scultore bulgaro Jorge Kurteff. Osserva come rame e bronzo riflettono la luce e cerca le opere realizzate con metallo recuperato dalla seconda guerra mondiale.",
      "馆内集中展出保加利亚雕塑家豪尔赫·库尔特夫的作品。留意铜和青铜表面如何反射光线，也可找找用二战回收金属创作的作品。"
    ],
    "visit": [
      "Desde el centro seguí la avenida de los Césares hasta el número 2370. El museo también indica acceso en transporte público local. Consultá al museo al +54 2656 478600 por el horario y la entrada del día; después, seguí hacia las reservas de Rincón del Este.",
      "From downtown, follow Avenida de los Césares to number 2370. The museum also lists local public transport as an option. Call +54 2656 478600 for that day’s hours and admission before continuing toward the Rincón del Este reserves.",
      "Dal centro segui Avenida de los Césares fino al numero 2370. Il museo indica anche l’accesso con i mezzi pubblici locali. Chiama il +54 2656 478600 per orari e biglietti del giorno, poi prosegui verso le riserve di Rincón del Este.",
      "从镇中心沿 Avenida de los Césares 到 2370 号。馆方也提供当地公共交通到达指引。可拨 +54 2656 478600 查询当日开放和门票，再继续前往东林孔的保护区。"
    ]
  },
  {
    "slug": "salto-del-tabaquillo",
    "name": "Salto del Tabaquillo",
    "address": "Reserva Florofaunística · Rincón del Este",
    "source": "https://villademerlotur.com/areas-protegidas/",
    "imageSource": "https://upload.wikimedia.org/wikipedia/commons/a/ac/Salto_del_Tabaquillo.jpg",
    "image": "/images/nearby/salto-del-tabaquillo.webp",
    "map": "https://www.google.com/maps/search/?api=1&query=Salto%20del%20Tabaquillo%20-32.338612%2C-64.942083%2C%20Villa%20de%20Merlo%2C%20San%20Luis%2C%20Argentina",
    "summary": [
      "Una cascada de unos 17 metros en una quebrada de los Comechingones.",
      "A waterfall of about 17 metres in a ravine in the Comechingones range.",
      "Una cascata di circa 17 metri in una gola delle Comechingones.",
      "科梅钦贡山脉峡谷中一座约 17 米高的瀑布。"
    ],
    "about": [
      "La caminata parte de la reserva municipal. Turismo de Villa de Merlo indica que se realiza con guía habilitado. El atractivo de la llegada es el contraste entre el salto vertical, las paredes rocosas y la vegetación de la quebrada.",
      "The hike starts in the municipal reserve. Villa de Merlo Tourism requires a licensed guide for this outing. At the waterfall, look for the contrast between the vertical drop, the rock walls and the ravine vegetation.",
      "L’escursione parte dalla riserva comunale. L’ente turistico di Villa de Merlo indica di affidarsi a una guida abilitata. All’arrivo osserva il contrasto tra il salto verticale, le pareti rocciose e la vegetazione della gola.",
      "徒步从市立保护区出发。梅洛旅游部门要求由持证向导带领。到达后可观察垂直水帘、岩壁与峡谷植被之间的对比。"
    ],
    "visit": [
      "Navegá hasta el ingreso de la Reserva Florofaunística para encontrarte con el guía. Acordá con él el horario de salida, la tarifa y el regreso según el estado del arroyo. Pedile que te señale un punto firme para encuadrar la caída completa.",
      "Navigate to the Reserva Florofaunística entrance to meet your guide. Agree on the departure time, fee and return plan based on stream conditions. Ask the guide for a stable spot to frame the full drop.",
      "Raggiungi l’ingresso della Reserva Florofaunística per incontrare la guida. Concorda partenza, tariffa e rientro in base alle condizioni del torrente. Chiedi alla guida un punto stabile da cui inquadrare l’intera cascata.",
      "导航到 Reserva Florofaunística 入口与向导会合，根据溪流水况确认出发时间、费用和返程安排。想拍完整瀑布，可请向导指出稳固的机位。"
    ]
  },
  {
    "slug": "filo-serrano",
    "name": "Mirador Filo Serrano",
    "address": "Ruta Provincial 5 · Camino al Filo",
    "source": "https://visitarsanluis.com/blog/post/7-miradores-que-no-te-podes-perder-en-merlo-san-luis",
    "imageSource": "https://visitarsanluis.com/storage/app/uploads/public/622/228/9ec/6222289ec6ec6620289444.jpg",
    "image": "/images/nearby/filo-serrano.webp",
    "map": "https://www.google.com/maps/search/?api=1&query=Mirador%20Filo%20Serrano%20Ruta%20Provincial%205%20%C2%B7%20Camino%20al%20Filo%2C%20Villa%20de%20Merlo%2C%20San%20Luis%2C%20Argentina",
    "summary": [
      "El mirador de la cresta, por encima del Mirador del Sol, a unos 2.200 metros.",
      "The ridge viewpoint above Mirador del Sol, at roughly 2,200 metres.",
      "Il belvedere sul crinale sopra il Mirador del Sol, a circa 2.200 metri.",
      "位于太阳观景台上方、海拔约 2,200 米的山脊观景点。"
    ],
    "about": [
      "El Filo corona el circuito serrano que difunde la Secretaría de Turismo de Villa de Merlo. Desde la cresta se abre la visual hacia el valle del Conlara y, con buena visibilidad, hacia los valles cordobeses. El complejo Mirador de los Cóndores queda más adelante.",
      "The ridge caps the mountain circuit described by Villa de Merlo Tourism. From the crest, look across the Conlara Valley and, in clear conditions, toward the valleys in Córdoba. The Mirador de los Cóndores complex lies farther along.",
      "Il crinale conclude il circuito montano presentato dall’ente turistico di Villa de Merlo. Da qui si vede la valle del Conlara e, con buona visibilità, le valli di Córdoba. Il complesso Mirador de los Cóndores si trova più avanti.",
      "山脊是梅洛旅游部门推荐的山地线路高点。站在这里可眺望孔拉拉河谷，能见度好时可望向科尔多瓦省一侧的河谷。神鹰观景区还在前方。"
    ],
    "visit": [
      "Después del Mirador del Sol, seguí en auto por la Ruta Provincial 5 hasta la cresta. Usá los apartaderos habilitados, llevá abrigo y encuadrá las líneas de las sierras desde el mirador. Reservá tiempo para bajar antes de que oscurezca.",
      "After Mirador del Sol, continue by car on Provincial Route 5 to the ridge. Use designated pull-offs, bring a warm layer and photograph the mountain ridgelines from the viewpoint. Allow time to descend before dark.",
      "Dopo il Mirador del Sol prosegui in auto sulla Ruta Provincial 5 fino al crinale. Usa le piazzole autorizzate, porta un indumento caldo e fotografa il profilo delle montagne dal belvedere. Calcola il tempo per scendere prima del buio.",
      "从太阳观景台继续驾车沿 5 号省道上到山脊。到指定停车处再下车，带件保暖衣物，从观景点拍摄层叠山线，并预留天黑前下山的时间。"
    ]
  },
  {
    "slug": "capilla-del-rosario",
    "name": "Capilla Nuestra Señora del Rosario",
    "address": "El Ciprés y Presbítero Becerra · Villa de Merlo",
    "province": "San Luis",
    "source": "https://visitarsanluis.com/localidad/villa-de-merlo/capilla-nuestra-senora-del-rosario",
    "imageSource": "https://visitarsanluis.com/storage/app/uploads/public/636/98d/16d/thumb_5758_934_518_0_0_crop.webp",
    "image": "/images/nearby/capilla-del-rosario.webp",
    "map": "https://www.google.com/maps/search/?api=1&query=Capilla%20Nuestra%20Se%C3%B1ora%20del%20Rosario%2C%20El%20Cipr%C3%A9s%20y%20Presb%C3%ADtero%20Becerra%2C%20Villa%20de%20Merlo%2C%20San%20Luis%2C%20Argentina",
    "summary": [
      "Santuario colonial de adobe frente a la plaza fundacional.",
      "Colonial adobe chapel across from the founding square.",
      "Cappella coloniale in adobe di fronte alla piazza della fondazione.",
      "建镇广场对面的殖民时期土坯小堂。"
    ],
    "about": [
      "Es Monumento Histórico Nacional. Mirá el espesor de los muros y la cubierta de madera; los materiales explican tanto del edificio como su fachada.",
      "This national historic monument has thick adobe walls and a timber roof. Look at how those materials shape the interior.",
      "È un monumento storico nazionale. Osserva lo spessore dei muri in adobe e la copertura in legno.",
      "它是国家历史古迹。留意厚实的土坯墙和木屋顶，看这些材料如何塑造内部空间。"
    ],
    "visit": [
      "Llegá a pie desde Plaza Sobremonte. Tomá una foto de la fachada desde la plaza y reservá el interior para cuando no haya oficio.",
      "Walk over from Plaza Sobremonte. Photograph the front from the square and visit the interior around worship times.",
      "Arriva a piedi da Plaza Sobremonte. Fotografa la facciata dalla piazza e visita l’interno fuori dalle funzioni.",
      "从索夫雷蒙特广场步行过来，可从广场拍正面，室内参观避开礼拜时间。"
    ]
  },
  {
    "slug": "casa-del-poeta",
    "name": "Casa del Poeta Antonio Esteban Agüero",
    "address": "Poeta Agüero 380 · Villa de Merlo",
    "province": "San Luis",
    "source": "https://villademerlo.gob.ar/mi-ciudad/turismo-y-cultura/index.php",
    "imageSource": "https://images-tools.cadena3.com/tools/r/bf47a449-129f-457c-b5bf-1be830ea0559.jpg?width=1200&height=740",
    "image": "/images/nearby/casa-del-poeta.webp",
    "map": "https://www.google.com/maps/search/?api=1&query=Casa%20del%20Poeta%20Antonio%20Esteban%20Ag%C3%BCero%2C%20Poeta%20Ag%C3%BCero%20380%2C%20Villa%20de%20Merlo%2C%20San%20Luis%2C%20Argentina",
    "summary": [
      "Patios, manuscritos y fotografías en la antigua casa del poeta.",
      "Courtyards, manuscripts and photographs in the poet’s former home.",
      "Cortili, manoscritti e fotografie nella vecchia casa del poeta.",
      "在诗人旧居的院落和展室里看手稿与照片。"
    ],
    "about": [
      "La casa conserva muebles, escritos y fotografías de Antonio Esteban Agüero. Sus patios y pasillos permiten leer la colección en el contexto de una vivienda colonial.",
      "The house preserves Agüero’s furniture, writings and photographs. Its courtyards and corridors put those objects in the context of a colonial home.",
      "La casa conserva mobili, scritti e fotografie di Agüero. Cortili e corridoi aiutano a leggere la collezione nel contesto di una dimora coloniale.",
      "这里保存安东尼奥·埃斯特万·阿圭罗的家具、手稿和照片。院落与廊道保留了殖民时期住宅的尺度。"
    ],
    "visit": [
      "Desde Plaza Sobremonte caminá hasta Poeta Agüero 380. Consultá la agenda del centro cultural y recorré primero las salas biográficas y luego los patios.",
      "Walk from Plaza Sobremonte to 380 Poeta Agüero. Check the cultural centre’s programme, then explore the biographical rooms before the courtyards.",
      "Da Plaza Sobremonte raggiungi Poeta Agüero 380 a piedi. Controlla il programma del centro culturale e visita prima le sale biografiche, poi i cortili.",
      "从索夫雷蒙特广场步行至 Poeta Agüero 380 号。查看文化中心当日安排，先看生平展室，再走到院落。"
    ]
  },
  {
    "slug": "casa-palmira",
    "name": "Casa Museo Palmira Scrosoppi",
    "address": "Avenida del Sol · Villa de Merlo",
    "province": "San Luis",
    "source": "https://villademerlo.gob.ar/mi-ciudad/turismo-y-cultura/index.php",
    "imageSource": "https://agenciasanluis.com/wp-content/uploads/2026/01/PALMIRA-SCROSOPPI-3.jpeg",
    "image": "/images/nearby/casa-palmira.webp",
    "map": "https://www.google.com/maps/search/?api=1&query=Casa%20Museo%20Palmira%20Scrosoppi%2C%20Avenida%20del%20Sol%2C%20Villa%20de%20Merlo%2C%20San%20Luis%2C%20Argentina",
    "summary": [
      "La antigua casa de una pintora serrana, hoy espacio de exposiciones y talleres.",
      "A painter’s former home, now an exhibition and workshop venue.",
      "La casa di una pittrice, oggi sede di mostre e laboratori.",
      "画家旧居如今用作展览和艺术工作坊。"
    ],
    "about": [
      "Palmira Scrosoppi se afincó en Merlo y su casa fue un lugar de encuentro de artistas. Las muestras actuales ponen en diálogo pinturas, fotografías y otras obras locales.",
      "Palmira Scrosoppi settled in Merlo, and artists met at her home. Exhibitions now bring together paintings, photographs and other local work.",
      "Palmira Scrosoppi si stabilì a Merlo e la casa divenne un ritrovo di artisti. Le mostre riuniscono dipinti, fotografie e altre opere locali.",
      "帕尔米拉·斯克罗索皮定居梅洛后，家中常有艺术家聚会。如今这里展出本地绘画、摄影和其他艺术作品。"
    ],
    "visit": [
      "Buscá la casa museo por Avenida del Sol. Consultá la cartelera porque las muestras rotan; dejá tiempo para leer las fichas de los artistas locales.",
      "Find the museum house on Avenida del Sol. Check what is on because exhibitions rotate, and give yourself time to read the local artists’ labels.",
      "Cerca la casa museo su Avenida del Sol. Controlla il programma delle mostre e dedica tempo alle schede degli artisti locali.",
      "沿 Avenida del Sol 找到故居博物馆。展览会轮换，出发前可看当天展讯，参观时留点时间读本地艺术家的说明牌。"
    ]
  },
  {
    "slug": "algarrobo-abuelo",
    "name": "Algarrobo Abuelo",
    "address": "Av. Fermín Romero y Catedral de los Pájaros · Piedra Blanca Abajo, Villa de Merlo",
    "province": "San Luis",
    "source": "https://agenciasanluis.com/2026/11/02/1227358-el-algarrobo-abuelo-recibe-visitas-todos-los-dias-con-entrada-libre-y-gratuita/",
    "imageSource": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/Algarrobo_Abuelo_-_Merlo_%28SL%29.JPG/500px-Algarrobo_Abuelo_-_Merlo_%28SL%29.JPG",
    "image": "/images/nearby/algarrobo-abuelo.webp",
    "map": "https://www.google.com/maps/search/?api=1&query=Algarrobo%20Abuelo%2C%20Piedra%20Blanca%20Abajo%2C%20Villa%20de%20Merlo%2C%20San%20Luis%2C%20Argentina",
    "summary": [
      "El gran algarrobo de Piedra Blanca y su vínculo con la poesía de Merlo.",
      "Piedra Blanca’s old carob tree and its connection to Merlo’s poetry.",
      "Il grande carrubo di Piedra Blanca e il suo legame con la poesia di Merlo.",
      "白石下区的古角豆树，与梅洛诗歌密切相关。"
    ],
    "about": [
      "El árbol inspiró a Antonio Esteban Agüero. Desde el perímetro del predio se aprecian la extensión de la copa y el grosor de las ramas sobre el suelo.",
      "The tree inspired Antonio Esteban Agüero. From the viewing perimeter, take in the width of the canopy and the thick branches close to the ground.",
      "L’albero ispirò Antonio Esteban Agüero. Dal perimetro si apprezzano l’ampiezza della chioma e i rami spessi vicini al suolo.",
      "这棵树给诗人安东尼奥·埃斯特万·阿圭罗带来灵感。沿参观边界走，可看树冠的宽度和贴近地面的粗枝。"
    ],
    "visit": [
      "Andá al predio de Piedra Blanca Abajo. Rodeá el árbol por el paso permitido y fotografiá la copa desde atrás del perímetro de protección.",
      "Head to the site in Piedra Blanca Abajo. Use the designated path around the tree and photograph the canopy from outside the protective boundary.",
      "Raggiungi il sito a Piedra Blanca Abajo. Gira intorno all’albero sul percorso consentito e fotografa la chioma da fuori del perimetro di protezione.",
      "到白石下区的古树园地，沿允许通行的步道绕树，从保护线外取景拍树冠。"
    ],
    "imageCredit": {
      "label": "Ojv · Wikimedia Commons · WebP",
      "source": "https://agenciasanluis.com/2026/11/02/1227358-el-algarrobo-abuelo-recibe-visitas-todos-los-dias-con-entrada-libre-y-gratuita/",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
    },
    "hours": ["Todos los días, 9:00–19:00.", "Daily, 9:00–19:00.", "Tutti i giorni, 9:00–19:00.", "每天 9:00–19:00。"]
  },
  {
    "slug": "mirador-tala-caido",
    "name": "Mirador del Tala Caído",
    "address": "Ruta Provincial 5 · Villa de Merlo",
    "province": "San Luis",
    "source": "https://visitarsanluis.com/blog/post/mirador-del-tala-caido-sacate-una-foto-en-merlo",
    "imageSource": "https://visitarsanluis.com/storage/app/uploads/public/61f/400/fb5/thumb_5098_1080_720_0_0_crop.webp",
    "image": "/images/nearby/mirador-tala-caido.webp",
    "map": "https://www.google.com/maps/search/?api=1&query=Mirador%20del%20Tala%20Ca%C3%ADdo%2C%20Ruta%20Provincial%205%2C%20Villa%20de%20Merlo%2C%20San%20Luis%2C%20Argentina",
    "summary": [
      "Un balcón al valle del Conlara junto al cartel de Villa de Merlo.",
      "A balcony over the Conlara Valley beside the Villa de Merlo sign.",
      "Un balcone sulla valle del Conlara accanto alla scritta Villa de Merlo.",
      "孔拉拉河谷观景台，旁边是梅洛镇字样的标志。"
    ],
    "about": [
      "Desde el mirador se ve el valle abierto al oeste. El cartel de Villa de Merlo permite situar la foto; un encuadre lateral muestra mejor los planos de la sierra.",
      "The viewpoint looks west over the broad valley. Include the Villa de Merlo sign for context or shoot from the side to show the layered hills.",
      "Dal belvedere si apre la valle verso ovest. Includi la scritta Villa de Merlo oppure fotografa di lato per mostrare i rilievi sovrapposti.",
      "观景台朝西望向开阔河谷。可把梅洛镇标志纳入照片，或从侧面拍出山峦层次。"
    ],
    "visit": [
      "Subí por Ruta 5, entrá al estacionamiento del mirador y caminá al balcón antes de seguir hacia el Filo.",
      "Take Route 5, pull into the viewpoint parking area and walk to the balcony before continuing toward the ridge.",
      "Sali lungo la Ruta 5, entra nel parcheggio del belvedere e raggiungi il balcone a piedi prima di proseguire verso il crinale.",
      "沿 5 号省道上山，进观景点停车区后步行到平台，再继续驶向山脊。"
    ]
  },
  {
    "slug": "mirador-de-los-condores",
    "name": "Mirador de los Cóndores",
    "address": "Camino al Filo · Sierra de los Comechingones",
    "province": "San Luis",
    "source": "https://agenciasanluis.com/2021/11/19/745200-mirador-de-los-condores-un-homenaje-a-la-naturaleza/",
    "imageSource": "https://agenciasanluis.com/wp-content/uploads/2021/11/WhatsApp-Image-2021-11-18-at-20.35.20-1.jpeg",
    "image": "/images/nearby/mirador-de-los-condores.webp",
    "map": "https://www.google.com/maps/search/?api=1&query=Mirador%20de%20los%20C%C3%B3ndores%2C%20Camino%20al%20Filo%2C%20Sierra%20de%20los%20Comechingones%2C%20San%20Luis%2C%20Argentina",
    "summary": [
      "Complejo panorámico más allá del tramo asfaltado del Filo.",
      "A ridge-top visitor complex beyond the paved stretch of Camino al Filo.",
      "Complesso panoramico oltre il tratto asfaltato del Camino al Filo.",
      "过了山脊公路的铺装路段后，可到达这处观景和休憩设施。"
    ],
    "about": [
      "La confitería y el complejo se encuentran más adelante que el mirador del Filo. En la parte alta cambia la vista hacia las laderas de Córdoba y San Luis.",
      "The café and visitor complex lie farther along than the Filo viewpoint. The high ridge opens views toward the slopes of Córdoba and San Luis.",
      "La caffetteria e il complesso si trovano oltre il belvedere del Filo. In alto la vista spazia verso i pendii di Córdoba e San Luis.",
      "咖啡馆和观景设施位于山脊观景点前方。从高处可向科尔多瓦和圣路易斯两侧山坡远眺。"
    ],
    "visit": [
      "Después del Filo seguí por el tramo consolidado solo si está en condiciones. Para gastronomía o actividades, consultá al complejo antes de subir.",
      "Beyond the Filo, take the unpaved stretch when it is in suitable condition. Check with the complex before heading up for food or activities.",
      "Dopo il Filo percorri il tratto sterrato se è in condizioni adatte. Per ristorazione o attività, contatta il complesso prima di salire.",
      "过山脊后请先确认未铺装路况适合通行。若为用餐或体验项目而上山，先向景区查询。"
    ]
  },
  {
    "slug": "balneario-rincon",
    "name": "Balneario Municipal Rincón del Este",
    "address": "Rincón del Este · Villa de Merlo",
    "province": "San Luis",
    "source": "https://villademerlo.tur.ar/circuitos/",
    "imageSource": "https://noticiasvillademerlo.com/wp-content/uploads/2025/01/WhatsApp-Image-2025-01-15-at-09.13.09.jpeg",
    "image": "/images/nearby/balneario-rincon.webp",
    "map": "https://www.google.com/maps/search/?api=1&query=Balneario%20Municipal%20Rinc%C3%B3n%20del%20Este%2C%20Rinc%C3%B3n%20del%20Este%2C%20Villa%20de%20Merlo%2C%20San%20Luis%2C%20Argentina",
    "summary": [
      "Balneario serrano junto al arroyo Juan Pérez.",
      "A hillside recreation area by the Juan Pérez stream.",
      "Area ricreativa ai piedi delle sierras, accanto al torrente Juan Pérez.",
      "胡安·佩雷斯溪旁的山地休闲浴场。"
    ],
    "about": [
      "El balneario municipal tiene una pileta alimentada por el arroyo y áreas bajo arboledas. Es una parada de descanso antes de que la ruta gane altura.",
      "The municipal recreation area has a stream-fed pool and shaded grounds. It makes a stop before the road climbs higher.",
      "L’area comunale ha una piscina alimentata dal torrente e zone ombreggiate dagli alberi. È una sosta prima che la strada salga di quota.",
      "市立浴场设有溪水补给的水池和树荫休息区，适合在继续爬坡前停一停。"
    ],
    "visit": [
      "Tomá la Avenida de los Césares hacia Rincón del Este y buscá el ingreso del balneario. Confirmá allí si se habilitó el uso de la pileta ese día.",
      "Take Avenida de los Césares toward Rincón del Este and look for the recreation area entrance. Check there whether the pool is open that day.",
      "Segui Avenida de los Césares verso Rincón del Este e cerca l’ingresso del balneario. Verifica sul posto se la piscina è aperta quel giorno.",
      "沿 Avenida de los Césares 前往东林孔，找浴场入口。到场先确认当天是否开放水池。"
    ]
  },
  {
    "slug": "monasterio-belen",
    "name": "Monasterio de Belén",
    "address": "Cerro de Oro · Merlo / Carpintería",
    "province": "San Luis",
    "source": "https://villademerlo.tur.ar/circuitos/",
    "imageSource": "https://villademerlo.tur.ar/wp-content/uploads/2026/01/monasterio-belen.jpeg",
    "image": "/images/nearby/monasterio-belen.webp",
    "map": "https://www.google.com/maps/search/?api=1&query=Monasterio%20de%20Bel%C3%A9n%2C%20Cerro%20de%20Oro%2C%20Merlo%20/%20Carpinter%C3%ADa%2C%20San%20Luis%2C%20Argentina",
    "summary": [
      "Capilla y vida contemplativa al pie de las sierras.",
      "A chapel and contemplative community at the foot of the hills.",
      "Cappella e vita contemplativa ai piedi delle sierras.",
      "山脚下可参观小堂的静修院。"
    ],
    "about": [
      "La comunidad monástica recibe visitantes en los espacios abiertos al público, como la capilla. El entorno y la sobriedad del edificio son parte de la visita.",
      "The monastic community welcomes visitors in public areas such as the chapel. Look at the plain building and its setting against the hills.",
      "La comunità monastica accoglie i visitatori negli spazi pubblici come la cappella. Osserva la sobrietà dell’edificio sullo sfondo delle sierras.",
      "修院在小堂等公共区域接待访客。参观时可以留意朴素建筑和山坡环境的关系。"
    ],
    "visit": [
      "Salí hacia el monasterio desde Cerro de Oro y consultá los horarios de la capilla. Mantené el silencio y quedate en los espacios señalados para visitantes.",
      "Head uphill from Cerro de Oro and check the chapel’s visiting times. Keep quiet and use the areas marked for visitors.",
      "Sali da Cerro de Oro e consulta gli orari della cappella. Mantieni il silenzio e resta nelle aree riservate ai visitatori.",
      "从金山片区上山，先确认小堂参观时间。保持安静，在标明开放的区域内活动。"
    ]
  },
  {
    "slug": "planetario-merlo",
    "name": "Fundación Planetario de Merlo",
    "address": "Damiana Vega 700 · Cerro de Oro, Villa de Merlo",
    "province": "San Luis",
    "source": "https://villademerlo.tur.ar/astroturismo/",
    "imageSource": "https://cdnc.heyzine.com/files/uploaded/fe3605ebed06c912b3e6beccb5078eb8737c4ed7.pdf#page=16",
    "image": "/images/nearby/planetario-merlo.webp",
    "map": "https://www.google.com/maps/search/?api=1&query=Fundaci%C3%B3n%20Planetario%20de%20Merlo%2C%20Damiana%20Vega%20700%2C%20Cerro%20de%20Oro%2C%20Villa%20de%20Merlo%2C%20San%20Luis%2C%20Argentina",
    "summary": [
      "Charlas de astronomía y observaciones con telescopio.",
      "Astronomy talks and telescope observations.",
      "Incontri di astronomia e osservazioni al telescopio.",
      "听天文讲解、用望远镜观测星空。"
    ],
    "about": [
      "La fundación organiza divulgación y observación del cielo. Los objetos de cada sesión cambian con la fecha, el tiempo y la visibilidad.",
      "The foundation hosts skywatching and astronomy outreach. Each session’s targets depend on date, weather and visibility.",
      "La fondazione organizza divulgazione e osservazioni del cielo. Gli oggetti osservabili variano con la data, il tempo e la visibilità.",
      "基金会组织天文科普和观测活动。每场可看的天体会随日期、天气和能见度变化。"
    ],
    "visit": [
      "Revisá la cartelera antes de conducir hacia Cerro de Oro. Elegí una sesión y confirmá la hora de llegada, el punto de encuentro y qué pasa si se nubla.",
      "Check the schedule before driving to Cerro de Oro. Pick a session and confirm arrival time, meeting location and the plan for cloudy weather.",
      "Consulta il programma prima di raggiungere Cerro de Oro. Conferma l’orario, il luogo dell’incontro e cosa è previsto in caso di nuvole.",
      "开车去金山片区前先查活动日程，选定一场后确认到达时间、集合点和阴天安排。"
    ]
  },
  {
    "slug": "yucat",
    "name": "Parque Temático Yucat",
    "address": "Laurel 398 · Cerro de Oro, Villa de Merlo",
    "province": "San Luis",
    "source": "https://yucatparquetematico.com.ar/",
    "imageSource": "https://yucatparquetematico.com.ar/assets/img/recreacion-territorio-800.webp?v=tnfaqd",
    "image": "/images/nearby/yucat.webp",
    "map": "https://www.google.com/maps/search/?api=1&query=Parque%20Tem%C3%A1tico%20Yucat%2C%20Cerro%20de%20Oro%2C%20Villa%20de%20Merlo%2C%20San%20Luis%2C%20Argentina",
    "summary": [
      "Un recorrido interpretativo sobre la vida de los pueblos comechingones.",
      "An interpretive walk about the lives of Comechingón communities.",
      "Percorso interpretativo sulla vita delle comunità comechingón.",
      "沿解说路线了解科梅钦贡族群的生活。"
    ],
    "about": [
      "Las reconstrucciones muestran aspectos de la vivienda y la vida cotidiana de los comechingones. Seguí la visita como una lectura del paisaje y de los materiales de las construcciones.",
      "Reconstructions illustrate aspects of Comechingón homes and everyday life. Pay attention to how the buildings use local materials and fit the landscape.",
      "Le ricostruzioni illustrano abitazioni e vita quotidiana dei comechingones. Osserva i materiali delle costruzioni e il loro rapporto con il paesaggio.",
      "园内通过复原展示当地原住民的住房和日常生活。参观时留意建筑材料与周边地形的关系。"
    ],
    "visit": [
      "Buscá el ingreso en Cerro de Oro y verificá la modalidad de visita con el parque. Adentro, seguí la secuencia de las recreaciones en lugar de ir directo a la última estación.",
      "Find the entrance in Cerro de Oro and check how visits are organised. Inside, follow the reconstructions in sequence to get the full story.",
      "Cerca l’ingresso a Cerro de Oro e chiedi al parco come si svolge la visita. All’interno segui le ricostruzioni nell’ordine del percorso.",
      "从金山片区找公园入口，先向园方确认参观方式。园内按复原场景的顺序走，较容易理解完整故事。"
    ]
  },
  {
    "slug": "capilla-sagrada-familia",
    "name": "Capilla de la Sagrada Familia",
    "address": "Cerro de Oro · Villa de Merlo",
    "province": "San Luis",
    "source": "https://villademerlo.tur.ar/experiencias-de-fe/",
    "imageSource": "https://villademerlo.tur.ar/wp-content/uploads/2026/01/capilla-02.jpg",
    "image": "/images/nearby/capilla-sagrada-familia.webp",
    "map": "https://www.google.com/maps/search/?api=1&query=Capilla%20de%20la%20Sagrada%20Familia%2C%20Cerro%20de%20Oro%2C%20Villa%20de%20Merlo%2C%20San%20Luis%2C%20Argentina",
    "summary": [
      "Una capilla de barrio construida en 1949.",
      "A neighbourhood chapel built in 1949.",
      "Una cappella di quartiere costruita nel 1949.",
      "1949 年建成的社区小堂。"
    ],
    "about": [
      "La capilla forma parte del circuito de fe de Merlo. Su escala permite imaginar cómo este sector de la villa se organizaba en torno a pequeños espacios de reunión.",
      "The chapel is part of Merlo’s faith trail. Its scale gives a sense of how this part of town grew around small gathering places.",
      "La cappella fa parte dell’itinerario religioso di Merlo. Le sue dimensioni raccontano la vita di quartiere attorno a piccoli luoghi d’incontro.",
      "小堂是梅洛信仰路线的一站。建筑尺度让人理解这个街区如何围绕小型聚会场所发展。"
    ],
    "visit": [
      "Desde Camino del Cerro, combiná la visita exterior con una parada en la plaza de Cerro de Oro. Si hay una celebración, respetá el acceso y fotografiá desde la calle.",
      "From Camino del Cerro, pair a look at the exterior with a stop in Cerro de Oro square. During services, keep access clear and take photos from the street.",
      "Da Camino del Cerro abbina la visita esterna a una sosta nella piazza di Cerro de Oro. Durante le celebrazioni lascia libero l’accesso e fotografa dalla strada.",
      "从 Camino del Cerro 前往，可顺路到金山广场。若堂内正在举办仪式，从街边拍照并留出入口通道。"
    ]
  },
  {
    "slug": "vinedo-fraterno",
    "name": "Viñedo Fraterno",
    "address": "Piedra Blanca Abajo · Villa de Merlo",
    "province": "San Luis",
    "source": "https://villademerlo.tur.ar/circuitos/",
    "imageSource": "https://alternativa993.com/wp-content/uploads/2026/04/vinedo.webp",
    "image": "/images/nearby/vinedo-fraterno.webp",
    "map": "https://www.google.com/maps/search/?api=1&query=Vi%C3%B1edo%20Fraterno%2C%20Piedra%20Blanca%20Abajo%2C%20Villa%20de%20Merlo%2C%20San%20Luis%2C%20Argentina",
    "summary": [
      "Un viñedo familiar en el sector bajo de Piedra Blanca.",
      "A family vineyard in lower Piedra Blanca.",
      "Un vigneto familiare nella parte bassa di Piedra Blanca.",
      "白石下区的一座家庭葡萄园。"
    ],
    "about": [
      "La visita se centra en las hileras de vid y el trabajo del viñedo. El pie de sierra da un telón de fondo distinto al de los paseos del centro.",
      "The visit centres on the vines and vineyard work. The foothill setting gives it a different backdrop from the town-centre walks.",
      "La visita ruota attorno ai filari e al lavoro in vigna. Il paesaggio ai piedi delle sierras è diverso da quello del centro.",
      "参观重点是成排的葡萄藤和园内生产。山脚背景与镇中心的步行路线很不一样。"
    ],
    "visit": [
      "Desde Algarrobo Abuelo seguí hacia el oeste y coordiná la visita y degustación con el viñedo. Acordá quién conduce si el grupo se queda a degustar.",
      "Head west from Algarrobo Abuelo and arrange the visit and tasting with the vineyard. Plan a designated driver if your group will be tasting.",
      "Dall’Algarrobo Abuelo prosegui verso ovest e concorda visita e degustazione con il vigneto. Organizza un conducente se il gruppo partecipa alla degustazione.",
      "从古角豆树往西，先与葡萄园预约参观和品鉴。团队参加品鉴时提前安排司机。"
    ]
  },
  {
    "slug": "dique-piscu-yaco",
    "name": "Dique Piscu Yaco",
    "address": "Ruta Provincial 1 · Cortaderas",
    "province": "San Luis",
    "source": "https://agenciasanluis.com/2024/12/07/1009383-dique-piscu-yaco-un-espejo-de-agua-en-un-imponente-entorno-natural/",
    "imageSource": "https://agenciasanluis.com/wp-content/uploads/2024/12/DIQUE-4-750x420.jpeg",
    "image": "/images/nearby/dique-piscu-yaco.webp",
    "map": "https://www.google.com/maps/search/?api=1&query=Dique%20Piscu%20Yaco%2C%20Ruta%20Provincial%201%2C%20Cortaderas%2C%20San%20Luis%2C%20Argentina",
    "summary": [
      "Un embalse al pie de los Comechingones, sobre el corredor sur.",
      "A reservoir beside the Comechingones on the southern route.",
      "Un lago artificiale ai piedi delle Comechingones, lungo il circuito meridionale.",
      "南线公路旁、科梅钦贡山脚下的一座水库。"
    ],
    "about": [
      "El paisaje se organiza alrededor del espejo de agua y la ladera serrana. En temporada, los prestadores de la costa ofrecen actividades recreativas en el agua.",
      "The reservoir and the hillside frame the landscape. Shore operators offer on-water activities in season.",
      "Il lago e il pendio disegnano il paesaggio. In stagione gli operatori sulla riva propongono attività sull’acqua.",
      "水面和山坡构成这里的主要景观。旺季岸边的运营者会提供水上休闲项目。"
    ],
    "visit": [
      "Desde Merlo bajá por Ruta 1 hacia Cortaderas y seguí el desvío señalizado al dique. Caminá por el sector habilitado y comprobá allí las condiciones de cada actividad.",
      "Drive south on Route 1 toward Cortaderas and follow the signed turnoff. Walk the designated shore area and check conditions for any activity there.",
      "Da Merlo segui la Ruta 1 verso Cortaderas e prendi la deviazione segnalata. Passeggia nell’area aperta al pubblico e verifica sul posto le condizioni delle attività.",
      "从梅洛沿 1 号省道向南到科尔塔德拉斯，按标志转进水坝。沿开放岸段散步，参加项目前现场确认条件。"
    ]
  },
  {
    "slug": "balneario-el-talar",
    "name": "Balneario El Talar",
    "address": "Los Molles · San Luis",
    "province": "San Luis",
    "source": "https://losmolles.gob.ar/camping-el-talar/",
    "imageSource": "https://losmolles.gob.ar/wp-content/uploads/2025/06/eltalarfondo-1024x512.jpg",
    "image": "/images/nearby/balneario-el-talar.webp",
    "map": "https://www.google.com/maps/search/?api=1&query=Balneario%20El%20Talar%2C%20Los%20Molles%2C%20San%20Luis%2C%20San%20Luis%2C%20Argentina",
    "summary": [
      "Pileta, camping y un arroyo serrano en Los Molles.",
      "A pool, campsite and mountain stream in Los Molles.",
      "Piscina, campeggio e torrente di montagna a Los Molles.",
      "洛斯莫列斯的浴场、露营区和山溪。"
    ],
    "about": [
      "El municipio presenta El Talar como balneario y camping. El lugar funciona como parada propia de ribera y como punto de partida para excursiones serranas.",
      "The municipality lists El Talar as a recreation area and campsite. It serves as a riverside stop and the starting point for mountain outings.",
      "Il Comune presenta El Talar come area balneare e campeggio. È una sosta sul torrente e punto di partenza per escursioni.",
      "市政府将 El Talar 作为浴场和露营区对外介绍。这里既可独立安排溪边休息，也是山地徒步的出发点。"
    ],
    "visit": [
      "Entrá a Los Molles desde Ruta 1 y navegá al acceso de El Talar. Consultá el uso de la pileta y el camping en recepción antes de armar tu plan.",
      "Turn off Route 1 into Los Molles and navigate to the El Talar entrance. Ask at reception about pool and campsite access before making plans.",
      "Dalla Ruta 1 entra a Los Molles e raggiungi l’accesso di El Talar. Informati alla reception sull’uso della piscina e del campeggio.",
      "从 1 号省道进入洛斯莫列斯，导航到 El Talar 入口。先在接待处问清水池和露营区的使用安排。"
    ]
  },
  {
    "slug": "chorro-san-ignacio",
    "name": "Chorro de San Ignacio",
    "address": "Ruta Provincial 1 · Villa Larca",
    "province": "San Luis",
    "source": "https://visitarsanluis.com/blog/post/el-chorro-de-san-ignacio-villa-larca",
    "imageSource": "https://visitarsanluis.com/storage/app/uploads/public/5cd/1b6/aec/thumb_44_934_518_0_0_crop.webp",
    "image": "/images/nearby/chorro-san-ignacio.webp",
    "map": "https://www.google.com/maps/search/?api=1&query=Chorro%20de%20San%20Ignacio%2C%20Ruta%20Provincial%201%2C%20Villa%20Larca%2C%20San%20Luis%2C%20Argentina",
    "summary": [
      "La cascada y el arroyo de un desvío serrano al sur de Villa Larca.",
      "A waterfall and stream on a mountain detour south of Villa Larca.",
      "Cascata e torrente lungo una deviazione a sud di Villa Larca.",
      "拉尔卡镇以南岔路通往的山溪瀑布。"
    ],
    "about": [
      "El arroyo desciende desde la sierra y forma el salto que da nombre al lugar. El sector recreativo de Villa Larca sirve de referencia para el acceso.",
      "The stream descends from the hills and forms the waterfall that gives the site its name. Villa Larca’s recreation area is the reference point for access.",
      "Il torrente scende dalla sierra e forma il salto che dà il nome al luogo. L’area ricreativa di Villa Larca è il riferimento per l’accesso.",
      "溪水从山上下来，形成了这里得名的瀑布。到达时可先以拉尔卡镇休闲区为入口参照。"
    ],
    "visit": [
      "Desde Villa Larca seguí al sur por Ruta 1 y tomá el desvío. Preguntá por el estado del sendero en el acceso; no cruces el arroyo si está crecido.",
      "From Villa Larca take Route 1 south and follow the turnoff. Ask about trail conditions at the entrance and avoid crossing the stream if it is high.",
      "Da Villa Larca segui la Ruta 1 verso sud e prendi la deviazione. Chiedi all’ingresso come si presenta il sentiero ed evita il guado se l’acqua è alta.",
      "从拉尔卡镇沿 1 号省道往南后转入岔路。先在入口询问步道路况，溪水上涨时避免涉水。"
    ]
  },
  {
    "slug": "bajo-de-veliz",
    "name": "Parque Provincial Bajo de Véliz",
    "address": "Ruta Provincial 5 · Santa Rosa del Conlara",
    "province": "San Luis",
    "source": "https://ambiente.sanluis.gov.ar/areas-naturales-protegidas/bajo-de-veliz/",
    "imageSource": "https://ambiente.sanluis.gov.ar/wp-content/uploads/2025/07/Bajo-de-Veliz.jpg",
    "image": "/images/nearby/bajo-de-veliz.webp",
    "map": "https://www.google.com/maps/search/?api=1&query=Parque%20Provincial%20Bajo%20de%20V%C3%A9liz%2C%20Ruta%20Provincial%205%2C%20Santa%20Rosa%20del%20Conlara%2C%20San%20Luis%2C%20Argentina",
    "summary": [
      "Quebrada protegida conocida por sus fósiles paleozoicos.",
      "A protected valley known for its Palaeozoic fossils.",
      "Valle protetta nota per i fossili paleozoici.",
      "以古生代化石闻名的省立峡谷公园。"
    ],
    "about": [
      "La provincia protege este paisaje y sus afloramientos fosilíferos. Mirá los estratos y el cambio de relieve al entrar en la quebrada; las piezas quedan en su lugar.",
      "The province protects the landscape and its fossil-bearing rock. Look at the layers and changing relief as you enter the valley, and leave fossils in place.",
      "La provincia tutela il paesaggio e gli affioramenti fossiliferi. Osserva gli strati e il cambio del rilievo entrando nella valle e lascia i fossili sul posto.",
      "省政府保护峡谷地貌和含化石露头。进谷时可观察岩层和地势变化，化石留在原处。"
    ],
    "visit": [
      "Desde Santa Rosa del Conlara, seguí el desvío al parque. Consultá con la autoridad provincial por accesos y recorridos, sobre todo después de lluvias.",
      "From Santa Rosa del Conlara, take the turnoff toward the park. Check access and available trails with the provincial authority, especially after rain.",
      "Da Santa Rosa del Conlara prendi la deviazione per il parco. Chiedi all’autorità provinciale informazioni su accessi e percorsi, soprattutto dopo la pioggia.",
      "从圣罗萨德尔孔拉拉按路牌转往公园。尤其在雨后，先向省级管理部门查询入口和步道通行情况。"
    ]
  },
  {
    "slug": "dique-san-felipe",
    "name": "Dique San Felipe",
    "address": "Valle del Conlara · San Luis",
    "province": "San Luis",
    "source": "https://visitarsanluis.com/blog/post/dique-san-felipe",
    "imageSource": "https://visitarsanluis.com/storage/app/uploads/public/615/1ac/4f7/6151ac4f7f131889134572.jpg",
    "image": "/images/nearby/dique-san-felipe.webp",
    "map": "https://www.google.com/maps/search/?api=1&query=Dique%20San%20Felipe%2C%20Valle%20del%20Conlara%2C%20San%20Luis%2C%20San%20Luis%2C%20Argentina",
    "summary": [
      "Embalse amplio del Valle del Conlara, con orillas abiertas.",
      "A broad Conlara Valley reservoir with open shores.",
      "Ampio bacino della valle del Conlara, con rive aperte.",
      "孔拉拉河谷里水面宽阔、岸线开敞的水库。"
    ],
    "about": [
      "El embalse es una parada de paisaje y pesca. Desde la costa se aprecia el espacio abierto del valle, muy distinto de las quebradas cerradas del borde serrano.",
      "The reservoir is a stop for landscapes and fishing. From its shore you can see the open valley, a contrast with the enclosed ravines near the mountain ridge.",
      "Il bacino è una tappa per il paesaggio e la pesca. Dalla riva si vede la valle aperta, in contrasto con le gole strette della sierra.",
      "水库适合看风景和钓鱼。从岸边能看到开阔河谷，与山边封闭的狭谷形成对照。"
    ],
    "visit": [
      "Organizá la salida como recorrido del valle. Usá la navegación al murallón para identificar el acceso y consultá las reglas locales antes de pescar o botar una embarcación.",
      "Plan this as a valley outing. Use the dam wall as a navigation reference and check local rules before fishing or launching a boat.",
      "Organizza l’uscita come itinerario nella valle. Usa la diga come riferimento e verifica le regole locali prima di pescare o mettere in acqua un’imbarcazione.",
      "把这里安排为河谷出游的一站。可把坝体作为导航参照，钓鱼或下水前先查看当地规定。"
    ]
  },
  {
    "slug": "balneario-papagayos",
    "name": "Balneario Municipal de Papagayos",
    "address": "Papagayos · San Luis",
    "province": "San Luis",
    "source": "https://visitarsanluis.com/blog/post/balneario-y-camping-municipal-de-papagayos",
    "imageSource": "https://visitarsanluis.com/storage/app/uploads/public/621/cca/6d1/621cca6d1c018195021029.jpg",
    "image": "/images/nearby/balneario-papagayos.webp",
    "map": "https://www.google.com/maps/search/?api=1&query=Balneario%20Municipal%20de%20Papagayos%2C%20Papagayos%2C%20San%20Luis%2C%20San%20Luis%2C%20Argentina",
    "summary": [
      "Camping municipal junto a un arroyo del corredor de los Comechingones.",
      "A municipal campsite beside a stream on the Comechingones route.",
      "Campeggio comunale accanto a un torrente lungo il circuito delle Comechingones.",
      "科梅钦贡南线溪边的市立浴场和露营区。"
    ],
    "about": [
      "El área municipal ofrece una parada de ribera en Papagayos. La arboleda y el arroyo hacen de este sitio una visita de descanso después de recorrer la Ruta 1.",
      "Papagayos’s municipal recreation area offers a place to stop by the stream. The trees and water make it a good break from driving Route 1.",
      "L’area comunale di Papagayos permette una sosta sul torrente. Alberi e acqua offrono una pausa lungo la Ruta 1.",
      "这处镇营休闲区就在溪边。沿 1 号省道开车途中，可在树荫和流水旁休息。"
    ],
    "visit": [
      "Entrá a Papagayos desde Ruta 1 y seguí hasta el acceso del camping municipal. Consultá allí el uso del balneario y las condiciones para acampar.",
      "Turn into Papagayos from Route 1 and continue to the municipal campsite. Ask about pool access and campsite conditions at the entrance.",
      "Dalla Ruta 1 entra a Papagayos e raggiungi il campeggio comunale. Informati all’ingresso sull’uso della piscina e sulle condizioni per campeggiare.",
      "从 1 号省道进帕帕加约斯镇，再到镇营露营区入口。现场询问水池开放和露营条件。"
    ]
  },
  {
    "slug": "dique-boca-del-rio",
    "name": "Dique Boca del Río",
    "address": "Las Tapias · Córdoba",
    "province": "Córdoba",
    "source": "https://cordobaturismo.gov.ar/experiencias/boca-del-rio-un-dique-imperdible-en-las-tapias/",
    "imageSource": "https://cordobaturismo.gov.ar/wp-content/uploads/2019/05/boca-del-rio-2.jpg",
    "image": "/images/nearby/dique-boca-del-rio.webp",
    "map": "https://www.google.com/maps/search/?api=1&query=Dique%20Boca%20del%20R%C3%ADo%2C%20Las%20Tapias%2C%20C%C3%B3rdoba%2C%20C%C3%B3rdoba%2C%20Argentina",
    "summary": [
      "Espejo de agua serrano del lado cordobés de Traslasierra.",
      "A mountain reservoir on the Córdoba side of Traslasierra.",
      "Lago artificiale montano sul versante di Córdoba, in Traslasierra.",
      "位于科尔多瓦省特拉斯拉谢拉一侧的山地水库。"
    ],
    "about": [
      "El dique ocupa un paisaje de laderas bajas y costa recortada. Desde tierra se puede observar el contraste entre la lámina de agua y el monte.",
      "The reservoir sits among low hills and a broken shoreline. From land, look for the contrast between open water and the scrub-covered slopes.",
      "Il bacino è circondato da rilievi bassi e rive frastagliate. Da terra osserva il contrasto tra l’acqua e i pendii coperti di vegetazione.",
      "水库周围是低山和曲折岸线。站在岸上可看开阔水面与灌木山坡的对比。"
    ],
    "visit": [
      "Programá el dique como una salida a Traslasierra. Desde Las Tapias seguí el acceso indicado por Turismo de Córdoba y elegí un tramo público para mirar el agua.",
      "Plan this as a separate trip into Traslasierra. From Las Tapias follow Córdoba Tourism’s access directions and choose a public stretch of shore for the view.",
      "Organizzalo come gita in Traslasierra. Da Las Tapias segui l’accesso indicato da Turismo Córdoba e scegli un tratto pubblico di riva.",
      "把水坝排进特拉斯拉谢拉的一日行程。从拉斯塔皮亚斯按科尔多瓦旅游部门的指引抵达，在公共岸段观景。"
    ]
  },
  {
    "slug": "museo-rocsen",
    "name": "Museo Rocsen",
    "address": "Av. Los Porteños km 5 · Alto de la Quinta, Nono",
    "province": "Córdoba",
    "source": "https://www.museorocsen.org/",
    "imageSource": "https://www.nonoturismo.gob.ar/wp-content/uploads/2016/10/image.png",
    "image": "/images/nearby/museo-rocsen.webp",
    "map": "https://www.google.com/maps/search/?api=1&query=Museo%20Rocsen%2C%20Paraje%20San%20Huberto%2C%20Nono%2C%20C%C3%B3rdoba%2C%20C%C3%B3rdoba%2C%20Argentina",
    "summary": [
      "Colecciones de historia natural, tecnología y vida cotidiana en Traslasierra.",
      "Collections on natural history, technology and everyday life in Traslasierra.",
      "Collezioni di storia naturale, tecnologia e vita quotidiana in Traslasierra.",
      "在特拉斯拉谢拉看自然史、技术和日常生活藏品。"
    ],
    "about": [
      "El museo de Nono reúne objetos de procedencias y épocas diversas. Elegí varias salas antes de empezar para tener tiempo de leer las piezas que más te interesen.",
      "Nono’s museum brings together objects from many places and periods. Choose a few rooms first so you have time for the objects that interest you most.",
      "Il museo di Nono riunisce oggetti di epoche e provenienze diverse. Scegli prima alcune sale per avere tempo per ciò che ti interessa di più.",
      "诺诺的这座博物馆汇集不同时代和地区的物件。先挑几间最感兴趣的展室，再留时间读展品说明。"
    ],
    "visit": [
      "Desde Nono seguí hacia el paraje San Huberto. Consultá horario y entrada con el museo y reservá un bloque amplio para recorrer las salas.",
      "From Nono head toward the San Huberto area. Check museum hours and admission, and leave plenty of time for the galleries.",
      "Da Nono prosegui verso San Huberto. Consulta orari e biglietti del museo e ritaglia tempo per le sale.",
      "从诺诺镇前往圣乌韦托。提前查询博物馆开放与票价，并给展室留出充足时间。"
    ]
  },
  {
    "slug": "capilla-san-antonio",
    "name": "Capilla San Antonio de Padua",
    "address": "Cortaderas · San Luis",
    "province": "San Luis",
    "source": "https://agenciasanluis.com/2024/03/21/928745-cortaderas-disfruto-de-su-fiesta-patronal/",
    "imageSource": "https://agenciasanluis.com/wp-content/uploads/2024/03/418151103_817080130453319_5323857298583305781_n-750x420.jpg",
    "image": "/images/nearby/capilla-san-antonio.webp",
    "map": "https://www.google.com/maps/search/?api=1&query=Capilla%20San%20Antonio%20de%20Padua%2C%20Cortaderas%2C%20San%20Luis%2C%20San%20Luis%2C%20Argentina",
    "summary": [
      "Templo de Cortaderas vinculado a la celebración patronal.",
      "The Cortaderas chapel associated with the town’s patronal feast.",
      "Cappella di Cortaderas legata alla festa patronale.",
      "与科尔塔德拉斯主保庆典相关的小堂。"
    ],
    "about": [
      "La fiesta patronal sitúa la capilla en la vida comunitaria de Cortaderas. Una parada a pie permite recorrer el entorno inmediato del templo.",
      "The patronal feast links the chapel to community life in Cortaderas. A stop on foot lets you see the temple in its immediate setting.",
      "La festa patronale lega la cappella alla vita di Cortaderas. Con una sosta a piedi si apprezza il contesto intorno al tempio.",
      "主保庆典把这座小堂与科尔塔德拉斯社区生活联系起来。步行停留能看清教堂与镇街的关系。"
    ],
    "visit": [
      "Entrá a Cortaderas desde Ruta 1 y confirmá en el mapa que el pin corresponde a Cortaderas. En días de fiesta, dejá libre el paso de la procesión.",
      "Leave Route 1 for Cortaderas and confirm the pin is in that town. On feast days, keep the procession route clear.",
      "Dalla Ruta 1 entra a Cortaderas e verifica che il punto sulla mappa sia nel comune. Nei giorni di festa lascia libero il percorso della processione.",
      "从 1 号省道进入科尔塔德拉斯，确认导航点在该镇。庆典当天请让开游行路线。"
    ]
  },
  {
    "slug": "mundhongo",
    "name": "Mundhongo",
    "address": "Avenida de los Césares · Rincón del Este",
    "province": "San Luis",
    "source": "https://mundhongo.com.ar/mundhongo-presenta-sus-encuentros-fungicos-en-merlo-san-luis/",
    "imageSource": "https://mundhongo.com.ar/wp-content/uploads/2025/11/MundHongo-degustaciones-galeria-1.jpg",
    "image": "/images/nearby/mundhongo.webp",
    "map": "https://www.google.com/maps/search/?api=1&query=Mundhongo%2C%20Avenida%20de%20los%20C%C3%A9sares%2C%20Rinc%C3%B3n%20del%20Este%2C%20San%20Luis%2C%20Argentina",
    "summary": [
      "Una visita dedicada al cultivo y la degustación de hongos.",
      "A visit centred on mushroom growing and tasting.",
      "Una visita dedicata alla coltivazione e degustazione di funghi.",
      "一处以蘑菇种植和品尝为主题的参观点。"
    ],
    "about": [
      "El emprendimiento familiar trabaja con hongos comestibles y ofrece degustaciones. Es una parada que explica cómo se produce y se usa un alimento local.",
      "The family business grows edible mushrooms and offers tastings. The visit shows how a local food is produced and used.",
      "L’impresa familiare coltiva funghi commestibili e propone degustazioni. La visita spiega come si produce e si usa un alimento locale.",
      "这家家庭企业种植食用菌并提供品尝，可了解本地食材从生产到使用的过程。"
    ],
    "visit": [
      "Llegá por Avenida de los Césares y confirmá el encuentro con Mundhongo antes de salir. Combiná la degustación con el Museo Kurteff en el mismo sector.",
      "Follow Avenida de los Césares and confirm the session with Mundhongo before leaving. Pair the tasting with Museo Kurteff in the same area.",
      "Raggiungi Avenida de los Césares e conferma l’incontro con Mundhongo prima di partire. Abbina la degustazione al Museo Kurteff nella stessa zona.",
      "沿 Avenida de los Césares 前往，出发前与 Mundhongo 确认场次。品尝可和同片区的库尔特夫博物馆排在一起。"
    ]
  }
];

export const nearbyRoutes = [
  {
    "label": [
      "Casco histórico de Merlo",
      "Historic Merlo",
      "Centro storico di Merlo",
      "梅洛老城"
    ],
    "places": [
      "plaza-sobremonte",
      "capilla-del-rosario",
      "casa-del-poeta",
      "casa-palmira"
    ]
  },
  {
    "label": [
      "Piedra Blanca",
      "Piedra Blanca",
      "Piedra Blanca",
      "白石区"
    ],
    "places": [
      "biblioteca-lugones",
      "capilla-fatima",
      "el-viejo-molino",
      "museo-lolma",
      "casa-del-bicentenario",
      "algarrobo-abuelo",
      "vinedo-fraterno"
    ]
  },
  {
    "label": [
      "Rincón del Este y Camino al Filo",
      "Rincón del Este and Camino al Filo",
      "Rincón del Este e Camino al Filo",
      "东林孔与山脊公路"
    ],
    "places": [
      "reserva-florofaunistica",
      "mogote-bayo",
      "pasos-malos",
      "museo-kurteff",
      "salto-del-tabaquillo",
      "filo-serrano",
      "mirador-tala-caido",
      "mirador-de-los-condores",
      "balneario-rincon",
      "mundhongo"
    ]
  },
  {
    "label": [
      "Cerro de Oro",
      "Cerro de Oro",
      "Cerro de Oro",
      "金山片区"
    ],
    "places": [
      "monasterio-belen",
      "planetario-merlo",
      "yucat",
      "capilla-sagrada-familia"
    ]
  },
  {
    "label": [
      "Corredor sur por Ruta 1",
      "Southern Route 1",
      "Itinerario meridionale sulla Ruta 1",
      "1 号省道南线"
    ],
    "places": [
      "dique-piscu-yaco",
      "balneario-el-talar",
      "chorro-san-ignacio",
      "balneario-papagayos",
      "capilla-san-antonio"
    ]
  },
  {
    "label": [
      "Valle del Conlara y Traslasierra",
      "Conlara Valley and Traslasierra",
      "Valle del Conlara e Traslasierra",
      "孔拉拉河谷与特拉斯拉谢拉"
    ],
    "places": [
      "bajo-de-veliz",
      "dique-san-felipe",
      "dique-boca-del-rio",
      "museo-rocsen"
    ]
  }
];

export const nearbyLabels = {
  es: { title: "Qué visitar cerca de Villa de Merlo", directory: "Lugares cercanos", about: "Sobre el lugar", access: "Cómo llegar y qué ver", facts: "Datos de la visita", address: "Ubicación", hours: "Horarios", fees: "Tarifas y actividades", source: "Información turística y foto", reviews: "Opiniones de visitantes", map: "Ver ubicación y opiniones en Google Maps", home: "Volver al inicio", languages: "Idiomas", legal: "Enlaces legales", tips: "Preguntas frecuentes" },
  en: { title: "Places to visit near Villa de Merlo", directory: "Nearby attractions", about: "About this place", access: "Getting there and what to see", facts: "Visitor information", address: "Location", hours: "Opening hours", fees: "Admission and activities", source: "Visitor information and photo", reviews: "Visitor reviews", map: "View location and reviews on Google Maps", home: "Back to home", languages: "Languages", legal: "Legal links", tips: "Frequently asked questions" },
  it: { title: "Luoghi da visitare vicino a Villa de Merlo", directory: "Attrazioni nei dintorni", about: "Il luogo", access: "Come arrivare e cosa vedere", facts: "Informazioni per la visita", address: "Posizione", hours: "Orari", fees: "Ingresso e attività", source: "Informazioni turistiche e foto", reviews: "Recensioni dei visitatori", map: "Posizione e recensioni su Google Maps", home: "Torna alla home", languages: "Lingue", legal: "Link legali", tips: "Domande frequenti" },
  zh: { title: "梅洛镇周边景点", directory: "周边游览", about: "关于景点", access: "交通与游览重点", facts: "基本信息", address: "位置", hours: "开放时间", fees: "门票与活动", source: "旅游资料与实景照片来源", reviews: "游客评价", map: "在 Google 地图查看位置与评价", home: "返回首页", languages: "语言", legal: "法律页面", tips: "常见问题" },
};
