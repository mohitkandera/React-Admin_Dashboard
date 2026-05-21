import React from 'react'
 import { HiDotsHorizontal } from "react-icons/hi";

function Product() {
  return (
    <div className='right-content'>
    <div className='dashboardBoxWrapper'>
      <div className='boxWrapper'>
        <div className='heading-dashboard'>
            <h3>Product_Upload</h3>
          </div>  
       <div className='para-dashboard'>
            <p>Home ~ Product ~ ProductUpload</p>
          </div>
          </div>
       <div className='row-colo-product'>
        <div className='col1-product'>
          <h5>Basic Information </h5>
          <HiDotsHorizontal/>
          </div>
        <div className='col2-product'><h1>hlo</h1></div>
       </div>
        </div>
    </div>
   
  )
}

export default Product