import { Route, Routes, useLocation } from 'react-router-dom'
import './App.css'

import MainPage from './pages/MainPage'
import Register from './pages/login&register/Register'
import Login from './pages/login&register/Login'
import ShoppingPage from './pages/shopping/ShoppingPage'
import NotFound from './pages/notFound/NotFound'

import PublicLayout from './layouts/PublicLayout'

import { useEffect, useState } from 'react'
import { AuthContext, RefreshContext, baseUrl, type User } from './utility'
import ScrollToTop from './ScrollToTop'
import Users from './pages/user/Users'



function App() {
  const [user, setUser] = useState<User | null>(null)
  const [refresh, setRefresh] = useState(false)
  const [loadingUser, setLoadingUser] = useState(true)
  const location = useLocation()

  function acceptUser(user: User | null) {
    setUser(user)
  }

  function refreshList() {
    setRefresh(prev => !prev)
  }

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.substring(1)
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
      }, 0)
    }
  }, [location])

useEffect(() => {
  async function loadUser() {
    try {
      const response = await fetch(`${baseUrl}/me`, {
        credentials: 'include'
      })

      if (response.ok) {
        const data = await response.json()
        setUser(data)
        return
      }

      if (response.status !== 401) {
        setUser(null)
        return
      }

      const refreshResponse = await fetch(`${baseUrl}/refresh`, {
        method: 'POST',
        credentials: 'include'
      })

      if (!refreshResponse.ok) {
        setUser(null)
        return
      }

      const userResponse = await fetch(`${baseUrl}/me`, {
        credentials: 'include'
      })

      if (userResponse.ok) {
        const data = await userResponse.json()
        
        setUser(data)
        console.log(user);
        
      } else {
        setUser(null)
      }

    } catch (error) {
      console.error(error)
      setUser(null)
    } finally {
      setLoadingUser(false)
    }
  }

  loadUser()
}, [])

  return (
    <>
      {
        loadingUser ? <div className="loading"><p>loading...</p></div> : (

        <RefreshContext.Provider value={{ refreshList, refresh }}>
          <AuthContext.Provider value={{ user, acceptUser }}>
            <ScrollToTop />
            <Routes>
              <Route element={<PublicLayout />}>
                <Route path="/" element={<MainPage />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/shopping" element={<ShoppingPage />} />
                <Route path='/users' element={<Users />} />
              </Route>
              <Route path="*" element={<NotFound />} />
            </Routes>
          </AuthContext.Provider>
        </RefreshContext.Provider>

      )}
    </>
  )
}

export default App