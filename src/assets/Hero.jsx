import React from 'react'

const Hero = () => {
  return (
    <div>
<div className="flex-1 flex flex-col items-center justify-center text-center pt-20 ">
        <h1 className="text-3xl md:text-5xl font-bold leading-tight mb-4 ">
          Your path to success starts here <br/>Look at that
        </h1>

        <p className="text-black-300 text-xl mb-6">
          Courses, mock tests, and exam registration for Medical, Engineering,
          and Paramedical streams.
        </p>

        <div className="flex flex-col gap-4 w-full max-w-xs">
          <button className="bg-red-600 hover:bg-red-700 py-3 rounded-lg font-semibold">
            Browse Courses
          </button>
          <button className="border border-gray-500 py-3 rounded-lg text-gray-300 hover:bg-gray-800">
            Free Mock Tests
          </button>
        </div>
      </div>
      
    <div className="min-h-screen bg-gray-100 flex flex-col items-center py-10">
      <h1 className="text-3xl font-bold mb-2">What We Offer</h1>
      <p className="text-gray-600 mb-8 text-center max-w-xl">
        Comprehensive educational services designed to help you succeed at every stage of your academic journey.
      </p>
      
    
   </div>
        </div>

  )
}

export default Hero