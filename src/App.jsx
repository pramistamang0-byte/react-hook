import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router'
import MainLayout from './layout/MainLayout'
import Home from './pages/Home'
import AboutUs from './pages/AboutUs'
import Users from './pages/Users'
import UserCreate from './pages/UserCreate'


function App() {
  return (
    <Routes>
      <Route path='/' element={<MainLayout/>}>   
        <Route path='/home' element={<Home/>}/>    
        <Route path='/about' element={<AboutUs/>}/>   
        <Route path='/users' element={<Users/>}/>  
        <Route path='user/create' element={<UserCreate/>}/>
      </Route> 
    </Routes>
  )
}

export default App