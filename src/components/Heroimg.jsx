import React from 'react'
import "./Heroimg.css"
const Heroimg = ({heading,paragraph}) => {
  return (
    <div className='hero-img'>
        <div className="heading">
            <h1>{heading}</h1>
            <p>{paragraph}</p></div>
    </div>
  )
}

export default Heroimg
