// import './App.css'

import { useState } from "react"
import About from "./Components/About/About"
import Campus from "./Components/Campus/Campus"
import Contact from "./Components/Contact/Contact"
import Footer from "./Components/Footer/Footer"
import Hero from "./Components/Hero/Hero"
import Navbar from "./Components/Navbar/Navbar"
import Programs from "./Components/Programs/Programs"
import Testimonials from "./Components/Testimonials/Testimonials"
import Title from "./Components/Title/Title"
import VideoPlayer from "./Components/VideoPlayer/VideoPlayer"

function App() {
const[playstate,setPlaystate]=useState(false)
  return (
    <>
   <Navbar/>
   <Hero/>
   <div className="container">
    <Title subtitle='Our Programs' title='What We Offer'/>
   <Programs/>
   <About setPlaystate={setPlaystate}/>
    <Title subtitle='Gallery' title='Campus Photos'/>
<Campus/>
    <Title subtitle='TESTIMONIALS' title='What Student Says'/>
    <Testimonials/>
    <Title subtitle='Contact Us' title='Get In Touch'/>
    <Contact/>
    <Footer/>
   </div>
   <VideoPlayer playstate={playstate} setPlaystate={setPlaystate}/>
    </>
  )
}

export default App
