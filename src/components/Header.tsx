import { useState} from "react";
import Logo from "../assets/images/logo.svg";
import Setting from "../assets/images/icon-units.svg";
import Dropdown from "../assets/images/icon-dropdown.svg";
import Check from "../assets/images/icon-checkmark.svg";
import { change_unit } from "../redux/action";
import { useSelector, useDispatch } from "react-redux";

const Header = () => {
  const [unitMenu, setUnitMenu] = useState(false);
  const unit = useSelector((state: any) => state.unit);
  const imperial = unit === "imperial";
  const dispatch = useDispatch()

  return (
    <div className=" flex justify-between items-center py-[35px]">
      {/* LOGO */}
      <div className=" w-[10%] lg:w-[30%] sm:w-[45%]">
        <img src={Logo} alt="" className=" w-full" />
      </div>
      {/* UNITS DROPDOWN */}
      <div className=" text-sm">
        {/* BUTTON */}
        <div
          className=" flex items-center justify-center gap-2 bg-Neutral_4 px-2 py-[6px] rounded-md cursor-pointer w-fit relative"
          onClick={() => setUnitMenu(!unitMenu)}
        >
          <img src={Setting} alt="" className=" w-[15%]" />
          <p className=" text-sm">Units</p>
          <img src={Dropdown} alt="" className=" w-[15%]" />
        </div>
        {/* DROPDOWN DISPLAY */}
        <div
          className={`text-sm flex-col gap-2 absolute right-[5%] bg-Neutral_4 px-2 py-4 rounded-lg cursor-pointer top-[13%] w-[13em] ${
            unitMenu ? "flex" : "hidden"
          } z-20 shadow-lg`}
        >
          <p onClick={() => { dispatch(change_unit(imperial ? "metric" : "imperial"));  setUnitMenu(false); }} className=" px-3">
            Switch to {imperial ? "metrics" : "imperial"}
          </p>
          {/* TEMPERATURE */}
          <div className=" flex flex-col gap-1">
            <p className=" text-xs text-Neutral_5 px-4">Temperature</p>
            <div className={`rounded-md p-2 px-4 flex items-center justify-between ${imperial ? "" : " bg-Neutral_3"}`}>
              <p>Celsius (&deg;C)</p>
              <img src={Check} alt="" className={` ${imperial ? "hidden" : "block"}`} />
            </div>
            <div className={`rounded-md p-2 px-4 flex items-center justify-between ${imperial ? "bg-Neutral_3" : " "}`}>
              <p>Fahrenheit (&deg;F)</p>
              <img src={Check} alt="" className={` ${imperial ? "block" : "hidden"}`} />
            </div>
          </div>
          <hr className=" outline-none border-none h-[0.5px] bg-Neutral_5" />

          {/* WIND SPEED */}
          <div className=" flex flex-col gap-1">
            <p className=" text-xs text-Neutral_5 px-4">Wind Speed</p>
            <div className={`rounded-md p-2 px-4 flex items-center justify-between ${imperial ? "" : " bg-Neutral_3"}`}>
              <p>km/h</p>
              <img src={Check} alt="" className={` ${imperial ? "hidden" : "block"}`} />
            </div>
            <div className={`rounded-md p-2 px-4 flex items-center justify-between ${imperial ? "bg-Neutral_3" : " "}`}>
              <p>mph</p>
              <img src={Check} alt="" className={` ${imperial ? "block" : "hidden"}`} />
            </div>
          </div>
          <hr className=" outline-none border-none h-[0.5px] bg-Neutral_5" />

          {/* PRECIPITATION */}
          <div className=" flex flex-col gap-1">
            <p className=" text-xs text-Neutral_5 px-4">Precipitation</p>
            <div className={`rounded-md p-2 px-4 flex items-center justify-between ${imperial ? "" : " bg-Neutral_3"}`}>
              <p>Milimeters (mm)</p>
              <img src={Check} alt="" className={` ${imperial ? "hidden" : "block"}`} />
            </div>
            <div className={`rounded-md p-2 px-4 flex items-center justify-between ${imperial ? "bg-Neutral_3" : " "}`}>
              <p>Inches (in)</p>
              <img src={Check} alt="" className={` ${imperial ? "block" : "hidden"}`} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
