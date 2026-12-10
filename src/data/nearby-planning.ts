type Translation = [string, string, string, string];

const visitTypes = {
  "reserve": {
    "name": [
      "Área natural o patrimonio al aire libre",
      "Nature or outdoor heritage site",
      "Area naturale o sito all’aperto",
      "自然或户外遗产景点"
    ],
    "hours": [
      "Organizá la entrada con luz de día y revisá el horario del acceso indicado por el área.",
      "Plan to enter in daylight and check the site's published entry schedule.",
      "Organizza l’ingresso con la luce del giorno e consulta gli orari pubblicati dal sito.",
      "安排白天进入，出发前查看景区入口公告。"
    ],
    "fees": [
      "Revisá si el acceso, el estacionamiento o una actividad tienen condiciones distintas.",
      "Check separately for entry, parking and activity charges.",
      "Controlla separatamente ingresso, parcheggio e attività.",
      "分别查看入园、停车和体验活动的收费安排。"
    ],
    "notice": [
      "Llevá agua y seguí el sendero marcado. Dejá en su lugar las plantas, las piedras y el patrimonio del sitio.",
      "Carry water and stay on marked paths. Leave plants, stones and heritage features where they are.",
      "Porta acqua e segui il sentiero segnato. Lascia sul posto piante, pietre e beni del sito.",
      "带水、走标记步道，保持植物、石块和遗迹原位。"
    ],
    "question": [
      "¿Cómo elijo un tramo corto?",
      "How do I choose a short route?",
      "Come scelgo un percorso breve?",
      "怎样安排短程参观？"
    ],
    "answer": [
      "Tomá el acceso principal como punto de vuelta. Elegí el recorrido corto en el plano del lugar y dejá tiempo para regresar a la entrada.",
      "Use the main entrance as your turnaround reference. Choose the short option on the site map and allow time to get back.",
      "Usa l’ingresso principale come riferimento per il rientro. Scegli il percorso breve sulla mappa e calcola il ritorno.",
      "以主入口作为返回参照，先在现场图上选短线，并预留原路返回时间。"
    ]
  },
  "water": {
    "name": [
      "Ribera, embalse o balneario",
      "Shore, reservoir or recreation area",
      "Riva, diga o area balneare",
      "溪岸、水库或浴场"
    ],
    "hours": [
      "Planeá la visita de ribera con luz de día. Consultá el horario del sector recreativo si vas por la pileta o el camping.",
      "Visit the shore in daylight. Check recreation hours if you are going for the pool or campsite.",
      "Visita la riva di giorno. Controlla gli orari dell’area ricreativa se ti interessano piscina o campeggio.",
      "沿岸游览安排在白天。若专程使用浴池或露营区，先看休闲区开放安排。"
    ],
    "fees": [
      "Consultá en el acceso las tarifas de estacionamiento, camping y actividades que quieras usar.",
      "Ask at the entrance about charges for parking, camping and any activities you plan to use.",
      "Chiedi all’ingresso le tariffe di parcheggio, campeggio e attività.",
      "到入口分别查询停车、露营和打算参加的体验项目费用。"
    ],
    "notice": [
      "Usá las zonas señalizadas. Tras lluvia, evitá las rocas mojadas y los cruces de arroyos crecidos.",
      "Use designated areas. After rain, avoid wet rocks and crossings with high water.",
      "Usa le zone segnalate. Dopo la pioggia evita rocce bagnate e guadi in piena.",
      "在标示开放的范围内活动。雨后避开湿滑岩石和涨水溪段。"
    ],
    "question": [
      "¿Puedo limitar la visita a un paseo junto al agua?",
      "Can I make this just a walk by the water?",
      "Posso fare solo una passeggiata accanto all’acqua?",
      "可以只在水边散步吗？"
    ],
    "answer": [
      "Sí. Desde el acceso seguí el tramo público de ribera y volvé por el mismo lado. Para bañarte, buscá el sector habilitado para ese uso.",
      "Yes. Follow the public section of bank from the entrance and return the same way. For swimming, use a designated area.",
      "Sì. Dall’accesso segui il tratto pubblico di riva e torna dalla stessa parte. Per fare il bagno usa un’area autorizzata.",
      "可以。从入口沿公共岸段往返即可；如果要下水，去标示允许游泳的区域。"
    ]
  },
  "museum": {
    "name": [
      "Museo, centro cultural o parque interpretativo",
      "Museum, cultural venue or interpretive park",
      "Museo, centro culturale o parco didattico",
      "博物馆、文化场馆或解说园区"
    ],
    "hours": [
      "Consultá la franja de visita del día y la hora de último ingreso antes de planear la llegada.",
      "Check the day’s visiting window and last admission before planning your arrival.",
      "Controlla la fascia di visita e l’ultimo ingresso prima di organizzare l’arrivo.",
      "出发前查询当天参观时段和最晚入场时间。"
    ],
    "fees": [
      "Consultá la entrada general y si las actividades, recorridos especiales o talleres se reservan por separado.",
      "Check general admission and whether activities, special visits or workshops are booked separately.",
      "Controlla il biglietto generale e se attività, visite speciali o laboratori si prenotano separatamente.",
      "先查普通入场安排，再确认特别导览、活动或工作坊是否单独预约。"
    ],
    "notice": [
      "Empezá por el sector que más te interese y pedí indicaciones antes de usar flash o tocar piezas.",
      "Start with what interests you most and ask before using flash or touching exhibits.",
      "Inizia da ciò che ti interessa di più e chiedi prima di usare il flash o toccare oggetti.",
      "先看最感兴趣的区域；使用闪光灯或触摸展品前先问工作人员。"
    ],
    "question": [
      "¿Qué hago si llego cerca del cierre?",
      "What if I arrive near closing time?",
      "Cosa fare se arrivo vicino alla chiusura?",
      "快闭馆时才到，怎么安排？"
    ],
    "answer": [
      "Preguntá hasta qué hora se admite el ingreso y elegí una parte prioritaria del recorrido. Reservá una segunda visita si querés leer toda la exposición.",
      "Ask when admission ends and choose a priority section. Set aside a second visit if you want to read the full exhibition.",
      "Chiedi fino a che ora si entra e scegli una parte prioritaria. Dedica una seconda visita se vuoi leggere tutta la mostra.",
      "先问最晚是否还能入馆，再挑最想看的一部分。想细读完整展览，可以另留一次参观。"
    ]
  },
  "hike": {
    "name": [
      "Sendero y cascada",
      "Trail and waterfall",
      "Sentiero e cascata",
      "徒步步道与瀑布"
    ],
    "hours": [
      "Salí con margen para completar el regreso con luz. Acordá la hora con el guía cuando el recorrido lo requiera.",
      "Leave enough daylight for the return and agree on a start time with a guide where required.",
      "Parti con luce sufficiente per il rientro e concorda l’orario con una guida dove richiesta.",
      "按能在天黑前返回来安排出发，须向导的路线先约好集合时间。"
    ],
    "fees": [
      "Consultá el acceso recreativo y, para caminatas con guía, el precio de la excursión por separado.",
      "Check the recreation-area entrance and any guided hike fee separately.",
      "Controlla separatamente l’ingresso all’area ricreativa e il costo della guida.",
      "浴场或保护区入场与向导徒步费用分开询问。"
    ],
    "notice": [
      "Llevá calzado con agarre, agua y abrigo liviano. Reorganizá la salida si hay crecida o el acceso está cerrado.",
      "Bring grippy footwear, water and a light layer. Rearrange if the stream rises or access is closed.",
      "Porta scarpe con presa, acqua e uno strato leggero. Riorganizza l’uscita in caso di piena o accesso chiuso.",
      "带防滑鞋、水和薄外套。遇涨水或入口关闭时改走别处。"
    ],
    "question": [
      "¿Dónde empieza realmente la caminata?",
      "Where does the hike actually start?",
      "Dove inizia effettivamente la camminata?",
      "徒步真正从哪里开始？"
    ],
    "answer": [
      "Usá el mapa de llegada para ir al acceso indicado en la sección de transporte. Allí empieza la caminata; dejá el auto antes de entrar al sendero.",
      "Use the arrival map for the entrance listed under transport. The walk starts there; leave the car before entering the trail.",
      "Usa la mappa di arrivo per l’accesso indicato nei trasporti. La camminata parte da lì; lascia l’auto prima del sentiero.",
      "按交通段落的抵达地图到入口，停好车后再进入步道。"
    ]
  },
  "view": {
    "name": [
      "Mirador serrano",
      "Mountain viewpoint",
      "Belvedere montano",
      "山地观景点"
    ],
    "hours": [
      "Subí con luz de día para ver el valle y dejar margen para bajar. Si querés usar servicios, revisá su horario antes de partir.",
      "Drive up in daylight for the valley view and leave time to descend. Check individual service hours before setting off.",
      "Sali di giorno per la vista sulla valle e calcola la discesa. Controlla gli orari dei servizi prima di partire.",
      "白天上山看河谷，预留下山时间。若要用餐或参加项目，先查服务时段。"
    ],
    "fees": [
      "Distinguí el acceso al mirador de los cargos por estacionamiento, consumición y actividades.",
      "Check viewpoint access separately from parking, food and activity charges.",
      "Distingui l’accesso al belvedere da parcheggio, consumazioni e attività.",
      "观景区开放不等同于停车、用餐或体验项目的收费安排，出发前可分别查询。"
    ],
    "notice": [
      "Llevá abrigo liviano y usá solo los apartaderos habilitados. En la cresta, el viento condiciona el tiempo de permanencia.",
      "Pack a light layer and use designated pull-offs. Wind on the ridge affects how long it is comfortable to stay.",
      "Porta uno strato leggero e usa le piazzole autorizzate. Sul crinale il vento condiziona la durata della sosta.",
      "带薄外套，只在指定区域停靠。山脊风大时可缩短停留。"
    ],
    "question": [
      "¿Conviene subir cuando ya empieza a oscurecer?",
      "Should I drive up as it is getting dark?",
      "Conviene salire quando comincia a fare buio?",
      "傍晚天快黑时还值得上山吗？"
    ],
    "answer": [
      "Planeá la subida y el regreso con luz. Si vas por el atardecer, elegí antes el sector donde estacionar y guardá tiempo para bajar.",
      "Plan the drive up and down in daylight. If going for sunset, choose where to park beforehand and allow time for the descent.",
      "Pianifica salita e discesa con luce. Per il tramonto scegli prima dove parcheggiare e calcola il rientro.",
      "尽量把往返排在有光线的时候。专程去看日落，先选好停车区，并给下山留出时间。"
    ]
  },
  "faith": {
    "name": [
      "Capilla o patrimonio religioso",
      "Chapel or religious heritage site",
      "Cappella o patrimonio religioso",
      "小堂或宗教遗产"
    ],
    "hours": [
      "Reservá la vista exterior para el día. Para entrar, organizá la visita en torno a las celebraciones y al horario de atención.",
      "See the exterior in daylight. Plan interior access around services and visiting hours.",
      "Visita l’esterno di giorno. Organizza l’accesso all’interno secondo funzioni e orari di visita.",
      "白天可看外观；若要入内，按礼拜和接待时段安排。"
    ],
    "fees": [
      "El exterior se observa desde el acceso público. Consultá al templo para visitas interiores o especiales.",
      "View the exterior from the public approach. Ask the church about interior or special visits.",
      "Osserva l’esterno dallo spazio pubblico. Chiedi alla chiesa per visite interne o speciali.",
      "从公共通道可看外观。室内或特别参观安排可直接向堂方查询。"
    ],
    "notice": [
      "Mantené libre la puerta durante las celebraciones. Guardá el flash y bajá la voz en el interior.",
      "Keep the doorway clear during services. Put away the flash and speak quietly inside.",
      "Lascia libera la porta durante le funzioni. Spegni il flash e abbassa la voce all’interno.",
      "宗教活动时给门口留出通道，入内轻声交谈并关闭闪光灯。"
    ],
    "question": [
      "¿Qué puedo ver si el interior está cerrado?",
      "What can I see if the interior is closed?",
      "Cosa posso vedere se l’interno è chiuso?",
      "室内关闭时还能看什么？"
    ],
    "answer": [
      "Usá el espacio público frente al templo para observar su fachada y su relación con la calle o la plaza. Luego seguí a la parada vecina de la guía.",
      "From public space in front, look at the facade and its relationship with the street or square, then continue to the nearby stop in this guide.",
      "Dallo spazio pubblico osserva la facciata e il rapporto con strada o piazza, poi prosegui alla tappa vicina.",
      "从公共空间看正面以及与街道或广场的布局关系，再接上本页推荐的同片区下一站。"
    ]
  },
  "scheduled": {
    "name": [
      "Experiencia con sesión o visita organizada",
      "Scheduled experience or organised visit",
      "Esperienza a orario o visita organizzata",
      "按场次安排的参观体验"
    ],
    "hours": [
      "Organizá la llegada según el turno o la actividad ofrecida por el establecimiento.",
      "Plan arrival around the session or activity offered by the venue.",
      "Organizza l’arrivo in base al turno o all’attività proposta dalla struttura.",
      "按场馆提供的场次和集合时间安排行程。"
    ],
    "fees": [
      "Consultá al anfitrión qué incluye la sesión y si hay actividades o degustaciones con otro precio.",
      "Ask the host what the session includes and whether additional activities or tastings cost extra.",
      "Chiedi cosa include la sessione e se attività o degustazioni aggiuntive hanno un altro prezzo.",
      "向运营方问清场次包含什么、加选活动或品尝是否另收费。"
    ],
    "notice": [
      "Llegá con margen para ubicar el acceso y seguí las indicaciones del equipo durante la actividad.",
      "Allow time to find the entrance and follow staff directions during the activity.",
      "Arriva con tempo per trovare l’accesso e segui le indicazioni del personale.",
      "留出寻找入口的时间，活动中按工作人员指引行动。"
    ],
    "question": [
      "¿Cómo organizo esta visita si viajo en grupo?",
      "How should I plan this visit for a group?",
      "Come organizzo la visita per un gruppo?",
      "多人同行怎么安排场次？"
    ],
    "answer": [
      "Indicá al anfitrión cuántas personas van y sus edades. Confirmá turno, punto de encuentro y qué incluye la actividad antes de viajar.",
      "Tell the host your group size and ages. Confirm the session, meeting point and inclusions before setting out.",
      "Comunica numero ed età dei partecipanti. Conferma turno, punto d’incontro e cosa include l’attività prima di partire.",
      "把人数和年龄告诉运营方，出发前确认场次、集合点和活动包含的项目。"
    ]
  }
} as const;

