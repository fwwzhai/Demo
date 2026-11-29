// node prep.js : Natural Earth 1:50m countries -> world.js (GEO[name] = [[[lon,lat],...],...]; outer rings, 2 decimals)
const fs = require('fs'), g = JSON.parse(fs.readFileSync(__dirname + '/data/ne_50m_admin_0_countries.geojson'));
const GEO = {};
for (const f of g.features) {
  const P = f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates;
  GEO[f.properties.ADMIN] = P.map(p => p[0].map(([x, y]) => [+x.toFixed(2), +y.toFixed(2)])).filter(r => r.length > 3);
}
fs.writeFileSync(__dirname + '/world.js', 'window.GEO=' + JSON.stringify(GEO) + ';');
console.log(Object.keys(GEO).length, 'countries', (fs.statSync(__dirname + '/world.js').size / 1e6).toFixed(2) + ' MB');
