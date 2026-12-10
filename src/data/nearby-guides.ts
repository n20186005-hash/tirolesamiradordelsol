type Translations = [string, string, string, string];

const management = {
  "plaza-sobremonte": [
  "La Municipalidad de Villa de Merlo intervino en la renovación de la plaza pública.",
  "Villa de Merlo Municipality took part in renovating this public square.",
  "Il Comune di Villa de Merlo ha partecipato al rinnovo della piazza pubblica.",
  "梅洛镇政府参与了这处公共广场的翻修。"
],
  "biblioteca-lugones": [
  "La Biblioteca Popular Lugones atiende consultas sobre la sala y sus servicios.",
  "Biblioteca Popular Lugones handles enquiries about the reading room and its services.",
  "La Biblioteca Popular Lugones risponde alle domande sulla sala e sui servizi.",
  "阅览室和服务由卢戈内斯民众图书馆接待咨询。"
],
  "capilla-fatima": [
  "Es una capilla católica. La Secretaría de Turismo de Villa de Merlo publica su ficha de visita.",
  "This is a Catholic chapel. Villa de Merlo’s tourism office publishes its visitor information.",
  "È una cappella cattolica. L’ufficio turistico di Villa de Merlo pubblica la scheda di visita.",
  "这里是天主教小堂，梅洛镇旅游局提供参观资料。"
],
  "municipalReserve": [
    "La Municipalidad de Villa de Merlo gestiona esta reserva natural municipal.",
    "Villa de Merlo Municipality manages this municipal nature reserve.",
    "Il Comune di Villa de Merlo gestisce questa riserva naturale comunale.",
    "这处市立自然保护区由梅洛镇政府管理。"
  ],
  "provincialReserve": [
    "La Provincia de San Luis gestiona el área natural protegida a través de su autoridad ambiental.",
    "The Province of San Luis manages the protected area through its environmental authority.",
    "La Provincia di San Luis gestisce l’area protetta tramite la propria autorità ambientale.",
    "这处自然保护区由圣路易斯省政府通过省级环境主管部门管理。"
  ],
  "municipalCulture": [
    "El área de Cultura de la Municipalidad de Villa de Merlo publica la programación y la información de visita de este espacio cultural.",
    "Villa de Merlo Municipality’s Culture Department publishes the programme and visitor information for this cultural venue.",
    "L’ufficio Cultura del Comune di Villa de Merlo pubblica il programma e le informazioni per visitare questo spazio culturale.",
    "梅洛镇政府文化部门发布这处文化场馆的活动和参观信息。"
  ],
  "provincialCulture": [
    "La Casa del Poeta forma parte del área de Cultura de la Provincia de San Luis, que mantiene su programación cultural.",
    "The Casa del Poeta is part of the Province of San Luis Culture Department, which runs its cultural programme.",
    "La Casa del Poeta fa parte dell’area Cultura della Provincia di San Luis, che ne cura il programma culturale.",
    "诗人故居隶属圣路易斯省文化部门，由该部门负责文化活动安排。"
  ],
  "waterfall": [
    "El acceso de la excursión pasa por la Reserva Florofaunística, gestionada por la Municipalidad de Villa de Merlo. La caminata hasta la cascada se realiza con un guía habilitado.",
    "The hike starts in Reserva Florofaunística, which Villa de Merlo Municipality manages. A licensed guide leads the walk to the waterfall.",
    "L’escursione parte dalla Reserva Florofaunística, gestita dal Comune di Villa de Merlo. Il percorso fino alla cascata si fa con una guida abilitata.",
    "瀑布徒步从梅洛镇政府管理的东林孔保护区出发，须由持证向导带领。"
  ],
  "rinconPool": [
    "El balneario forma parte de los espacios recreativos municipales de Villa de Merlo.",
    "The recreation area is one of Villa de Merlo Municipality’s public recreation sites.",
    "L’area balneare fa parte degli spazi ricreativi comunali di Villa de Merlo.",
    "东林孔浴场属于梅洛镇政府的公共休闲设施。"
  ],
  "talarPool": [
    "La Municipalidad de Los Molles informa sobre el acceso y los servicios del balneario y camping El Talar.",
    "Los Molles Municipality provides access and service information for the El Talar pool and campsite.",
    "Il Comune di Los Molles fornisce indicazioni su accesso e servizi dell’area balneare e del campeggio El Talar.",
    "洛斯莫列斯镇政府发布 El Talar 浴场及露营区的开放与服务信息。"
  ],
  "papagayosPool": [
    "El balneario y camping es un espacio recreativo municipal de Papagayos.",
    "The pool and campsite are part of Papagayos’s municipal recreation area.",
    "L’area balneare e il campeggio sono uno spazio ricreativo comunale di Papagayos.",
    "浴场与露营区属于帕帕加约斯镇的公共休闲设施。"
  ],
  "monastery": [
    "La comunidad del Monasterio de Belén recibe a visitantes en la capilla y en los espacios que destina al público.",
    "The Monasterio de Belén community receives visitors in the chapel and other designated public areas.",
    "La comunità del Monasterio de Belén accoglie i visitatori nella cappella e negli spazi destinati al pubblico.",
    "贝伦修院团体在小堂及划定的公共区域接待访客。"
  ],
  "planetarium": [
    "La Fundación Planetario de Merlo organiza las charlas y las sesiones de observación.",
    "The Fundación Planetario de Merlo runs the talks and observing sessions.",
    "La Fundación Planetario de Merlo organizza gli incontri e le sessioni di osservazione.",
    "梅洛天文馆基金会组织讲座和观测活动。"
  ],
  "privateVenue": [
    "El establecimiento atiende las consultas de visita y organiza sus propias actividades para visitantes.",
    "The venue handles visitor enquiries and organises its own visitor activities.",
    "La struttura risponde alle richieste e organizza direttamente le attività per i visitatori.",
    "场馆自行受理参观咨询，并安排面向访客的活动。"
  ],
  "kurteff": [
    "El Museo Kurteff atiende las consultas sobre la visita a la colección. Su sitio publica la dirección, el teléfono y el acceso en transporte local.",
    "Museo Kurteff handles visit enquiries for the collection. Its website lists the address, telephone number and local transport access.",
    "Il Museo Kurteff risponde alle richieste sulla visita alla collezione. Il sito indica indirizzo, telefono e accesso con i trasporti locali.",
    "库尔特夫博物馆受理藏品参观咨询，馆方网站列有地址、电话和当地公共交通到达信息。"
  ],
  "historicChapel": [
    "Es un templo de culto y un Monumento Histórico Nacional. La declaratoria nacional protege el edificio patrimonial; el acceso al interior se organiza en torno al uso religioso.",
    "The chapel is a place of worship and a National Historic Monument. The national designation protects the heritage building, and interior visits follow worship use.",
    "È un luogo di culto e monumento storico nazionale. La tutela riguarda l’edificio storico e la visita interna segue l’uso religioso.",
    "小堂仍用于宗教活动，也是国家历史古迹。国家认定保护历史建筑，室内参观随宗教活动安排。"
  ],
  "chapel": [
    "La capilla es un espacio de culto. La visita interior se ajusta a la actividad religiosa; el exterior se puede apreciar desde el espacio público.",
    "The chapel is a place of worship. Interior visits follow religious use, and the exterior can be seen from public space.",
    "La cappella è un luogo di culto. La visita interna dipende dalle funzioni e l’esterno si vede dallo spazio pubblico.",
    "小堂是宗教场所。室内参观随礼拜安排，外观可在公共空间欣赏。"
  ],
  "tourism": [
    "La Secretaría de Turismo de Villa de Merlo publica indicaciones para esta parada de su circuito serrano.",
    "Villa de Merlo’s Tourism Office publishes visitor directions for this stop on its mountain circuit.",
    "L’ufficio turistico di Villa de Merlo pubblica indicazioni per questa tappa del circuito montano.",
    "梅洛镇旅游部门发布这处山地路线停靠点的游览指引。"
  ],
  "regional": [
    "La guía turística enlazada describe el acceso al lugar. Consultá allí las indicaciones y usá los sectores de visita señalizados.",
    "The linked visitor guide describes access. Follow its directions and use the marked visitor areas.",
    "La guida turistica collegata descrive l’accesso. Segui le indicazioni e usa le aree di visita segnalate.",
    "下方旅游资料提供到达指引。到场后沿标识进入开放游览区。"
  ],
  "tala": [
    "La Municipalidad de Villa de Merlo realiza obras en el ingreso y el estacionamiento del mirador.",
    "Villa de Merlo Municipality carries out work on the viewpoint’s entrance and parking area.",
    "Il Comune di Villa de Merlo esegue lavori all’accesso e al parcheggio del belvedere.",
    "梅洛镇政府负责这段观景台入口和停车区域的整修。"
  ],
  "abuelo": [
    "La Fundación Capitán de Pájaros administra y cuida el predio histórico del algarrobo. El acceso es libre y gratuito.",
    "Fundación Capitán de Pájaros manages and cares for the historic carob tree grounds. Admission is free.",
    "La Fundación Capitán de Pájaros gestisce e cura il sito storico del carrubo. L’ingresso è gratuito.",
    "卡皮坦德帕哈罗斯基金会负责古角豆树园地的日常管理和养护，入园免费。"
  ],
  "piscu": [
    "San Luis Agua se ocupa del mantenimiento de la infraestructura del dique. Los prestadores de la costa organizan las actividades que ofrecen.",
    "San Luis Agua maintains dam infrastructure. Shore operators run the visitor activities they offer.",
    "San Luis Agua cura la manutenzione delle infrastrutture della diga. Gli operatori sulla riva gestiscono le attività che propongono.",
    "圣路易斯水务机构负责维护水坝基础设施，岸边体验活动由各运营方安排。"
  ],
  "felipe": [
    "San Luis Agua opera las válvulas del embalse y realiza trabajos de mantenimiento en el peridique.",
    "San Luis Agua operates the reservoir valves and carries out maintenance around the dam.",
    "San Luis Agua aziona le valvole del bacino ed esegue la manutenzione nell’area della diga.",
    "圣路易斯水务机构操作水库闸阀，并负责坝区相关维护工作。"
  ],
  "larca": [
    "El acceso de visitantes se organiza desde el Complejo Turístico Municipal de Villa Larca, con servicios de balneario y camping junto al arroyo.",
    "Visitors approach through Villa Larca’s municipal tourism complex, with riverside recreation and campsite facilities.",
    "L’accesso avviene dal complesso turistico comunale di Villa Larca, con area balneare e campeggio lungo il torrente.",
    "访客从拉尔卡镇政府的旅游综合区进入，溪旁设有浴场和露营设施。"
  ],
  "rocsen": [
    "La Fundación M. Rocsen gestiona el museo, conserva la colección y organiza la atención a visitantes.",
    "Fundación M. Rocsen runs the museum, preserves the collection and manages visitor services.",
    "La Fundación M. Rocsen gestisce il museo, conserva la collezione e cura l’accoglienza.",
    "罗克森基金会负责博物馆运营、藏品保管及访客接待。"
  ]
} as const;

