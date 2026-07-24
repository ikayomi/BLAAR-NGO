import { Routes, Route } from "react-router-dom"
import Navbar from "./components/Home/Navbar/Navbar"
import HomePage from "./pages/homePage/HomePage"
import AboutPage from "./pages/aboutPage/AboutPage"
import ImpactPage from "./pages/impactPage/ImpactPage"
import ProgramPage from "./pages/programPage/programPage"
import VolunteerPage from "./pages/volunteerPage/VolunteerPage"
import Donation from "./components/Donation/Donation"

function App() {
  // console.log("Blaar")
  return (
   <>

   <Navbar/>
   {/* <Donation /> */}
 
   <Routes>
    <Route path="/" element={<HomePage/>} />
    <Route path="/about" element={<AboutPage/>} />
    <Route path="/impact" element={<ImpactPage/>} />
    <Route path="/program" element={<ProgramPage/>} />
    <Route path="/volunteer" element={<VolunteerPage/>} />
    <Route path="/donate" element={<Donation />} />
   </Routes> 
   </>
  )
}

export default App
