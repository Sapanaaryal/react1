import React from 'react'
import { FiMoon } from "react-icons/fi";
const Navbar = () => {

    const navData=[
        {
            name:"Home",
            path:'/'
        },
        {
           name:"About",
            path:'/about'
        },
        {
            name:"Course",
            path:'/course'
        },
        {
            name:"Mock Tests",
            path:'/mocktest'
        },
        {
            name:"Contact",
            path:'/contact'
        },
        {
          name:"Hook",
          path:'/hook'
        }
    ]
  return (
    // <nav className="bg-white  shadow fixed w-full">
    //   <div className="max-w-7xl mx-auto px-6 flex justify-between items-center h-16">
    
    //     <div className
    //     ="flex items-center ">
    //         <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:AN
    //         d9GcTl-yLLpqJA-tPNMmfmnLV1RpH_X_EbR-lC7w&s" alt="logo" className="h-20 w-20"/>
            
            
    //       </div>
        
    //     <div className="md:flex  space-x-8 font-medium text-gray-600 ">
    
    //         {navData.map((val ,index) => {
    //         return(
    //             <div key={index}>
    //               <a href={val.path}>
    //                 <p>{val.name}</p></a>
                    
    //                 </div>
    //         )
    //       })} 
            
    
    // </div>
    //  <div className="flex items-center space-x-3">
    // <FiMoon />
    //         <a href="#" className="text-gray-700 font-medium ">
    //           Login
    //         </a>
    //         <a href="#" className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600">
    //           Sign up
    //         </a>
    
    //       </div>
        
         
    //       </div>
    //       </nav>

    <div className='flex justify-center gap-3'>
      {navData.map((val,i)=>{
        return(
          <div key={i}>
            <a href={val.path}><p>{val.name}</p></a>
          </div>
        )
      })}
    </div>
  )
}

export default Navbar