interface Guide {
  management: keyof typeof management;
  managementSource?: string;
  walk: Translations;
  photo: Translations;
}

const guides: Record<string, Guide> = {
  "reserva-florofaunistica": {
    "management": "municipalReserve",
    "photo": [
      "Desde el portal, encuadrá la subida; para el arroyo, quedate sobre el sendero.",
      "Frame the uphill approach from the gate and shoot the stream from the trail.",
      "Inquadra la salita dal portale e fotografa il torrente dal sentiero.",
      "从门楼拍上山路，从步道上取景拍溪流。"
    ],
    "walk": [
      "Desde el portal, seguí el acceso al arroyo y volvé por el mismo sendero para continuar por Camino al Filo.",
      "From the gate, take the stream path and return the same way to continue along Camino al Filo.",
      "Dal portale segui l’accesso al torrente e torna dallo stesso sentiero per proseguire sul Camino al Filo.",
      "从门楼沿溪边步道进去，然后原路返回，再接上山脊公路。"
    ]
  },
  "el-viejo-molino": {
    "management": "municipalReserve",
    "photo": [
      "Desde el sendero de ribera, incluí los cimientos y el arroyo en un mismo plano.",
      "Frame the foundations and stream together from the bank path.",
      "Dal sentiero sulla riva inquadra insieme fondamenta e torrente.",
      "从溪边步道把磨坊基址和溪水一同入镜。"
    ],
    "walk": [
      "Buscá los cimientos del molino y volvé por el sendero de ribera al acceso de Piedra Blanca Arriba.",
      "Find the mill foundations and return along the riverside path to the Piedra Blanca Arriba entrance.",
      "Cerca le fondamenta del mulino e rientra dall’accesso di Piedra Blanca Arriba lungo il torrente.",
      "找到磨坊基址后，沿溪边步道返回白石上区入口。"
    ]
  },
  "mogote-bayo": {
    "management": "provincialReserve",
    "photo": [
      "Desde un claro, poné la vegetación serrana en primer plano y el valle al fondo.",
      "From a clearing, frame hillside vegetation in the foreground and the valley behind.",
      "Da una radura inquadra la vegetazione in primo piano e la valle sullo sfondo.",
      "在步道开阔处以植被作前景，河谷留在背景。"
    ],
    "walk": [
      "Elegí en el plano de ingreso uno de los senderos autoguiados y regresá por el itinerario indicado para ese recorrido.",
      "Pick one self-guided trail on the entrance map and follow its marked return route.",
      "Scegli sulla mappa all’ingresso uno dei sentieri autoguidati e segui il rientro segnalato.",
      "在入口图上选一条自助步道，按该线路标记的方向返程。"
    ],
    "managementSource": "https://ambiente.sanluis.gov.ar/areas-naturales-protegidas/mogote-bayo/"
  },
  "pasos-malos": {
    "management": "tourism",
    "photo": [
      "Desde la orilla seca, apuntá corriente arriba para seguir el cauce entre las rocas.",
      "From a dry bank, aim upstream to show the channel between the boulders.",
      "Dalla riva asciutta fotografa verso monte il corso d’acqua tra i massi.",
      "从干燥溪岸向上游拍，让岩石间的水道入镜。"
    ],
    "walk": [
      "Desde el acceso caminá hasta el tramo de orilla con vista al cauce y regresá antes de iniciar otra excursión serrana.",
      "Walk from the access point to a bank view of the channel and return before starting a separate hill hike.",
      "Dall’accesso raggiungi la sponda da cui si vede il corso d’acqua e rientra prima di un’altra escursione.",
      "从入口步行到能看到溪槽的岸段，再返回起点，另行安排山地徒步。"
    ]
  },
  "museo-lolma": {
    "management": "municipalCulture",
    "photo": [
      "Desde el acceso, incluí en la foto el cartel y el frente rojo.",
      "From the approach, frame the museum sign with the red facade.",
      "Dall’accesso inquadra l’insegna insieme alla facciata rossa.",
      "从入口把馆牌和红色正面一起拍进去。"
    ],
    "walk": [
      "Pasá de los objetos domésticos al gliptodonte y compará la historia cotidiana con la historia natural de la región.",
      "Move from the household collection to the glyptodont to compare the region’s everyday and natural history.",
      "Passa dagli oggetti domestici al gliptodonte e confronta la storia quotidiana con quella naturale della regione.",
      "从老生活器物展区走到雕齿兽展品处，对照梅洛的生活史和自然史。"
    ]
  },
  "casa-del-bicentenario": {
    "management": "municipalCulture",
    "photo": [
      "Fotografiá la entrada desde el paso público y consultá antes de retratar un evento.",
      "Shoot the entrance from the public approach and ask before photographing an event.",
      "Fotografa l’ingresso dallo spazio pubblico e chiedi prima di riprendere un evento.",
      "从公共通道拍入口，拍馆内活动前先询问。"
    ],
    "walk": [
      "Empezá por la cartelera y entrá a la sala abierta del día. Al salir, podés incorporar el arroyo de El Viejo Molino.",
      "Start at the programme board and enter the room open that day. Afterward, add the El Viejo Molino stream walk.",
      "Parti dal programma esposto ed entra nella sala aperta. All’uscita puoi aggiungere il torrente di El Viejo Molino.",
      "先看当天活动告示，再进开放展室；离馆后可接旧磨坊溪边步道。"
    ]
  },
  "museo-kurteff": {
    "management": "kurteff",
    "photo": [
      "Si se permite fotografiar, buscá un ángulo oblicuo para resaltar el relieve del metal.",
      "If photography is permitted, shoot at an angle to bring out the metal relief.",
      "Se sono consentite foto, riprendi di sbieco per evidenziare il rilievo del metallo.",
      "若允许拍照，斜侧取景能突出金属浮雕的起伏。"
    ],
    "walk": [
      "Recorré las esculturas por materiales: primero compará cobre y bronce, luego buscá las piezas de metal recuperado.",
      "Work through the sculptures by material: compare copper and bronze, then look for works in salvaged metal.",
      "Segui le sculture per materiali: confronta rame e bronzo, poi cerca le opere in metallo di recupero.",
      "按材料看展，先比较铜与青铜，再找用回收金属做的作品。"
    ]
  },
  "salto-del-tabaquillo": {
    "management": "waterfall",
    "photo": [
      "Desde el punto firme que indique el guía, usá un encuadre vertical para abarcar todo el salto.",
      "From a firm spot indicated by your guide, use a vertical frame to show the full drop.",
      "Da un punto stabile indicato dalla guida, usa un’inquadratura verticale per tutto il salto.",
      "站在向导指出的稳固位置，用竖幅拍全瀑布。"
    ],
    "walk": [
      "Desde la reserva seguí el itinerario que indique el guía hasta la cascada y regresá con el grupo al punto de encuentro.",
      "From the reserve, follow the guide’s route to the falls and return with the group to the meeting point.",
      "Dalla riserva segui l’itinerario indicato dalla guida fino alla cascata e rientra con il gruppo.",
      "从保护区随向导走到瀑布，再与队伍一起返回集合点。"
    ]
  },
  "filo-serrano": {
    "management": "tourism",
    "photo": [
      "Desde el mirador, encuadrá en horizontal para mostrar las sucesivas líneas de cresta.",
      "Frame horizontally from the viewpoint to show the successive ridgelines.",
      "Dal belvedere inquadra in orizzontale per mostrare i crinali successivi.",
      "从观景区横向取景，表现层叠的山脊线。"
    ],
    "walk": [
      "Desde el estacionamiento habilitado, acercate a pie al sector de observación; luego retomá el auto para cualquier parada posterior.",
      "From designated parking, walk to the viewing area; return to the car before continuing to another stop.",
      "Dal parcheggio consentito raggiungi a piedi il belvedere, poi torna all’auto per proseguire.",
      "从指定停车区步行至观景位置，再回车上继续下一站。"
    ]
  },
  "capilla-del-rosario": {
    "management": "historicChapel",
    "photo": [
      "Fotografiá el frente desde el borde de la plaza y los muros desde un lateral.",
      "Shoot the front from the square’s edge and the walls from the side.",
      "Fotografa il fronte dal bordo della piazza e le pareti di lato.",
      "从广场边拍正面，再从侧边拍厚墙。"
    ],
    "walk": [
      "Desde la plaza rodeá la capilla por la vereda. Si está abierta, observá la nave y regresá a la plaza para continuar por el casco histórico.",
      "Walk around the chapel on the pavement from the square. If open, see the nave and return to the square for the rest of the old town.",
      "Dalla piazza gira intorno alla cappella sul marciapiede. Se è aperta osserva la navata e torna in piazza.",
      "从广场沿人行道绕小堂。开放时可进堂看中殿，再回广场继续走老城。"
    ],
    "managementSource": "https://www.argentina.gob.ar/sites/default/files/bienes-declarados_cnm.pdf#page=73"
  },
  "casa-del-poeta": {
    "management": "provincialCulture",
    "photo": [
      "Desde el patio, usá una puerta para enmarcar el paso entre corredores y salas.",
      "From the courtyard, use a doorway to frame the passage between corridors and rooms.",
      "Dal cortile usa una porta per inquadrare il passaggio tra corridoi e stanze.",
      "在院落以门框取景，拍廊道与房间的连接。"
    ],
    "walk": [
      "Leé la exposición de escritos y fotografías antes de pasar al patio; allí se entiende mejor cómo se conectan las salas.",
      "Read the writings and photographs before going into the courtyard, where the connections between the rooms become clear.",
      "Guarda scritti e fotografie prima di passare nel cortile, da cui si capisce come sono collegate le stanze.",
      "先看手稿和照片，再走到院子，从那里看清各房间的关系。"
    ],
    "managementSource": "https://boletinoficial.sanluis.gov.ar/Boletins/Numero/16108#page=49"
  },
  "casa-palmira": {
    "management": "municipalCulture",
    "photo": [
      "Desde la vereda, encuadrá juntos el cartel de la casa museo y el jardín.",
      "From the pavement, frame the house museum sign and garden together.",
      "Dal marciapiede inquadra insieme l’insegna della casa museo e il giardino.",
      "站在人行道上，把故居馆牌和花园一并拍入。"
    ],
    "walk": [
      "Desde el jardín pasá a las salas abiertas y compará técnicas en la muestra vigente antes de volver a Avenida del Sol.",
      "From the garden, visit the open rooms and compare techniques in the current exhibition before returning to Avenida del Sol.",
      "Dal giardino entra nelle sale aperte e confronta le tecniche della mostra in corso prima di tornare sull’Avenida del Sol.",
      "从花园走进开放展室，对照当期展品的技法，再回到 Avenida del Sol。"
    ]
  },
  "algarrobo-abuelo": {
    "managementSource": "https://agenciasanluis.com/2026/11/02/1227358-el-algarrobo-abuelo-recibe-visitas-todos-los-dias-con-entrada-libre-y-gratuita/",
    "management": "abuelo",
    "photo": [
      "Desde el perímetro permitido, abrí el encuadre para captar la copa y las ramas bajas.",
      "From the visitor perimeter, use a wide frame for the canopy and low branches.",
      "Dal perimetro consentito inquadra la chioma e i rami bassi con un campo ampio.",
      "从参观边界以宽幅拍树冠和低伸枝条。"
    ],
    "walk": [
      "Rodeá el perímetro habilitado para ver la copa desde dos ángulos y volvés al acceso sin pasar bajo las ramas bajas.",
      "Walk the visitor perimeter for two views of the canopy and return to the entrance without passing under the low branches.",
      "Gira lungo il perimetro consentito per vedere la chioma da due lati e torna all’ingresso senza passare sotto i rami bassi.",
      "沿开放边界绕行，从两侧看树冠，再返回入口，避开低伸枝条。"
    ]
  },
  "mirador-tala-caido": {
    "management": "tala",
    "photo": [
      "Poné el cartel de Merlo en el encuadre y dejá que se vea el valle a ambos lados.",
      "Frame the Merlo sign with the valley visible on either side.",
      "Inquadra la scritta Merlo lasciando visibile la valle ai lati.",
      "拍梅洛标志时，两边都留出河谷景色。"
    ],
    "walk": [
      "Desde el estacionamiento pasá al cartel y después al borde de observación, siempre dentro del área del mirador.",
      "From parking, walk to the sign, then to the viewing edge, staying inside the viewpoint area.",
      "Dal parcheggio raggiungi la scritta, poi il punto panoramico restando nell’area del belvedere.",
      "从停车处走到标志，再到观景边缘，全程留在观景区内。"
    ],
    "managementSource": "https://www.elcorredornoticias.com/noticias/2026/07/06/29008-ponen-en-valor-el-acceso-al-mirador-el-tala-caido/"
  },
  "mirador-de-los-condores": {
    "management": "privateVenue",
    "photo": [
      "Desde el espacio de visitantes, fotografiá a lo largo de la cresta con la confitería como referencia de escala.",
      "From the visitor area, shoot along the ridge with the café for scale.",
      "Dall’area visitatori fotografa lungo il crinale e usa la caffetteria per dare scala.",
      "从访客区沿山脊拍，用咖啡馆衬托山坡尺度。"
    ],
    "walk": [
      "Al llegar al complejo, empezá por el espacio panorámico y decidí en recepción si querés añadir gastronomía o actividades.",
      "At the complex, start in the viewing area and ask at reception about adding food or activities.",
      "Al complesso parti dall’area panoramica e chiedi in reception per eventuali attività o ristorazione.",
      "到达景区后先去观景区，再到接待处确认用餐和体验项目。"
    ]
  },
  "balneario-rincon": {
    "management": "rinconPool",
    "photo": [
      "Desde el sector de descanso, encuadrá el borde de la pileta y la sombra de los árboles.",
      "From the seating area, frame the pool edge and the shade of the trees.",
      "Dall’area di sosta inquadra il bordo della piscina e l’ombra degli alberi.",
      "从休息区拍浴池边线和树荫。"
    ],
    "walk": [
      "Desde el ingreso pasá por la arboleda hasta el sector de pileta y regresá por los caminos del balneario.",
      "From the entrance, walk through the trees to the pool area and return on the recreation grounds paths.",
      "Dall’ingresso attraversa l’area alberata fino alla piscina e rientra sui vialetti del balneario.",
      "从入口穿过树荫到浴池区，再沿浴场内部通道返回。"
    ]
  },
  "monasterio-belen": {
    "management": "monastery",
    "photo": [
      "Fotografiá la capilla desde el exterior abierto al público y respetá el silencio monástico.",
      "Photograph the chapel from the public outdoor area and keep the monastic quiet.",
      "Fotografa la cappella dallo spazio esterno pubblico e rispetta il silenzio monastico.",
      "从公共室外区拍小堂，保持修院的安静。"
    ],
    "walk": [
      "Dirigite primero a la capilla y después al espacio de atención abierto, sin entrar a los sectores de clausura.",
      "Go to the chapel first, then to any reception space open that day, keeping clear of cloistered areas.",
      "Vai prima alla cappella e poi allo spazio di accoglienza aperto, evitando le aree di clausura.",
      "先到小堂，再去当天开放的访客接待区，避开修院静修区域。"
    ]
  },
  "planetario-merlo": {
    "management": "planetarium",
    "photo": [
      "Con permiso del equipo, fotografiá la preparación de los telescopios antes de la observación y evitá el flash durante la sesión.",
      "With permission, photograph telescope setup before observing and avoid flash during the session.",
      "Con il permesso dello staff fotografa la preparazione dei telescopi ed evita il flash durante la sessione.",
      "经工作人员同意，观测前可拍望远镜布置，活动期间关闭闪光灯。"
    ],
    "walk": [
      "Llegá al punto de encuentro antes de la charla y seguí al equipo hasta el área de telescopios cuando comience la observación.",
      "Reach the meeting point before the talk and follow staff to the telescopes when observing begins.",
      "Raggiungi il punto d’incontro prima della conferenza e segui lo staff ai telescopi quando inizia l’osservazione.",
      "讲座前到集合点，开始观测后随工作人员前往望远镜区域。"
    ]
  },
  "yucat": {
    "management": "privateVenue",
    "photo": [
      "Encuadrá una reconstrucción completa y después acercate a los detalles de madera, barro o fibras.",
      "Frame a complete reconstruction, then look for details in timber, clay or fibres.",
      "Inquadra una ricostruzione intera, poi avvicinati ai dettagli di legno, argilla o fibre.",
      "先拍完整复原场景，再拍木材、泥土或纤维细节。"
    ],
    "walk": [
      "Seguí las estaciones en el orden indicado y compará los materiales de las viviendas antes de llegar al tramo final.",
      "Follow the stations in order and compare dwelling materials before reaching the final section.",
      "Segui le tappe nell’ordine indicato e confronta i materiali delle abitazioni prima del tratto finale.",
      "按站点顺序走，到终段前对照不同复原住房使用的材料。"
    ]
  },
  "capilla-sagrada-familia": {
    "management": "chapel",
    "photo": [
      "Desde la calle, incluí la cruz y las puertas de la fachada blanca.",
      "From the street, frame the cross and doors of the white facade.",
      "Dalla strada inquadra la croce e le porte della facciata bianca.",
      "从街上取景，把白色正面的十字架和门一起拍入。"
    ],
    "walk": [
      "Mirá la fachada desde la calle y seguí a pie hacia la plaza de Cerro de Oro para completar la parada de barrio.",
      "View the front from the street and continue on foot toward Cerro de Oro square to complete the neighbourhood stop.",
      "Guarda la facciata dalla strada e prosegui a piedi verso la piazza di Cerro de Oro.",
      "从街边看正面，再步行往金山广场，完成这段社区短游。"
    ]
  },
  "vinedo-fraterno": {
    "management": "privateVenue",
    "photo": [
      "Con permiso del viñedo, encuadrá desde el extremo de una hilera con la sierra al fondo.",
      "With the vineyard’s permission, frame a row from its end with the hills behind.",
      "Con il permesso del vigneto inquadra un filare dalla sua estremità con le sierras sullo sfondo.",
      "经园方同意，从葡萄藤列端头朝山坡拍。"
    ],
    "walk": [
      "Con el anfitrión, pasá de las hileras de vid a la degustación si reservaste esa modalidad.",
      "With your host, go from the vine rows to the tasting if you booked that option.",
      "Con l’ospite passa dai filari alla degustazione se hai prenotato questa formula.",
      "随园方先看葡萄藤，若已预约品鉴，再前往品鉴区。"
    ]
  },
  "dique-piscu-yaco": {
    "managementSource": "https://agenciasanluis.com/2026/10/09/1219320-avanzan-con-trabajos-de-renovacion-electrica-e-iluminacion-en-el-dique-piscu-yaco/",
    "management": "piscu",
    "photo": [
      "Desde la orilla habilitada, incluí la curva de la costa para mostrar la forma del embalse.",
      "From the designated shore, frame the curve of the bank to show the reservoir’s shape.",
      "Dalla riva aperta inquadra la curva della costa per mostrare la forma del lago.",
      "从开放岸段拍岸线弧度，带出水库轮廓。"
    ],
    "walk": [
      "Desde el acceso, recorré la orilla habilitada a pie y volvé al sector de servicios si vas a contratar una actividad.",
      "From the access point, walk the designated shore and return to the services area if booking an activity.",
      "Dall’accesso percorri la riva aperta a piedi e torna ai servizi se vuoi prenotare un’attività.",
      "从入口沿开放岸段走一段，若要参加项目，再回服务区办理。"
    ]
  },
  "balneario-el-talar": {
    "management": "talarPool",
    "photo": [
      "Desde el espacio público, usá los árboles para enmarcar la pileta o el arroyo.",
      "From public grounds, use the trees to frame the pool or stream.",
      "Dallo spazio pubblico usa gli alberi come cornice per la piscina o il torrente.",
      "从公共区以树木作画框，拍浴池或山溪。"
    ],
    "walk": [
      "Pasá por recepción y elegí entre la zona de pileta y el paseo de ribera. Para una salida serrana, consultá antes de dejar el camping.",
      "Check in at reception, then choose the pool area or stream bank. For a hill outing, ask before leaving the campsite.",
      "Passa in reception e scegli tra piscina e riva. Per un’escursione chiedi prima di lasciare il campeggio.",
      "先到接待处，再选水池区或溪岸。若想继续徒步上山，离开露营地前先问路线。"
    ]
  },
  "chorro-san-ignacio": {
    "managementSource": "https://visitarsanluis.com/localidad/villa-larca/chorro-de-san-ignacio",
    "management": "larca",
    "photo": [
      "Desde suelo firme y seco, incluí el pie del salto para mostrar su escala.",
      "From firm dry ground, include the base of the falls to show the scale.",
      "Da terreno stabile e asciutto includi la base del salto per mostrarne la scala.",
      "在稳固干燥处拍摄，把落水点纳入画面以表现尺度。"
    ],
    "walk": [
      "Seguí desde el área recreativa el acceso habilitado al salto y volvé por el mismo tramo cuando lo indiquen las condiciones.",
      "From the recreation area, follow the designated approach to the falls and return by the same route when conditions dictate.",
      "Dall’area ricreativa segui l’accesso consentito alla cascata e rientra dallo stesso tratto secondo le condizioni.",
      "从休闲区沿开放路线到瀑布，视现场情况经原路返回。"
    ]
  },
  "bajo-de-veliz": {
    "management": "provincialReserve",
    "photo": [
      "Desde el recorrido habilitado, buscá una vista lateral que muestre varias capas de roca juntas.",
      "From the designated route, look for a side view showing several rock layers together.",
      "Dal percorso consentito cerca una vista laterale che mostri più strati di roccia.",
      "从开放路线找侧面机位，让多层岩层一起入镜。"
    ],
    "walk": [
      "Después del acceso, observá cómo se cierran las laderas y recorré únicamente los sectores indicados por la autoridad del parque.",
      "After entering, notice how the valley narrows and stay within the sectors designated by the park authority.",
      "Dopo l’ingresso osserva come la valle si stringe e percorri solo i settori indicati dall’autorità del parco.",
      "进园后看两侧山坡如何收窄，只走公园管理方标示的游览区域。"
    ],
    "managementSource": "https://ambiente.sanluis.gov.ar/areas-naturales-protegidas/bajo-de-veliz/"
  },
  "dique-san-felipe": {
    "managementSource": "https://agenciasanluis.com/tag/dique-san-felipe/",
    "management": "felipe",
    "photo": [
      "Desde un tramo público, dejá algo de ribera en primer plano para dar profundidad al embalse.",
      "From a public shore, include some bank in the foreground to give the reservoir depth.",
      "Da un tratto pubblico di riva lascia la costa in primo piano per dare profondità al bacino.",
      "从公共岸段拍，把一截岸线放在前景增加纵深。"
    ],
    "walk": [
      "Tomá el murallón como referencia y elegí un tramo público de costa para una caminata corta de ida y vuelta.",
      "Use the dam wall as a landmark and pick a public stretch of shore for a short out-and-back walk.",
      "Usa la diga come riferimento e scegli un tratto pubblico di riva per una breve passeggiata di andata e ritorno.",
      "以坝体为参照，选一处公共岸段做短距离往返步行。"
    ]
  },
  "balneario-papagayos": {
    "management": "papagayosPool",
    "photo": [
      "Desde un paso seco, encuadrá el sector de pileta sin hacer primeros planos de otros visitantes.",
      "Frame the pool area from a dry walkway, avoiding close-up shots of other visitors.",
      "Da un passaggio asciutto inquadra la piscina senza primi piani di altri visitatori.",
      "从干燥通道拍水池全景，避免给其他游客拍特写。"
    ],
    "walk": [
      "Desde el acceso del camping, pasá por la zona arbolada al área de pileta y elegí el sector de descanso señalizado.",
      "From the campsite entrance, walk through the trees to the pool and choose a marked rest area.",
      "Dall’ingresso del campeggio attraversa gli alberi fino alla piscina e scegli un’area di sosta segnalata.",
      "从营地入口穿过树荫到水池，选标示可停留的休息区。"
    ]
  },
  "dique-boca-del-rio": {
    "management": "regional",
    "photo": [
      "En la orilla pública, usá la vegetación de marco y dejá sitio para el reflejo de las lomas.",
      "From the public shore, frame the view with vegetation and leave room for hillside reflections.",
      "Dalla riva pubblica usa la vegetazione come cornice e lascia spazio al riflesso delle colline.",
      "从公共岸边以灌木作边框，为低坡倒影留出水面。"
    ],
    "walk": [
      "Al llegar desde Las Tapias, caminá por el tramo de ribera abierto al público y volvé por el acceso señalizado.",
      "On arrival from Las Tapias, walk the public stretch of bank and return via the marked entrance.",
      "Arrivando da Las Tapias percorri il tratto pubblico di riva e rientra dall’accesso segnalato.",
      "从拉斯塔皮亚斯抵达后，沿公共岸段走，再经标示入口返回。"
    ]
  },
  "museo-rocsen": {
    "management": "rocsen",
    "managementSource": "https://www.museorocsen.org/",
    "photo": [
      "Desde el acceso, fotografiá la repetición de arcos del edificio; en las salas, seguí las indicaciones del museo.",
      "From the approach, frame the building’s repeating arches. Follow the museum’s rules inside.",
      "Dall’accesso inquadra la successione di archi; nelle sale segui le indicazioni del museo.",
      "从入口外拍成排拱门，室内按馆方要求拍摄。"
    ],
    "walk": [
      "Empezá por las salas que más te interesan y después pasá de los objetos de vida cotidiana a las colecciones de historia natural.",
      "Start with the galleries that interest you most, then move from everyday objects to the natural history collections.",
      "Parti dalle sale che ti interessano di più, poi passa dagli oggetti quotidiani alle collezioni di storia naturale.",
      "从最想看的展室开始，再从生活器物展过渡到自然史收藏。"
    ]
  },
  "capilla-san-antonio": {
    "management": "chapel",
    "photo": [
      "Desde el frente, incluí la calle para mostrar el lugar de la capilla dentro del pueblo.",
      "From the front, include the street to show how the chapel sits within the village.",
      "Dal fronte includi la strada per mostrare il rapporto della cappella con il paese.",
      "从正前方把街道拍入，表现小堂在镇内的位置。"
    ],
    "walk": [
      "Desde el frente observá la relación de la capilla con la calle. Si coincide con la fiesta local, seguí el orden señalado para el público.",
      "From the front, look at how the chapel meets the street. During the local feast, follow the arrangements for visitors.",
      "Dal fronte osserva il rapporto tra cappella e strada. Durante la festa segui il percorso predisposto per il pubblico.",
      "先从正面看小堂和街道的关系。如遇庆典，按对公众开放的路线走。"
    ]
  },
  "capilla-fatima": {
  "management": "capilla-fatima",
  "managementSource": "https://villademerlo.tur.ar/experiencias-de-fe/",
  "photo": [
    "Encuadrá el arco y el campanario desde un lateral del frente, sin bloquear la puerta.",
    "Frame the arch and bell tower from one side of the façade, leaving the doorway clear.",
    "Inquadra arco e campanile da un lato della facciata, lasciando libero l’ingresso.",
    "从正面略偏一侧同时拍拱门和钟楼，给入口留出通道。"
  ],
  "walk": [
    "Tomá Avenida de los Incas hasta la Biblioteca Lugones. Cruzá hacia la capilla para reconocer el arco de entrada y el campanario.",
    "Follow Avenida de los Incas to Biblioteca Lugones. Cross to the chapel and look for its arched entrance and bell tower.",
    "Segui Avenida de los Incas fino alla Biblioteca Lugones. Attraversa verso la cappella per osservare l’arco d’ingresso e il campanile.",
    "沿印加大道到卢戈内斯图书馆，过街即可看到小堂的拱形入口和钟楼。"
  ]
},
  "biblioteca-lugones": {
  "management": "biblioteca-lugones",
  "managementSource": "https://biblioteca-lugones-piedra-blanca.webnode.es/contactanos/",
  "photo": [
    "Desde la vereda encuadrá la fachada rosada y el borde del techo. Pedí permiso para hacer fotos adentro.",
    "From the pavement, frame the pink façade and roofline. Ask before taking indoor photos.",
    "Dal marciapiede inquadra la facciata rosa e il profilo del tetto. Chiedi il permesso per fotografare all’interno.",
    "从人行道拍粉色正面和屋檐，室内拍照先征求同意。"
  ],
  "walk": [
    "Buscá la casa rosada en Avenida de los Incas 2503, frente a la capilla. Visitá primero la biblioteca si está abierta y seguí a pie hacia El Viejo Molino.",
    "Find the pink house at Avenida de los Incas 2503, opposite the chapel. Visit the library first if it is open, then walk to El Viejo Molino.",
    "Cerca la casa rosa al 2503 di Avenida de los Incas, di fronte alla cappella. Visita prima la biblioteca se è aperta, poi prosegui a piedi verso El Viejo Molino.",
    "在印加大道 2503 号找小堂对面的粉色老屋。开放时先参观图书馆，再步行前往旧磨坊保护区。"
  ]
},
  "plaza-sobremonte": {
  "management": "plaza-sobremonte",
  "managementSource": "https://villademerlo.tur.ar/wp-content/uploads/2025/10/Manual-de-bases-VDM-2025.pdf#page=41",
  "photo": [
    "Desde un borde de la plaza encuadrá el paseo y las farolas con la capilla al fondo.",
    "Frame the path and lamps from the edge of the square, with the chapel behind them.",
    "Dal bordo della piazza inquadra il viale e i lampioni con la cappella sullo sfondo.",
    "从广场边缘把步道和路灯放在前景，小堂放在远处。"
  ],
  "walk": [
    "Entrá a pie por Juan de Videla. Recorré el paseo central y salí hacia la capilla por el lado de Presbítero Becerra.",
    "Enter on foot from Juan de Videla. Follow the central path and leave toward the chapel on the Presbítero Becerra side.",
    "Entra a piedi da Juan de Videla. Percorri il viale centrale e raggiungi la cappella dal lato di Presbítero Becerra.",
    "从胡安·德维德拉街步行进入，走过中央步道，再从贝塞拉神父街一侧前往小堂。"
  ]
},
  "mundhongo": {
    "management": "privateVenue",
    "photo": [
      "Con permiso, fotografiá la mesa de degustación desde un lado para distinguir las preparaciones.",
      "With permission, shoot the tasting table from the side to show the different preparations.",
      "Con il permesso fotografa di lato il tavolo di degustazione per distinguere le preparazioni.",
      "经允许，从品尝桌侧面拍，呈现几种不同做法。"
    ],
    "walk": [
      "Empezá por la presentación del emprendimiento y pasá a la degustación en el orden que indique el equipo.",
      "Begin with the host’s introduction and follow the team’s suggested tasting order.",
      "Inizia con la presentazione dell’attività e segui l’ordine di degustazione indicato dal personale.",
      "先听园方介绍生产，再按工作人员安排的顺序品尝。"
    ]
  }
};

export function getNearbyGuide(slug: string) {
  const guide = guides[slug];
  return { ...guide, management: management[guide.management] };
}
