/*
  ANALÍTICAS
  ----------
  Para sumar una analítica, copiá un bloque { ... } completo, pegalo al final
  de la lista y cambiá sus datos. Campos:
    id           -> identificador único, sin espacios ni tildes (va en la URL)
    nombre       -> nombre en castellano
    nombreUI     -> nombre como aparece en la plataforma
    grupo        -> uno de los grupos de window.GRUPOS
    necesito     -> la frase "Necesito…" del catálogo
    situaciones  -> ids de window.SITUACIONES
    modos        -> ["vivo", "forense"] según dónde se usa
    webhook      -> true si puede enviar alarmas a Control Center
    descripcion, casos, pasos, evitar -> textos de la ficha
    parametros   -> filas de la tabla: { p: id del parámetro, que, valor, mal, ref }
                    ref: true marca un dato tomado solo de la tabla de referencia
    notas        -> (opcional) avisos importantes
*/

window.GRUPOS = [
  { id: "texto", nombre: "Búsqueda por texto", desc: "Encontrá cosas describiéndolas con palabras." },
  { id: "area", nombre: "Eventos de área", desc: "Detectan qué pasa dentro de una zona que dibujás en la imagen." },
  { id: "cruce", nombre: "Cruces y movimiento", desc: "Detectan líneas cruzadas, arranques, paradas y velocidad." },
  { id: "combinadas", nombre: "Combinaciones avanzadas", desc: "Unen dos condiciones en un mismo evento." },
  { id: "otras", nombre: "Otras analíticas", desc: "Casos especiales." },
  { id: "conteo", nombre: "Conteo y estadísticas", desc: "Búsquedas avanzadas sobre video grabado, desde Investigation." }
];

window.SITUACIONES = [
  { id: "personas", nombre: "Personas y multitudes" },
  { id: "transito", nombre: "Tránsito y vehículos" },
  { id: "accesos", nombre: "Accesos y perímetros" },
  { id: "epp", nombre: "Seguridad laboral (EPP)" },
  { id: "quietos", nombre: "Objetos quietos o abandonados" },
  { id: "emergencias", nombre: "Incendios y emergencias" },
  { id: "investigacion", nombre: "Búsqueda e investigación" },
  { id: "estadisticas", nombre: "Estadísticas y planificación" }
];

