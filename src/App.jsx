import React, {  useState } from 'react';
import './App.css'
import "bootstrap/dist/css/bootstrap.min.css";
import Header from './Components/Header'
import {BrowserRouter, Routes , Route} from 'react-router-dom'
import Sidebar from './Components/Sidebar/Sidebar';
import Dashboard from './Components/Pages/Dashboard';
import { createContext } from 'react';
import Login from './Components/Pages/Login';
import Register from './Components/Pages/Register';
import Product_Upload from './Components/Pages/Product_Upload';
import Product_List from './Components/Pages/Product_List';




const MyContext = createContext();

function App() {

  const [isToggleSidebar , setIsToggleSidebar] = useState(false)
  const [isLogin, setIsLogin] = useState(false);
  const [isHideSidebarAndHeader , setIsHideSidebarAndHeader] = useState(false);

  const values= {
    isToggleSidebar,
    setIsToggleSidebar,
   setIsLogin,
    isLogin,
    isHideSidebarAndHeader,
    setIsHideSidebarAndHeader,
  }
 

  return (
    <>
    <BrowserRouter>
    <MyContext.Provider value={values}>
   <div>
    {
       isHideSidebarAndHeader!== true && 
       <Header/>
    }
    <div className='main  d-flex '>
      {
        isHideSidebarAndHeader!== true   && 
          <div className={`SidebarWrapper ${isToggleSidebar===true ? 'toggle' : ''}`}>
              <Sidebar /> 
           </div>
      }
      <div className={`content ${isToggleSidebar===true ? 'toggle' : ''}`}>
        <Routes>
            <Route  path= "/" element={<Dashboard/>}/>
            <Route  path= "/Dashboard" element={<Dashboard/>}/>
            <Route path='/login' element={<Login/>}/>
            <Route path='/Register' element={<Register/>}/>
            <Route path='/Product' element={<Product_Upload/>}/>
            <Route path='/ProductList' element={<Product_List/>}/>
            

        </Routes>
        </div>
        </div>
     </div>
  </MyContext.Provider>
    </BrowserRouter>
    </>
  )
}

export default App
export {MyContext};

