import json, os
base = "visualizer/public/data"

d = json.load(open(f"{base}/pred_temp_energy_curve.json"))
print(f"OptTemp: {d['optimal_temperature']}F  R2: {d['r_squared']}  Heat: {d['insights']['heating_penalty_pct']}%  Cool: {d['insights']['cooling_penalty_pct']}%")

d = json.load(open(f"{base}/pred_gas_forecast.json"))
print(f"Gas R2: {d['hdd_model']['r_squared']}")

d = json.load(open(f"{base}/pred_sustainability_scores.json"))
print(f"SusBuildings: {d['summary']['total_buildings']}  AvgScore: {d['summary']['avg_score']}  Savings: {d['summary']['potential_savings_mwh']} MWh")
c = d['categories']
print(f"Excellent: {c['excellent']}  Good: {c['good']}  NeedsImprove: {c['needs_improvement']}  Poor: {c['poor']}")

d = json.load(open(f"{base}/pred_monthly_forecast.json"))
at = sum(d['actual']['values'])
ft = sum(d['forecast']['values'])
print(f"Actual12mo: {at/1e9:.2f}B  Forecast6mo: {ft/1e9:.2f}B")

d = json.load(open(f"{base}/06_eui_overview.json"))
euis = sorted([b['eui'] for b in d['all_buildings']])
print(f"MeteredBuildings: {len(euis)}  MedianEUI: {euis[len(euis)//2]:.1f}  MeanEUI: {sum(euis)/len(euis):.1f}")
print(f"MinEUI: {euis[0]:.1f}  MaxEUI: {euis[-1]:.1f}  Over700: {len([e for e in euis if e>700])}")

d = json.load(open(f"{base}/04_top_buildings.json"))
print("Top5:")
for b in d[:5]:
    print(f"  {b['sitename']}: {b['annual_kwh']/1e6:.1f}M kWh")

d = json.load(open(f"{base}/01_buildings_per_campus.json"))
print(f"TotalBuildings: {sum(c['count'] for c in d)}  Campuses: {len(d)}")

d = json.load(open(f"{base}/04_campus_comparison.json"))
for c in d:
    if c.get('total_kwh', 0) > 0:
        print(f"Campus {c['campusname']}: {c['num_metered_buildings']} metered, {c['total_kwh']/1e9:.2f}B kWh, avgEUI {c.get('avg_eui',0):.1f}")
