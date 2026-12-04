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

// La costa es un camino cerrado dentro del lienzo.
const camino = M.caminoCosta();
assert.ok(camino.startsWith('M') && camino.endsWith('Z'));
assert.ok((camino.match(/L/g) || []).length >= 25, 'costa con suficientes puntos');

// Burbujas: crecen con la raíz (La Habana no aplasta al resto) y con tope.
assert.equal(M.radioBurbuja(0), 5);
assert.ok(M.radioBurbuja(1) > 5 && M.radioBurbuja(69) > M.radioBurbuja(10));
assert.ok(M.radioBurbuja(5000) <= 26);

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

console.log('OK: mapa de Cuba (proyección, costa, burbujas) y «Cómo llegar» verificados');
