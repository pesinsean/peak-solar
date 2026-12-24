// South- and west-facing solar panels compared, per kW of panels, using PVWatts hourly output for Durham, NC.
(function (root) {
  // Average summer output (June to September) in watts per kW, by clock hour in daylight time. Written by build.js.
  const DATA = /*DATA*/{"year":{"south":1380.5,"west":1047.1},"summer":{"south":[0,0,0,0,0,0,2.2,30.2,140.1,282.3,388.1,460.8,482.9,497.9,477.2,421,318.8,206.1,82.3,15.7,0,0,0,0],"west":[0,0,0,0,0,0,2.2,27.4,53.8,72.3,141.7,262.5,355.9,427.6,472.8,483.3,435,377.7,263.1,108.6,0,0,0,0]}}/*END*/;
  // How PJM's 40 official peak hours, 2019 to 2026, fell by clock hour (hour ending)
  const PEAK_HOURS = { 15: 2, 16: 2, 17: 11, 18: 25 };
  const CAPACITY = 333.44 * 366 / 1000; // $ per kW for the year set by summer 2026
  const mix = (w, s, x) => (1 - w) * s + w * x;
  function result(west, energyPrice = 0.10) { // west: share of panels facing west; energyPrice in $/kWh
    const year = mix(west, DATA.year.south, DATA.year.west);
    const at = h => mix(west, DATA.summer.south[h], DATA.summer.west[h]); // h = hour starting, daylight time
    let peak = 0, n = 0; for (const h in PEAK_HOURS) { peak += PEAK_HOURS[h] * at(h - 1); n += PEAK_HOURS[h]; } peak /= n;
    return { year, five: at(17), peak, energy: year * energyPrice, capacity: peak / 1000 * CAPACITY, total: year * energyPrice + peak / 1000 * CAPACITY };
  }
  // Energy price below which west-facing panels are worth more than south-facing ones
  const tiePrice = () => { const s = result(0), w = result(1); return (w.capacity - s.capacity) / (s.year - w.year); };
  const api = { DATA, PEAK_HOURS, CAPACITY, result, tiePrice };
  if (typeof module !== 'undefined') module.exports = api; else root.Solar = api;
})(this);
