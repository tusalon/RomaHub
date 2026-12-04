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
        <div className="relative surface-rr overflow-hidden px-2 pt-3 pb-9 sm:pb-11" data-name="mapa-lienzo" data-file="components/MapaCuba.js">
          <svg viewBox={`-14 -16 ${M.ANCHO + 28} ${M.ALTO + 44}`} className="w-full h-auto block" role="img" aria-label="Mapa de Cuba con la cantidad de salones por provincia" data-name="mapa-svg" data-file="components/MapaCuba.js">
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
              <pattern id="mapaMar" width="26" height="26" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="1.4" fill="rgba(104,24,49,0.07)" />
              </pattern>
            </defs>

            {/* El mar: una trama de puntos suave detrás de la isla. */}
            <rect x="-14" y="-16" width={M.ANCHO + 28} height={M.ALTO + 44} fill="url(#mapaMar)" data-name="mapa-mar" data-file="components/MapaCuba.js" />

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
                {/* Área táctil generosa aunque la burbuja sea chica */}
                <circle cx={p.x} cy={p.y} r="24" fill="transparent" />
                <circle className="mapa-esfera" cx={p.x} cy={p.y} r={M.radioBurbuja(p.cantidad)} fill={p.cantidad ? 'url(#mapaBurbuja)' : 'url(#mapaBurbujaVacia)'} stroke="#FFFAF5" strokeWidth="2.5" filter="url(#mapaSombraBurbuja)" />
                {p.cantidad ? (
                  <text x={p.x} y={p.y + 1} textAnchor="middle" dominantBaseline="middle" fontSize={p.cantidad >= 10 ? 15 : 13} fontWeight="700" fill="#fff" style={{ pointerEvents: 'none' }}>{p.cantidad}</text>
                ) : null}
                {p.cantidad ? (
                  // La Habana lleva el rótulo ARRIBA: abajo pisaba la burbuja de Mayabeque.
                  <text className="hidden sm:block" x={p.x} y={p.nombre === 'La Habana' ? p.y - M.radioBurbuja(p.cantidad) - 7 : p.y + M.radioBurbuja(p.cantidad) + 14} textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#746671" style={{ pointerEvents: 'none' }}>{p.corto}</text>
                ) : null}
              </g>
            ))}
          </svg>
          <p className="absolute bottom-3 left-0 right-0 text-center text-xs text-[var(--text-muted)]" data-name="mapa-nota" data-file="components/MapaCuba.js">
            Toca una provincia para ver sus salones · el tamaño es la cantidad de negocios
          </p>
        </div>
      </div>
    );
  } catch (error) {
    console.error('MapaCuba component error:', error);
    return null;
  }
}
