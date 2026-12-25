// Run: node tests/solar.test.js
const assert = require('assert'),
  S = require('../solar.js'),
  build = require('../build.js');
let n = 0;
const t = (name, f) => {
    f();
    n++;
    console.log('ok', name);
  },
  near = (a, b, tol) => assert.ok(Math.abs(a - b) <= tol, `${a} vs ${b}`);
t('the averages in solar.js match the hourly data', () => assert.deepEqual(S.DATA, build()));
t('west makes 24% less power in a year', () => near(1 - S.result(1).year / S.result(0).year, 0.24, 0.005));
t('west makes 84% more from 5 to 6 pm in summer', () =>
  near(S.result(1).five / S.result(0).five - 1, 0.84, 0.01),
);
t("west makes about 54% more across PJM's 40 peak hours", () =>
  near(S.result(1).peak / S.result(0).peak - 1, 0.54, 0.01),
);
t('a half-and-half mix lands halfway', () =>
  near(S.result(0.5).year, (S.result(0).year + S.result(1).year) / 2, 1e-9),
);
t('the tie price really is a tie', () => {
  const p = S.tiePrice();
  near(S.result(0, p).total, S.result(1, p).total, 1e-9);
  near(p, 0.052, 0.001);
});
t('no output at night', () => {
  for (const k of ['south', 'west'])
    for (const h of [0, 1, 2, 3, 4, 22, 23]) assert.equal(S.DATA.summer[k][h], 0);
});
t('west makes 52% more than south from 3 to 7 pm in summer, near the 49% Pecan Street measured in Austin', () => {
  const sum = (k) => [15, 16, 17, 18].reduce((a, h) => a + S.DATA.summer[k][h], 0);
  near(sum('west') / sum('south'), 1.52, 0.005);
});
console.log(n + ' checks passed');
