import './App.css'

import {
  createBrowserRouter,
  RouterProvider,
  Navigate
} from 'react-router-dom'

import Dashboard from './pages/Dashboard'
import Login from './pages/Login'
import Signup from './pages/Signup'
import NotFound from './pages/NotFound'

function ProtectedRoute({ children }) {
const isLoggedIn = localStorage.getItem('isLoggedIn')
if (isLoggedIn !== 'true'){
  return <Navigate to="/login"/>
}
return children
 
}

function App() {

  const router = createBrowserRouter([
    {
      path: '/',
      element: (
        <ProtectedRoute>
          <Dashboard />
        </ProtectedRoute>
      )
    },

    {
      path: '/login',
      element: <Login />
    },

    {
      path: '/signup',
      element: <Signup />
    },

    {
      path: '*',
      element: <NotFound />
    }
  ])

  return <RouterProvider router={router} />
}

export default App