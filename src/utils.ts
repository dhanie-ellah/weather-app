import axios from "axios";
import Drizzle from './assets/images/icon-drizzle.webp'
import Fog from './assets/images/icon-fog.webp'
import PartlyCloudy from './assets/images/icon-partly-cloudy.webp'
import Rain from './assets/images/icon-rain.webp'
import Snow from './assets/images/icon-snow.webp'
import Sunny from './assets/images/icon-sunny.webp'
import Storm from './assets/images/icon-storm.webp'
import Overcast from './assets/images/icon-overcast.webp'

type City = { lat: number; lon: number }
export const default_city: City = { lat: 4.813252908926438, lon: 7.066096345909416 };

const url = (city: City = default_city) => `https://api.open-meteo.com/v1/forecast?latitude=${city.lat}&longitude=${city.lon}&daily=weather_code,temperature_2m_max,temperature_2m_min&hourly=temperature_2m,relative_humidity_2m,precipitation,wind_speed_10m,apparent_temperature,weather_code&current=temperature_2m,relative_humidity_2m,is_day,precipitation,wind_speed_10m,apparent_temperature,weather_code&timezone=auto`;

const imperial_url = (city: City = default_city) => `https://api.open-meteo.com/v1/forecast?latitude=${city.lat}&longitude=${city.lon}&daily=weather_code,temperature_2m_max,temperature_2m_min&hourly=temperature_2m,relative_humidity_2m,precipitation,wind_speed_10m,apparent_temperature,weather_code&current=temperature_2m,relative_humidity_2m,is_day,precipitation,wind_speed_10m,apparent_temperature,weather_code&timezone=auto&wind_speed_unit=mph&temperature_unit=fahrenheit&precipitation_unit=inch`;

// const imperial_url = "https://api.open-meteo.com/v1/forecast_WRONG"

export const API = async (city: City = default_city, imperial: any) => {
  try {
    const response = await axios.get(imperial ? imperial_url(city) : url(city));
    console.log(response.data);
    return response.data;
  } catch (error) {
    console.error("Error fetching weather data:", error);
    throw error;
  }
}

export const geocode = async (city: string) => {
  const res = await axios.get(
    `https://geocoding-api.open-meteo.com/v1/search?name=${city}`
  );

  if (!res.data.results?.length) {
    throw new Error("Location not found");
  }

  return res.data.results[0];
};


// weatherIcons.ts
export const iconMap: Record<number, string> = {
  0: Sunny,   // Clear sky
  1: Sunny,   // Mainly clear
  2: PartlyCloudy,   // Partly cloudy
  3: Overcast,   // Overcast
  45: Fog,   // Fog
  51: Drizzle,   // Light drizzle
  53: Drizzle,   // Moderate drizzle
  55: Drizzle,   // Dense drizzle
  56: Drizzle,   // Light freezing drizzle
  57: Drizzle,   // Dense freezing drizzle
  61: Rain,   // Light rain
  63: Rain,   // Moderate rain
  65: Rain,   // Heavy rain
  66: Rain,   // Light freezing rain (no emoji)
  67: Rain,   // Heavy freezing rain
  71: Snow,   // Light snow fall
  73: Snow,   // Moderate snow fall
  75: Snow,   // Heavy snow fall
  77: Snow,   // Snow grains
  80: Drizzle,   // Light showers
  81: Drizzle,   // Moderate showers
  82: Drizzle,   // Violent showers
  95: Storm,   // Thunderstorm
};