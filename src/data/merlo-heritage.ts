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
