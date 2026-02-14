// import './App.css'

import About from "./Components/About/About"
import Campus from "./Components/Campus/Campus"
import Contact from "./Components/Contact/Contact"
import Footer from "./Components/Footer/Footer"
import Hero from "./Components/Hero/Hero"
import Navbar from "./Components/Navbar/Navbar"
import Programs from "./Components/Programs/Programs"
import Testimonials from "./Components/Testimonials/Testimonials"
import Title from "./Components/Title/Title"

function App() {

  return (
    <>
   <Navbar/>
   <Hero/>
   <div className="container">
    <Title subtitle='Our Programs' title='What We Offer'/>
   <Programs/>
   <About/>
    <Title subtitle='Gallery' title='Campus Photos'/>
<Campus/>
    <Title subtitle='TESTIMONIALS' title='What Student Says'/>
    <Testimonials/>
    <Title subtitle='Contact Us' title='Get In Touch'/>
    <Contact/>
    <Footer/>
   </div>
    </>
  )
}

export default App
