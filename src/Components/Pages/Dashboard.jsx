import React from 'react'
import { FaCircleUser } from "react-icons/fa6";
import { CiMenuKebab } from "react-icons/ci";
import { IoMdCart } from "react-icons/io";
import { FaBagShopping } from "react-icons/fa6";
import { IoMdStarHalf } from "react-icons/io";


import { IoIosTimer } from "react-icons/io";
import { FaArrowTrendUp } from "react-icons/fa6";
import { Link } from 'react-router-dom';


import { useState } from 'react';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import ListItemIcon from '@mui/material/ListItemIcon';
import Divider from '@mui/material/Divider';



import { FaEye } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import { MdEdit } from "react-icons/md";

 import { MdPlayArrow } from "react-icons/md";

 import { HiDotsHorizontal } from "react-icons/hi";

import { HiDotsCircleHorizontal } from "react-icons/hi";  
import { IoBag } from "react-icons/io5";
import { IoIosAddCircle } from "react-icons/io";
import { BsFillArrowUpRightCircleFill } from "react-icons/bs";
import { MdCancel } from "react-icons/md";
import { ImNotification } from "react-icons/im";
import { MdMessage } from "react-icons/md";


function Dashboard() {
  const [handleOfBoxes, setOfHandleBoxes] = useState(false);
  const [selectedValue, setSelectedValue] = useState(false);

  const [selectYear , setSelectYear] = useState(false)

  const handleChange = (event) => {
    setSelectedValue(event.target.value)
  };


  const handleChangeOfYear = (event) => {
      setSelectYear(event.target.value)
  }

  const openMyBox = Boolean(handleOfBoxes);

  const handleclickBoxes = () => {
    setOfHandleBoxes(true);
  };
  const handleCloseBoxes = () => {
    setOfHandleBoxes(false);
  };

  return (
    <div className='right-content'>
      <div className='dashboardBoxWrapper'>
        <div className='boxWrapper'>
          <div className='heading-dashboard'>
            <h3>Dashboard</h3>
          </div>
          <div className='para-dashboard'>
            <p>Home ~ Dashboard ~ Ecommerce</p>
          </div>
        </div>
      </div>
      <div className='boxes boxes-container '>

        <div className='boxes-material boxes-container box1'>
          <div className='boxes-user-upper'>
            <p>Total User</p>
            <h2>299</h2>

          </div>
          <div className='boxes-user-lower icon'>
            <div className='upper-icon'> <FaCircleUser /></div>
            <div className='lower-icon' onClick={handleclickBoxes}>  <CiMenuKebab /></div>
          </div>
        </div>
        <div className='boxes-material boxes-container box2'>
          <div className='boxes-user-upper'>
            <p>Total User</p>
            <h2>299</h2>
          </div>
          <div className='boxes-user-lower'>
            <div className='upper-icon'>  <IoMdCart /></div>
            <div className='lower-icon' onClick={handleclickBoxes}>   <CiMenuKebab /></div>
          </div>
        </div>
        <div className='boxes-material boxes-container box3'>
          <div className='boxes-user-upper'>
            <p>Total Products</p>
            <h2>338</h2>
          </div>
          <div className='boxes-user-lower'>
            <div className='upper-icon'>  <FaBagShopping /></div>
            <div className='lower-icon' onClick={handleclickBoxes}>   <CiMenuKebab /></div>
          </div>
        </div>
        <div className='boxes-material boxes-container box4'>
          <div className='boxes-user-upper'>
            <p>Total Reviews</p>
            <h2>557</h2>
          </div>
          <div className='boxes-user-lower'>
            <div className='upper-icon'>  <IoMdStarHalf /></div>
            <div className='lower-icon' onClick={handleclickBoxes}>  <CiMenuKebab /></div>
          </div>
        </div>
       <Menu
  id="notification-menu"
  anchorEl={handleOfBoxes}
  open={openMyBox}
  onClose={handleCloseBoxes}
  anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
  transformOrigin={{ vertical: "top", horizontal: "right" }}
>
  <MenuItem onClick={handleCloseBoxes}>
    <ListItemIcon>
      <IoIosTimer />
    </ListItemIcon>
    Last Day
  </MenuItem>

  <MenuItem onClick={handleCloseBoxes}>
    <ListItemIcon>
      <IoIosTimer />
    </ListItemIcon>
    Last Week
  </MenuItem>

  <MenuItem onClick={handleCloseBoxes}>
    <ListItemIcon>
      <IoIosTimer />
    </ListItemIcon>
    Last Month
  </MenuItem>

  <MenuItem onClick={handleCloseBoxes}>
    <ListItemIcon>
      <IoIosTimer />
    </ListItemIcon>
    Last Year
  </MenuItem>
</Menu>


      </div>

      <div className='third-box-dashboard'>
        <div className='third-box-upper-container'>
          <div className='heading-upper'>
            <h4>Total Sales</h4>
            <CiMenuKebab />
          </div>
          <div className='heading-currency'>
            <h3>$3,787,681.021 </h3>
            <p>40.63</p>
            <FaArrowTrendUp />
          </div>
          <p className='heading-currency last-currency'>$4.578.990 in last month</p>
        </div>
      </div>
      <img src="/Graphreact.png" alt="Graph" />

      <div className='fourth-container-dashboard'>
        <div className='heading-fourth-upper'>
          <h4 className='fourth-container-heading'>Best Selling Products</h4>
          <CiMenuKebab />
        </div>
        <div className='crud-container'>
          <div className='crud-boxes'>
            <label >SHOW BY</label>
            <select className='select-options' value={selectedValue} onChange={handleChange}>
              <option value=" ">12Row</option>
              <option value="12">12Row</option>
              <option value="24">24Row</option>
              <option value="36">36Row</option>
            </select>
          </div>
          <div className='crud-boxes'>
            <label htmlFor="">CATEGORY BY</label>
            <select className='select-options' value={selectedValue} onChange={handleChange}>
              <option value=" ">Man</option>
              <option value="Man">Man</option>
              <option value="Women">Women</option>
              <option value="child">Child</option>
            </select>
          </div>
          <div className='crud-boxes'>
            <label htmlFor="">BRAND BY</label>
            <select className='select-options' value={selectedValue} onChange={handleChange}>
              <option value=" ">Ecotasy</option>
              <option value="Ecotasy">Ecotasy</option>
              <option value="Freeland">Freeland</option>
              <option value="Rongdhonu">Rongdhonu</option>
            </select>
          </div>
          <div className='crud-boxes'>
            <label htmlFor="">SEARCH BY</label>
            <select className='select-options' value={selectedValue} onChange={handleChange}>
              <option value=" "></option>
              <option value="12">12</option>
              <option value="24">24</option>
              <option value="36">36</option>
            </select>
          </div>
        </div>
        <div className='table-responsive'>
          <table className='table table-bordered'>
            <thead>
              <tr>
                <th>UID</th>
                <th>PRODUCT</th>
                <th>CATEGORY</th>
                <th>BRAND</th>
                <th>PRICE</th>
                <th>ORDER</th>
                <th>SALES</th>
                <th>ACTION</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>#1</td>
                <td><img src="/skirt.webp" />
                  Tops And Skirts</td>
                <td>Womens</td>
                <td>richman</td>
                <td>$19.00</td>
                <td>299</td>
                <td>$38k</td>
                <td>
                <FaEye className='eye'/> 
                  <MdEdit className='edit'/>
                  <MdDelete className='delete'/>

                </td>

              </tr>
              <tr>
                <td>#2</td>
                <td> <img src="/belt.webp" alt="" />Leather belt steve</td>
                <td>Man</td>
                <td>lubana</td>
                <td>$14.00</td>
                <td>159</td>
                <td>$9k</td>
                <td>
                 <FaEye className='eye'/>  
                  <MdEdit className='edit'/>
                  <MdDelete className='delete'/>
                </td>

              </tr>
              <tr>
                <td>#3</td>
                <td> <img src="/coat.webp" alt="" />Blazor</td>
                <td>Man</td>
                <td>ecstasy</td>
                <td>$19.00</td>
                <td>380</td>
                <td>$38k</td>
                <td>
                <FaEye className='eye'/> 
                  <MdEdit className='edit'/>
                  <MdDelete className='delete'/>

                </td>

              </tr>
              <tr>
                <td>#4</td>
                <td> <img src="/Firok.webp" alt="" />Existing product </td>
                <td>Womens</td>
                <td>richman</td>
                <td>$36.00</td>
                <td>455</td>
                <td>$54</td>
                <td>
<FaEye className='eye'/>
                  <MdEdit className='edit'/>
                  <MdDelete className='delete'/>

                </td>

              </tr>
              <tr>
                <td>#5</td>
                <td> <img src="/shirt.webp" alt="" />Shirt for man</td>
                <td>Man</td>
                <td>richman</td>
                <td>$15.00</td>
                <td>199</td>
                <td>$43</td>
                <td>
                  <FaEye className='eye'/> 
                  <MdEdit className='edit'/>
                  <MdDelete className='delete'/>

                </td>
              </tr>
              <tr>
                <td>#6</td>
                <td> <img src="/paint.webp" alt="" />Shirt for man</td>
                <td>Man</td>
                <td>richman</td>
                <td>$18.00</td>
                <td>600</td>
                <td>$67</td>
                <td>
                <FaEye className='eye'/> 
                  <MdEdit className='edit'/>
                  <MdDelete className='delete'/>
                </td>
              </tr>
              <tr>
                <td>#7</td>
                <td> <img src="/jacket.webp" alt="" />Shirt for man</td>
                <td>Man</td>
                <td>richman</td>
                <td>$80.00</td>
                <td>308</td>
                <td>$89</td>
                <td>
<FaEye className='eye'/>
                  <MdEdit className='edit'/>
                  <MdDelete className='delete'/>
                </td>
              </tr>
              <tr>
                <td>#7</td>
                <td> <img src="/jacket.webp" alt="" />Shirt for man</td>
                <td>Man</td>
                <td>richman</td>
                <td>$80.00</td>
                <td>308</td>
                <td>$89</td>
                <td>
<FaEye className='eye'/>
                  <MdEdit className='edit'/>
                  <MdDelete className='delete'/>
                </td>
              </tr>
              <tr>
                <td>#7</td>
                <td> <img src="/jacket.webp" alt="" />Shirt for man</td>
                <td>Man</td>
                <td>richman</td>
                <td>$80.00</td>
                <td>308</td>
                <td>$89</td>
                <td>
                <FaEye className='eye'/> 
                  <MdEdit className='edit'/>
                  <MdDelete className='delete'/>
                </td>
              </tr>
              <tr>
                <td>#7</td>
                <td> <img src="/jacket.webp" alt="" />Shirt for man</td>
                <td>Man</td>
                <td>richman</td>
                <td>$80.00</td>
                <td>308</td>
                <td>$89</td>
                <td>
                 <FaEye className='eye'/>  
                  <MdEdit  className='edit'/>
                  <MdDelete  className='delete'/>
                </td>
              </tr>

            </tbody>
          </table>
        </div>
        <div className='table-lower-heading'>
          <div className='heading-section'><p>showing 10 of 60 results</p></div>
          <div className='logo-section'>
            <h4>1</h4>
            <h4>2</h4>
            <h4>3</h4>
            <h4>4</h4>
            <h4>...</h4>
            <h4>45</h4>
          <h4>  <MdPlayArrow/></h4>
          </div>

        </div>
      </div>

      <div className='rowCol'>
        <div className=' box1-Currency-Information' >
          <div className='box1-heading'>
            <h5>Revenue report</h5>
            <select className='select-options' value={selectYear} onChange={handleChangeOfYear}>
              <option value=" ">2021</option>
              <option value="2022">2022</option>
              <option value="2023">2023</option>
              <option value="2023">2023</option>
            </select>
          </div>
          <div className='box1-box2-heading'>

            <div className='box-card-group'>
              <div className='box-card-report'>
                  <IoBag/>
              </div>
              <span>Invested</span>
             <h3>3,387.67K</h3>
            </div>
            <div className='box-card-group'>
              <div className='box-card-report'>
                  <IoBag/>
              </div>
              <span>Earnings</span>
             <h3>2,856.35K</h3>
            </div>
            <div className='box-card-group'>
              <div className='box-card-report'>
                  <IoBag/>
              </div>
              <span>Expenses</span>
             <h3>1,994.12K</h3>
            </div>
            

          </div>
          <div className='img-graph-curreny'>
              <img src="/graph2currency.png" alt="" />
            </div>
          </div>
        <div className=' box2-Currency-Information'>
           <div className='box1-heading'>
             <h5>Orders Overview</h5>
              <HiDotsHorizontal/>
              
           </div>
            <div className='img-graph-curreny'>
              <img src="/chart-currency.png" alt="" />
            </div >
            <div className='currency-ul'>
            <ul>
              <li>
                <HiDotsCircleHorizontal className='purple-circle'/>
                <p>Pending</p>
                <h5>544</h5>
              </li>
              <li>
                <IoIosAddCircle className='blue-circle'/>
                <p>Shipped</p>
                <h5>398</h5>
              </li>
              <li>
                <BsFillArrowUpRightCircleFill className='green-circle'/>
                <p>Recieved</p>
                <h5>605</h5>
              </li>
              <li>
                <MdCancel className='red-circle'/>
                <p>Cancelled</p>
                <h5>249</h5>
              </li>
              <li>
                <ImNotification className='yellow-circle'/>
                <p>Refunded</p>
                <h5>176</h5>
              </li>
            </ul>
            </div>
        </div>
      </div>
          <div className='row-col-2'>
            <div className='row-colTwo-One'>
              <div className='box1-heading'>
                <h4>Popular Client</h4>
                <HiDotsHorizontal/>
              </div>
               <div className='table-responsive'>
          <table className='table table-bordered'>
            <thead>
              <tr>
                <th>CLIENTS</th>
                <th>ORDERS</th>
                <th>AMOUNT</th>
                <th>ACTION</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><img src="/image.png" />
                  miron mahmud</td>
                <td>299</td>
                <td>$38k</td>
                <td>
                  <FaEye className='eye'/>
                  <MdMessage className='edit'/>
                </td>
              </tr>
              <tr>
                <td> <img src="/userimage3.webp" alt="" />tahmina bonn</td>
                <td>159</td>
                <td>$9k</td>
                <td>
                  <FaEye className='eye'/>
                  <MdMessage className='edit'/>
                </td>
              </tr>
              <tr>
                <td> <img src="/user image4.webp" alt="" />labonno khan</td>
                <td>380</td>
                <td>$38k</td>
                <td>
                  <FaEye className='eye'/>
                  <MdMessage className='edit'/>
                </td>
              </tr>
              <tr>
                <td> <img src="/userimage6.webp" alt="" />sheikh adabal </td>
                <td>455</td>
                <td>$54</td>
                <td>
                  <FaEye className='eye'/>
                  <MdMessage className='edit'/>
                </td>
              </tr>
              <tr>
                <td> <img src="/userimage5.webp" alt="" />kurulus osman</td>
                <td>308</td>
                <td>$89</td>
                <td>
                  <FaEye className='eye'/>
                  <MdMessage className='edit'/>
                </td>
              </tr>
              <tr>
                <td> <img src="/userimage2.webp" alt="" />johara khatun</td>
                <td>308</td>
                <td>$89</td>
                <td>
                  <FaEye className='eye'/>
                  <MdMessage className='edit'/>
                </td>
              </tr>

            </tbody>
          </table>
        </div>
            </div>
            <div className='row-colTwo-Two'>
               <div className='box1-heading'>
                <h4>Popular Client</h4>
                <HiDotsHorizontal/>
              </div>
              <ul className='ul-row-colTwo-Two'>
                <li className='li-row-colTwo-Two'>
                  <h6>Your account is logged in</h6>
                  <div className='para-li-row-colTwo-Two'>
                    Vestibulum rutrum rutrum neque. Aenean auctor gravida sem quam pede lobortis ligula, sit amet eleifend.
                  </div>
                  <div className='img-row-colTwo-Two'>
                    <img src="/image.png" alt="" />
                    <h5> miron mahmud</h5>
                  </div>
                </li>
                <li className='li-row-colTwo-Two'>
                  <h6>Your account is logged in</h6>
                  <div className='para-li-row-colTwo-Two'>
                    Vestibulum rutrum rutrum neque. Aenean auctor gravida sem quam pede lobortis ligula, sit amet eleifend.
                  </div>
                  <div className='img-row-colTwo-Two'>
                    <img src="/bd.webp" alt="" />
                    <h5>bengali language</h5>
                  </div>
                </li>
                <li className='li-row-colTwo-Two'>
                  <h6>Your account is logged in</h6>
                  <div className='para-li-row-colTwo-Two'>
                    Vestibulum rutrum rutrum neque. Aenean auctor gravida sem quam pede lobortis ligula, sit amet eleifend.
                  </div>
                  <div className='img-row-colTwo-Two'>
                    <img src="/skirt.webp" alt="" />
                    <h5>Modern tiny red skirt</h5>
                  </div>
                </li>
                
              </ul>
            </div>
          </div>
          <div className='footer-dashboard'> 
            <h5>© All Rights Reserved by ♥ Mironcoder</h5>
          </div>
    </div>
  )
}

export default Dashboard


