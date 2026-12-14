/*
  CATÁLOGO DE PARÁMETROS
  ----------------------
  Cada parámetro tiene:
    id          -> identificador único (no cambiar: lo usan las analíticas)
    nombre      -> como aparece en pantalla (en el front)
    descripcion -> qué significa en la práctica
    valor       -> valor recomendado por defecto (tabla de referencia)
    global      -> (opcional) "vivo" si aplica a todas las reglas en vivo
  Las analíticas donde se usa cada parámetro se calculan solas a partir de
  data/analiticas.js: no hace falta cargarlas acá.
*/
window.PARAMETROS = [
  { id: "sensitivity", nombre: "Sensitivity", descripcion: "Qué tan fácil detecta el sistema. Más alta: más detecciones y más falsos positivos.", valor: "Medium" },
  { id: "object-types", nombre: "Object types / Object filter", descripcion: "Tipos de objeto a controlar (persona, auto, moto…).", valor: "Solo los necesarios" },
  { id: "reveal-search", nombre: "Reveal search", descripcion: "Busca en todo el cuadro, incluido fondo, carteles y lugares.", valor: "Apagado" },
  { id: "free-text", nombre: "Free text search", descripcion: "Descripción de lo que buscás, con tus palabras.", valor: "Frases con varios atributos" },
  { id: "language", nombre: "Language", descripcion: "Idioma en que escribiste la descripción.", valor: "Spanish" },
  { id: "similarity", nombre: "Similarity threshold", descripcion: "Parecido mínimo para mostrar un resultado.", valor: "0,12" },
  { id: "min-max-height", nombre: "Minimum / Maximum height (px)", descripcion: "Alto mínimo y máximo del objeto en pantalla.", valor: "30 / 10000 px (25 px en velocidad)" },
  { id: "detection-zone", nombre: "Detection zone (ROI)", descripcion: "Polígono que dibujás sobre la imagen. Solo se detecta adentro.", valor: "Ajustada al sector de interés" },
  { id: "min-people", nombre: "Minimum people count", descripcion: "Cantidad de personas necesarias para considerar que hay una multitud.", valor: "3" },
  { id: "personalized-ai", nombre: "Personalized AI", descripcion: "Filtro por atributos del objeto: color, casco, chaleco, género, etc.", valor: "Solo los necesarios" },
  { id: "combination-mode", nombre: "Combination mode (all / any)", descripcion: "Si el resultado debe cumplir todos (all) o cualquiera (any) de los atributos.", valor: "all" },
  { id: "cooldown", nombre: "Cooldown interval (s)", descripcion: "Tiempo mínimo entre dos detecciones: deja un solo resultado por intervalo en el mismo video.", valor: "10 s (5 s en la mayoría de los eventos de área)" },
  { id: "per-object-cooldown", nombre: "Per-object cooldown (s)", descripcion: "Espera antes de volver a avisar por el mismo objeto.", valor: "2 s" },
  { id: "alarm-cooldown", nombre: "Alarm cooldown (s)", descripcion: "Tiempo mínimo entre alarmas consecutivas. Evita llenar la central de avisos repetidos.", valor: "10 s", global: "vivo" },
  { id: "alarm-integration", nombre: "Alarm integration / External services", descripcion: "Destino de la alarma (Control Center). Lo crea el equipo técnico y vos lo elegís.", valor: "El de tu central", global: "vivo" },
  { id: "min-presence", nombre: "Minimum presence duration (s)", descripcion: "Tiempo mínimo en la zona para considerar merodeo.", valor: "10 s" },
  { id: "allow-repeated", nombre: "Allow repeated alerts after re-entering the area", descripcion: "Genera una nueva alerta si el objeto sale y vuelve a entrar.", valor: "Activado" },
  { id: "bottom-ref", nombre: "Use bottom reference point", descripcion: "Ubica al objeto por el punto central inferior de su caja (los pies) y no por el centro.", valor: "Activado" },
  { id: "line-definition", nombre: "Line definition / Movement direction", descripcion: "Línea virtual que trazás y sentido en que debe cruzarse (Any direction o una dirección).", valor: "Perpendicular al tránsito" },
  { id: "ignore-repeat", nombre: "Ignore repeat crossings for same object (s)", descripcion: "Tiempo antes de contar otro cruce del mismo objeto.", valor: "1 s" },
  { id: "max-time-crossings", nombre: "Maximum time between line crossings (s)", descripcion: "Tiempo máximo entre el cruce de la línea 1 y la línea 2.", valor: "10 s (5 s en tráfico)" },
  { id: "line-order", nombre: "Line crossing order", descripcion: "Sentido a contar: 1→2, 2→1 o ambos.", valor: "Según el caso" },
  { id: "min-stationary", nombre: "Minimum stationary time (s)", descripcion: "Tiempo que el objeto debe estar quieto para considerarlo detenido.", valor: "2 s" },
  { id: "movement-tolerance", nombre: "Movement tolerance (px)", descripcion: "Cuánto puede moverse un objeto y seguir considerándose quieto.", valor: "70 px" },
  { id: "object-presence", nombre: "Object presence", descripcion: "Objeto que debe estar: tipo, zona y sensibilidad.", valor: "Zona ajustada" },
  { id: "object-absence", nombre: "Object absence", descripcion: "Objeto que debe faltar: tipo, zona y sensibilidad.", valor: "Zona ajustada" },
  { id: "detection-window", nombre: "Detection window length (s)", descripcion: "Tiempo que espera para confirmar la ausencia del otro objeto.", valor: "10 s" },
  { id: "distance", nombre: "Distance (m) / Unit system", descripcion: "Distancia real entre las dos líneas y sistema de unidades.", valor: "32 m, métrico" },
  { id: "speed-limit", nombre: "Speed limit", descripcion: "Velocidad máxima permitida.", valor: "50 km/h" },
  { id: "primary-secondary", nombre: "Primary / Secondary event (Filter type)", descripcion: "Objetos, sensibilidad y tipo de condición de cada evento.", valor: "Los mínimos necesarios" },
  { id: "max-time-diff", nombre: "Maximum time difference (s)", descripcion: "Tiempo máximo entre los dos eventos.", valor: "1 s" },
  { id: "same-object", nombre: "Same object", descripcion: "Exige que ambos eventos sean del mismo objeto.", valor: "Según el caso" },
  { id: "events-order", nombre: "Events order", descripcion: "Orden en que deben ocurrir: cualquiera, principal primero o secundario primero.", valor: "Any order" },
  { id: "max-rel-distance", nombre: "Maximum relative distance (%)", descripcion: "Distancia máxima entre los dos eventos, relativa a su tamaño.", valor: "100 %" },
  { id: "detection-strictness", nombre: "Detection strictness", descripcion: "Qué tan exigente es el sistema para confirmar fuego o humo.", valor: "Medium" },
  { id: "time-window", nombre: "Time window (s)", descripcion: "Divide el período en ventanas de este largo y calcula mínimo, máximo y promedio.", valor: "5 s" },
  { id: "confidence", nombre: "Confidence (Confianza mínima)", descripcion: "Seguridad mínima del sistema para validar una detección (de 0 a 1).", valor: "Valor de la pantalla", nota: "Aparece donde tu pantalla lo muestre." },
  { id: "sampling-interval", nombre: "Sampling interval (Intervalo de muestreo)", descripcion: "Cada cuántos segundos se toma una muestra para analizar.", valor: "Valor por defecto", nota: "Aparece donde tu pantalla lo muestre." }
];