interface VisitPlan {
  kind: keyof typeof visitTypes;
  minutes: string;
  tip: Translation;
  hours?: Translation;
  fees?: Translation;
  source?: string;
}

const plans: Record<string, VisitPlan> = {
  "reserva-florofaunistica": {
    "kind": "reserve",
    "minutes": "60–90",
    "tip": [
      "Empezá por el arroyo y reservá el trekking a la cascada como salida distinta.",
      "Start at the stream and plan the waterfall hike as a separate outing.",
      "Inizia dal torrente e organizza la camminata alla cascata come uscita separata.",
      "先走溪边短线，把瀑布徒步另排一个时段。"
    ],
    "hours": [
      "La ficha municipal sitúa a las 11:00 la actividad de observación del águila mora; es un horario de actividad, distinto del acceso general.",
      "The municipal listing gives 11:00 for the black-chested buzzard-eagle activity, a scheduled activity within the reserve.",
      "La scheda comunale indica le 11:00 per l’attività di osservazione dell’aquila mora, un appuntamento all’interno della riserva.",
      "镇旅游资料列明黑胸鵟雕观察活动在 11:00。这个时间是活动场次。"
    ],
    "fees": [
      "Ingreso a la reserva gratuito; aporte vehicular voluntario. Las excursiones guiadas se contratan aparte.",
      "Free reserve entry with a voluntary vehicle contribution. Guided trips are booked separately.",
      "Ingresso gratuito con contributo per veicolo volontario. Le escursioni guidate si prenotano a parte.",
      "保护区免费，车辆可自愿付费；向导行程另行预约。"
    ],
    "source": "https://villademerlotur.com/como-moverse-en-la-ciudad/vehiculo-propio/"
  },
  "el-viejo-molino": {
    "kind": "reserve",
    "minutes": "30–60",
    "tip": [
      "Buscá primero la sombra y la ribera, luego acercate a los restos del molino por el paso señalizado.",
      "Start by the shaded bank, then take the marked approach to the mill remains.",
      "Inizia dalla riva ombreggiata e raggiungi i resti del mulino dal percorso segnalato.",
      "先到树荫下的溪岸，再循标示通道观察磨坊遗址。"
    ],
    "fees": [
      "Entrada gratuita.",
      "Free admission.",
      "Ingresso gratuito.",
      "免费入园。"
    ],
    "source": "https://villademerlotur.com/como-moverse-en-la-ciudad/vehiculo-propio/"
  },
  "mogote-bayo": {
    "kind": "reserve",
    "minutes": "40–180",
    "tip": [
      "Elegí el sendero en el ingreso según el desnivel y el tiempo que te quede hasta el cierre.",
      "Choose a trail at the entrance based on the climb and time left before closing.",
      "Scegli il sentiero all’ingresso in base al dislivello e al tempo prima della chiusura.",
      "在入口按爬升和离闭园的时间选路线。"
    ],
    "fees": [
      "Entrada y senderos autoguiados gratuitos.",
      "Free entry and self-guided trails.",
      "Ingresso e sentieri autoguidati gratuiti.",
      "入园和自助步道免费。"
    ],
    "source": "https://villademerlotur.com/como-moverse-en-la-ciudad/vehiculo-propio/"
  },
  "pasos-malos": {
    "kind": "water",
    "minutes": "30–60",
    "tip": [
      "Para una visita corta, quedate junto al arroyo; una caminata a las cascadas requiere otro bloque de tiempo.",
      "For a short visit, stay by the stream; allow a separate block for a waterfall hike.",
      "Per una visita breve resta lungo il torrente; dedica un altro blocco alla camminata verso le cascate.",
      "短访就沿溪散步，若要走到上游瀑布，另留徒步时间。"
    ],
    "fees": [
      "Turismo municipal informa un cargo por estacionamiento junto al acceso al arroyo.",
      "The municipal tourism office lists a parking charge by the stream access.",
      "L’ufficio turistico comunale indica un costo di parcheggio presso l’accesso al torrente.",
      "镇旅游部门列明溪边入口停车收费。"
    ],
    "source": "https://villademerlotur.com/como-moverse-en-la-ciudad/vehiculo-propio/"
  },
  "museo-lolma": {
    "kind": "museum",
    "minutes": "45–60",
    "tip": [
      "Empezá por la colección cotidiana: la loza, las radios y las cámaras dan contexto antes de ver el fósil.",
      "Start with the everyday collection. Tableware, radios and cameras set the scene before the fossil.",
      "Inizia dalle collezioni quotidiane: stoviglie, radio e fotocamere danno contesto prima del fossile.",
      "先看餐具、收音机和相机这些生活用品，再去看化石。"
    ]
  },
  "casa-del-bicentenario": {
    "kind": "museum",
    "minutes": "30–60",
    "tip": [
      "Si vas por un taller o una muestra, empezá por la cartelera; si vas por el arroyo, combiná la visita con El Viejo Molino.",
      "Start at the programme board for a workshop or exhibition. For the stream, pair the stop with El Viejo Molino.",
      "Parti dal programma per un laboratorio o una mostra. Per il torrente abbina El Viejo Molino.",
      "为工作坊或展览而来，先看当日告示；想走溪边，就和旧磨坊排在一起。"
    ]
  },
  "museo-kurteff": {
    "kind": "museum",
    "minutes": "45–75",
    "tip": [
      "Buscá las uniones, repujados y cambios de color entre las esculturas de cobre y bronce.",
      "Look for joins, relief work and colour differences in the copper and bronze sculptures.",
      "Cerca giunzioni, sbalzi e variazioni di colore nelle sculture di rame e bronzo.",
      "看铜与青铜雕塑的接缝、浮雕和色泽差别。"
    ]
  },
  "salto-del-tabaquillo": {
    "kind": "hike",
    "minutes": "180–240",
    "tip": [
      "Dejá una mañana para el recorrido guiado y separá la hora de regreso de la subida al Filo.",
      "Set aside a morning for the guided walk and leave a buffer before driving up to the ridge.",
      "Riserva una mattinata alla camminata guidata e lascia tempo prima di salire al crinale.",
      "给持证向导带领的徒步留一上午，返程后再单独安排上山脊。"
    ],
    "fees": [
      "La caminata con guía habilitado se contrata por separado del acceso a la reserva.",
      "Book the licensed-guide hike separately from reserve admission.",
      "La camminata con guida abilitata si prenota separatamente dall’ingresso alla riserva.",
      "持证向导徒步费用与保护区入场分开。"
    ]
  },
  "filo-serrano": {
    "kind": "view",
    "minutes": "20–40",
    "tip": [
      "Con buena visibilidad, compará desde la cresta los valles de ambos lados antes de seguir al complejo de los Cóndores.",
      "In clear weather, compare the valleys on both sides of the ridge before continuing to the Cóndores complex.",
      "Con buona visibilità confronta le valli ai due lati del crinale prima di proseguire verso il complesso dei Cóndores.",
      "天气通透时先从山脊对照两侧河谷，再继续去神鹰观景区。"
    ]
  },
  "capilla-del-rosario": {
    "kind": "faith",
    "minutes": "20–40",
    "tip": [
      "Hacé primero la vuelta exterior para leer la fachada y el volumen de adobe desde la plaza.",
      "Walk around the outside first to see the facade and the adobe structure from the square.",
      "Fai prima il giro esterno per leggere la facciata e il volume in adobe dalla piazza.",
      "先在广场一侧绕看外观，再观察土坯建筑的整体体量。"
    ]
  },
  "casa-del-poeta": {
    "kind": "museum",
    "minutes": "45–75",
    "tip": [
      "Dejá tiempo para los manuscritos y después mirá desde el patio cómo se organizan los ambientes de la antigua casa.",
      "Allow time for the manuscripts, then use the courtyard to understand the layout of the old house.",
      "Dedica tempo ai manoscritti e osserva dal cortile la disposizione degli ambienti della vecchia casa.",
      "给手稿留足阅读时间，再从院子看旧居各房间的布局。"
    ]
  },
  "casa-palmira": {
    "kind": "museum",
    "minutes": "30–60",
    "tip": [
      "Entrá por la muestra del día y compará cómo artistas locales trabajan el paisaje con distintas técnicas.",
      "Start with the current exhibition and compare how local artists depict the landscape in different media.",
      "Inizia dalla mostra del giorno e confronta come gli artisti locali rendono il paesaggio con tecniche diverse.",
      "先看当期展览，对照本地艺术家怎样用不同技法表现山地风景。"
    ]
  },
  "algarrobo-abuelo": {
    "kind": "reserve",
    "minutes": "20–45",
    "tip": [
      "Hacé dos paradas alrededor del perímetro para ver cómo cambia la silueta de las ramas bajas.",
      "Stop twice around the perimeter to see how the low branches change silhouette.",
      "Fermati in due punti del perimetro per vedere come cambia il profilo dei rami bassi.",
      "沿保护边界停两次，从不同方向看低伸树枝的轮廓。"
    ],
    "fees": [
      "Entrada gratuita desde noviembre de 2026, según la fundación administradora.",
      "Free admission since November 2026, according to the managing foundation.",
      "Ingresso gratuito da novembre 2026, secondo la fondazione che gestisce il sito.",
      "管理基金会宣布自 2026 年 11 月起免费入园。"
    ]
  },
  "mirador-tala-caido": {
    "kind": "view",
    "minutes": "15–30",
    "tip": [
      "Dale unos minutos extra a la vista del valle después de la foto con el cartel de Merlo.",
      "After the photo by the Merlo sign, allow a few extra minutes for the valley view.",
      "Dopo la foto con la scritta Merlo dedica ancora qualche minuto alla vista della valle.",
      "在梅洛标志前拍完照，再留几分钟看河谷。"
    ],
    "fees": [
      "Acceso gratuito al mirador y a los senderos autoguiados.",
      "Free access to the viewpoint and self-guided paths.",
      "Accesso gratuito al belvedere e ai sentieri autoguidati.",
      "观景台和自助步道免费开放。"
    ],
    "source": "https://villademerlotur.com/como-moverse-en-la-ciudad/vehiculo-propio/"
  },
  "mirador-de-los-condores": {
    "kind": "view",
    "minutes": "45–90",
    "tip": [
      "Primero mirá la quebrada desde el balcón; reservá otro tramo del día si vas a sumar una actividad del operador.",
      "Look across the ravine from the balcony first; allow more time for an operator-run activity.",
      "Guarda prima la gola dal balcone e dedica altro tempo a un’attività dell’operatore.",
      "先从露台看峡谷；打算参加运营方的体验项目，再另外留时间。"
    ],
    "fees": [
      "El complejo cobra entrada. Consultá en recepción cómo se aplica a la consumición y qué actividades tienen tarifa propia.",
      "The complex charges admission. Ask reception how it applies to café purchases and which activities are priced separately.",
      "Il complesso prevede un ingresso a pagamento. Chiedi in reception come si applica alle consumazioni e quali attività hanno un prezzo separato.",
      "观景综合区收门票。到接待处确认门票如何抵扣餐饮、哪些活动另收费。"
    ],
    "source": "https://visitarsanluis.com/localidad/villa-de-merlo/mirador-de-los-condores"
  },
  "balneario-rincon": {
    "kind": "water",
    "minutes": "45–90",
    "tip": [
      "Elegí el sector de sombra antes de bajar a la pileta; el arroyo Juan Pérez es la referencia para orientarte.",
      "Pick a shaded spot before heading to the pool. Juan Pérez stream is the landmark for orientation.",
      "Scegli un punto all’ombra prima della piscina; il torrente Juan Pérez è il riferimento.",
      "去水池前先找树荫休息点，以胡安·佩雷斯溪辨认浴场方位。"
    ]
  },
  "monasterio-belen": {
    "kind": "faith",
    "minutes": "20–45",
    "tip": [
      "Dejá el paseo principal para la capilla y el espacio de atención abierto al público.",
      "Keep the main visit to the chapel and the visitor reception area that is open.",
      "Dedica la visita principale alla cappella e all’area di accoglienza aperta al pubblico.",
      "以小堂和开放的接待区为主要参观范围。"
    ]
  },
  "planetario-merlo": {
    "kind": "scheduled",
    "minutes": "60–120",
    "tip": [
      "Organizá la llegada alrededor de la charla y quedate para la observación guiada.",
      "Plan your arrival around the talk and stay for guided observing.",
      "Organizza l’arrivo in base alla conferenza e fermati per l’osservazione guidata.",
      "按讲座安排到场，再留下参加工作人员带领的观测。"
    ]
  },
  "yucat": {
    "kind": "museum",
    "minutes": "90–120",
    "tip": [
      "Si viajás con chicos, hacé el circuito a ritmo de las estaciones y escuchá el audio antes de pasar de escena.",
      "With children, take the stations at their pace and play the audio before moving between scenes.",
      "Con bambini segui il ritmo delle tappe e ascolta l’audio prima di cambiare scena.",
      "带孩子时按站点节奏参观，每个场景听完讲解再往下一站。"
    ],
    "hours": [
      "Marzo–diciembre: jueves a sábado 10:00–17:30; enero–febrero: todos los días 10:00–13:00 y 17:00–20:30. Cierra con lluvia.",
      "March–December: Thu–Sat 10:00–17:30; January–February: daily 10:00–13:00 and 17:00–20:30. Closed in rain.",
      "Marzo–dicembre: gio–sab 10:00–17:30; gennaio–febbraio: tutti i giorni 10:00–13:00 e 17:00–20:30. Chiuso con pioggia.",
      "3–12 月周四至周六 10:00–17:30；1–2 月每天 10:00–13:00、17:00–20:30。雨天关闭。"
    ],
    "fees": [
      "Tarifa publicada en diciembre de 2026: adultos ARS 20.000, de 5 a 12 años ARS 15.000 y hasta 4 años gratis. Tiro con arco aparte.",
      "December 2026 published prices: adults ARS 20,000, ages 5–12 ARS 15,000 and ages 0–4 free. Archery is separate.",
      "Tariffe pubblicate a dicembre 2026: adulti ARS 20.000, 5–12 anni ARS 15.000 e fino a 4 anni gratis. Tiro con l’arco a parte.",
      "2026 年 12 月公布票价：成人 20,000 阿根廷比索，5–12 岁 15,000，4 岁及以下免费。射箭另收费。"
    ],
    "source": "https://www.yucatparquetematico.com.ar/informacion-practica/"
  },
  "capilla-sagrada-familia": {
    "kind": "faith",
    "minutes": "15–30",
    "tip": [
      "Combiná la pequeña fachada con la plaza de Cerro de Oro como una sola vuelta a pie.",
      "Pair the small chapel front and Cerro de Oro square in one short walk.",
      "Abbina la piccola facciata e la piazza di Cerro de Oro in una sola passeggiata.",
      "把小堂正面和金山广场串成一段短步行。"
    ]
  },
  "vinedo-fraterno": {
    "kind": "scheduled",
    "minutes": "45–90",
    "tip": [
      "Si elegís degustación, dejá tiempo para caminar entre las hileras antes de sentarte a probar los vinos.",
      "If tasting, leave time to walk by the vine rows before sitting down to try the wines.",
      "Se scegli la degustazione, lascia tempo per i filari prima di assaggiare i vini.",
      "如预约品鉴，坐下来尝酒前先留一点时间看葡萄藤。"
    ]
  },
  "dique-piscu-yaco": {
    "kind": "water",
    "minutes": "60–120",
    "tip": [
      "Empezá con la orilla; si contratás kayak u otra actividad, regresá al sector de prestadores.",
      "Start along the shore; return to the operator area if hiring a kayak or joining another activity.",
      "Inizia dalla riva e torna agli operatori se vuoi noleggiare un kayak o fare un’altra attività.",
      "先沿岸散步；租皮划艇或参加其他项目时，再回运营服务区。"
    ],
    "fees": [
      "Se cobra ingreso vehicular; los prestadores cotizan sus actividades aparte.",
      "There is a vehicle entry charge. Operators price their own activities separately.",
      "L’ingresso in auto è a pagamento; gli operatori applicano tariffe separate alle attività.",
      "车辆入场收费，水上活动由各运营方另行定价。"
    ],
    "source": "https://villademerlotur.com/como-moverse-en-la-ciudad/vehiculo-propio/"
  },
  "balneario-el-talar": {
    "kind": "water",
    "minutes": "60–120",
    "tip": [
      "Si vas con familia, elegí entre una parada de pileta y una salida de caminata, con tiempos separados.",
      "With family, choose between a pool stop and a hike, or allow separate time for each.",
      "In famiglia scegli tra una sosta in piscina e una camminata, oppure dedica un tempo separato a ciascuna.",
      "亲子游先选浴池休息或溪边徒步；两样都做就分开预留时间。"
    ],
    "fees": [
      "El complejo cobra ingreso. Consultá en recepción la modalidad de camping o el pase de día.",
      "The complex charges admission. Ask at reception about day and camping access.",
      "Il complesso prevede l’ingresso a pagamento. Chiedi in reception accesso giornaliero o campeggio.",
      "综合区收取入场费。日间游览及露营方式可在接待处查询。"
    ],
    "source": "https://villademerlotur.com/como-moverse-en-la-ciudad/vehiculo-propio/"
  },
  "chorro-san-ignacio": {
    "kind": "hike",
    "minutes": "90–150",
    "tip": [
      "Usá el complejo municipal como inicio y concentrá la salida en el salto principal si es tu primera visita.",
      "Start at the municipal complex and focus on the main falls on a first visit.",
      "Parti dal complesso comunale e alla prima visita concentrati sulla cascata principale.",
      "从市营综合区出发，第一次来先走到主瀑布即可。"
    ],
    "fees": [
      "El complejo municipal cobra ingreso según el circuito turístico de Merlo.",
      "Merlo’s tourism office lists an entry charge for the municipal complex.",
      "L’ufficio turistico di Merlo indica l’ingresso a pagamento al complesso comunale.",
      "梅洛旅游部门列明拉尔卡市营综合区入场收费。"
    ],
    "source": "https://villademerlotur.com/como-moverse-en-la-ciudad/vehiculo-propio/"
  },
  "bajo-de-veliz": {
    "kind": "reserve",
    "minutes": "90–150",
    "tip": [
      "Concentrá la primera visita en los sectores autorizados donde se distinguen las capas de roca.",
      "For a first visit, focus on authorised sections where the rock layers stand out.",
      "Alla prima visita concentrati sui settori consentiti dove si distinguono gli strati di roccia.",
      "初次来先挑能看清岩层的开放区段。"
    ]
  },
  "dique-san-felipe": {
    "kind": "water",
    "minutes": "30–75",
    "tip": [
      "Usá el murallón como punto de orientación y elegí un solo tramo de costa si hacés una parada breve.",
      "Use the dam wall to orient yourself and choose one section of shore for a short stop.",
      "Usa la diga come riferimento e scegli un solo tratto di riva se fai una sosta breve.",
      "用坝墙定位，短停只走一段岸边即可。"
    ]
  },
  "balneario-papagayos": {
    "kind": "water",
    "minutes": "45–90",
    "tip": [
      "Para una visita corta, recorré la arboleda y la pileta antes de seguir por Ruta 1.",
      "For a short visit, see the trees and pool before continuing along Route 1.",
      "Per una visita breve passa tra gli alberi e la piscina prima di riprendere la Ruta 1.",
      "短访可先看树荫区和浴池，再接 1 号省道。"
    ]
  },
  "dique-boca-del-rio": {
    "kind": "water",
    "minutes": "45–90",
    "tip": [
      "Hacé una vuelta corta por la costa pública y mirá cómo las lomas enmarcan el agua.",
      "Take a short walk along the public shore and see how the hills frame the water.",
      "Fai una passeggiata sulla riva pubblica e osserva come le colline incorniciano l’acqua.",
      "沿开放岸线短走一段，看低丘如何围出水面。"
    ]
  },
  "museo-rocsen": {
    "kind": "museum",
    "minutes": "120–180",
    "tip": [
      "Elegí las salas prioritarias al entrar. Podés alternar una colección científica con otra de vida cotidiana.",
      "Pick priority galleries on arrival. Alternate a science collection with one on everyday life.",
      "Scegli le sale prioritarie all’ingresso. Alterna una collezione scientifica e una sulla vita quotidiana.",
      "进馆先选重点展室，可以把科学收藏和生活器物交替着看。"
    ],
    "hours": [
      "Abre todos los días. Marzo–diciembre 10:00–18:00 (último ingreso 17:30); enero–febrero 10:00–19:00 (último ingreso 18:30).",
      "Open daily. March–December 10:00–18:00 (last entry 17:30); January–February 10:00–19:00 (last entry 18:30).",
      "Aperto ogni giorno. Marzo–dicembre 10:00–18:00 (ultimo ingresso 17:30); gennaio–febbraio 10:00–19:00 (ultimo ingresso 18:30).",
      "每天开放。3–12 月 10:00–18:00，17:30 停止入馆；1–2 月 10:00–19:00，18:30 停止入馆。"
    ],
    "fees": [
      "Diciembre de 2026: entrada general desde los 18 años ARS 32.000; 11–17 años ARS 10.000; 0–10 años gratis. La fundación publica las demás categorías.",
      "December 2026: general admission ages 18+ ARS 32,000; ages 11–17 ARS 10,000; ages 0–10 free. The foundation lists other categories.",
      "Dicembre 2026: ingresso dai 18 anni ARS 32.000; 11–17 anni ARS 10.000; 0–10 anni gratis. La fondazione pubblica le altre categorie.",
      "2026 年 12 月：18 岁及以上普通票 32,000 阿根廷比索，11–17 岁 10,000，0–10 岁免费。其他票种见基金会公告。"
    ],
    "source": "https://www.museorocsen.org/"
  },
  "capilla-san-antonio": {
    "kind": "faith",
    "minutes": "15–30",
    "tip": [
      "Empezá por la fachada y usá la calle como referencia antes de seguir hacia el corredor sur.",
      "Start at the front and take in its street setting before continuing along the southern route.",
      "Inizia dalla facciata e osserva il suo rapporto con la strada prima di riprendere l’itinerario meridionale.",
      "先看外观和它在镇街上的位置，再接着走南线。"
    ]
  },
  "capilla-fatima": {
  "kind": "faith",
  "minutes": "15–25",
  "tip": [
    "Encuadrá el arco y el campanario desde un lateral del frente, sin bloquear la puerta.",
    "Frame the arch and bell tower from one side of the façade, leaving the doorway clear.",
    "Inquadra arco e campanile da un lato della facciata, lasciando libero l’ingresso.",
    "从正面略偏一侧同时拍拱门和钟楼，给入口留出通道。"
  ],
  "fees": [
    "La fachada se ve desde la calle. Para entrar, consultá el horario del templo.",
    "The façade is visible from the street. Check the chapel’s opening arrangements for an interior visit.",
    "La facciata si vede dalla strada. Per entrare consulta gli orari della cappella.",
    "在街上即可看外观，入内请先查看小堂开放安排。"
  ]
},
  "biblioteca-lugones": {
  "kind": "scheduled",
  "minutes": "20–40",
  "tip": [
    "Desde la vereda encuadrá la fachada rosada y el borde del techo. Pedí permiso para hacer fotos adentro.",
    "From the pavement, frame the pink façade and roofline. Ask before taking indoor photos.",
    "Dal marciapiede inquadra la facciata rosa e il profilo del tetto. Chiedi il permesso per fotografare all’interno.",
    "从人行道拍粉色正面和屋檐，室内拍照先征求同意。"
  ],
  "fees": [
    "Consultá a la biblioteca por el acceso a la sala y las condiciones de préstamo.",
    "Ask the library about reading-room access and borrowing arrangements.",
    "Chiedi alla biblioteca come accedere alla sala e quali sono le condizioni di prestito.",
    "阅览室入场和借阅条件请联系图书馆。"
  ]
},
  "plaza-sobremonte": {
  "kind": "reserve",
  "minutes": "20–30",
  "tip": [
    "Desde un borde de la plaza encuadrá el paseo y las farolas con la capilla al fondo.",
    "Frame the path and lamps from the edge of the square, with the chapel behind them.",
    "Dal bordo della piazza inquadra il viale e i lampioni con la cappella sullo sfondo.",
    "从广场边缘把步道和路灯放在前景，小堂放在远处。"
  ],
  "fees": [
    "Acceso libre a la plaza pública.",
    "The public square is free to enter.",
    "L’accesso alla piazza pubblica è gratuito.",
    "公共广场免费进入。"
  ]
},
  "mundhongo": {
    "kind": "scheduled",
    "minutes": "45–75",
    "tip": [
      "Elegí una sesión de degustación y pedí que expliquen de qué forma se preparan los hongos que vas probando.",
      "Pick a tasting session and ask how the mushrooms you sample are prepared.",
      "Scegli una degustazione e chiedi come vengono preparati i funghi che assaggi.",
      "选一个品尝场次，边尝边问不同菌菇是怎么做的。"
    ]
  }
};

export function getVisitPlan(slug: string) {
  const plan = plans[slug];
  return { ...plan, type: visitTypes[plan.kind] };
}
