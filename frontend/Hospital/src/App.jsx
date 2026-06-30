import React from 'react'
import Header from './component/Header'
import { Route, Routes } from 'react-router'
import Home from './pages/Home'
import Dashboard from './pages/Dashboard'
import SignUp from './pages/SignUp'
import Login from './pages/Login'
import Appointments from './pages/Appointments'
import { useState } from 'react'
import { useEffect } from 'react'
import axios from 'axios'
import { createContext } from 'react'

export const authContext = createContext()

const App = () => {
  const [loading, setLoading] = useState(false)
  const [token, setToken] = useState(localStorage.getItem("token"))
  const [isAdmin, setIsAdmin] = useState(null)
  const [userData, setUserData] = useState(null)

  useEffect(() =>{
    if(token == null){
      localStorage.removeItem("token")
      loadInfo()
      setLoading(true)
    }else{
      localStorage.setItem("token", token)
      loadInfo()
    }
  }, [token])

    const loadInfo = async () => {
      if(token){
        try{
          const response = await axios({
            method: "get",
            url: import.meta.env.VITE_BACKEND_URL + "/auth/check",
            headers: {
              token: token
            }
          })

          if(response.data){
            setUserData(response.data)
          }
        }catch(err){
          err.status == 400 && localStorage.removeItem("token")
        }

        try{
          await axios({
            method: "get",
            url: import.meta.env.VITE_BACKEND_URL + "/auth/admin",
            headers: {
              token: token
            }
          })
          setIsAdmin(true)
        }catch(err){
          setIsAdmin(false)
        }

        setLoading(true)
      }
    }

  if(!loading){
    return <div className='h-screen flex items-center justify-center'>
      Loading...
    </div>
  }

  return (
    <authContext.Provider value={{token, isAdmin, userData, setToken, loadInfo}}>
        <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/login" element={<Login/>}/>
          <Route path="/signup" element={<SignUp/>}/>
          <Route path="/appointments" element={<Appointments/>}/>
          <Route path="/dashboard" element={<Dashboard/>}/>
          <Route path="/dashboard/:userid" element={<Dashboard/>} />
      </Routes>
    </authContext.Provider>
  )
}

export default App