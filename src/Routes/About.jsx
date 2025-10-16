import React from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Heroimg from '../components/Heroimg'
import AboutData from '../components/AboutData'

const About = () => {
  return (
    <div>
       <Navbar/>
       <Heroimg heading="About." paragraph="Im a friendly Front-End Developer." />
       <AboutData/>
    <Footer/>
    </div>
  )
}

export default About
