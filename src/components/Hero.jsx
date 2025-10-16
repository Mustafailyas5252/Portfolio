import React from 'react'
import "./Hero.css"
import Introimg from "../assets/intro-bg.jpg"
import { Link } from 'react-router'
const Hero = () => {
  return (
    <div className='Hero'>
        <div className="mask"><img src={Introimg} className='Hero-img' alt="background img" />
        </div>
      <div className="content">
        <p>HI I'M A FREELANCER</p>
        <h1>REACT DEVELOPER.</h1>
        <div>
            <Link to="/Projects"className='btn' >Projects</Link>
            <Link to="/About"className='btn btn-light' >About</Link>
        </div>

      </div>

    </div>
  )
}

export default Hero
