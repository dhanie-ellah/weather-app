import { CHANGE_UNIT, CHANGE_CITY } from "./action";
import { default_city } from "../utils";

interface AppState {
  unit: "metric" | "imperial";
  city: { lat: number; lon: number; name?: string, country?: string };
}

const initialState: AppState = {
  unit: "metric",
  city: { ...default_city, name: "Port Harcourt", country: "Nigeria" },
}

export const unitReducer = (state = initialState, action: any) => {
  switch (action.type) {
    case CHANGE_UNIT:
      return { ...state, unit: action.payload };
    case CHANGE_CITY:
      return { ...state, city: action.payload };
    default:
      return state;
  }
};