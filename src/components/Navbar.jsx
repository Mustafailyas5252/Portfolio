import { Link } from "react-router"
import "./Navbar.css"
import React from 'react'
import { FaBars, FaTimes } from "react-icons/fa"
import { useState } from "react"

const Navbar = () => {
    const [toggle, setToggle] = useState(false)
    const [color,setColor]=useState(false)
    const changeColor=()=>{
        if(window.scrollY>100){
            setColor(true)
        }
        else{
            setColor(false)
        }
       
    }
     window.addEventListener("scroll",changeColor)
    return (
        <div className={color?"Header header-bg":"Header"}>
            <Link to="/">
                <h1>Portfolio.</h1></Link>
            <ul className={toggle?"nav-links active":"nav-links"}>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/Projects">Projects</Link></li>
                <li><Link to="/About">About</Link></li>
                <li><Link to="/Contact">Contact</Link></li>
            </ul>
            <div className="toggler" onClick={() => { setToggle(!toggle) }}>
                {toggle ? <FaTimes size={25} style={{ color: "white" }} /> : <FaBars size={25} style={{ color: "white" }} />}
            </div>

        </div>
    )
}

export default Navbar
