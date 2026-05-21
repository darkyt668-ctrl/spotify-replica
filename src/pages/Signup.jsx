import React, { useState } from 'react'
import { useNavigate } from 'react-router'
import { NavLink } from 'react-router'

function Signup() {
  const navigate = useNavigate()
  const [form, setform] = useState({
    email: '',
    password:''
  })
  const handleSignup = ()=> {
    localStorage.setItem(
      'user',
      JSON.stringify(form)
    )
    localStorage.setItem(
      'isLoggedIn',
      'false'
    )
    alert('signup successful')
    navigate('/login')
  }
  return (
    <div className='container'>
      <h1>Sign up</h1>
   <input type="email" placeholder='enter eamil' onChange={(e)=> setform({...form, email: e.target.value})
  }
   />
   <input type="password" placeholder='remember your password' onChange={(e) => setform({...form, password: e.target.value})} />
   <button onClick={handleSignup}>sign up</button>
   <p>
    already have an account
    <NavLink to='/login'>login</NavLink>
   </p>
    </div>
  )
}

export default Signup