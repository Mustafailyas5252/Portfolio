import React from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Heroimg from '../components/Heroimg'
import Work from '../components/Work'


const Projects = () => {
  return (
    <div>
    <Navbar/>
    <Heroimg heading="PROJECTS." paragraph="Some of my most recent works" />
    <Work/>
    <Footer/>
    </div>
  )
}

export default Projects
