import React from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Heroimg from '../components/Heroimg'
import Contactform from '../components/Contactform'

const Contact = () => {
  return (
    <div>
      <Navbar/>
      <Heroimg heading="CONTACTS." paragraph="lets have a chat and increase our synergy" />
      <Contactform/>
    <Footer/>
    </div>
  )
}

export default Contact
