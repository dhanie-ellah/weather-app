import React from 'react'

const CurrentSkeleton = () => {
  return (
    <div className={`w-full h-[300px] rounded-2xl sm:h-[200px] bg-Neutral_4 animate-pulse flex items-center justify-center`}>
      <div>
        Loading...
      </div>
    </div>
  )
}

export default CurrentSkeleton