import HourlyForecast from "./HourlyForecast";
import DailyForecast from "./DailyForecast";
import Metrics from "./Metrics";
import Current from "./Current";

const Main = () => {
  return (
      <div className=" grid grid-cols-3 gap-5 pb-10 sm:grid-cols-1">
      <div className=" col-span-2 flex flex-col gap-5">
        <Current />
        <Metrics />
        <DailyForecast />
      </div>
      <HourlyForecast />
    </div>
  );
};

export default Main;