window.ANALITICAS = [
  {
    id: "texto-libre",
    nombre: "Búsqueda por texto libre con umbral",
    nombreUI: "Free text with similarity threshold",
    grupo: "texto",
    necesito: "Encontrar algo describiéndolo con palabras",
    situaciones: ["investigacion", "personas", "transito"],
    modos: ["vivo", "forense"],
    webhook: true,
    descripcion: "Buscás con tus palabras. Podés escribirlo en castellano.",
    casos: [
      "Ubicar a una persona según la descripción de un testigo, en todas las cámaras.",
      "Encontrar un vehículo por color y tipo a partir de un parte policial.",
      "Alertar en vivo cuando aparece una moto con dos personas en un punto crítico."
    ],
    pasos: [
      "Elegí los Object types que corresponden a lo que describís. Si buscás una campera roja, elegí Person.",
      "Si lo que buscás no es un objeto puntual (un cartel, un lugar), activá Reveal search.",
      "Escribí la descripción en Free text search. Podés hacerlo en castellano.",
      "En Language elegí Spanish (también hay English, Hungarian y Romanian).",
      "Ajustá Similarity threshold (arranca en 0,12) y Cooldown interval (10 s)."
    ],
    parametros: [
      { p: "object-types", que: "Tipo de objeto que querés encontrar.", valor: "El que coincide con tu texto", mal: "Si no corresponde, el sistema no ve lo que describís." },
      { p: "free-text", que: "Descripción de lo que buscás, con tus palabras.", valor: "Frases cortas con varios atributos", mal: "Con negaciones (“sin casco”) da resultados incorrectos. Con pocas palabras trae de todo." },
      { p: "language", que: "Idioma en que escribiste la descripción.", valor: "Spanish", mal: "Si no coincide con tu texto, los resultados pueden ser pobres." },
      { p: "similarity", que: "Parecido mínimo para que un resultado cuente.", valor: "0,12 (ajustalo)", mal: "Muy alto: se pierden casos reales. Muy bajo: muchos falsos." },
      { p: "cooldown", que: "Deja un solo resultado por intervalo de tiempo en el mismo video.", valor: "10 s", mal: "Muy bajo: resultados repetidos. Muy alto: se pierden eventos seguidos." },
      { p: "reveal-search", que: "Busca en todo el cuadro, incluidos fondo, carteles y lugares.", valor: "Apagado", mal: "Encendido: no analiza movimiento y puede traer objetos del fondo." },
      { p: "min-max-height", que: "Alto mínimo y máximo del objeto en pantalla.", valor: "30 / 10000 px", mal: "", ref: true }
    ],
    evitar: [
      "Buscá primero con el umbral por defecto (0,12).",
      "Sumá varios atributos en la misma frase: “persona con campera roja y mochila negra” rinde más que “persona”.",
      "No uses negaciones. Para casco o chaleco, usá IA personalizada en Objeto en área.",
      "El texto libre no lee escritos sobre la ropa.",
      "Para casos repetitivos (color, casco, chaleco), los filtros predefinidos dan resultados más consistentes."
    ]
  },
  {
    id: "multitudes",
    nombre: "Detección de multitudes",
    nombreUI: "Area occupancy",
    grupo: "area",
    necesito: "Detectar una aglomeración",
    situaciones: ["personas", "accesos"],
    modos: ["vivo", "forense"],
    webhook: true,
    descripcion: "Avisa cuando la cantidad de personas dentro de una zona llega al mínimo que definiste. Detecta hasta 50 personas.",
    casos: [
      "Aglomeración en una plaza o en un evento masivo.",
      "Personas en una zona restringida (con mínimo de 1).",
      "Fila que se forma frente a una puerta o un acceso."
    ],
    pasos: [
      "Hacé clic en el cuadro Draw to edit detection zone: entire frame para abrir la ventana de dibujo.",
      "Hacé clic en la imagen para sumar puntos y doble clic para cerrar el polígono.",
      "Usá Save zone para guardar (o Clear / Cancel).",
      "Ingresá el Minimum people count (cantidad mínima de personas).",
      "Ajustá Sensitivity y Cooldown interval."
    ],
    parametros: [
      { p: "sensitivity", que: "Qué tan fácil detecta el sistema.", valor: "Medium", mal: "Muy alta: más falsas alarmas. Muy baja: se pierden eventos reales." },
      { p: "detection-zone", que: "Polígono dibujado sobre la imagen. Solo se detecta en su interior.", valor: "Ajustada al sector de interés", mal: "Muy grande: falsas alarmas. Muy chica: se pierden eventos en los bordes." },
      { p: "min-people", que: "Cantidad de personas que se necesitan para considerar que hay una multitud.", valor: "3 (ajustalo a tu caso)", mal: "Muy bajo: alerta con grupos normales. Muy alto: llega tarde o no alerta." },
      { p: "cooldown", que: "Deja un solo resultado por intervalo de tiempo en el mismo video.", valor: "5 s", mal: "Muy bajo: resultados repetidos. Muy alto: se pierden eventos seguidos." }
    ],
    evitar: [
      "Dibujá la zona solo donde se juntan las personas, no toda la imagen.",
      "No la confundas con el conteo por cruce de línea: esta analítica mide cuántas personas hay juntas, no cuántas pasan.",
      "El máximo es 50 personas."
    ]
  },
  {
    id: "objeto-en-area",
    nombre: "Objeto en área",
    nombreUI: "Object in area",
    grupo: "area",
    necesito: "Detectar objetos o atributos en una zona",
    situaciones: ["epp", "transito", "accesos"],
    modos: ["vivo", "forense"],
    webhook: true,
    descripcion: "Detecta objetos (personas, vehículos, etc.) dentro de una zona. Podés sumar atributos como color, chaleco o casco. Es la opción para casos simples.",
    casos: [
      "Controlar el uso de casco y chaleco en una obra.",
      "Detectar vehículos inhabilitados que entran a un sector.",
      "Avisar cuando hay un camión en una zona de carga."
    ],
    pasos: [
      "Elegí los Object types y la Sensitivity.",
      "Si necesitás atributos, abrí Personalized AI y elegí uno (por ejemplo PPE Helmet). Al elegirlo, se despliegan sus clases.",
      "Si elegiste más de un atributo, definí el Combination mode: all (todos) o any (cualquiera).",
      "Trazá la Detection zone (clic para sumar puntos, doble clic para cerrar) y usá Save zone.",
      "Ajustá Per-object cooldown y Cooldown interval."
    ],
    parametros: [
      { p: "object-types", que: "Tipos de objeto que querés controlar (persona, auto, moto, etc.).", valor: "Solo los que necesitás", mal: "Si tildás de más, aumentan las alarmas que no te sirven." },
      { p: "sensitivity", que: "Qué tan fácil detecta el sistema.", valor: "Medium", mal: "Muy alta: más falsas alarmas. Muy baja: se pierden eventos reales." },
      { p: "personalized-ai", que: "Atributos extra del objeto: género, chaleco, casco, color, caída, manos arriba, teléfono, barbijo.", valor: "Solo los necesarios", mal: "Atributos de más: se pierden detecciones válidas." },
      { p: "combination-mode", que: "Si el resultado debe cumplir todos (all) o cualquiera (any) de los atributos.", valor: "all para ser estricto", mal: "any amplía de más. all deja afuera casos válidos." },
      { p: "detection-zone", que: "Polígono dibujado sobre la imagen. Solo se detecta adentro.", valor: "Ajustada al sector de interés", mal: "Muy grande: falsas alarmas. Muy chica: se pierden eventos en los bordes." },
      { p: "cooldown", que: "Deja un solo resultado por intervalo de tiempo en el mismo video.", valor: "5 s", mal: "Muy bajo: resultados repetidos. Muy alto: se pierden eventos seguidos." },
      { p: "per-object-cooldown", que: "Espera antes de volver a avisar por el mismo objeto.", valor: "2 s", mal: "", ref: true }
    ],
    evitar: [
      "Para casco o chaleco, usá IA personalizada en lugar de texto libre: es más consistente.",
      "Aumentá el cooldown si un mismo objeto quieto genera alarmas repetidas.",
      "Dibujá la zona ajustada al sector de interés."
    ]
  },
  {
    id: "merodeo",
    nombre: "Merodeo",
    nombreUI: "Time in area",
    grupo: "area",
    necesito: "Detectar quién se queda mucho tiempo",
    situaciones: ["personas", "accesos", "transito"],
    modos: ["vivo", "forense"],
    webhook: true,
    descripcion: "Avisa cuando una persona u objeto se queda en una zona más tiempo del que definiste.",
    casos: [
      "Alguien dando vueltas junto a un cajero automático.",
      "Vehículo detenido en un lugar donde no se puede estacionar.",
      "Persona que permanece frente a una escuela fuera de horario."
    ],
    pasos: [
      "Elegí los Object types (con Expert settings aparecen todos).",
      "Ajustá Sensitivity y trazá la Detection zone.",
      "Definí Minimum presence duration (arranca en 10 s).",
      "Revisá Allow repeated alerts after re-entering the area y Use bottom reference point (vienen activados)."
    ],
    parametros: [
      { p: "object-types", que: "Tipos de objeto que querés controlar (persona, auto, moto, etc.).", valor: "Solo los que necesitás", mal: "Si tildás de más, aumentan las alarmas que no te sirven." },
      { p: "sensitivity", que: "Qué tan fácil detecta el sistema.", valor: "Medium", mal: "Muy alta: más falsas alarmas. Muy baja: se pierden eventos reales." },
      { p: "detection-zone", que: "Polígono dibujado sobre la imagen. Solo se detecta adentro.", valor: "Ajustada al sector de interés", mal: "Muy grande: falsas alarmas. Muy chica: se pierden eventos en los bordes." },
      { p: "min-presence", que: "Tiempo mínimo en la zona para considerar merodeo.", valor: "10 s (30 s en cajeros)", mal: "Muy bajo: alerta a quien solo pasa. Muy alto: avisa tarde." },
      { p: "bottom-ref", que: "Ubica al objeto por el punto central inferior de su caja (los pies) y no por el centro.", valor: "Activado", mal: "Desactivado: el cruce se marca antes o después de lo real en cámaras en altura." },
      { p: "allow-repeated", que: "Nueva alerta si el objeto sale y reingresa.", valor: "Activado", mal: "", ref: true }
    ],
    evitar: [
      "Dibujá la zona sobre el sector caliente, no sobre la vereda de paso.",
      "Subí el tiempo mínimo en lugares con mucho tránsito peatonal.",
      "Dejá activadas las alertas por reingreso: quien se va y vuelve merece su propia alerta."
    ]
  },
  {
    id: "cruce-linea",
    nombre: "Cruce de línea",
    nombreUI: "Line crossing detection",
    grupo: "cruce",
    necesito: "Saber quién cruza una línea",
    situaciones: ["transito", "accesos"],
    modos: ["vivo", "forense"],
    webhook: true,
    descripcion: "Detecta objetos que cruzan una línea que trazás en el video, en cualquier dirección o en una en particular.",
    casos: [
      "Vehículo que circula a contramano.",
      "Ingreso ilegal a una zona peatonal.",
      "Control de paso en accesos, egresos y portones."
    ],
    pasos: [
      "Elegí los Object types (con Expert settings ajustás Sensitivity).",
      "En Line definition, hacé clic en la imagen para empezar la línea y otro clic para terminarla. Usá Save line para guardar (o Clear / Cancel).",
      "En Movement direction queda marcada Any direction. Si querés una sola dirección, desmarcala y usá Change direction.",
      "Ajustá Ignore repeat crossings for same object (1 s) y revisá Use bottom reference point."
    ],
    parametros: [
      { p: "object-types", que: "Tipos de objeto que querés controlar (persona, auto, moto, etc.).", valor: "Solo los que necesitás", mal: "Si tildás de más, aumentan las alarmas que no te sirven." },
      { p: "sensitivity", que: "Qué tan fácil detecta el sistema.", valor: "Medium", mal: "Muy alta: más falsas alarmas. Muy baja: se pierden eventos reales." },
      { p: "line-definition", que: "Línea virtual y sentido de cruce (Any direction o una dirección).", valor: "Línea perpendicular al tránsito", mal: "Línea mal ubicada o dirección equivocada: alarmas del sentido contrario o ninguna." },
      { p: "ignore-repeat", que: "Tiempo antes de contar otro cruce del mismo objeto.", valor: "1 s", mal: "Muy bajo: cruces duplicados. Muy alto: se pierde el regreso de un objeto." },
      { p: "bottom-ref", que: "Ubica al objeto por el punto central inferior de su caja (los pies) y no por el centro.", valor: "Activado", mal: "Desactivado: el cruce se marca antes o después de lo real en cámaras en altura." },
      { p: "personalized-ai", que: "Filtra por atributos (por ejemplo, color de vehículo).", valor: "Opcional", mal: "Atributos de más dejan afuera cruces reales." },
      { p: "combination-mode", que: "Cumple todos (all) o cualquiera (any) de los atributos.", valor: "all", mal: "Atributos de más dejan afuera cruces reales." }
    ],
    evitar: [
      "Trazá la línea perpendicular al sentido del tránsito y donde no haya obstáculos.",
      "Verificá el sentido con una búsqueda sobre video grabado.",
      "Dejá el punto de referencia inferior activado en cámaras en altura.",
      "Subí Ignore repeat crossings si un mismo objeto cuenta dos veces."
    ]
  },
  {
    id: "doble-linea",
    nombre: "Cruce de doble línea",
    nombreUI: "Dual line-crossing",
    grupo: "cruce",
    necesito: "Verificar un recorrido de dos líneas",
    situaciones: ["accesos", "transito", "estadisticas"],
    modos: ["vivo", "forense"],
    webhook: true,
    descripcion: "Genera un evento cuando el mismo objeto cruza dos líneas dentro del tiempo que definiste. Sirve para entradas, salidas y recorridos obligatorios.",
    casos: [
      "Entrada o salida de un predio, con sentido definido.",
      "Verificar que un vehículo siga un recorrido obligatorio (línea A y luego línea B).",
      "Pasaje por un acceso con dos puntos de control."
    ],
    pasos: [
      "Elegí los Object types.",
      "En Line definition dibujá la Line 1; después tocá Line 2 y dibujá la segunda. Usá Save line.",
      "En Movement direction dejá Any direction o usá Change direction.",
      "Definí Maximum time between line crossings (arranca en 10 s)."
    ],
    parametros: [
      { p: "object-types", que: "Tipos de objeto que querés controlar (persona, auto, moto, etc.).", valor: "Solo los que necesitás", mal: "Si tildás de más, aumentan las alarmas que no te sirven." },
      { p: "line-definition", que: "Línea virtual y sentido de cruce (Any direction o una dirección).", valor: "Línea perpendicular al tránsito", mal: "Línea mal ubicada o dirección equivocada: alarmas del sentido contrario o ninguna." },
      { p: "max-time-crossings", que: "Tiempo máximo entre el cruce de la primera y la segunda línea.", valor: "10 s", mal: "Muy bajo: no detecta objetos lentos. Muy alto: une cruces de objetos distintos." },
      { p: "line-order", que: "Qué sentido contar: 1 y luego 2, 2 y luego 1, o ambos.", valor: "Según el caso", mal: "Orden equivocado: eventos del sentido contrario." }
    ],
    evitar: [
      "Poné las líneas paralelas y a una distancia razonable entre sí.",
      "Si pasan objetos lentos, subí el tiempo máximo entre cruces.",
      "Probá con video grabado antes de activarla."
    ],
    notas: [
      "También está disponible como búsqueda avanzada en Investigation (conteo y estadísticas). Usada así, funciona solo sobre video grabado y no genera alarmas: guardá la búsqueda en un caso o exportala en PDF o CSV."
    ]
  },
  {
    id: "inicio-movimiento",
    nombre: "Objeto que inicia movimiento",
    nombreUI: "Started object detection",
    grupo: "cruce",
    necesito: "Detectar objetos quietos que arrancan",
    situaciones: ["transito", "quietos"],
    modos: ["vivo", "forense"],
    webhook: true,
    descripcion: "Avisa cuando un objeto que estaba quieto empieza a moverse.",
    casos: [
      "Vehículo estacionado que arranca en un lugar controlado.",
      "Objeto que no debería moverse y se mueve.",
      "Fin de un embotellamiento: los vehículos detenidos vuelven a andar."
    ],
    pasos: [
      "Elegí los Object types y la Sensitivity.",
      "Trazá la Detection zone (por defecto, Entire frame).",
      "Definí Minimum stationary time (2 s) y Movement tolerance (70 px).",
      "Ajustá el Cooldown interval (5 s)."
    ],
    parametros: [
      { p: "object-types", que: "Tipos de objeto que querés controlar (persona, auto, moto, etc.).", valor: "Solo los que necesitás", mal: "Si tildás de más, aumentan las alarmas que no te sirven." },
      { p: "sensitivity", que: "Qué tan fácil detecta el sistema.", valor: "Medium", mal: "Muy alta: más falsas alarmas. Muy baja: se pierden eventos reales." },
      { p: "detection-zone", que: "Polígono dibujado sobre la imagen. Solo se detecta adentro.", valor: "Ajustada al sector de interés", mal: "Muy grande: falsas alarmas. Muy chica: se pierden eventos en los bordes." },
      { p: "min-stationary", que: "Tiempo que el objeto debe estar quieto antes de contar su arranque.", valor: "2 s", mal: "Muy bajo: cuenta frenadas cortas. Muy alto: se pierden arranques." },
      { p: "movement-tolerance", que: "Distancia que debe moverse para considerarlo en movimiento.", valor: "70 px", mal: "Baja: detecta movimientos chicos y falsas alarmas. Alta: se pierden movimientos sutiles." },
      { p: "cooldown", que: "Deja un solo resultado por intervalo de tiempo en el mismo video.", valor: "5 s", mal: "Muy bajo: resultados repetidos. Muy alto: se pierden eventos seguidos." }
    ],
    evitar: [
      "Subí la tolerancia si el viento o la cámara generan movimientos mínimos.",
      "Usá un tiempo de quietud acorde al caso (más largo para vehículos estacionados)."
    ]
  },
  {
    id: "objeto-detenido",
    nombre: "Objeto detenido",
    nombreUI: "Stopped object detection",
    grupo: "cruce",
    necesito: "Detectar objetos que se detuvieron",
    situaciones: ["transito", "quietos", "personas"],
    modos: ["vivo", "forense"],
    webhook: true,
    descripcion: "Detecta objetos en movimiento que se quedan quietos durante un tiempo.",
    casos: [
      "Vehículo detenido en un lugar donde no se puede parar (túnel, autopista).",
      "Persona que queda inmóvil en una vía.",
      "Auto parado en un carril de emergencia."
    ],
    pasos: [
      "Elegí los Object types y la Sensitivity.",
      "Trazá la Detection zone (por defecto, Entire frame).",
      "Definí Minimum stationary time (2 s) y Movement tolerance (70 px).",
      "Ajustá el Cooldown interval (5 s)."
    ],
    parametros: [
      { p: "object-types", que: "Tipos de objeto que querés controlar (persona, auto, moto, etc.).", valor: "Solo los que necesitás", mal: "Si tildás de más, aumentan las alarmas que no te sirven." },
      { p: "sensitivity", que: "Qué tan fácil detecta el sistema.", valor: "Medium", mal: "Muy alta: más falsas alarmas. Muy baja: se pierden eventos reales." },
      { p: "detection-zone", que: "Polígono dibujado sobre la imagen. Solo se detecta adentro.", valor: "Ajustada al sector de interés", mal: "Muy grande: falsas alarmas. Muy chica: se pierden eventos en los bordes." },
      { p: "min-stationary", que: "Tiempo quieto para considerarlo detenido.", valor: "2 s (subilo en semáforos)", mal: "Muy bajo: alerta a autos en un semáforo. Muy alto: avisa tarde." },
      { p: "movement-tolerance", que: "Cuánto puede moverse y seguir considerándose detenido.", valor: "70 px", mal: "Baja: detecta paradas chicas y falsas alarmas. Alta: se pierden paradas." },
      { p: "cooldown", que: "Deja un solo resultado por intervalo de tiempo en el mismo video.", valor: "5 s", mal: "Muy bajo: resultados repetidos. Muy alto: se pierden eventos seguidos." },
      { p: "personalized-ai", que: "Filtro por atributos (color, casco, chaleco…).", valor: "Solo los necesarios", mal: "", ref: true },
      { p: "combination-mode", que: "Cumple todos o cualquiera de los atributos.", valor: "all", mal: "", ref: true }
    ],
    evitar: [
      "Evitá zonas con semáforo o fila normal: subí el tiempo mínimo o ajustá la zona.",
      "Usá el cooldown para no repetir alertas del mismo vehículo."
    ]
  },
  {
    id: "exceso-velocidad",
    nombre: "Exceso de velocidad",
    nombreUI: "Speeding detection",
    grupo: "cruce",
    necesito: "Controlar la velocidad",
    situaciones: ["transito"],
    modos: ["vivo", "forense"],
    webhook: true,
    descripcion: "Calcula la velocidad de los vehículos midiendo cuánto tardan en recorrer la distancia entre dos líneas. Avisa si superan el límite.",
    casos: [
      "Control de velocidad en avenidas urbanas.",
      "Zonas residenciales o escolares.",
      "Corredores viales críticos."
    ],
    pasos: [
      "Elegí los Object types y la Sensitivity.",
      "Si necesitás atributos, abrí Personalized AI (Color o Emergency vehicle) y definí el Combination mode.",
      "Dibujá Line 1 y Line 2 paralelas entre sí y perpendiculares al tránsito. Usá Save line.",
      "Cargá Distance (metros reales entre las líneas), el Unit system y el Speed limit."
    ],
    parametros: [
      { p: "object-types", que: "Tipos de objeto que querés controlar (persona, auto, moto, etc.).", valor: "Solo los que necesitás", mal: "Si tildás de más, aumentan las alarmas que no te sirven." },
      { p: "sensitivity", que: "Qué tan fácil detecta el sistema.", valor: "Medium", mal: "Muy alta: más falsas alarmas. Muy baja: se pierden eventos reales." },
      { p: "personalized-ai", que: "Filtra por color o por vehículo de emergencia.", valor: "Excluir emergency si corresponde", mal: "Si no excluís, vas a recibir infracciones de vehículos de emergencia." },
      { p: "combination-mode", que: "Cumple todos (all) o cualquiera (any) de los atributos.", valor: "all", mal: "Si no excluís emergency, vas a recibir infracciones de vehículos de emergencia." },
      { p: "line-definition", que: "Dos líneas paralelas, perpendiculares al tránsito.", valor: "Sobre un tramo recto", mal: "Líneas torcidas: velocidades distorsionadas." },
      { p: "distance", que: "Distancia real entre las dos líneas.", valor: "32 m (medila en la calle)", mal: "Valor distinto del real: todas las velocidades salen mal." },
      { p: "speed-limit", que: "Velocidad máxima permitida.", valor: "50 km/h", mal: "Muy bajo: infracciones de más. Muy alto: se pierden infracciones." },
      { p: "min-max-height", que: "Alto mínimo del vehículo en pantalla (Minimum height).", valor: "25 px", mal: "Muy alto: descarta vehículos chicos o lejanos." },
      { p: "ignore-repeat", que: "Tiempo antes de contar otro cruce del mismo objeto.", valor: "1 s", mal: "Muy bajo: cruces duplicados. Muy alto: se pierde el regreso de un objeto." },
      { p: "bottom-ref", que: "Ubica al objeto por el punto central inferior de su caja (los pies) y no por el centro.", valor: "Activado", mal: "Desactivado: el cruce se marca antes o después de lo real en cámaras en altura." }
    ],
    evitar: [
      "Medí la distancia real entre las líneas con cinta o con un plano.",
      "Usá una cámara fija con la calzada bien visible.",
      "Alejá las líneas lo suficiente: más distancia, menos error de medición.",
      "Verificá el resultado comparando con un vehículo de velocidad conocida."
    ]
  },
  {
    id: "presencia-ausencia",
    nombre: "Presencia con ausencia de otro objeto",
    nombreUI: "Presence with absence of another object",
    grupo: "combinadas",
    necesito: "Avisar si falta alguien o algo",
    situaciones: ["accesos", "quietos"],
    modos: ["vivo", "forense"],
    webhook: true,
    descripcion: "Avisa cuando hay un objeto presente mientras otro, que debería estar, no está.",
    casos: [
      "Camión esperando en un portón y el guardia no está en su garita.",
      "Fila de personas y nadie atiende en el mostrador.",
      "Bolso o valija sin persona cerca."
    ],
    pasos: [
      "En Object presence elegí el objeto que debe estar, su Detection zone y la Sensitivity.",
      "En Object absence elegí el objeto que debe faltar, su zona y la sensibilidad.",
      "Definí Detection window length (10 s)."
    ],
    parametros: [
      { p: "object-presence", que: "Objeto que debe estar (tipo, zona, sensibilidad).", valor: "Zona ajustada", mal: "Zona amplia: avisos innecesarios." },
      { p: "object-absence", que: "Objeto que debe faltar (tipo, zona, sensibilidad).", valor: "Zona ajustada", mal: "Zona mal ubicada: alerta aunque el objeto esté." },
      { p: "detection-window", que: "Tiempo que espera para confirmar la ausencia.", valor: "10 s", mal: "Muy bajo: avisa por ausencias breves. Muy alto: avisa tarde." },
      { p: "detection-zone", que: "Una zona para cada objeto (presencia y ausencia).", valor: "Ajustada al sector de cada objeto", mal: "", ref: true }
    ],
    evitar: [
      "Subí la ventana si ves alarmas cuando el objeto sale un momento.",
      "Cada zona debe cubrir justo donde debe estar cada objeto."
    ]
  },
  {
    id: "multicondicion",
    nombre: "Evento multicondición",
    nombreUI: "Multi-condition event",
    grupo: "combinadas",
    necesito: "Combinar dos condiciones",
    situaciones: ["accesos", "transito"],
    modos: ["vivo", "forense"],
    webhook: true,
    descripcion: "Combina un evento principal con uno secundario para armar situaciones complejas que otras analíticas no cubren.",
    casos: [
      "Una persona cruza una línea mientras hay un vehículo detenido cerca.",
      "Un vehículo se detiene y alguien se acerca.",
      "Una moto arranca después de que alguien cruza una línea."
    ],
    pasos: [
      "En Primary event elegí los objetos, la Sensitivity y el Filter type (por ejemplo, Line cross filter).",
      "En Secondary event repetí la configuración para el segundo evento.",
      "En Event matching, definí Maximum time difference (1 s), Same object, Events order y Maximum relative distance (100 %)."
    ],
    parametros: [
      { p: "primary-secondary", que: "Objetos, sensibilidad y tipo de filtro de cada evento.", valor: "Los mínimos necesarios", mal: "Filtros de más: nunca se cumple la condición." },
      { p: "max-time-diff", que: "Tiempo máximo entre ambos eventos.", valor: "1 s", mal: "Muy bajo: no se combinan. Muy alto: une eventos no relacionados." },
      { p: "same-object", que: "Exige que ambos eventos sean del mismo objeto.", valor: "Según el caso", mal: "Mal elegido: combina objetos distintos o deja afuera casos reales." },
      { p: "events-order", que: "Cualquier orden, principal primero o secundario primero.", valor: "Any order", mal: "Orden equivocado: se pierden eventos." },
      { p: "max-rel-distance", que: "Distancia máxima entre ambos eventos, relativa a su tamaño.", valor: "100 %", mal: "Muy alto: une eventos lejanos." },
      { p: "detection-zone", que: "Zona donde se detecta cada evento.", valor: "Ajustada al sector", mal: "", ref: true },
      { p: "min-stationary", que: "Tiempo quieto para considerar un objeto detenido.", valor: "5 s en el evento secundario", mal: "", ref: true },
      { p: "movement-tolerance", que: "Cuánto puede moverse y seguir considerándose quieto.", valor: "70 px", mal: "", ref: true },
      { p: "cooldown", que: "Tiempo mínimo entre dos detecciones.", valor: "10 s", mal: "", ref: true }
    ],
    evitar: [
      "Es una analítica compleja: usala solo si ninguna analítica específica cubre tu necesidad.",
      "Armá primero cada evento por separado para verificar que funcione."
    ]
  },
  {
    id: "humo-fuego",
    nombre: "Humo y fuego",
    nombreUI: "Smoke and fire detection",
    grupo: "otras",
    necesito: "Detectar fuego o humo",
    situaciones: ["emergencias"],
    modos: ["vivo", "forense"],
    webhook: true,
    descripcion: "Detecta fuego y humo de gran tamaño en el video. No detecta llamas chicas, como las de una vela o un encendedor.",
    casos: [
      "Incendio en contenedores o basurales.",
      "Humo en plantas industriales municipales.",
      "Fuego en parques o predios abiertos."
    ],
    pasos: [
      "Elegí el nivel de Detection strictness (Permissive, Medium, Strict, etc.).",
      "Ajustá el Cooldown interval (5 s)."
    ],
    parametros: [
      { p: "detection-strictness", que: "Qué tan exigente es el sistema para confirmar fuego o humo.", valor: "Medium", mal: "Muy permisivo: más falsas alarmas (niebla, vapor). Muy estricto: puede perder fuegos chicos." },
      { p: "cooldown", que: "Deja un solo resultado por intervalo de tiempo en el mismo video.", valor: "5 s", mal: "Muy bajo: resultados repetidos. Muy alto: se pierden eventos seguidos." }
    ],
    evitar: [
      "Probá con video de una escena con vapor o niebla para ver cómo reacciona.",
      "Con fuegos chicos, esta analítica no alcanza.",
      "Usá un cooldown corto: una alarma de incendio no puede esperar."
    ]
  },
  {
    id: "conteo-trafico",
    nombre: "Conteo de tráfico",
    nombreUI: "Traffic counting",
    grupo: "conteo",
    necesito: "Contar los objetos que cruzan una línea",
    situaciones: ["transito", "estadisticas"],
    modos: ["forense"],
    webhook: false,
    descripcion: "Cuenta los objetos que cruzan una línea. Sirve para medir flujos.",
    casos: [
      "Datos de tránsito para planificación urbana.",
      "Sincronización de semáforos.",
      "Flujos en horas pico."
    ],
    pasos: [
      "Entrá a la pestaña Investigation y seleccioná el video o la cámara en la barra lateral izquierda.",
      "Arriba, abrí Advanced search. En Select a use case elegí Traffic counting.",
      "Elegí el intervalo: Entire video o Custom range (fecha y hora de inicio y fin).",
      "Elegí las categorías a registrar (autos, colectivos, motos, etc.).",
      "Dibujá una línea perpendicular al sentido del tránsito.",
      "Definí Maximum time between line crossings (5 s), Ignore repeat crossings (1 s) y revisá Use bottom reference point.",
      "Ejecutá la búsqueda y revisá los resultados. Con Save search la guardás; podés exportarla en PDF o CSV."
    ],
    parametros: [
      { p: "line-definition", que: "Línea perpendicular al sentido del tránsito.", valor: "Sobre un tramo recto", mal: "Línea mal ubicada: conteo incompleto." },
      { p: "sensitivity", que: "Qué tan fácil detecta el sistema.", valor: "Medium", mal: "Muy alta: más falsas alarmas. Muy baja: se pierden eventos reales." },
      { p: "max-time-crossings", que: "Tiempo máximo entre cruces para contar al mismo objeto.", valor: "5 s", mal: "Valor incorrecto: duplicados o faltantes." },
      { p: "ignore-repeat", que: "Tiempo antes de contar otro cruce del mismo objeto.", valor: "1 s", mal: "Muy bajo: cruces duplicados. Muy alto: se pierde el regreso de un objeto." },
      { p: "object-types", que: "Categorías a registrar (autos, colectivos, motos, etc.).", valor: "Solo las necesarias", mal: "", ref: true },
      { p: "bottom-ref", que: "Ubica al objeto por sus pies y no por el centro.", valor: "Activado", mal: "", ref: true }
    ],
    evitar: [
      "Evitá zonas donde los vehículos se frenan o se superponen.",
      "Verificá el conteo contra un tramo contado a mano.",
      "No genera alarmas."
    ]
  },
  {
    id: "estadisticas-conteo",
    nombre: "Estadísticas de conteo de objetos",
    nombreUI: "Object count statistics",
    grupo: "conteo",
    necesito: "Medir cantidades a lo largo del tiempo",
    situaciones: ["estadisticas", "personas", "transito"],
    modos: ["forense"],
    webhook: false,
    descripcion: "Cuenta los objetos del video y los resume por intervalo: cantidad mínima, máxima y promedio.",
    casos: [
      "Aforo en una plaza o espacio público.",
      "Ocupación de un estacionamiento municipal.",
      "Densidad de tránsito a lo largo del día."
    ],
    pasos: [
      "Entrá a la pestaña Investigation y seleccioná el video o la cámara en la barra lateral izquierda.",
      "Arriba, abrí Advanced search. En Select a use case elegí Object count statistics.",
      "Elegí el intervalo: Entire video o Custom range (fecha y hora de inicio y fin).",
      "Trazá la Detection zone.",
      "Elegí los objetos a contar y ajustá la Sensitivity (Expert settings).",
      "Definí el Time window (5 s).",
      "Ejecutá la búsqueda y revisá los resultados. Con Save search la guardás; podés exportarla en PDF o CSV."
    ],
    parametros: [
      { p: "detection-zone", que: "Polígono dibujado sobre la imagen. Solo se detecta adentro.", valor: "Ajustada al sector de interés", mal: "Muy grande: falsas alarmas. Muy chica: se pierden eventos en los bordes." },
      { p: "sensitivity", que: "Qué tan fácil detecta el sistema.", valor: "Medium", mal: "Muy alta: más falsas alarmas. Muy baja: se pierden eventos reales." },
      { p: "time-window", que: "Divide el período en ventanas de este largo y calcula mínimo, máximo y promedio.", valor: "5 s", mal: "Muy bajo: tabla enorme. Muy alto: se pierden picos." },
      { p: "object-types", que: "Objetos a contar.", valor: "Solo los necesarios", mal: "", ref: true }
    ],
    evitar: [
      "Trazá la zona solo en el sector a medir.",
      "Usá ventanas más largas para períodos extensos.",
      "Los datos se pueden exportar a otro sistema o usar en una aplicación propia."
    ],
    notas: [
      "Antes de buscar, seleccioná la cámara: sin cámara elegida, el selector no se puede usar."
    ]
  }
];
