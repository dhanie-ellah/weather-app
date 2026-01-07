import React from 'react'

const DailySkeleton = () => {
  return (
    <div className="grid grid-cols-7 gap-3 sm:grid-cols-3">
      <div className="rounded-md bg-Neutral_4 h-[100px]"></div>
      <div className="rounded-md bg-Neutral_4 h-[100px]"></div>
      <div className="rounded-md bg-Neutral_4 h-[100px]"></div>
      <div className="rounded-md bg-Neutral_4 h-[100px]"></div>
      <div className="rounded-md bg-Neutral_4 h-[100px]"></div>
      <div className="rounded-md bg-Neutral_4 h-[100px]"></div>
      <div className="rounded-md bg-Neutral_4 h-[100px]"></div>
    </div>
  )
}

export default DailySkeleton