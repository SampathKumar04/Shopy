import React from 'react'
import Homepage from './pages/Homepage'
import { Routes,Route } from 'react-router-dom'
import Signup from './pages/Signup'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import ProductDetails from './pages/ProductDetails'
import Success from './pages/Success'
import Orders from './pages/Orders'
import PrivateRoute from './components/PrivateRoute'
import AdminRoute from './components/AdminRoute'
import Admin from './pages/Admin'
import Profile from './pages/Profile'

const App = () => {
  return (
    <>
    <Routes>
      {/*public route*/}
      <Route path='/'element={<Homepage/>}/>
      
      <Route path='/signup' element={<Signup/>}/>
      <Route path='/login' element={<Login/>}/>

      {/*private route*/}
      <Route element={<PrivateRoute/>}>
      <Route path='/dashboard' element={<Dashboard/>}/>
      <Route path='/orders' element={<Orders/>}/>
      <Route path='/profile' element={<Profile/>}/>
      <Route path='/productdetails/:id' element={<ProductDetails/>}/>
      <Route path='/success' element={<Success/>}/>
      <Route element={<AdminRoute/>}>
        <Route path='/admin' element={<Admin/>}/>
      </Route>
      </Route>
    </Routes>
    </>
  )
}

export default App
