# Solar at the peak hour

[![Test](https://github.com/pesinsean/peak-solar/actions/workflows/test.yml/badge.svg)](https://github.com/pesinsean/peak-solar/actions/workflows/test.yml)

Which way should solar panels face to help when the grid needs it most?

**Answer:** west-facing panels make 24% less power over a year than south-facing ones, but 84% more between 5 and 6 pm in summer. Since 2023, 17 of the 20 highest-demand hours in PJM, the largest U.S. power market, fell in that hour. South is still worth more unless each kilowatt-hour is worth less than about 5 cents.

**[Open the interactive page](https://pesinsean.github.io/peak-solar/)**

[![The solar at the peak hour page: average summer output of south- and west-facing panels](docs/screenshot.png)](https://pesinsean.github.io/peak-solar/)

## What's here

| File | What it does |
|---|---|
| `data/hourly.csv` | A year of hourly output per kW of panels facing south, east and west (Durham, NC) |
| `prepare.py` | Builds `hourly.csv` from three PVWatts downloads |
| `build.js` | Averages the hourly data and writes the results into `solar.js` |
| `solar.js` | The comparison model |
| `index.html` | The interactive page. Open it in a browser |
| `tests/solar.test.js` | Checks the averages and the math |

## Run the tests

```bash
node tests/solar.test.js
```

The tests need Node.js (CI uses version 22) and no packages. To rebuild `data/hourly.csv` with `prepare.py`, run `pip install -r requirements-prepare.txt` first.

CI also checks the JavaScript with ESLint. To do the same, run `npm ci` and then `npm run lint`.

## Assumptions and limits

- Panels are tilted 40 degrees, with PVWatts default losses, in a typical weather year.
- PVWatts uses standard time all year. The model shifts summer hours to daylight time to match PJM's peak hours.
- Durham isn't in PJM. It stands in for a mid-Atlantic location.
- The capacity value uses $333.44 per megawatt-day and leaves out PJM's adjustment factors.
- Prices that change by the hour aren't included.

## Sources

- Hourly output: PVWatts Calculator, National Laboratory of the Rockies (formerly NREL), https://pvwatts.nlr.gov/, licensed CC BY 4.0
- Peak hours and capacity price: PJM summer peak reports and the 2028/2029 auction report

This started in a Duke course on energy technology (ENV 631) in spring 2026. Sean Pesin and Claude built it together to answer a new question. The course assignment isn't included.

## License

The code, tests and web page are under the MIT license. See [LICENSE](LICENSE). `data/hourly.csv` is adapted from PVWatts output (National Laboratory of the Rockies) and stays under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/): values were divided by system size, combined into one table and rounded.
