export const heritageSlugs = ["plaza-sobremonte", "biblioteca-lugones", "capilla-fatima"];

export const heritageVisits: Record<string, { detail: string[]; route: string[]; question: string[]; answer: string[] }> = {
  "plaza-sobremonte": {
    detail: [
      "La plaza organiza el paseo por el casco fundacional. Desde sus senderos se ve cómo la capilla histórica se abre al espacio público. Las rampas y los bancos de la reforma de 2024 facilitan las pausas durante el recorrido.",
      "The square anchors a walk through Merlo’s founding district. Its paths show how the historic chapel faces the public space. Ramps and benches added in 2024 make it easier to pause along the way.",
      "La piazza è il punto di partenza per visitare il nucleo originario di Merlo. Dai vialetti si vede come la cappella storica si affaccia sullo spazio pubblico. Rampe e panchine aggiunte nel 2024 facilitano le soste.",
      "广场是梅洛建镇街区的步行起点。从内部步道可以看出历史小堂的正面如何与公共广场相对。2024 年翻修增设的坡道与长椅方便途中休息。",
    ],
    route: [
      "Antes de cruzar, recorré el borde de la plaza para ver la capilla de frente y comparar la vista con la del paseo central.",
      "Before crossing, walk along the edge of the square for a straight-on view of the chapel and compare it with the view from the central path.",
      "Prima di attraversare, segui il bordo della piazza per vedere la cappella di fronte e confrontare la prospettiva con quella del viale centrale.",
      "过街之前沿广场边缘走一段，从正面看小堂，再对比中央步道上的视角。",
    ],
    question: ["¿Hay rampas en la plaza?", "Does the square have ramps?", "Ci sono rampe nella piazza?", "广场有坡道吗？"],
    answer: [
      "La reforma de 2024 incorporó rampas y señalética accesible. Buscá el rebaje de la vereda al acercarte desde el casco histórico.",
      "The 2024 renovation added ramps and accessible signage. Look for a lowered curb when approaching from the historic centre.",
      "Il rinnovo del 2024 ha introdotto rampe e segnaletica accessibile. Arrivando dal centro storico, cerca il tratto ribassato del marciapiede.",
      "2024 年翻修增设了无障碍坡道和标识。从老城步行过来时，可找降低路缘的入口。",
    ],
  },
  "biblioteca-lugones": {
    detail: [
      "La fachada rosada distingue la casa desde la avenida. Los muros de adobe, las cañas y las vigas de algarrobo permiten reconocer cómo se construían las viviendas de Piedra Blanca.",
      "The pink façade makes the house easy to spot from the avenue. Its adobe walls, cane and carob beams show how houses in Piedra Blanca were built.",
      "La facciata rosa rende la casa riconoscibile dal viale. I muri in adobe, le canne e le travi di carrubo mostrano come si costruivano le case a Piedra Blanca.",
      "沿大道可辨认出粉红色外墙。土坯墙、芦苇屋面和角豆木梁保留了白石区老屋的建造做法。",
    ],
    route: [
      "Al salir, usá la capilla de enfrente como referencia y continuá por la avenida hacia el acceso de El Viejo Molino.",
      "On leaving, use the chapel across the street as a landmark and continue along the avenue toward the El Viejo Molino entrance.",
      "All’uscita, usa la cappella di fronte come riferimento e continua sul viale verso l’ingresso di El Viejo Molino.",
      "出门后以对街小堂为参照，沿大道继续走向旧磨坊保护区的入口。",
    ],
    question: ["¿Puedo ver el edificio fuera del horario de la sala?", "Can I see the building outside library hours?", "Posso vedere l’edificio fuori orario?", "闭馆时能看到建筑吗？"],
    answer: ["Sí, la fachada se ve desde la vereda de Avenida de los Incas 2503.", "Yes, the façade is visible from the pavement at Avenida de los Incas 2503.", "Sì, la facciata è visibile dal marciapiede al 2503 di Avenida de los Incas.", "可以，从印加大道 2503 号的人行道就能看到正面。"],
  },
  "capilla-fatima": {
    detail: [
      "La puerta de arco y el campanario lateral son los detalles más fáciles de distinguir desde la calle. La escala pequeña de la capilla refleja su origen como iniciativa de los vecinos de Piedra Blanca.",
      "The arched door and side bell tower are the easiest details to pick out from the street. The chapel’s modest scale reflects its origins as a Piedra Blanca neighbourhood project.",
      "Il portale ad arco e il campanile laterale sono i dettagli più riconoscibili dalla strada. Le dimensioni contenute ricordano l’origine della cappella come iniziativa degli abitanti di Piedra Blanca.",
      "从街上最容易辨认的是拱门与侧面的钟楼。小堂尺度不大，源于白石区居民发起的建堂计划。",
    ],
    route: [
      "Observá primero el frente y acercate a la puerta solo si está abierta y se permite el acceso. Después podés cruzar hacia la biblioteca.",
      "Look at the façade first and approach the door if it is open to visitors. Then cross to the library.",
      "Osserva prima la facciata e avvicinati alla porta se la cappella è aperta ai visitatori. Poi attraversa verso la biblioteca.",
      "先看正面，遇到开放参观时再走近入口。随后可过街参观图书馆。",
    ],
    question: ["¿Cómo encuentro el acceso?", "How do I find the entrance?", "Come trovo l’ingresso?", "怎样找准小堂入口？"],
    answer: ["Buscá la puerta de arco frente a la Biblioteca Lugones, sobre Avenida de los Incas.", "Look for the arched doorway opposite Biblioteca Lugones on Avenida de los Incas.", "Cerca il portale ad arco di fronte alla Biblioteca Lugones su Avenida de los Incas.", "在印加大道的卢戈内斯图书馆对面找拱形门。"],
  },
};

