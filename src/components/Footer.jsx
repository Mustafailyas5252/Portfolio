import React from 'react'
import "./Footer.css"
import { FaFacebook, FaHome, FaLinkedin, FaMailBulk, FaPhone, FaTwitter } from 'react-icons/fa'
const Footer = () => {
    return (
        <div className='footer'>
            <div className="footer-container">
                <div className="left">
                    <div className="address">
                        <FaHome size={20} style={{ color: "white", marginRight: "2rem" }} />
                       <p style={{lineHeight:"1.5"}}>123 Housing Society. <br/>Pakistan</p>
                         

                    </div>
                    <div className="phone">
                        <h4><FaPhone size={20} style={{ color: "white", marginRight: "2rem" }} />
                            111-222-333-444</h4>
                    </div>
                    <div className="mail">
                        <h4><FaMailBulk size={20} style={{ color: "white", marginRight: "2rem" }} />
                            <a href="abc@gmail.com">abc@gmail.com</a> </h4>
                    </div>
                </div>
                <div className="right">
                    <h4>About Myself</h4>

                    <p>Hi! this is Mustafa Ilyas.I am a creative front-end developer.I enjoy designing complex and mind-teasing webdesigns</p>
                    <div className="social">
                        <FaFacebook size={30} style={{ color: "white", marginRight: "2rem" }} />
                        <FaTwitter size={30} style={{ color: "white", marginRight: "2rem" }} />
                        <FaLinkedin size={30} style={{ color: "white", marginRight: "2rem" }} />
                    </div>
                </div>


            </div>
        </div>
    )
}

export default Footer
