// utils/mapas.js — el mapa de Cuba y «Cómo llegar».
//
// Sin coordenadas por salón (negocios no guarda lat/lng), el mapa funciona a
// nivel de provincia: cada burbuja vive en la capital y lleva al directorio de
// esa provincia. «Cómo llegar» usa la dirección escrita por la dueña (272 de
// 416 salones la tienen, medido el 04-12-2026) y abre Google Maps con
// dirección + municipio + provincia: en el teléfono eso abre la app de mapas
// con la ruta. Todo son datos y funciones puras; lo visual vive en
// components/MapaCuba.js.
const Mapas = (function () {
  // Proyección plana sobre un lienzo de 1000×340 (Cuba es casi horizontal:
  // a esta escala la distorsión no se nota y nos ahorra una librería).
  const LON_O = -85.3, LON_E = -73.8, LAT_N = 23.45, LAT_S = 19.55;
  const ANCHO = 1000, ALTO = 340;

  function proyectar(lon, lat) {
    return {
      x: Math.round(((lon - LON_O) / (LON_E - LON_O)) * ANCHO * 10) / 10,
      y: Math.round(((LAT_N - lat) / (LAT_N - LAT_S)) * ALTO * 10) / 10
    };
  }

  // Capitales de provincia (lon, lat). Los nombres son EXACTAMENTE los de
  // negocios.provincia: si no casan, la burbuja saldría siempre en 0.
  const PROVINCIAS = [
    { nombre: 'Pinar del Río', lon: -83.70, lat: 22.42 },
    { nombre: 'Artemisa', lon: -83.05, lat: 22.58 }, // separada de La Habana para que las burbujas no se tapen
    { nombre: 'La Habana', lon: -82.38, lat: 23.11 },
    { nombre: 'Mayabeque', lon: -81.95, lat: 22.62 }, // ídem: al sureste de La Habana
    { nombre: 'Matanzas', lon: -81.58, lat: 23.04 },
    { nombre: 'Villa Clara', lon: -79.97, lat: 22.40 },
    { nombre: 'Cienfuegos', lon: -80.44, lat: 22.15 },
    { nombre: 'Sancti Spíritus', lon: -79.44, lat: 21.93 },
    { nombre: 'Ciego de Ávila', lon: -78.76, lat: 21.84 },
    { nombre: 'Camagüey', lon: -77.91, lat: 21.38 },
    { nombre: 'Las Tunas', lon: -76.95, lat: 20.96 },
    { nombre: 'Holguín', lon: -76.26, lat: 20.89 },
    { nombre: 'Granma', lon: -76.64, lat: 20.38 },
    { nombre: 'Santiago de Cuba', lon: -75.82, lat: 20.02 },
    { nombre: 'Guantánamo', lon: -75.21, lat: 20.14 },
    { nombre: 'Isla de la Juventud', lon: -82.85, lat: 21.74 }
  ].map((p) => ({ ...p, ...proyectar(p.lon, p.lat) }));

  // Nombre corto para el rótulo del mapa (el largo no cabe bajo la burbuja).
  const CORTOS = {
    'Sancti Spíritus': 'S. Spíritus',
    'Ciego de Ávila': 'C. de Ávila',
    'Santiago de Cuba': 'Santiago',
    'Isla de la Juventud': 'I. Juventud'
  };
  PROVINCIAS.forEach((p) => { p.corto = CORTOS[p.nombre] || p.nombre; });

  // Costa de Cuba simplificada (lon, lat), de Cabo de San Antonio por el norte
  // hasta Punta de Maisí y de vuelta por el sur. Estilizada a propósito: basta
  // con que se reconozca la isla, no es un mapa de navegación.
  const COSTA = [
    [-84.95, 21.86], [-84.65, 22.05], [-84.05, 22.68], [-83.25, 22.72],
    [-82.60, 23.05], [-82.10, 23.15], [-81.15, 23.17], [-80.40, 22.98],
    [-79.90, 22.90], [-79.30, 22.55], [-78.55, 22.38], [-77.75, 21.88],
    [-77.10, 21.60], [-76.15, 21.10], [-75.55, 21.02], [-74.70, 20.65],
    [-74.15, 20.25], [-74.55, 19.95], [-75.15, 19.90], [-75.95, 19.92],
    [-77.05, 19.88], [-77.45, 20.55], [-77.10, 20.62], [-77.55, 20.95],
    [-78.30, 20.80], [-79.30, 21.55], [-79.98, 21.78], [-80.50, 22.05],
    [-81.50, 22.08], [-82.10, 22.15], [-82.75, 22.18], [-83.45, 21.95],
    [-84.30, 21.88]
  ];

  function caminoCosta() {
    return COSTA
      .map(([lon, lat], i) => {
        const { x, y } = proyectar(lon, lat);
        return `${i === 0 ? 'M' : 'L'}${x} ${y}`;
      })
      .join(' ') + ' Z';
  }

  // Radio de la burbuja según cuántos salones hay: raíz cuadrada para que
  // La Habana (69) no aplaste a las provincias de 2 o 3.
  function radioBurbuja(cantidad) {
    const n = Math.max(0, Number(cantidad) || 0);
    if (!n) return 5;
    return Math.min(26, Math.round((9 + Math.sqrt(n) * 2.2) * 10) / 10);
  }

  // Enlace «Cómo llegar»: Google Maps con la dirección completa. En el
  // teléfono abre la app de mapas con la búsqueda; null si no hay dirección.
  function urlComoLlegar(ubicacion) {
    const direccion = String(ubicacion?.direccion || '').trim();
    if (!direccion) return null;
    const partes = [direccion, ubicacion?.municipio, ubicacion?.provincia, 'Cuba']
      .map((p) => String(p || '').trim())
      .filter(Boolean);
    return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(partes.join(', '));
  }

  return { ANCHO, ALTO, PROVINCIAS, proyectar, caminoCosta, radioBurbuja, urlComoLlegar };
})();
if (typeof window !== 'undefined') window.Mapas = Mapas;
if (typeof module !== 'undefined' && module.exports) module.exports = Mapas;
