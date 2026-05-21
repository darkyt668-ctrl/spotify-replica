import React, { useState } from 'react'
import { useNavigate } from 'react-router'
import { NavLink } from 'react-router'

function Login() {
  const navigate = useNavigate()
  const[ email, setEmail] = useState('')
  const[ password, setPassword] = useState('')
  const handleLogin = () => {
    const savedUser = JSON.parse(
      localStorage.getItem('user')
    )
    if(!savedUser){
      alert(
        'your account does no exist. please signup'
      )
      navigate('/signup')

      return
    }
    if(
      email === savedUser.email &&
      password === savedUser.password
    ){
      localStorage.setItem(
        'isLoggedIn',
        'true'
      )
      navigate('/')
    }else{
      alert('invalid email or password')
    }
  }
  return (
    <div className='container'>
      <h1>Login</h1>
<input type="email" placeholder='Enter Email'onChange={(e)=>setEmail(e.target.value)} />
<input type="password" placeholder='enter password' onChange={(e)=> setPassword(e.target.value)} />
<button onClick={handleLogin}>Login</button>
<p>
  don't have an account
  <NavLink to="/signup"> signup</NavLink>
</p>

      </div>
  )
}

export default Login