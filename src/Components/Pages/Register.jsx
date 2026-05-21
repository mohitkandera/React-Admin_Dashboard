import React, { useContext, useEffect } from "react";
import { MyContext } from "../../App";
import { FaFacebookF } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { SiMailboxdotorg } from "react-icons/si";
import { FiMessageSquare } from "react-icons/fi";
import { IoLockOpenOutline } from "react-icons/io5";
import { IoOptionsOutline } from "react-icons/io5";
import { MdCheckBoxOutlineBlank } from "react-icons/md";
import { IoMdHome } from "react-icons/io";
import { Link } from "react-router-dom";

function Register() {
     const context = useContext(MyContext)

useEffect(() => {
  context.setIsHideSidebarAndHeader(true);
}, [] )
  return (
    <div className="register-container">
        <div className="register-box-1">
            <h1>Best ux/ui fashion ecommerce dashboard & admin panel</h1>
            <p>Elit Iusto dolore libero recusandae dolor dolores explicabo ullam cum facilis aperiam alias odio quam excepturi molestiae omnis inventore. Repudiandae officia placeat amet consectetur dicta dolorem quo</p>
            <Link to={'/'}> <button><IoMdHome/> GO TO HOME</button></Link>
        </div>
        <div className="register-box-2">
            <div className="login-section-heading">
       <img src="/logo.webp" alt="" />
       <h1>Register a new account</h1>
       </div>
            <div className="container-login-items-register">
                 
                  <input  type="text" placeholder=" enter your name" />
              
                <input type="text" placeholder="enter your email" />
                <input type="text" placeholder="enter your password" />
                <input type="text" placeholder="confirm your password" />
                
              <span> <MdCheckBoxOutlineBlank/>I agree to the all Terms & Condiotions</span>
                 <button>SIGN UP</button>
                
                   <span>or</span>
                 <div className="login-others-container container-login-items">
                    <a href="">  <FaTwitter/> Continue With Twitter</a>
                  <button href=""> <FaFacebookF/>Continue with Facebook</button>
                  </div>
               </div>
        </div>
    </div>
  )
}

export default Register