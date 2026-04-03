import { IoLaptopSharp } from "react-icons/io5";

import About from "./assets/About";
import MapCard from "./assets/MapCard";
import Navbar from "./assets/Navbar";
import{BrowserRouter,Routes,Route} from "react-router-dom"
import Hero from "./assets/Hero";
import Contact from "./assets/Contact";
import UseStateEx from "./assets/UseStateEx";

function App() {



  // const cardData = [
  //   {
  //     icon: <IoLaptopSharp />,
  //     title: "Tuition Classes",
  //     description:
  //       "Comprehensive tuition for Science and Management streams (XI & XII) with expert instructors.",
  //   },
  //   {
  //     icon: "",
  //     title: "Entrance Preparation",
  //     description:
  //       "Dedicated preparation classes for CMAT, KUMAT, St. Xavier's, and other competitive exams.",
  //   },
  //   {
  //     icon: "",
  //     title: "Language Classes",
  //     description:
  //       "Intensive Korean (EPS) and Japanese language courses designed for success.",
  //   },
  //   {
  //     icon: "",
  //     title: "Computer Training",
  //     description:
  //       "Practical computer courses including Basic, Diploma, and Graphic Design.",
  //   },
  // ];

  
  return (
    <main>

      <BrowserRouter>
            <Navbar/>
      <Routes>
        <Route path ="/" element={<Hero/>} />
        <Route path="/about" element={<About/>}/>
        <Route path="/contact" element={<Contact/>}/>
        <Route path="/hook" element={<UseStateEx/>}/>
          
            </Routes>
              </BrowserRouter>

      {/* <div className="flex-1 flex flex-col items-center justify-center text-center pt-20 ">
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
      
       */}
       {/* <About name="sapana" age={19}/>
            <About name="radha" age={23}/>
                  <About name="Shrishti "age={18}/>
                  <About name="Sapana Aryal"  age={19} description="Oracle Education Zone helped me crack my entrance exam"/>
 */}

{/* <div className="flex gap-6 px-4">
  <MapCard/> */}
        {/* {cardData.map((card ,index) => (
          <About
         key={index}
            icon={card.icon}
            title={card.title}
            description={card.description}
          />
        ))} */}
      {/* </div>
      </div> */}
    </main>

  );
}
export default App;
