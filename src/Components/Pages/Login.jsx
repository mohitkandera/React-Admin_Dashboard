import React, { useContext, useEffect } from "react";
import { MyContext } from "../../App";
import { FaFacebookF } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { SiMailboxdotorg } from "react-icons/si";
import { FiMessageSquare } from "react-icons/fi";
import { IoLockOpenOutline } from "react-icons/io5";
import { IoOptionsOutline } from "react-icons/io5";
import { Link } from "react-router-dom";



export default function Login() {
  const context = useContext(MyContext)

useEffect(() => {
  context.setIsHideSidebarAndHeader(true);
}, [] )

   return <div className="login-container">
    <div  className="login-section">
      <div className="login-section-heading">
       <img src="/logo.webp" alt="" />
       <h1>Login to Hotash</h1>
       </div>
   <div className="container-login-items">
     <FiMessageSquare/> 
      <input  type="text" placeholder=" enter your email" />
  <IoLockOpenOutline/>
    <input type="text" placeholder="enter your password" />
    <IoOptionsOutline/>
    <select name="" id=""  placeholder="select option">
    <option value="">select option</option>
    <option value="">select user role</option>
    <option value="">Admin</option>
    <option value="">Member</option>
    <option value="">Client</option>
    <option value="">Manager</option>
    <option value="">vendor</option>
     </select>
     <button>SIGN IN</button>
     <a href="">FORGET PASSWORD</a>
       <span>or</span>
     <div className="login-others-container container-login-items">
        <a href="">  <FaTwitter/> Continue With Twitter</a>
      <button href=""> <FaFacebookF/>Continue with Facebook</button>
      </div>
   </div>
   <div className="login-section-footer">
    <span>Dont't have an account?</span> 
    <Link to={'/Register'}><a href="Register">Register</a></Link>
    </div>
   
   
    </div>
    </div>;

}
