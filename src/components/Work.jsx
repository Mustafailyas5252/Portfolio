import React from 'react'
import "./Projectscard.css"
import pro1 from "../assets/project1.png"
import { NavLink } from 'react-router'
import Workcarddata from "./Workcarddata"
import Projectscard from './Projectscard'
const Work = () => {
  return (
    <div className='work-container'>
      <h1 className='project-heading'>Projects</h1>
      <div className="project-container">
     {Workcarddata.map((value,ind)=>{
        return(
            <Projectscard key={ind}
            imgsrc={value.imgsrc} title={value.title} text={value.text}
            view={value.view} source={value.source}
            />
        )
     })}
      </div>
    </div>
  )
}

export default Work
