// Data loading utilities for 3D visualizer

export interface BuildingData {
  name: string;
  campus: string;
  eui: number;
  electricity: number;
  area: number;
  year: number;
}

export interface MonthlyData {
  month: string;
  total: number;
}

export interface PredictionData {
  forecast: any;
  sustainability: any;
  tempCurve: any;
  gasForecast: any;
}

export interface CampusEnergy {
  campus: string;
  total_buildings: number;
  metered_buildings: number;
  avg_electricity: number;
}

// Cache fetched data
const cache = new Map<string, any>();

async function fetchJSON(path: string) {
  if (cache.has(path)) return cache.get(path);
  const res = await fetch(path);
  const data = await res.json();
  cache.set(path, data);
  return data;
}

export async function loadAllData() {
  const [
    campusComparison,
    monthlyElectricity,
    monthlyByUtility,
    topBuildings,
    euiOverview,
    buildingEfficiency,
    dowHeatmap,
    weatherCorrelation,
    forecast,
    sustainability,
    tempCurve,
    gasForecast,
    buildingsPerCampus,
    ageEfficiency,
    buildingsGeo,
    buildingMonthly,
  ] = await Promise.all([
    fetchJSON('/data/04_campus_comparison.json'),
    fetchJSON('/data/02_monthly_electricity.json'),
    fetchJSON('/data/02_monthly_by_utility.json'),
    fetchJSON('/data/04_top_buildings.json'),
    fetchJSON('/data/06_eui_overview.json'),
    fetchJSON('/data/04_building_efficiency.json'),
    fetchJSON('/data/05_dow_hour_heatmap.json'),
    fetchJSON('/data/03_weather_energy_correlation.json'),
    fetchJSON('/data/pred_monthly_forecast.json'),
    fetchJSON('/data/pred_sustainability_scores.json'),
    fetchJSON('/data/pred_temp_energy_curve.json'),
    fetchJSON('/data/pred_gas_forecast.json'),
    fetchJSON('/data/01_buildings_per_campus.json'),
    fetchJSON('/data/04_age_vs_efficiency.json'),
    fetchJSON('/data/buildings_geo.json'),
    fetchJSON('/data/building_monthly_data.json'),
  ]);

  return {
    campusComparison,
    monthlyElectricity,
    monthlyByUtility,
    topBuildings,
    euiOverview,
    buildingEfficiency,
    dowHeatmap,
    weatherCorrelation,
    forecast,
    sustainability,
    tempCurve,
    gasForecast,
    buildingsPerCampus,
    ageEfficiency,
    buildingsGeo,
    buildingMonthly,
  };
}

export type AllData = Awaited<ReturnType<typeof loadAllData>>;
