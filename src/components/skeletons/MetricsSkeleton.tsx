import React from "react";

const MetricsSkeleton = () => {
  return (
    <div className="grid grid-cols-4 gap-5 sm:grid-cols-2">
      <div className="rounded-lg bg-Neutral_4 h-[100px]"></div>
      <div className="rounded-lg bg-Neutral_4 h-[100px]"></div>
      <div className="rounded-lg bg-Neutral_4 h-[100px]"></div>
      <div className="rounded-lg bg-Neutral_4 h-[100px]"></div>
    </div>
  );
};

export default MetricsSkeleton;
