import { useState, useEffect } from "react";
import { API, iconMap } from "../utils";
import { useSelector } from "react-redux";
import HourlySkeleton from "./skeletons/HourlySkeleton";
import APIError from "../APIError";
import Dropdown from "../assets/images/icon-dropdown.svg";

const HourlyForecast = () => {
  const [hourly, setHourly] = useState<{
    time: string[];
    temperature_2m: number[];
    weather_code: number[];
  } | null>(null);
  const [timezone, setTimezone] = useState<string>("");
  const [error, setError] = useState<Boolean>(false);
  const [daysMenu, setDaysMenu] = useState<Boolean>(false);
  const [selectedDay, setSelectedDay] = useState<string>("Today");

  const [displayIndices, setDisplayIndices] = useState<number[]>([]);

  const search = useSelector((state: any) => state.city);
  const unit = useSelector((state: any) => state.unit);
  const imperial = unit === "imperial";

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await API(search, imperial);
        setHourly(data.hourly);
        setTimezone(data.timezone);
        setError(false);
      } catch (error) {
        console.error("Error fetching weather data:", error);
        setError(true);
      }
    };
    fetchData();
  }, [imperial, search]);

  // Get available days from hourly data
  const getAvailableDays = () => {
    if (!hourly || !timezone) return [];
    
    const days: { label: string; date: Date }[] = [];
    const now = new Date(new Date().toLocaleString("en-US", { timeZone: timezone }));
    
    // Get unique days from hourly data
    const seenDates = new Set<string>();
    hourly.time.forEach((timeStr) => {
      const date = new Date(timeStr);
      const dateKey = date.toLocaleDateString("en-US", { timeZone: timezone });
      
      if (!seenDates.has(dateKey)) {
        seenDates.add(dateKey);
        const dayLabel = date.toLocaleDateString("en-US", {
          timeZone: timezone,
          weekday: "long",
        });
        
        // Check if it's today
        const isToday = dateKey === now.toLocaleDateString("en-US", { timeZone: timezone });
        days.push({
          label: isToday ? "Today" : dayLabel,
          date: date,
        });
      }
    });
    
    return days.slice(0, 7); // Limit to 7 days
  };

  // Filter hourly data based on selected day
  useEffect(() => {
    if (!hourly || !timezone) return;

    const now = new Date(new Date().toLocaleString("en-US", { timeZone: timezone }));
    
    if (selectedDay === "Today") {
      // Show next 8 hours from now
      const start = hourly.time.findIndex((t) => new Date(t) >= now);
      const next8 = hourly.time.slice(start, start + 8);
      setDisplayIndices(next8.map((_, i) => start + i));
    } else {
      // Find all hours for the selected day
      const dayIndices: number[] = [];
      hourly.time.forEach((timeStr, index) => {
        const date = new Date(timeStr);
        const dayLabel = date.toLocaleDateString("en-US", {
          timeZone: timezone,
          weekday: "long",
        });
        
        if (dayLabel === selectedDay) {
          dayIndices.push(index);
        }
      });
      
      // Show first 8 hours of that day
      setDisplayIndices(dayIndices.slice(0, 8));
    }
  }, [hourly, timezone, selectedDay]);

  if (!hourly) return <HourlySkeleton />;
  if (error) return <APIError />;

  const formatTime = (iso: string) => {
    if (!timezone) return "";
    return new Date(iso).toLocaleTimeString("en-US", {
      timeZone: timezone,
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  };

  const availableDays = getAvailableDays();

  const handleDaySelect = (day: string) => {
    setSelectedDay(day);
    setDaysMenu(false);
  };

  return (
    <div className="col-span-1 bg-Neutral_2 rounded-lg p-5 flex flex-col gap-2 sm:w-full">
      <div className="flex justify-between items-center pb-2">
        <p>Hourly forecast</p>
        <div className="relative">
          <div className="flex items-center justify-center gap-2 bg-Neutral_4 px-2 py-[6px] rounded-md cursor-pointer w-fit relative">
            <button
              onClick={() => setDaysMenu(!daysMenu)}
              className="text-sm"
            >
              {selectedDay}
            </button>
            <img src={Dropdown} alt="" />
          </div>
          <div
            className={`text-sm flex-col gap-2 absolute right-0 bg-Neutral_4 px-2 py-4 rounded-lg cursor-pointer w-[15em] mt-2 ${
              daysMenu ? "flex" : "hidden"
            } shadow-lg z-10`}
          >
            {availableDays.map((day) => (
              <p
                key={day.label}
                onClick={() => handleDaySelect(day.label)}
                className={`rounded-md p-2 px-4 flex items-center justify-between ${
                  selectedDay === day.label ? "bg-Neutral_3" : "hover:bg-Neutral_3"
                }`}
              >
                {day.label}
              </p>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-rows-8 gap-3">
        {displayIndices.map((i) => {
          const code = hourly.weather_code[i];
          const icon = iconMap[code] || "/icons/default.svg";
          return (
            <div
              key={hourly.time[i]}
              className="flex justify-between items-center bg-Neutral_3 rounded-lg p-3 px-2"
            >
              <div className="flex items-center gap-2">
                <img src={icon} alt={`weather ${code}`} className="w-6 h-6" />
                <p>{formatTime(hourly.time[i])}</p>
              </div>
              <p>{hourly.temperature_2m[i]} °</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default HourlyForecast;