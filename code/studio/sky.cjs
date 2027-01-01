// Works out where the real stars stand above the desert, and writes them to skies.js for paintings.html.
// Star catalogue and figures: npm package d3-celestial by Olaf Frohn (BSD-3-Clause). To run:
//   npm pack d3-celestial, unpack it, then: node code/studio/sky.cjs path/to/package/data
const fs = require('fs'), path = require('path'), dir = process.argv[2];
const read = f => JSON.parse(fs.readFileSync(path.join(dir, f))).features, S = read('stars.6.json'), L = read('constellations.lines.json');
const q = Math.PI / 180, sin = x => Math.sin(x * q), cos = x => Math.cos(x * q);
const lat = 24; // latitude
const triangle = { figures: ['Cyg', 'Lyr', 'Aql'], names: { Vega: 91262, Sheliak: 92420, Sulafat: 93194, Deneb: 102098, Sadr: 100453, Altair: 97649, Tarazed: 97278, Alshain: 98036 } };
const orion = { figures: ['Ori', 'Tau'], names: { Betelgeuse: 27989, Rigel: 24436, Bellatrix: 25336, Saiph: 27366, Alnitak: 26727, Alnilam: 26311, Mintaka: 25930, Aldebaran: 21421, Alcyone: 17702 } };
// One real night, 23 to 24 July 2027: the triangle rises at dusk; before dawn it sets while Orion rises.
// lst: sidereal time in hours; az: direction of view, 90 is east; cx: where that direction is in the picture; alt0: middle of the view in degrees; k: pixels per degree, the same in all; horizon: its height in the picture
const views = {
  'desert-east': { lst: 15.6, az: 77, cx: 480, alt0: 25, k: 10.2, horizon: 568, ...triangle }, // facing east and looking up a little, about 19:30
  desert: { lst: .5, az: 289, cx: 480, alt0: 22, k: 10.2, horizon: 522, ...triangle }, // facing west, about 4:25
  'desert-orion': { lst: .5, az: 92, cx: 470, alt0: 22, k: 10.2, horizon: 522, ...orion }, // turned around, the same minute
};
const out = {};
for (const [name, v] of Object.entries(views)) {
  const { alt0, k, horizon } = v, y0 = horizon - 2 * k * Math.tan(alt0 * q / 2) / q;
  const proj = ([ra, de]) => {
    const H = v.lst * 15 - ra, al = Math.asin(sin(de) * sin(lat) + cos(de) * cos(lat) * cos(H)) / q;
    const dz = Math.atan2(-cos(de) * sin(H), sin(de) * cos(lat) - cos(de) * sin(lat) * cos(H)) / q - v.az, c = sin(alt0) * sin(al) + cos(alt0) * cos(al) * cos(dz), z = k * 2 / (1 + c) / q;
    return c < -.2 ? [-999, -999] : [v.cx + z * cos(al) * sin(dz), y0 - z * (cos(alt0) * sin(al) - sin(alt0) * cos(al) * cos(dz))].map(Math.round);
  };
  const club = ([ra, de]) => ra > 87.8 && ra < 93 && de > 9.5 && de < 21; // Orion's club is left out: it clutters the figure
  const lines = L.filter(f => v.figures.includes(f.id)).flatMap(f => f.geometry.coordinates).flatMap(l => l.slice(1).map((c, i) => [l[i], c])).filter(e => !e.some(club)).map(([a, b]) => [...proj(a), ...proj(b)]);
  const ends = lines.flatMap(s => [[s[0], s[1]], [s[2], s[3]]]);
  // x, y, magnitude, colour (0 white, 1 cream, 2 orange), part of a figure
  const stars = S.filter(f => f.properties.mag < 5.6).map(f => [...proj(f.geometry.coordinates), +f.properties.mag.toFixed(1), f.properties.bv > 1.35 ? 2 : f.properties.bv > .8 ? 1 : 0]).filter(([x, y]) => x > -15 && x < 975 && y > -15 && y < v.horizon - 6).map(s => [...s, ends.some(e => Math.hypot(e[0] - s[0], e[1] - s[1]) < 3) ? 1 : 0]);
  // the middle of the Milky Way, from galactic coordinates
  let mw = []; for (let l = 0; l < 360; l += 6) { const de = Math.asin(cos(27.13) * cos(122.93 - l)) / q, p = proj([192.86 + Math.atan2(sin(122.93 - l), -sin(27.13) * cos(122.93 - l)) / q, de]); if (p[0] > -120 && p[0] < 1080 && p[1] > -120 && p[1] < 640) mw.push([l, ...p]); }
  const gap = mw.findIndex((m, i) => i && m[0] - mw[i - 1][0] > 6); if (gap > 0) mw = [...mw.slice(gap), ...mw.slice(0, gap)];
  const names = Object.fromEntries(Object.entries(v.names).map(([n, id]) => [n, proj(S.find(f => f.id === id).geometry.coordinates)]));
  out[name] = { names, milkyway: mw.map(m => m.slice(1)), lines, stars };
}
fs.writeFileSync(path.join(__dirname, 'skies.js'), '// Made by sky.cjs. Positions in the 960 by 720 painting; names: where each named star stands.\nconst SKIES={\n' + Object.entries(out).map(([n, o]) => `'${n}':{\n` + Object.entries(o).map(([a, b]) => `${a}:${JSON.stringify(b)}`).join(',\n') + '}').join(',\n') + '};\n');
for (const [n, o] of Object.entries(out)) console.log(n, o.stars.length, o.names);
