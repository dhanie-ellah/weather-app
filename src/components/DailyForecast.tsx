import { useState, useEffect } from "react";
import { API, geocode, iconMap } from "../utils";
import { useSelector } from "react-redux";
import DailySkeleton from "./skeletons/DailySkeleton";
import APIError from "../APIError";

export default function DailyForecast() {
  const [daily, setDaily] = useState<{
    time: string[];
    temperature_2m_max: number[];
    temperature_2m_min: number[];
    weather_code: number[];
  } | null>(null);
  const [error, setError] = useState<Boolean>(false);
  const search = useSelector((state: any) => state.city);

  const unit = useSelector((state: any) => state.unit)
  const imperial = unit === "imperial"

useEffect(() => {
  const fetchData = async () => {
    try {
      const data = await API(search, imperial);
      setDaily(data.daily);
      setError(false);
    } catch (error) {
      console.error("Error fetching weather data:", error);
      setError(true);
    }
  };
  fetchData();
}, [imperial, search]); // Add search here

  // 2️⃣ loading guard
  if (!daily) return <DailySkeleton />;
  if (error) return <APIError />;

  // 3️⃣ helper: format “2025‑12‑13” → “Tue”
  const fmtDay = (iso: string) =>
    new Date(iso).toLocaleDateString([], { weekday: "short" });

  // 4️⃣ we want today + the next 6 days → 7 items total
  const daysToShow = daily.time.slice(0, 7);

  return (
    <div className="flex flex-col gap-2">
      <p>Daily forecast</p>
      <div className="grid grid-cols-7 gap-3 sm:grid-cols-3">
        {daysToShow.map((d, i) => {
          const code = daily.weather_code[i];
          const icon = iconMap[code] || "/icons/default.svg";
          return (
            <div
              key={d}
              className="flex flex-col gap-2 items-center bg-Neutral_2 rounded-lg p-3"
            >
              <p>{fmtDay(d)}</p>
              <img src={icon} alt={`weather ${code}`} className="w-6 h-6" />
              <div className="flex justify-between items-center w-full text-xs">
                <p>{`${daily.temperature_2m_min[i]} °`}</p>
                <p>{`${daily.temperature_2m_max[i]} °`}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}