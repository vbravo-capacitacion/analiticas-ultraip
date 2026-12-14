/*
  REFERENCIA DE LA PLATAFORMA
  ---------------------------
  Contenido del manual que no es de una analítica puntual.
  Cada sección tiene bloques. Tipos de bloque:
    { t: "p", txt: "párrafo" }
    { t: "lista", items: [...] }            -> viñetas
    { t: "pasos", items: [...] }            -> lista numerada
    { t: "tabla", cols: [...], filas: [[...], ...] }
    { t: "nota", txt: "..." }               -> recuadro destacado
    { t: "def", items: [["Término", "Definición"], ...] }
*/
window.REFERENCIA = [
  {
    grupo: "Plataforma",
    secciones: [
      {
        id: "acerca", titulo: "Acerca de las analíticas",
        bloques: [
          { t: "p", txt: "Este manual proporciona una guía paso a paso para configurar y gestionar las analíticas de video en tiempo real de manera ágil y profesional. El objetivo es establecer correctamente los parámetros y filtros operativos de cada herramienta, optimizando la prevención del delito y la gestión urbana diaria sin necesidad de conocimientos de programación avanzados." },
          { t: "p", txt: "Las analíticas de video de UltraIP® son herramientas de inteligencia artificial que analizan y comprenden de forma automatizada las actividades captadas por las cámaras de seguridad urbana. Su correcta parametrización es crítica para identificar objetos, patrones delictivos y situaciones de riesgo con la máxima precisión, reduciendo los tiempos de respuesta de los centros de monitoreo municipal." }
        ]
      },
      {
        id: "caracteristicas", titulo: "Características principales",
        bloques: [
          { t: "def", items: [
            ["Organizá tus recursos", "Cámaras y videos se ordenan en carpetas y subcarpetas."],
            ["Buscá en el pasado", "La búsqueda por texto libre entiende el castellano y revisa todas las cámaras a la vez. Escribís lo que buscás y el sistema lo encuentra."],
            ["Vigilá en vivo", "Las reglas de analíticas monitorean una cámara de forma continua y generan una alarma cuando se cumple la condición definida."],
            ["Recibí alarmas", "Desde la pestaña Alarms accedés a las alarmas ordenadas cronológicamente. Además, podés integrarlas con Control Center."],
            ["Revisá los resultados", "Cada resultado muestra el tipo de objeto, la confianza y la hora exacta. La línea de tiempo y el mapa de calor ayudan a ubicar momentos clave."],
            ["Controlá tus reglas", "Podés pausarlas, clonarlas, eliminarlas y descargar informes."]
          ]},
          { t: "nota", txt: "Solo las cámaras en vivo generan alarmas. Las búsquedas sobre video grabado no las disparan." }
        ]
      },
      {
        id: "requisitos-video", titulo: "Requisitos de video",
        bloques: [
          { t: "p", txt: "Antes de configurar cualquier analítica, dejá listos los recursos y los atributos." },
          { t: "tabla", cols: ["Característica", "Qué tener en cuenta"], filas: [
            ["Cámaras en vivo", "Transmisión RTSP (se recomienda sobre TCP)."],
            ["Videos grabados", "MP4, MKV o MOV."],
            ["Resolución", "No hace falta alta resolución. El máximo admitido es 4K."],
            ["Cuadros por segundo (FPS)", "Configurá entre 4 y 8 FPS. Más no mejora la detección."],
            ["Tamaño de carga", "Hasta 20 GB por archivo."],
            ["Bitrate", "Hasta 10 Mbps por cámara."]
          ]}
        ]
      },
      {
        id: "cargar-camara", titulo: "Cargar una cámara",
        bloques: [
          { t: "pasos", items: [
            "Entrá a la pestaña Investigation.",
            "Hacé clic en el botón + a la derecha de la carpeta donde querés cargarla (si no hay carpetas, se carga dentro del workspace).",
            "Elegí Add Cameras. Se abre la ventana de carga. Para sumar más cámaras, hacé clic en Add New.",
            "Completá los datos de cada cámara: Stream URL, Nombre, Nombre técnico (opcional), Descripción y días de retención.",
            "Elegí el protocolo de transporte (TCP, UDP, AUTO o MULTICAST). El recomendado es TCP.",
            "Elegí el Indexer (si no, se usa el predeterminado) y definí los parámetros de indexación.",
            "Hacé clic en Test All Streams para comprobar que la señal cumple los requisitos. Si sale bien, ves la resolución, los FPS y el códec.",
            "Hacé clic en Add Cameras. La cámara se registra y empieza la indexación."
          ]},
          { t: "nota", txt: "El nombre técnico es opcional: sirve cuando otro sistema se refiere a la cámara con un nombre predefinido. Si no sabés qué poner, podés dejarlo vacío." }
        ]
      },
      {
        id: "subir-videos", titulo: "Subir videos grabados",
        bloques: [
          { t: "pasos", items: [
            "En Investigation, hacé clic en + junto a la carpeta y elegí Upload Videos.",
            "Arrastrá los archivos o hacé clic en Select videos.",
            "Revisá los datos de cada uno: Status, Name, Technical name, Description y Start Date and Time. El ícono de tacho borra el archivo.",
            "En Common parameters elegí el Indexer.",
            "En Indexing parameters elegí el modo guided o expert.",
            "En Motion speed elegí fast si los objetos suelen moverse a más de 25 mph (40 km/h).",
            "Hacé clic para subir el lote."
          ]},
          { t: "nota", txt: "Con los tres puntos de una carpeta podés Rename Folder o Delete folder." }
        ]
      },
      {
        id: "indexacion", titulo: "Indexación y capacidad",
        bloques: [
          { t: "p", txt: "La indexación es el proceso en el que el sistema lee el video y guarda lo que ve. Se hace una sola vez y después podés hacer muchas búsquedas sin reprocesar." },
          { t: "p", txt: "El detector FPS define cuántos cuadros por segundo analiza el motor." },
          { t: "p", txt: "Antes de agregar analíticas, verificá la capacidad en Settings > Indexers: capacidad de análisis, de decodificación y espacio de almacenamiento de video." },
          { t: "nota", txt: "Si el sistema está sobrecargado, puede haber demoras, cortes breves o reconexiones automáticas." }
        ]
      },
      {
        id: "atributos", titulo: "Clasificadores y atributos",
        bloques: [
          { t: "p", txt: "Los clasificadores agregan detalles al objeto: de qué color es, si lleva casco, etc. Después los usás como filtro en Personalized AI." },
          { t: "tabla", cols: ["Atributo en pantalla", "Qué distingue", "Qué objeto afecta"], filas: [
            ["Gender", "Male / female", "Personas"],
            ["Slip and fall", "Fallen / unfallen", "Personas"],
            ["Hands up", "Hands raised / hands not raised", "Personas"],
            ["On the phone", "No phone talking / watching", "Personas"],
            ["PPE Vest", "Vest / no vest", "Personas"],
            ["PPE Helmet", "Helmet / no helmet", "Personas"],
            ["Face mask", "Mask / unsure", "Personas"],
            ["Color", "White, blue, brown, orange, black, green, grey, violet, red, yellow, pink", "Vehículos y otros"],
            ["Emergency vehicle", "Emergency / no emergency", "Vehículos"]
          ]},
          { t: "p", txt: "Combinar atributos (AND / OR): cuando elegís más de un atributo, el Combination mode define cómo se combinan." },
          { t: "lista", items: [
            "all (AND): tienen que cumplirse todos. Ejemplo: persona + campera azul + casco.",
            "any (OR): alcanza con uno. Ejemplo: casco o chaleco."
          ]},
          { t: "nota", txt: "Los atributos son mutuamente excluyentes y exhaustivos. Sumá siempre una clase “Otro”." }
        ]
      }
    ]
  },
  {
    grupo: "Búsquedas y monitoreo",
    secciones: [
      {
        id: "busqueda-texto", titulo: "Búsqueda por texto libre en todas las cámaras",
        bloques: [
          { t: "p", txt: "Podés buscar en el pasado (Investigation) y seguir lo que está ocurriendo (Live analytics y Alarms). La búsqueda por texto libre reconoce el castellano de forma nativa y busca en simultáneo en todas las cámaras. Es una búsqueda forense: compara hacia atrás. Por defecto mira las últimas 3 horas." },
          { t: "pasos", items: [
            "Entrá a Investigation en el menú superior.",
            "En la pantalla principal, usá el cuadro What are you looking for? con Free text search subrayado. Busca en todas las cámaras del Workspace.",
            "Escribí lo que buscás, en castellano. Ejemplo: “persona con campera roja y mochila”.",
            "Para afinar, hacé clic en el ícono a la derecha de la lupa (o en la línea de abajo, Last 3 hours) y completá los filtros.",
            "Hacé clic en la lupa."
          ]},
          { t: "tabla", cols: ["Filtro", "Opciones"], filas: [
            ["What object types are you looking for?", "Por defecto: Person, Car, Truck, Bus, Motorcycle, Bicycle, Boat, Train, Airplane. Disponibles: Dog, Cat, Backpack, Handbag, Suitcase."],
            ["Reveal search", "Interruptor. Busca en todo el cuadro, incluido el contexto de la escena. Analiza una sola imagen."],
            ["When did the event occur?", "Entire video, Last 30 min, Last 1 hour, Last 3 hours (por defecto), Last 12 hours, Last 24 hours, Custom range (fecha y hora de inicio y fin)."],
            ["What language is the search term in?", "English (por defecto), Hungarian, Romanian, Spanish."]
          ]},
          { t: "nota", txt: "Para filtrar cámaras en la barra lateral, escribí en Filter sources: va encontrando coincidencias a medida que tipeás." }
        ]
      },
      {
        id: "resultados", titulo: "Cómo leer los resultados",
        bloques: [
          { t: "p", txt: "Los resultados aparecen con un recuadro (bounding box) sobre lo encontrado." },
          { t: "tabla", cols: ["Opción", "Para qué sirve"], filas: [
            ["Filtering > Reveal results", "Activa o desactiva la búsqueda en todo el cuadro."],
            ["Best results – More results", "Deslizable para limitar los resultados entre los más parecidos y los menos parecidos."],
            ["Sorting", "Best Results first (por defecto), Newest to oldest, Oldest to newest."],
            ["Full frame / Crops", "Imagen completa o recorte del objeto."],
            ["Recuadro arriba a la izquierda", "Suma el resultado a un caso."],
            ["Clic en un resultado", "Abre la imagen y el fragmento de video. Muestra tipo de objeto, confianza y hora exacta."]
          ]}
        ]
      },
      {
        id: "guardar-exportar", titulo: "Guardar, exportar y reutilizar",
        bloques: [
          { t: "lista", items: [
            "Hacé clic en Save search para guardar la búsqueda.",
            "Para volver a ella, entrá a Saved searches en el menú superior. Podés filtrar por nombre, por todos los casos o por un caso, y ordenar por nombre (A-Z / Z-A), más nuevas o más antiguas.",
            "Desde ahí podés descargar informes y clonar la búsqueda.",
            "La búsqueda también se exporta en PDF o CSV (en la pantalla de resultados: Descargar todo para el CSV)."
          ]}
        ]
      },
      {
        id: "busqueda-avanzada", titulo: "Búsqueda avanzada por analítica",
        bloques: [
          { t: "pasos", items: [
            "Seleccioná una cámara o video en la barra lateral.",
            "Arriba, hacé clic en Advanced search.",
            "En Select a use case buscá la analítica por regla, objetivo o categoría."
          ]},
          { t: "nota", txt: "Si no elegís una cámara antes, el selector no se puede usar." }
        ]
      },
      {
        id: "timeline-heatmap", titulo: "Timeline y mapa de calor",
        bloques: [
          { t: "def", items: [
            ["Timeline", "Marca las detecciones a lo largo del tiempo. Hacé clic en un punto para ver imagen y video. Arrastrá para moverte y usá la rueda del mouse para acercar. En vivo, una línea naranja vertical marca la hora actual y la línea de tiempo se desplaza sola."],
            ["Heatmap", "Muestra con colores dónde hay más movimiento y permanencia. Sirve para estudios de tránsito peatonal o vehicular."]
          ]}
        ]
      },
      {
        id: "monitoreo-vivo", titulo: "Monitoreo en vivo: reglas y alarmas",
        bloques: [
          { t: "p", txt: "En Live analytics ves todas tus reglas. Podés buscarlas por nombre, filtrarlas por tipo y ordenarlas (A-Z, Z-A, más nuevas, más antiguas). De cada regla verás el estado (activa, en vivo o parada), el nombre, la fecha y hora de inicio, el objeto analizado y el tipo de consulta." },
          { t: "def", items: [
            ["Pausar (ícono ||)", "Detiene la regla temporalmente."],
            ["Ver (ojo)", "Abre la configuración."],
            ["Clonar (dos rectángulos)", "Copia la regla en la misma carpeta."],
            ["Eliminar (tacho)", "Borra la regla para siempre."],
            ["Informes", "De una o varias reglas, filtrados por fecha o por carpeta."]
          ]}
        ]
      },
      {
        id: "pasos-comunes", titulo: "Pasos comunes para configurar analíticas",
        bloques: [
          { t: "p", txt: "Para todas las analíticas tenés que tener en cuenta los siguientes pasos iniciales:" },
          { t: "pasos", items: [
            "Seleccioná la cámara en la barra lateral izquierda.",
            "Hacé clic en New live analytics rule (si todavía no tenés reglas, el botón se llama Create live analytics rule).",
            "En Select a use case elegí la analítica a utilizar. También podés abrir Browse all use cases y buscarla en su grupo.",
            "Escribí un nombre para la regla que te permita reconocerla rápido (por ejemplo: lugar + horario) y verificá que en Selected source figure la cámara correcta."
          ]},
          { t: "p", txt: "Envío de alerta a Control Center (webhook). Si la analítica debe enviar alerta a Control Center:" },
          { t: "pasos", items: [
            "Avanzá hasta Alarm integration.",
            "En External services elegí el destino de webhook.",
            "Definí el Alarm cooldown (arranca en 10 s).",
            "Revisá el resumen (Live Analytics rule summary).",
            "Cuando diga Ready to create, hacé clic en Create & start rule."
          ]}
        ]
      }
    ]
  },
  {
    grupo: "Buenas prácticas",
    secciones: [
      {
        id: "calibracion", titulo: "Rutina de calibración",
        bloques: [
          { t: "pasos", items: [
            "Elegí un video grabado donde se vea el evento real que querés detectar.",
            "Configurá la analítica en Investigation con valores por defecto.",
            "Revisá los resultados: ¿faltan eventos? ¿Sobran falsas alarmas?",
            "Ajustá de a un parámetro por vez y repetí la búsqueda.",
            "Probá en distintos horarios (mañana, tarde, noche).",
            "Recién ahí activá la regla en vivo y vigilala las primeras horas."
          ]}
        ]
      },
      {
        id: "luz-clima", titulo: "Luz, clima y contrastes",
        bloques: [
          { t: "tabla", cols: ["Condición", "Qué puede pasar", "Qué hacer"], filas: [
            ["Noche o poca luz", "Se pierden detecciones y los colores se confunden.", "Probá en horario nocturno. Subí la sensibilidad con cuidado y evitá filtrar por color."],
            ["Luz de frente, reflejos o faros", "El objeto se ve borroso y aparecen falsos eventos.", "Reencuadrá la cámara o ajustá la zona para evitar el reflejo."],
            ["Sombras que se mueven", "Disparan alarmas de movimiento.", "Bajá la sensibilidad y dibujá la zona fuera de la sombra."],
            ["Lluvia o niebla", "Gotas en la lente o poca visibilidad generan errores.", "Limpiá la lente. En niebla, desconfiá de Humo y fuego."],
            ["Contraste bajo", "El objeto se confunde con el fondo.", "Mejorá la iluminación o el encuadre."],
            ["Viento", "Ramas y carteles que se mueven generan alarmas.", "Subí Movement tolerance y ajustá la zona."]
          ]}
        ]
      },
      {
        id: "tamano-objetos", titulo: "Tamaño de los objetos",
        bloques: [
          { t: "p", txt: "Toda analítica necesita que el objeto ocupe una cantidad mínima de píxeles para distinguirse del fondo." },
          { t: "tabla", cols: ["Objeto", "Tamaño mínimo en pantalla"], filas: [
            ["Objetos abandonados (bolsos, mochilas, valijas)", "80 x 80 px"],
            ["Vehículos", "32 x 32 px"],
            ["Personas", "Alto mínimo por defecto de 30 px (25 px en velocidad)"],
            ["Grafitis o pintadas", "Depende de la distancia a la cámara. Si está lejos, puede no detectarse sin zoom adicional."]
          ]},
          { t: "p", txt: "Si la cámara está lejos del objeto, tenés tres opciones. Elegí según el caso:" },
          { t: "def", items: [
            ["Zoom óptico fijo", "Mejora la detección, pero fija el encuadre para el operador."],
            ["Cámara dedicada en el punto", "Resuelve el tiempo real, no las búsquedas sobre video ya grabado."],
            ["Stream adicional con zoom digital", "Mantiene el stream original para el operador."]
          ]}
        ]
      },
      {
        id: "fps", titulo: "Frecuencia de cuadros: 4 a 8 FPS",
        bloques: [
          { t: "lista", items: [
            "El sistema trabaja bien entre 4 y 8 FPS. Para ver cómo se mueve un objeto, no necesita 25 o 30 cuadros por segundo.",
            "Más FPS no mejora la detección: el sistema analiza más cuadros casi iguales.",
            "Más FPS satura el servidor: consume capacidad de análisis, decodificación y almacenamiento, y puede generar demoras o reconexiones.",
            "Tampoco hace falta alta resolución."
          ]}
        ]
      },
      {
        id: "reconoce", titulo: "Qué reconoce el sistema y qué no",
        bloques: [
          { t: "def", items: [
            ["Género (hombre o mujer)", "Funciona con resultados aceptables."],
            ["Edad", "No se reconoce. El sistema no distingue entre adultos y menores."],
            ["Colores y patrones de vestimenta", "Se reconocen. No se lee texto escrito sobre la ropa."],
            ["Animales", "La detección está prevista, pero puede fallar con más de un animal en la escena."],
            ["Texto libre", "Puede no ser exacto (por ejemplo, “jean” no siempre trae “pantalón azul”). Priorizá los filtros predefinidos cuando existan."]
          ]}
        ]
      },
      {
        id: "problemas", titulo: "Matriz de solución de problemas",
        bloques: [
          { t: "tabla", cols: ["Síntoma", "Posibles causas", "Qué hacer"], filas: [
            ["La analítica no dispara", "Zona o línea mal ubicada; objeto muy chico; sensibilidad baja; tipo de objeto no tildado; cooldown muy alto.", "Revisá la zona o línea, el tipo de objeto y la altura mínima. Subí la sensibilidad de a un paso. Probá con video grabado."],
            ["Dispara demasiadas alarmas falsas", "Sensibilidad alta; zona muy grande; sombras o reflejos; umbral bajo.", "Bajá la sensibilidad, achicá la zona, subí el umbral y el cooldown."],
            ["Se pierde el seguimiento de objetos", "Objeto chico o lejano; muchos FPS o servidor saturado; poca luz; obstáculos en la escena.", "Verificá el tamaño en píxeles, bajá a 4–8 FPS, mejorá la luz y revisá la capacidad del Indexer."],
            ["Alarmas repetidas", "Cooldown bajo; el objeto sigue a la vista.", "Subí Cooldown interval, Per-object cooldown y Alarm cooldown."],
            ["Cruces duplicados", "Un mismo objeto cruza la línea más de una vez.", "Subí Ignore repeat crossings y revisá Use bottom reference point."],
            ["Texto libre trae resultados confusos", "Umbral inadecuado; pocos atributos; negaciones.", "Ajustá el umbral entre el puntaje de los buenos y los malos. Sumá atributos y evitá negaciones."],
            ["La velocidad medida sale mal", "Distancia mal cargada; líneas torcidas.", "Medí la distancia real y alineá las líneas de forma paralela."],
            ["No puedo dibujar la zona o línea", "Cámara móvil o PTZ en movimiento.", "Dejá la cámara en posición fija."],
            ["La alarma no llega a Control Center", "No hay destino elegido; destino mal configurado; regla sobre video grabado.", "Revisá Alarm integration. Si no ves el destino, avisale a tu administrador. Recordá que solo las cámaras en vivo generan alarmas."],
            ["El video se atrasa o se reconecta", "Sistema sobrecargado; bitrate alto; poco almacenamiento.", "Revisá la carga, el almacenamiento y el bitrate. Usá TCP."],
            ["Falla la carga de un video", "Corte de red; formato no admitido.", "Subilo de nuevo desde una conexión estable, en MP4, MKV o MOV."]
          ]}
        ]
      },
      {
        id: "checklist", titulo: "Checklist para dejar la analítica operativa",
        bloques: [
          { t: "check", items: [
            "Probaste la configuración en video grabado.",
            "La zona o línea está bien ubicada y el sentido es el correcto.",
            "Sensibilidad y umbral calibrados.",
            "Cooldowns definidos.",
            "El destino de Control Center está elegido en Alarm integration.",
            "El resumen dice Ready to create y creaste la regla con Create & start rule.",
            "Confirmaste en Alarms que llegan las alarmas.",
            "Vigilaste la regla durante las primeras horas."
          ]}
        ]
      }
    ]
  }
];

