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

  // Costa REAL de Cuba (Natural Earth 1:50m, world-atlas@2), proyectada con
  // proyectar() y redondeada a 1 decimal. La primera versión era un trazo a
  // mano de 33 puntos y Raudael la rechazó («está bien fea»): esta es la isla
  // de verdad, con la Isla de la Juventud y los cayos mayores. ~3.4 KB en
  // total. Para regenerarla: topojson-client + world-atlas (countries-50m),
  // país 192, cada anillo exterior por proyectar().
  const CAMINOS = [
    "M301.1 25.1L323.9 29L342.4 27.9L351.1 25.5L350.2 27.9L358.3 34L361.5 34.5L373.4 31.4L404.4 30.2L407.5 31.9L413.1 37.8L421 41.4L429.1 44.1L437.9 44.9L446.3 43.7L454.5 44.3L464.5 49.9L467.6 50.7L476.4 49.1L473.9 54.3L488.9 61.7L500.2 76.1L508 82L516.7 87.3L523.9 90.9L531.8 92.6L556.5 91.8L562.1 92.3L567.5 94.4L572.2 95.1L575 94.4L622.2 116.9L637.3 128.9L646.7 135.1L666.4 144L674.2 146L678.6 144.9L677.7 142.8L672 137.8L671.1 136L678.6 137.7L692.1 147.8L695.8 151.4L702.4 154.9L709.3 157.5L705.8 161.4L700.5 161.9L689.9 160.2L698.3 166.7L699.9 171.4L703.6 171.9L709.6 166.6L713 162.2L728.1 173.5L735.9 178.7L734 181.7L733.4 184.7L742.1 182L745.6 182.3L748.7 184L752.5 188.8L760.6 189.9L769.1 189.7L786.3 193.8L802.2 202L817.6 203.7L832.9 204L840.4 208.2L843.9 214.1L840.1 218.2L837.9 222.4L843.6 227.7L831.4 230L829.5 233.2L830.1 236.7L832.6 238.5L839.8 236.8L850.1 238.3L866.1 239.5L877.1 238.5L899.3 242.1L905.9 244.1L919 250.7L925 255.3L938.1 267.2L949.1 271.9L958.8 273.1L962.2 272.4L965.3 273.6L968.2 275.2L970.7 280.5L969.1 286.1L963.8 290.5L960.6 293.9L946.9 294.2L927.5 295.7L908.7 300.5L899.6 304.5L895.2 307L885.5 309.3L884.9 307.3L884.9 304.8L882.4 300.1L880.2 304.3L876.4 307.5L870.5 310.1L847.6 310.2L838.6 306.7L829.2 304.2L795 301.7L786.6 301.9L763.7 304.6L740.9 306L731.2 307.6L721.8 310.1L703.3 310.1L681.4 312.8L659.5 313.4L673.6 293.6L703.3 274.6L708.6 270.6L712.7 265.3L713.7 261.3L712.4 257.8L705.2 251.9L704 247.5L701.8 244.7L691.4 242.1L681.1 240.6L670.1 240.6L647.3 238.6L635.1 238.5L624.7 234.4L607.5 219.9L599.4 215.9L595.3 212.6L592.2 209L588.1 187.8L584.7 177.5L579.4 168.7L571.5 161.9L563.1 159.6L531.5 165.4L523.9 164.6L516.7 162.6L468.5 148.9L448.8 141.3L440.7 137.5L433.8 132.2L426.6 123.4L418.8 115.6L418.8 118.8L417.5 120.9L377.1 121.8L370.9 120L366.8 117.8L363.7 114.7L361.5 108.3L357.7 103L356.5 108.8L354.6 113.9L349.3 116.9L343 117.4L335.5 110.4L302.9 108.9L300.1 107.7L289.5 101L280.1 92.6L289.2 89.7L307.9 85.8L312 83L314.5 79.9L313 74.9L309.2 71.2L305.1 69.1L301.1 67.8L295.4 67.1L222.8 66.4L218.7 69L212.2 74.6L199.3 81.5L190.6 88.9L187.4 92.7L183.7 95.4L174.6 100L167.1 107L157.7 110.1L152.7 108.2L147.7 108.2L144.2 110L140.2 110.7L121.7 111.6L118.9 113.3L116.4 118.5L113.2 128.1L110.4 131.3L101 132.5L92.3 135.3L74.1 144.6L69.4 146L70.3 139.2L69.4 132.5L64.4 132.2L58.4 133.3L53.8 135.3L44.7 140.1L40.3 141.5L35.9 138.9L36.8 135.7L66.6 123.8L70 122.8L75.4 123.8L80.7 123.3L84.7 120L79.7 104.1L81.6 93.3L88.5 85L102.6 72.4L109.2 68.4L177.7 42L184.6 40.7L229.1 35.4L235.9 33.5L256.6 25.8L278.2 22.7L301.1 25.1Z",
    "M663.6 130.6L660.1 133.3L656.1 129.4L653.5 129L650.1 127.5L643.5 123.1L642 118.8L647.3 118.5L654.5 119.2L666.7 121.6L665.4 126.8L663.6 130.6Z",
    "M632.6 101.5L630.7 103L626 99.7L619.1 98.3L615 93.3L611.3 91.4L611 89.5L617.2 88.2L621.6 88.8L626.6 92.7L629.4 99.7L632.6 101.5Z",
    "M580 78.2L591.9 80.2L595.9 79L600 78.6L604.1 79.4L610 86.7L605 87.6L601 87.6L597.8 86.4L587.2 85.9L580 83.8L576.2 82L574.3 79.9L580 78.2Z",
    "M645.4 115.3L642.3 115.6L633.8 111.9L631 108.9L634.1 104.8L634.8 100.3L636 100.1L637.3 105.4L644.2 107.7L644.5 108.9L648.5 113.5L645.4 115.3Z",
    "M238.1 163.7L230 168.4L212.8 174.9L203.4 175.1L194 172.6L187.7 167.2L184 161.9L184.3 159.3L190.2 163.6L195.2 165.7L199.3 164.3L202.4 161.9L192.7 144.6L193.4 140.9L200.9 131.5L221.2 134.3L224.7 136L227.8 142.1L232.2 146.8L237.5 159.3L238.1 163.7Z",
    "M517.4 68.5L517.7 70.8L502.3 64.4L495.8 57.8L493.3 56.3L497.3 56.1L514.6 67L517.4 68.5Z"
  ];
  const CAMINO_ISLA_PRINCIPAL = CAMINOS[0];
  const CAMINO_ISLA_JUVENTUD = CAMINOS[5]; // el segundo polígono grande
  const CAMINOS_CAYOS = CAMINOS.filter((c, i) => i !== 0 && i !== 5);

  function caminoCosta() { return CAMINO_ISLA_PRINCIPAL; }
  function caminoIslaJuventud() { return CAMINO_ISLA_JUVENTUD; }
  function caminosCayos() { return CAMINOS_CAYOS.slice(); }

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

  return { ANCHO, ALTO, PROVINCIAS, proyectar, caminoCosta, caminoIslaJuventud, caminosCayos, radioBurbuja, urlComoLlegar };
})();
if (typeof window !== 'undefined') window.Mapas = Mapas;
if (typeof module !== 'undefined' && module.exports) module.exports = Mapas;
