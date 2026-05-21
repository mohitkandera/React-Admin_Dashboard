
import React,{useState} from 'react';
import { RiDashboardFill } from "react-icons/ri";
import { IoMdCart } from "react-icons/io";
import { LiaFileInvoiceSolid } from "react-icons/lia";
import { IoMdNotifications } from "react-icons/io";
import { IoMdSettings } from "react-icons/io";
import { FaMessage } from "react-icons/fa6";
import { BiSolidFileBlank } from "react-icons/bi";
import { FaUser } from "react-icons/fa";
import { FaLock } from "react-icons/fa";
import { FaCartArrowDown } from "react-icons/fa6";


import Collapse from '@mui/material/Collapse';
import ExpandLess from '@mui/icons-material/ExpandLess';
import ExpandMore from '@mui/icons-material/ExpandMore';
import { MyContext } from '../../App';
import { Link } from 'react-router-dom'
import { TbAlertSquareRoundedFilled } from "react-icons/tb";
import { GrGallery } from "react-icons/gr";
import { LiaHeadingSolid } from "react-icons/lia";
import { FaMouse } from "react-icons/fa";
import { IoMdColorPalette } from "react-icons/io";
import { FaChartPie } from "react-icons/fa6";
import { FaTableCells } from "react-icons/fa6";
import { MdError } from "react-icons/md";
import { FaBookOpen } from "react-icons/fa";
import { CgArrowsExchangeAltV } from "react-icons/cg";





function Sidebar() {

  // const [open, setOpen] = React.useState(false);
 const [openfirst, setOpenfirst] = useState(false);
   const [openUser, setOpenUser] = useState(false);
   const [openAuthentication, setOpenAuthentication] = useState(false);
   const [openInvoice, setOpenInvoice] = useState(false);
  const [open, setOpen] = useState(false);

  const handleClick = () => {
    setOpen(!open);
  };


  //const context = useContext(MyContext);

  // const handleClick = () => {
  //   setOpen(!open);
  // };

 

  const handleChange = () => {
    setOpenfirst(!openfirst);
  };
  

  const handleUser = () => {
    setOpenUser(!openUser);
  };
  const handleAuthentication = () => {
    setOpenAuthentication(!openAuthentication);
  };


  const handleInvoice = () => {
    setOpenInvoice(!openInvoice);
  };


  return (
    <>

      <div className='Sidebar' >
        {/* <div > */}
        <ul>
          <p className='heading-mainpage'>MAIN PAGES</p>
          {/* <li>
            <button>
              <span className='icon'> <RiDashboardFill /> </span>
              Dashboard
              <span className='arrow'><MdArrowForwardIos /></span>
            </button>
          </li>  */}
          <li>
      <button onClick={handleChange}>
        <span className="icon">
          <RiDashboardFill />
        </span>

        Dashboard

        <span className="arrow">
          {openfirst ? <ExpandLess /> : <ExpandMore />}
        </span>
      </button>

      <ul className={`subMenu ${openfirst ? "show" : ""}`}>
        <li>Ecommerce</li>
        <li>Analytics</li>
        <li>Crm</li>
      </ul>
    </li>
         <li>
      <button onClick={handleAuthentication}>
        <span className="icon">
          <FaLock />
        </span>

        Authentication

        <span className="arrow">
          {openAuthentication ? <ExpandLess /> : <ExpandMore />}
        </span>
      </button>

      <ul className={`subMenu ${openAuthentication ? "show" : ""}`}>
        <Link to={'/login'}><li >Login</li></Link>
        <Link to={'/Register'}> <li>Registration</li></Link>
        <li>Forget Password</li>
      </ul>
    </li>
          <li>
      <button onClick={handleClick}>
        <span className="icon">
          <FaCartArrowDown />
        </span>

        Products

        <span className="arrow">
          {open ? <ExpandLess /> : <ExpandMore />}
        </span>
      </button>

      <ul className={`subMenu ${open ? "show" : ""}`}>
        <Link to={'/ProductList'}><li>Product List</li></Link>
        <li>Product View</li>
       <Link to={'/Product'}> <li>Product Upload</li></Link>
      </ul>
    </li>

          <li>
      <button onClick={handleUser}>
        <span className="icon">
          <FaUser />
        </span>

        Users

        <span className="arrow">
          {openUser ? <ExpandLess /> : <ExpandMore />}
        </span>
      </button>

      <ul className={`subMenu ${openUser ? "show" : ""}`}>
        <li>User List</li>
        <li>User Profile</li>
        <li>My Account</li>
      </ul>
    </li>
         <li>
      <button onClick={handleInvoice}>
        <span className="icon">
          <LiaFileInvoiceSolid />
        </span>

        Invoices

        <span className="arrow">
          {openInvoice ? <ExpandLess /> : <ExpandMore />}
        </span>
      </button>

      <ul className={`subMenu ${openInvoice ? "show" : ""}`}>
        <li>Invoice List</li>
        <li>Invoice Details</li>
      </ul>
    </li>
          <li>
            <button>
              <span className='icon'> <IoMdCart /> </span>
              Order

            </button>
          </li>
          <li>
            <button>
              <span className='icon'> <FaMessage /> </span>
              Message

            </button>
          </li>
          <li>
            <button>
              <span className='icon'> <IoMdNotifications /> </span>
              Notification
            </button>
          </li>

          <li>
            <button>
              <span className='icon'> <IoMdSettings /> </span>
              Settings
            </button>
          </li>

          <li>
            <button>
              <span className='icon'> <BiSolidFileBlank /> </span>
              Blank Page
            </button>
          </li>
          <p className='heading-mainpage'>UI PAGES</p>
          <li>
            <button>
              <span className='icon'> <TbAlertSquareRoundedFilled /> </span>
              Alerts
            </button>
          </li>
          <li>
            <button>
              <span className='icon'> <GrGallery /> </span>
              Avatars
            </button>
          </li>
          <li>
            <button>
              <span className='icon'> <LiaHeadingSolid /> </span>
              Headings
            </button>
          </li>
          <li>
            <button>
              <span className='icon'> <FaMouse /> </span>
            Colors
            </button>
          </li>
          <li>
            <button>
              <span className='icon'> <IoMdColorPalette /> </span>
            Charts
            </button>
          </li>
          <li>
            <button>
              <span className='icon'> <FaChartPie /> </span>
            Fields
            </button>
          </li>
          <li>
            <button>
              <span className='icon'> <FaTableCells /> </span>
            Tables
            </button>
          </li>
          <li>
            <button>
              <span className='icon'> <BiSolidFileBlank /> </span>
            Tables
            </button>
          </li>
            <p className='heading-mainpage'>UI PAGES</p>
          <li>
            <button>
              <span className='icon'> <BiSolidFileBlank /> </span>
            Overview
            </button>
          </li>
          <li>
            <button>
              <span className='icon'> <MdError /> </span>
            Site Error
            </button>
          </li>
          <li>
            <button>
              <span className='icon'> <FaBookOpen /> </span>
            Documentation
            </button>
          </li>
          <li>
            <button>
              <span className='icon'> <CgArrowsExchangeAltV /> </span>
            Change Log
            </button>
          </li>
         


        </ul>
         <div className='logout-button'>
          <div className=''>
              <FaLock/>
                <button className='logout-button-cover'>LOGOUT</button>
                </div>
          </div>
      </div>

    </>
  )
}

export default Sidebar