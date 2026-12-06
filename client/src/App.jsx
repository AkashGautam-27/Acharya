import { useState, useEffect } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Home from './pages/Home'
import { useDispatch } from "react-redux"
import { setUserData } from "./redux/userSlice"
import getCurrentUser from './features/getCurrentUser'

function App() {
  const dispatch = useDispatch()

  useEffect(() => {
    const getUser = async () => {
      const data = await getCurrentUser()
      dispatch(setUserData(data))
    }
    getUser()
  }, [dispatch])

  return (
    <Home />
  )
}

export default App
