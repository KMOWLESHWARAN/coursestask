import { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from "./Pages/Home"
import Courses from "./Pages/Courses"
import Navbar from "./Components/Navbar"
import './App.css'

function App() {

  return (
      <BrowserRouter>
        <Navbar/>
        <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/courses" element={<Courses/>} />
        </Routes>
      </BrowserRouter>
  );
}

export default App
