import React from 'react'
import { IoSearch } from "react-icons/io5";

function Search() {
  return (
    <div className='SearchBox position-relative ml-4 d-flex align-items-center pl-2 align-items-center'>
      <IoSearch className='mr-2'/>
      <input type="text" placeholder='search here...'/>
    </div>
  )
}

export default Search