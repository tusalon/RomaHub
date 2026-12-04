// El mapa de Cuba y «Cómo llegar»: geometría, nombres y enlaces.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const M = require('../utils/mapas.js');

// Las 16 provincias, con los nombres EXACTOS que usa negocios.provincia
// (si uno no casa, su burbuja saldría siempre vacía).
assert.equal(M.PROVINCIAS.length, 16);
['Pinar del Río', 'La Habana', 'Sancti Spíritus', 'Ciego de Ávila', 'Camagüey', 'Holguín', 'Guantánamo', 'Isla de la Juventud']
  .forEach((n) => assert.ok(M.PROVINCIAS.some((p) => p.nombre === n), n));

// Todas caen dentro del lienzo, y la geografía básica se respeta:
// La Habana al noroeste de Santiago; Pinar al oeste de Guantánamo.
const por = Object.fromEntries(M.PROVINCIAS.map((p) => [p.nombre, p]));
M.PROVINCIAS.forEach((p) => {
  assert.ok(p.x > 0 && p.x < M.ANCHO && p.y > 0 && p.y < M.ALTO, `${p.nombre} fuera del lienzo`);
});
assert.ok(por['La Habana'].x < por['Santiago de Cuba'].x);
assert.ok(por['La Habana'].y < por['Santiago de Cuba'].y);
assert.ok(por['Pinar del Río'].x < por['Guantánamo'].x);

// La costa real (Natural Earth 50m): caminos cerrados dentro del lienzo,
// con el detalle suficiente para que la isla se reconozca de verdad.
const camino = M.caminoCosta();
assert.ok(camino.startsWith('M') && camino.endsWith('Z'));
assert.ok((camino.match(/L/g) || []).length >= 200, 'costa con el detalle del 1:50m');
assert.ok(camino.length < 4000, 'sin pasarse de peso');
assert.ok(M.caminoIslaJuventud().startsWith('M') && M.caminoIslaJuventud().endsWith('Z'));
assert.equal(M.caminosCayos().length, 5);
M.caminosCayos().forEach((c) => assert.ok(c.startsWith('M') && c.endsWith('Z')));
// Ningún punto proyectado se sale del lienzo (con el margen del viewBox).
[camino, M.caminoIslaJuventud(), ...M.caminosCayos()].forEach((c) => {
  c.replace(/[ML]([\d.]+) ([\d.]+)/g, (t, x, y) => {
    assert.ok(Number(x) > -14 && Number(x) < M.ANCHO + 14 && Number(y) > -16 && Number(y) < M.ALTO + 16, 'punto fuera: ' + t);
    return t;
  });
});

// Pines: ninguna capital queda encima de otra (la cabeza del pin mide ~35 de ancho).
M.PROVINCIAS.forEach((a, i) => M.PROVINCIAS.slice(i + 1).forEach((b) => {
  assert.ok(Math.hypot(a.x - b.x, a.y - b.y) >= 35, `pines encimados: ${a.nombre} / ${b.nombre}`);
}));

// «Cómo llegar»: dirección + municipio + provincia + Cuba, bien codificado.
assert.equal(M.urlComoLlegar({}), null);
assert.equal(M.urlComoLlegar({ direccion: '   ' }), null);
const url = M.urlComoLlegar({ direccion: 'Calle 26 #2607 % 15 y 17', municipio: 'Caibarién', provincia: 'Villa Clara' });
assert.ok(url.startsWith('https://www.google.com/maps/search/?api=1&query='));
assert.ok(url.includes(encodeURIComponent('Calle 26 #2607 % 15 y 17, Caibarién, Villa Clara, Cuba')));
// Sin municipio ni provincia también funciona (144 salones solo tienen dirección).
assert.ok(M.urlComoLlegar({ direccion: 'Calle Obeso' }).includes(encodeURIComponent('Calle Obeso, Cuba')));

// El icono que usa el botón existe en la hoja de estilos.
assert.match(fs.readFileSync(require('node:path').join(__dirname, '..', 'styles', 'global.css'), 'utf8'), /\.icon-navigation::before/);

console.log('OK: mapa de Cuba (proyección, costa, pines) y «Cómo llegar» verificados');
