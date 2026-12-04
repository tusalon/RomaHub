// El mapa de la belleza en Cuba: la isla dibujada en SVG ligero (nada de
// librerías de mapas ni teselas: pesan demasiado para la conexión cubana) con
// una burbuja por provincia — tamaño según cuántos salones hay — que lleva al
// directorio de esa provincia. La geometría vive en utils/mapas.js.
function MapaCuba({ conteos, onProvincia }) {
  try {
    const M = window.Mapas;
    if (!M) return null;
    const porNombre = conteos || {};
    const provincias = M.PROVINCIAS.map((p) => ({ ...p, cantidad: porNombre[p.nombre] || 0 }));

    return (
      <div className="relative" data-name="mapa-cuba" data-file="components/MapaCuba.js">
        <div className="relative surface-rr overflow-hidden px-2 pt-2 pb-8 sm:pb-10" data-name="mapa-lienzo" data-file="components/MapaCuba.js">
          <svg viewBox={`-12 -12 ${M.ANCHO + 24} ${M.ALTO + 24}`} className="w-full h-auto block" role="img" aria-label="Mapa de Cuba con la cantidad de salones por provincia" data-name="mapa-svg" data-file="components/MapaCuba.js">
            <path d={M.caminoCosta()} fill="rgba(104,24,49,0.07)" stroke="rgba(104,24,49,0.30)" strokeWidth="2" strokeLinejoin="round" data-name="mapa-isla" data-file="components/MapaCuba.js" />
            <ellipse cx={M.proyectar(-82.85, 21.74).x} cy={M.proyectar(-82.85, 21.74).y} rx="17" ry="13" fill="rgba(104,24,49,0.07)" stroke="rgba(104,24,49,0.30)" strokeWidth="2" data-name="mapa-isla-juventud" data-file="components/MapaCuba.js" />
            {provincias.map((p) => (
              <g
                key={p.nombre}
                role="button"
                tabIndex={0}
                aria-label={`${p.nombre}: ${p.cantidad} ${p.cantidad === 1 ? 'salón' : 'salones'}`}
                className="cursor-pointer"
                onClick={() => onProvincia?.(p.nombre)}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onProvincia?.(p.nombre); } }}
                data-name="mapa-provincia"
                data-file="components/MapaCuba.js"
              >
                {/* Área táctil generosa aunque la burbuja sea chica */}
                <circle cx={p.x} cy={p.y} r="24" fill="transparent" />
                <circle cx={p.x} cy={p.y} r={M.radioBurbuja(p.cantidad)} fill={p.cantidad ? 'url(#mapaGradiente)' : 'rgba(116,102,113,0.35)'} stroke="#FFFAF5" strokeWidth="2.5" />
                {p.cantidad ? (
                  <text x={p.x} y={p.y + 1} textAnchor="middle" dominantBaseline="middle" fontSize={p.cantidad >= 10 ? 15 : 13} fontWeight="700" fill="#fff" style={{ pointerEvents: 'none' }}>{p.cantidad}</text>
                ) : null}
              </g>
            ))}
            <defs>
              <linearGradient id="mapaGradiente" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FF675C" />
                <stop offset="100%" stopColor="#681831" />
              </linearGradient>
            </defs>
          </svg>
          <p className="absolute bottom-2.5 left-0 right-0 text-center text-xs text-[var(--text-muted)]" data-name="mapa-nota" data-file="components/MapaCuba.js">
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
