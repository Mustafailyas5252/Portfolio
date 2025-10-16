import React from 'react'
import "./Contactform.css"
const Contactform = () => {
  return (
    <div className='form'>
      <form action="">
        <label htmlFor="name">Enter your Name</label>
        <input type="text" id='name' name='name'></input>
        <label htmlFor="mail">Enter your Email</label>
        <input type="email" id='mail' name='mail'></input>
        <label htmlFor="subject">Subject</label>
        <input type="text" id='message' name='message'></input>
        <textarea rows="6" placeholder='Type your message here'></textarea>
        <button className='btn'>Submit</button>
      </form>
    </div>
  )
}

export default Contactform
