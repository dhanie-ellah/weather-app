import { useState, useEffect } from "react";
import { API, geocode } from "../utils";          // the promise that resolves to the full response
import { useSelector } from "react-redux";
import MetricsSkeleton from "./skeletons/MetricsSkeleton";
import APIError from "../APIError";

export default function Metrics() {
  const [current, setCurrent] = useState<{
    apparent_temperature: number;
    temperature_2m: number;
    relative_humidity_2m: number;
    wind_speed_10m: number;
    precipitation: number;
  } | null>(null);
  const [error, setError] = useState<Boolean>(false);  

  const search = useSelector((state: any) => state.city);
  const unit = useSelector((state: any) => state.unit)
  const imperial = unit === "imperial"

useEffect(() => {
  const fetchData = async () => {
    try {
      const data = await API(search, imperial);
      setCurrent(data.current);
      setError(false);
    } catch (error) {
      console.error("Error fetching weather data:", error);
      setError(true);
    }
  };
  fetchData();
}, [imperial, search]); // Add search here

  if (!current) return <MetricsSkeleton />;
  if (error) return <APIError />;

  return (
    <div className="grid grid-cols-4 gap-5 sm:grid-cols-2">
      <div className="rounded-lg p-4 bg-Neutral_2 flex flex-col gap-3">
        <p className="text-sm text-Neutral_6">Feels like</p>
        <p className="text-2xl">{`${current.apparent_temperature} °`}</p>
      </div>

      <div className="rounded-lg p-4 bg-Neutral_2 flex flex-col gap-3">
        <p className="text-sm text-Neutral_6">Humidity</p>
        <p className="text-2xl">{`${current.relative_humidity_2m} %`}</p>
      </div>

      <div className="rounded-lg p-4 bg-Neutral_2 flex flex-col gap-3">
        <p className="text-sm text-Neutral_6">Wind</p>
        <p className="text-2xl">{`${current.wind_speed_10m} ${imperial ? "mph" : "km/h"}`}</p>
      </div>

      <div className="rounded-lg p-4 bg-Neutral_2 flex flex-col gap-3">
        <p className="text-sm text-Neutral_6">Precipitation</p>
        <p className="text-2xl">{`${current.precipitation} ${imperial ? "in" : "mm"}`}</p>
      </div>
    </div>
  );
}