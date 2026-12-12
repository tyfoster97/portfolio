import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { About, Home, Projects } from './components'

import Admin from './components/Admin'

const AppRoutes = () => {
  return (
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/about' element={<About />} />
      <Route path='/projects' element={<Projects />} />
      <Route path='/admin' element={<Admin />} />
      <Route path='*' element={<Navigate to='/' replace />} />
    </Routes>
  )
}

export default AppRoutes
