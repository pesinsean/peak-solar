// Reads data/hourly.csv and writes the averages into solar.js. Run: node build.js
const fs = require('fs'),
  dir = __dirname + '/';
function averages() {
  const rows = fs
    .readFileSync(dir + 'data/hourly.csv', 'utf8')
    .trim()
    .split(/\r?\n/)
    .slice(1)
    .map((l) => l.split(',').map(Number));
  const out = { year: { south: 0, west: 0 }, summer: { south: Array(24).fill(0), west: Array(24).fill(0) } },
    n = Array(24).fill(0);
  for (const [m, , h, s, , w] of rows) {
    out.year.south += s / 1000;
    out.year.west += w / 1000;
    if (m >= 6 && m <= 9) {
      const c = (h + 1) % 24;
      n[c]++;
      out.summer.south[c] += s;
      out.summer.west[c] += w;
    } // standard time to daylight time
  }
  for (const k of ['south', 'west']) {
    out.year[k] = +out.year[k].toFixed(1);
    out.summer[k] = out.summer[k].map((v, i) => +(v / n[i]).toFixed(1));
  }
  return out;
}
module.exports = averages;
if (require.main === module) {
  const s = fs.readFileSync(dir + 'solar.js', 'utf8');
  fs.writeFileSync(
    dir + 'solar.js',
    s.replace(/\/\*DATA\*\/[\s\S]*?\/\*END\*\//, () => '/*DATA*/' + JSON.stringify(averages()) + '/*END*/'),
  );
  console.log('solar.js updated');
}
