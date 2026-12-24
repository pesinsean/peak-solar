"""Combines three PVWatts hourly downloads into one small table, per kW of panels.

Input: PVWatts hourly files (Durham, NC; 40 degree tilt; default settings) for panels facing south, east and west.
Run: python prepare.py south.xlsx east.xlsx west.xlsx
Output: data/hourly.csv with month, day, hour and AC output in watts per kW (DC) of panels.
PVWatts hours are in standard time all year: hour 16 means 4 pm to 5 pm standard, which is 5 pm to 6 pm in summer.
"""
import sys
import openpyxl
import pandas as pd

out = None
for name, path in zip(["south", "east", "west"], sys.argv[1:4]):
    rows = list(openpyxl.load_workbook(path, data_only=True).worksheets[0].iter_rows(values_only=True))
    size = float(next(r[1] for r in rows if r[0] == "DC System Size (kW)"))
    start = next(i for i, r in enumerate(rows) if r[0] == "Month" and r[1] == "Day")
    col = [str(c) for c in rows[start]].index("AC System Output (W)")
    d = pd.DataFrame([(int(r[0]), int(r[1]), int(r[2]), r[col] / size) for r in rows[start + 1:] if str(r[0]).isdigit()],
                     columns=["month", "day", "hour", name])
    assert len(d) == 8760, (name, len(d))
    out = d if out is None else out.merge(d, on=["month", "day", "hour"])
assert len(out) == 8760
out.round(1).to_csv("data/hourly.csv", index=False)
print(out[["south", "east", "west"]].sum() / 1000)