export const heritagePractical: Record<string, { kind: string[]; hours: string[]; faq: [string[], string[]][] }> = {
  "plaza-sobremonte": {
    kind: ["Plaza pública histórica", "Historic public square", "Piazza pubblica storica", "历史公共广场"],
    hours: ["Recorré la plaza de día para ver los detalles. La visita a la capilla histórica tiene su propio horario.", "Visit the square by daylight to see the details. The historic chapel has its own visiting hours.", "Visita la piazza di giorno per osservare i dettagli. La cappella storica ha orari propri.", "建议白天逛广场，方便看清细节。历史小堂另有参观时间。"],
    faq: [
      [["¿Se paga entrada?", "Is there an admission fee?", "Si paga l’ingresso?", "广场要买票吗？"], ["La plaza es de acceso libre.", "The square is free to enter.", "L’accesso alla piazza è gratuito.", "公共广场免费进入。"]],
      [["¿Dónde empiezo si voy a pie?", "Where should I start on foot?", "Da dove parto a piedi?", "步行从哪边进？"], ["Entrá por Juan de Videla y seguí el paseo central hacia el lado de Presbítero Becerra.", "Enter from Juan de Videla and take the central path toward the Presbítero Becerra side.", "Entra da Juan de Videla e segui il viale centrale verso Presbítero Becerra.", "从胡安·德维德拉街进入，沿中央步道走向贝塞拉神父街一侧。"]],
    ],
  },
  "biblioteca-lugones": {
    kind: ["Biblioteca popular en una casa histórica", "Community library in a historic house", "Biblioteca popolare in una casa storica", "历史建筑内的民众图书馆"],
    hours: ["Para visitar la sala, consultá el horario de atención al (02656) 479639. La fachada se ve desde la avenida.", "For reading-room hours, call (02656) 479639. The façade is visible from the avenue.", "Per gli orari della sala di lettura, chiama il (02656) 479639. La facciata si vede dal viale.", "参观阅览室前，可拨打 (02656) 479639 查询开放安排。在大道上即可看外观。"],
    faq: [
      [["¿Cómo consulto el préstamo de libros?", "How do I ask about borrowing books?", "Come chiedo informazioni sul prestito?", "怎样咨询借书？"], ["Preguntá en la biblioteca por las condiciones de préstamo o llamá al (02656) 479639.", "Ask the library about borrowing terms or call (02656) 479639.", "Chiedi in biblioteca le condizioni del prestito o chiama il (02656) 479639.", "可到馆咨询借阅条件，或拨打 (02656) 479639。"]],
      [["¿A qué distancia queda El Viejo Molino?", "How far away is El Viejo Molino?", "Quanto dista El Viejo Molino?", "旧磨坊保护区离这里多远？"], ["La biblioteca indica que la reserva está a unos 50 metros. Podés continuar a pie.", "The library lists the reserve as about 50 metres away. Continue on foot.", "La biblioteca indica che la riserva dista circa 50 metri. Puoi proseguire a piedi.", "馆方标示保护区约在 50 米外，可以步行前往。"]],
    ],
  },
  "capilla-fatima": {
    kind: ["Capilla católica de barrio", "Neighbourhood Catholic chapel", "Cappella cattolica di quartiere", "社区天主教小堂"],
    hours: ["Podés ver la fachada desde la avenida. Para conocer el interior, ajustá la visita al horario anunciado por el templo.", "You can see the façade from the avenue. For an interior visit, follow the chapel’s posted hours.", "Puoi vedere la facciata dal viale. Per visitare l’interno, segui gli orari esposti dalla cappella.", "在大道上就能看外观。入内参观按小堂公布的开放安排。"],
    faq: [
      [["¿Qué detalles se ven desde afuera?", "What can I see from outside?", "Quali dettagli si vedono dall’esterno?", "从外面能看到哪些细节？"], ["Desde el frente se distinguen la puerta de arco y el campanario lateral.", "The arched doorway and side bell tower are visible from the front.", "Dal fronte si distinguono il portale ad arco e il campanile laterale.", "从正面可看到拱形门和侧面的钟楼。"]],
      [["¿Cuándo se celebra la fiesta de Fátima?", "When is the feast of Our Lady of Fátima?", "Quando si celebra la festa della Madonna di Fatima?", "法蒂玛圣母庆日是哪一天？"], ["La fecha litúrgica es el 13 de mayo. Consultá el programa del templo para los oficios locales.", "The feast day is 13 May. Check the chapel’s programme for local services.", "La ricorrenza è il 13 maggio. Consulta il programma della cappella per le celebrazioni locali.", "庆日在 5 月 13 日，当地礼仪时间可查看小堂公告。"]],
    ],
  },
};
