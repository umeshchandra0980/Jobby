import { useState } from 'react'
import Home from './componets/Home/Home'
import Login from './componets/Login'
import "./App.css"
import Jobs from './componets/jobs/Jobs'
import { BrowserRouter, Route, Routes } from 'react-router-dom'

import ProtectedRoute from './componets/ProtectedRoute'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
<BrowserRouter>
    <Routes>
    <Route  path="/" element={
      <ProtectedRoute >
        <Home />
      </ProtectedRoute>}></Route>

      <Route  path="/login" element={ <Login/>   }></Route>
      <Route path="/jobs" element={
        <ProtectedRoute>   
           <Jobs/> 
        </ProtectedRoute>
      }></Route>
      </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
