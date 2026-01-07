export const CHANGE_UNIT = "CHANGE_UNIT";
export const CHANGE_CITY = "CHANGE_CITY";

export const change_unit = (unit: "metric" | "imperial") => ({
  type: CHANGE_UNIT,
  payload: unit,
});

export const change_city = (city: { lat: number; lon: number; name?: string, country?: string}) => ({
  type: CHANGE_CITY,
  payload: city,
});