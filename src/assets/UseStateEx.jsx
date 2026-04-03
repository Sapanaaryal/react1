import React, { useState } from 'react'
// Counter app uaing useState
const UseStateEx = () => {
    const[count,setCount]=useState(0)
  return (
    <div className='flex justify-center items-center mt-20 gap-4 '>
        <button className='border rounder-sm p-3'>
            <span>Min -</span>
        </button>
        <div className='text-2xl'> 
            {count}
        </div>
        <button>
            <span>Max +</span>
        </button>
    </div>
  )
}

export default UseStateEx