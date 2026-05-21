import React from 'react'

function NotFound() {

  return (
    <div className='container'>
        <h1> 404</h1>
        <h2>page not found</h2>
        <NavLink to='/login'> go to login</NavLink>
    </div>
  )
}

export default NotFound