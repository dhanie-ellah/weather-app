import { useState, useEffect } from "react";
import { API, geocode, iconMap } from "../utils";
import Background from "../assets/images/bg-today-large.svg";
import { useSelector } from "react-redux";
import CurrentSkeleton from "./skeletons/CurrentSkeleton";
import APIError from "../APIError";

export default function Current() {
  const [current, setCurrent] = useState<{
    temperature_2m: number;
    weather_code: number;
    time: string;
  } | null>(null);

  const [timezone, setTimezone] = useState<string>("");
  const [localTime, setLocalTime] = useState<string>("");
  const [error, setError] = useState<Boolean>(false);

  const unit = useSelector((state: any) => state.unit);
  const search = useSelector((state: any) => state.city);
  const imperial = unit === "imperial";

useEffect(() => {
  const fetchData = async () => {
    try {
      const data = await API(search, imperial);
      setCurrent(data.current);
      setTimezone(data.timezone);
      setError(false);
    } catch (error) {
      console.error("Error fetching weather data:", error);
      setError(true);
    }
  };
  fetchData();
}, [imperial, search]); // Add search here
  
  // Update local time every second based on the timezone
  useEffect(() => {
    if (!timezone) return;

    const updateTime = () => {
      const now = new Date();
      const timeString = now.toLocaleTimeString("en-US", {
        timeZone: timezone,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      });
      setLocalTime(timeString);
    };

    updateTime(); // Initial update
    const timer = setInterval(updateTime, 1000); // Update every second

    return () => clearInterval(timer);
  }, [timezone]);

  if (!current) return <CurrentSkeleton />;
  if (error) return <APIError />;

  const fmtDate = (iso: string) => {
    if (!timezone) return "";
    return new Date(iso).toLocaleDateString("en-US", {
      timeZone: timezone,
      weekday: "long",
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  }

  const icon = iconMap[current.weather_code] || "/icons/default.svg";

  return (
      <div className=" w-full px-8 flex items-center justify-between py-[100px] bg-center bg-cover rounded-2xl sm:flex-col sm:text-center sm:gap-5 sm:py-[50px]" style={{ backgroundImage: `url(${Background})` }}>
        <div>
          <p className="text-3xl">{search.name || "Unknown"}, {search.country || ""}</p>
          <p>{fmtDate(new Date().toISOString())}</p>
        </div>
        <div className=" flex gap-5 items-center">
          <img src={icon} alt="weather icon" className="w-12 h-12" />
          <p className="text-7xl">{`${current.temperature_2m} °`}</p>
        </div>
      </div>
  );
}