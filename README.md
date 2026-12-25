# Solar at the peak hour

[![Test](https://github.com/pesinsean/peak-solar/actions/workflows/test.yml/badge.svg)](https://github.com/pesinsean/peak-solar/actions/workflows/test.yml)

Which way should solar panels face to help when the grid needs it most?

**Answer:** west-facing panels make 24% less power over a year than south-facing ones, but 84% more between 5 and 6 pm in summer. Since 2023, 17 of the 20 highest-demand hours in PJM, the largest U.S. power market, fell in that hour. South is still worth more unless each kilowatt-hour is worth less than about 5 cents.

**[Open the interactive page](https://pesinsean.github.io/peak-solar/)**

[![The solar at the peak hour page: average summer output of south- and west-facing panels](docs/screenshot.png)](https://pesinsean.github.io/peak-solar/)

## Background

This started in a Duke course on energy technology (ENV 631) that I took in spring 2026. It's a solo project with a new question, done after the class and published in December 2026. There's no original paper to link, and the course assignment isn't included.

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

## Method

1. Get a year of hourly output from PVWatts for the same panels facing south, east and west.
2. Average the summer hours and line them up with PJM's 40 official peak hours since 2019.
3. Add the value of the yearly energy to the value of output at the peak, and find the energy price where south and west tie.

## Check against published numbers

- Pecan Street measured real rooftops in Austin, Texas in summer 2013. West-facing systems made 49% more than south-facing ones from 3 to 7 pm. Over the same hours from June to September, this model gives 52% more.
- A separate model of Austin found west-facing panels make about 14% less over a year. This one gives 24% less. Durham is farther north and these panels are tilted 40 degrees, and both should widen the gap.

The afternoon gain matches the measured one closely. The yearly loss is larger, so don't use it for another place or tilt.

## Assumptions and limits

- Panels are tilted 40 degrees, with PVWatts default losses, in a typical weather year.
- PVWatts uses standard time all year. The model shifts summer hours to daylight time to match PJM's peak hours.
- Durham isn't in PJM. It stands in for a mid-Atlantic location.
- The capacity value uses $333.44 per megawatt-day and leaves out PJM's adjustment factors.
- Prices that change by the hour aren't included.

## Sources

- Hourly output: PVWatts Calculator, National Laboratory of the Rockies (formerly NREL), https://pvwatts.nlr.gov/, licensed CC BY 4.0
- Peak hours and capacity price: PJM summer peak reports and the 2028/2029 auction report
- Check on measured output: Pecan Street Research Institute, 2013, as reported by Green Building Advisor, https://www.greenbuildingadvisor.com/article/west-facing-solar-panels-could-help-utilities
- Check on yearly output: Scientific American, So What Direction Should Solar Panels Face?, https://www.scientificamerican.com/blog/plugged-in/so-what-direction-should-solar-panels-face/

Built with Claude.

## License

The code, tests and web page are under the MIT license. See [LICENSE](LICENSE). `data/hourly.csv` is adapted from PVWatts output (National Laboratory of the Rockies) and stays under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/): values were divided by system size, combined into one table and rounded.
