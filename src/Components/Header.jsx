import React, {  useContext, useState } from 'react'
import { Link } from 'react-router-dom'
import { MdMenuOpen } from "react-icons/md";
import { IoMdMenu } from "react-icons/io";
import Search from './Search/Search';
import { IoSunnySharp } from "react-icons/io5";
import { AiOutlineGlobal } from "react-icons/ai";
import { FaCartArrowDown } from "react-icons/fa6";
import { MdMessage } from "react-icons/md";


import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import ListItemIcon from '@mui/material/ListItemIcon';
import Divider from '@mui/material/Divider';
import Logout from '@mui/icons-material/Logout';

import { FaUserLarge } from "react-icons/fa6";
import { BsShieldFillExclamation } from "react-icons/bs";
import { MyContext } from '../App';


function Header() {

    const [anchorEl, setAnchorEl] = useState(null);
    const [isNotificationDrop, setIsNotificationDrop] = useState(false);
    const openMyAcc = Boolean(anchorEl);
    const openNotification = Boolean(isNotificationDrop);
    const context = useContext(MyContext);

   

    const handleOpenMyAccDrop = (event) => {
        setAnchorEl(event.currentTarget);
    };
    const handleCloseMyAccDrop = () => {
        setAnchorEl(null);
    };
   
    const handleClickNotification = () => {
      
        setIsNotificationDrop(true);
    }
    const handleCloseNotificationDrop = () => {
        setIsNotificationDrop(false);
    }

    return (
        <header className=' d-flex align-items center bg-red-500'>
            <div className='container-fluid '>
                <div className='row w-25  align-items-center  '>
                    {/*logo Wraoer */}
                    <div className='col-xs-3  row1 part1 d-flex align-items-center '>
                        <Link to={'/'} className='d-flex align-items-center logo' >
                            <img src="logo.webp" />
                            <span className='ml-2'>HOTASH</span>
                        </Link>
                    </div>
                    <div className='col-xs-3 row2 d-flex align-items-center part2 '>
                        <button className='rounded-circle' onClick={()=> context.setIsToggleSidebar(!context.isToggleSidebar)}>
                           {
                            context.isToggleSidebar===false ? <MdMenuOpen/> : <IoMdMenu/>
                            }</button>
                        <Search/>
                    </div>
                    <div className='row-third-header col-xs-7 d-flex   part3 '>
                        <button className='rounded-circle' ><IoSunnySharp /></button>
                        <button className='rounded-circle'><AiOutlineGlobal /></button>
                        <button className='rounded-circle'><FaCartArrowDown /></button>
                        <button className='rounded-circle' onClick={handleClickNotification}><MdMessage /></button>
                         <Menu
                                anchorEl={isNotificationDrop}
                                id="Notification-menu"
                                open={openNotification}
                                onClose={handleCloseNotificationDrop}
                                onClick={handleCloseNotificationDrop }
                                slotProps={{
                                    paper: {
                                        elevation: 0,
                                        sx: {
                                            overflow: 'visible',
                                            filter: 'drop-shadow(0px 2px 8px rgba(0,0,0,0.32))',
                                            mt: 1.5,
                                            '& .MuiAvatar-root': {
                                                width: 32,
                                                height: 32,
                                                ml: -0.5,
                                                mr: 1,
                                            },
                                            '&::before': {
                                                content: '""',
                                                display: 'block',
                                                position: 'absolute',
                                                top: 0,
                                                right: 14,
                                                width: 10,
                                                height: 10,
                                                bgcolor: 'background.paper',
                                                transform: 'translateY(-50%) rotate(45deg)',
                                                zIndex: 0,
                                            },
                                        },
                                    },
                                }}
                                transformOrigin={{ horizontal: 'right', vertical: 'middle' }}
                                anchorOrigin={{ horizontal: '400px', vertical: '400px' }}
                            >
                                <MenuItem onClick={handleCloseNotificationDrop}>
                                   <ListItemIcon>
                                      <FaUserLarge /> 
                                    </ListItemIcon>
                                     My Notification
                                </MenuItem>
                                <MenuItem onClick={handleCloseNotificationDrop}>
                                <ListItemIcon>
                                    <BsShieldFillExclamation />
                                </ListItemIcon>
                                      Notification
                                </MenuItem>
                                <Divider />
                                
                               
                                <MenuItem onClick={handleCloseNotificationDrop}>
                                    <ListItemIcon>
                                        <Logout fontSize="small" />
                                    </ListItemIcon>
                                    Logout
                                </MenuItem>
                            </Menu>
                           {
                              context.isLogin !== true ? 
                             <Link to={'/login'}><button className='sign-in-button'>SignIn</button></Link>
                              :
                             <div className='myAccWrapper '>
                                                  
                            <button className='myAcc d-flex align-items-center'onClick={handleOpenMyAccDrop}>
                                <Menu
                                anchorEl={anchorEl}
                                id="account-menu"
                                open={openMyAcc}
                                onClose={handleCloseMyAccDrop}
                                onClick={handleCloseMyAccDrop}
                                slotProps={{
                                    paper: {
                                        elevation: 0,
                                        sx: {
                                            overflow: 'visible',
                                            filter: 'drop-shadow(0px 2px 8px rgba(0,0,0,0.32))',
                                            mt: 1.5,
                                            '& .MuiAvatar-root': {
                                                width: 32,
                                                height: 32,
                                                ml: -0.5,
                                                mr: 1,
                                            },
                                            '&::before': {
                                                content: '""',
                                                display: 'block',
                                                position: 'absolute',
                                                top: 0,
                                                right: 14,
                                                width: 10,
                                                height: 10,
                                                bgcolor: 'background.paper',
                                                transform: 'translateY(-50%) rotate(45deg)',
                                                zIndex: 0,
                                            },
                                        },
                                    },
                                }}
                                transformOrigin={{ horizontal: 'right', vertical: 'top' }}
                                anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
                            >
                                <MenuItem onClick={handleCloseMyAccDrop}>
                                   <ListItemIcon>
                                      <FaUserLarge /> 
                                    </ListItemIcon>
                                     My account
                                </MenuItem>
                                <MenuItem onClick={handleCloseMyAccDrop}>
                                <ListItemIcon>
                                    <BsShieldFillExclamation />
                                </ListItemIcon>
                                      Reset Password
                                </MenuItem>
                                <Divider />
                                
                               
                                <MenuItem onClick={handleCloseMyAccDrop}>
                                    <ListItemIcon>
                                        <Logout fontSize="small" />
                                    </ListItemIcon>
                                    Logout
                                </MenuItem>
                            </Menu>
                            
                                <div className='UserImg'>
                                    <span className='rounded-circle' >
                                        <img src="/logo.webp" alt="" />
                                    </span>
                                </div>
                                <div className='UserInfo '>
                                    <h4>Mohit Kandera</h4>
                                    <p className='mb-0'>@MKKandera</p>
                                </div>
                            </button> 
                        </div>
                           }                      
                    </div>


                </div>

            </div>

        </header>
    )
}

export default Header