window.GLOSARIO = [
  ["Workspace", "Tu espacio de trabajo: todas las carpetas, cámaras y videos que tenés disponibles."],
  ["Stream / RTSP", "La señal de video en vivo de una cámara. RTSP es el protocolo más usado para transmitirla. Por defecto el valor es TCP. Pertenece a la configuración de cámaras."],
  ["Retention (Retención)", "Cuántos días se guarda el video. Se borra primero lo más antiguo. Valor por defecto: 1 día. Pertenece a la configuración de cámaras."],
  ["Indexación / Indexer", "Proceso en el que el sistema “lee” el video y guarda lo que ve. El Indexer es el motor que lo hace y tiene una capacidad limitada."],
  ["Detector FPS / FPS de detección", "Cuántos cuadros por segundo analiza el motor. Entre 4 y 8 alcanza."],
  ["Investigation (búsqueda forense)", "Buscar eventos del pasado en video grabado. No genera alarmas."],
  ["Live analytics rule (regla en vivo)", "Regla que mira una cámara en vivo y genera alarmas cuando pasa lo configurado."],
  ["Alarm (Alarma)", "Aviso que genera una regla en vivo. Se ve en la pestaña Alarms."],
  ["ROI / Detection zone (Región de interés)", "El sector de la imagen que dibujás para que el sistema mire solo ahí."],
  ["Bounding box", "El recuadro que el sistema dibuja alrededor de lo que detectó."],
  ["Track (recorrido)", "El seguimiento de un mismo objeto a lo largo del video."],
  ["Line definition / Movement direction", "La línea virtual que trazás y el sentido en que debe cruzarse para contar."],
  ["Use bottom reference point", "El sistema ubica al objeto por el punto central inferior del recuadro (los pies)."],
  ["Sensitivity (Sensibilidad)", "Qué tan fácil detecta el sistema. Más sensibilidad: más detecciones y más falsas alarmas."],
  ["Confidence (Confianza mínima)", "Qué tan seguro tiene que estar el sistema de que algo es lo que cree. Va de 0 a 1."],
  ["Threshold / Similarity threshold (Umbral)", "Puntaje mínimo para que un resultado cuente. Más alto: menos resultados y más precisos."],
  ["Cooldown interval (Tiempo de enfriamiento)", "Tiempo mínimo entre dos detecciones, para que no se repitan."],
  ["Per-object cooldown", "Espera antes de volver a avisar por el mismo objeto."],
  ["Alarm cooldown", "Tiempo mínimo entre una alarma y la siguiente. Evita llenar la central de avisos repetidos."],
  ["Sampling interval (Intervalo de muestreo)", "Cada cuántos segundos el sistema toma una “foto” para analizar. Si tu pantalla lo muestra, dejá el valor por defecto."],
  ["Top K", "Cantidad máxima de resultados que se muestran, ordenados del más parecido al menos parecido."],
  ["Reveal search", "Busca en todo el cuadro (fondo, carteles, lugares), no solo en los objetos."],
  ["Full frame / Crop", "Full frame: la imagen completa. Crop: un recorte del objeto detectado."],
  ["Personalized AI (IA personalizada)", "Filtros por atributo del objeto: color, casco, chaleco, género, etc."],
  ["Combination mode (AND / OR)", "all (AND): cumple todos los atributos. any (OR): cumple cualquiera."],
  ["Clasificadores mutuamente excluyentes", "Un clasificador cuyas clases no se pisan (el objeto tiene una sola etiqueta) y cubren todos los casos."],
  ["PPE (EPP)", "Elementos de protección personal: casco, chaleco."],
  ["Timeline / Heatmap", "Timeline: línea de tiempo con las detecciones. Heatmap: mapa de colores que muestra dónde hay más movimiento."],
  ["Case (Caso)", "Carpeta donde agrupás resultados para investigar un hecho."],
  ["Integration target / Alarm integration", "El destino al que se envía la alarma (por ejemplo, Control Center). Lo crea el equipo técnico y vos lo elegís."],
  ["Falso positivo / falso negativo", "Falso positivo: alarma que no era. Falso negativo: evento real que no se detectó."],
  ["Motion speed (Indexing parameters)", "Velocidad típica de los objetos. Elegí fast si superan 25 mph."]
];
