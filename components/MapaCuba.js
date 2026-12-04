// El mapa de la belleza en Cuba: la isla dibujada en SVG ligero (nada de
// librerías de mapas ni teselas: pesan demasiado para la conexión cubana) con
// una burbuja glossy por provincia — tamaño según cuántos salones hay — que
// lleva al directorio de esa provincia. La geometría vive en utils/mapas.js;
// el brillo, la sombra y la animación de entrada, en styles/global.css.
function MapaCuba({ conteos, onProvincia }) {
  try {
    const M = window.Mapas;
    if (!M) return null;
    const porNombre = conteos || {};
    const provincias = M.PROVINCIAS.map((p) => ({ ...p, cantidad: porNombre[p.nombre] || 0 }));
    const costa = M.caminoCosta();
    const juventud = M.caminoIslaJuventud();
    const cayos = M.caminosCayos();

    return (
      <div className="relative" data-name="mapa-cuba" data-file="components/MapaCuba.js">
        <div className="relative surface-rr overflow-hidden px-2 pt-3 pb-12 sm:pb-11" data-name="mapa-lienzo" data-file="components/MapaCuba.js">
          <div className="mapa-scroll" data-name="mapa-scroll" data-file="components/MapaCuba.js">
          <svg viewBox={`-14 -36 ${M.ANCHO + 28} ${M.ALTO + 64}`} className="mapa-svg block h-auto" role="img" aria-label="Mapa de Cuba con la cantidad de salones por provincia" data-name="mapa-svg" data-file="components/MapaCuba.js">
            <defs>
              {/* Arena cálida para la isla y brillo de esfera para las burbujas,
                  el mismo lenguaje glossy de los iconos 3D de la marca. */}
              <linearGradient id="mapaIsla" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FBF0E7" />
                <stop offset="100%" stopColor="#F0DACB" />
              </linearGradient>
              <radialGradient id="mapaBurbuja" cx="0.32" cy="0.26" r="0.95">
                <stop offset="0%" stopColor="#FFB3A6" />
                <stop offset="30%" stopColor="#F4564E" />
                <stop offset="72%" stopColor="#8E2242" />
                <stop offset="100%" stopColor="#681831" />
              </radialGradient>
              <radialGradient id="mapaBurbujaVacia" cx="0.32" cy="0.26" r="0.95">
                <stop offset="0%" stopColor="#E8DEE4" />
                <stop offset="100%" stopColor="#9A8A94" />
              </radialGradient>
              <filter id="mapaSombra" x="-20%" y="-20%" width="140%" height="160%">
                <feDropShadow dx="0" dy="10" stdDeviation="12" floodColor="#681831" floodOpacity="0.20" />
              </filter>
              <filter id="mapaSombraBurbuja" x="-60%" y="-60%" width="220%" height="240%">
                <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#681831" floodOpacity="0.35" />
              </filter>
              <clipPath id="mapaLogoClip">
                <circle cx="0" cy="-20.5" r="8.6" />
              </clipPath>
              <pattern id="mapaMar" width="26" height="26" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="1.4" fill="rgba(104,24,49,0.07)" />
              </pattern>
            </defs>

            {/* El mar: una trama de puntos suave detrás de la isla. */}
            <rect x="-14" y="-36" width={M.ANCHO + 28} height={M.ALTO + 64} fill="url(#mapaMar)" data-name="mapa-mar" data-file="components/MapaCuba.js" />

            {/* La isla real (Natural Earth) flota: halo blanco, arena en degradado
                y sombra ciruela. Los cayos van finos, sin halo, para no emborronarse. */}
            <g filter="url(#mapaSombra)" data-name="mapa-isla-grupo" data-file="components/MapaCuba.js">
              <path d={costa} fill="#FFFAF5" stroke="#FFFAF5" strokeWidth="8" strokeLinejoin="round" />
              <path d={costa} fill="url(#mapaIsla)" stroke="rgba(104,24,49,0.35)" strokeWidth="1.4" strokeLinejoin="round" />
              <path d={juventud} fill="#FFFAF5" stroke="#FFFAF5" strokeWidth="6" strokeLinejoin="round" />
              <path d={juventud} fill="url(#mapaIsla)" stroke="rgba(104,24,49,0.35)" strokeWidth="1.4" strokeLinejoin="round" />
              {cayos.map((c, i) => (
                <path key={i} d={c} fill="url(#mapaIsla)" stroke="rgba(104,24,49,0.28)" strokeWidth="1" strokeLinejoin="round" data-name="mapa-cayo" data-file="components/MapaCuba.js" />
              ))}
            </g>

            {/* Un pin por provincia: cabeza con el logo de RservasRoma y una
                insignia con la cantidad de salones. La punta del pin es el
                punto exacto de la capital. */}
            {provincias.map((p, i) => (
              <g
                key={p.nombre}
                role="button"
                tabIndex={0}
                aria-label={`${p.nombre}: ${p.cantidad} ${p.cantidad === 1 ? 'salón' : 'salones'}`}
                className="mapa-burbuja cursor-pointer"
                style={{ animationDelay: `${0.12 + i * 0.05}s` }}
                onClick={() => onProvincia?.(p.nombre)}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onProvincia?.(p.nombre); } }}
                data-name="mapa-provincia"
                data-file="components/MapaCuba.js"
              >
                {/* Área táctil generosa aunque el pin sea fino */}
                <circle cx={p.x} cy={p.y - 14} r="26" fill="transparent" />
                {p.cantidad ? (
                  <g className="mapa-esfera" style={{ pointerEvents: 'none' }}>
                  <g transform={`translate(${p.x} ${p.y}) scale(1.3)`} filter="url(#mapaSombraBurbuja)">
                    <path d="M0 0 C -2.5 -7 -13.5 -11 -13.5 -20.5 A 13.5 13.5 0 1 1 13.5 -20.5 C 13.5 -11 2.5 -7 0 0 Z" fill="url(#mapaBurbuja)" stroke="#FFFAF5" strokeWidth="2" strokeLinejoin="round" />
                    <circle cx="0" cy="-20.5" r="9.6" fill="#FFFAF5" />
                    <image href="icons/icon-192x192.png" x="-13" y="-33.5" width="26" height="26" clipPath="url(#mapaLogoClip)" />
                    <circle cx="10.5" cy="-29" r="8" fill="url(#mapaBurbuja)" stroke="#FFFAF5" strokeWidth="1.8" />
                    <text x="10.5" y="-28.2" textAnchor="middle" dominantBaseline="middle" fontSize={p.cantidad >= 10 ? 8.6 : 9.4} fontWeight="700" fill="#fff">{p.cantidad}</text>
                  </g>
                  </g>
                ) : (
                  <circle className="mapa-esfera" cx={p.x} cy={p.y} r="5" fill="url(#mapaBurbujaVacia)" stroke="#FFFAF5" strokeWidth="2" filter="url(#mapaSombraBurbuja)" />
                )}
                {p.cantidad ? (
                  // La Habana lleva el rótulo ARRIBA del pin: abajo pisaba a Mayabeque.
                  <text x={p.x} y={p.nombre === 'La Habana' ? p.y - 54 : p.y + 13} textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#746671" style={{ pointerEvents: 'none' }}>{p.corto}</text>
                ) : null}
              </g>
            ))}
          </svg>
          </div>
          <p className="absolute bottom-3 left-2 right-2 text-center text-xs text-[var(--text-muted)]" data-name="mapa-nota" data-file="components/MapaCuba.js">
            Toca el pin de tu provincia · el número es la cantidad de salones<span className="sm:hidden"> · desliza para ver toda la isla</span>
          </p>
        </div>
      </div>
    );
  } catch (error) {
    console.error('MapaCuba component error:', error);
    return null;
  }
}
