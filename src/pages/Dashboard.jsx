import {Home,Search,Library,LogOut} from 'lucide-react'
import { useNavigate } from 'react-router'
import './Dashboard.css'
function Dashboard(){
  const navigate = useNavigate()
  const logout = ()=>{
    localStorage.removeItem('isLoggedIn')
    navigate('/login')
  }
  return(
    <div className='spotify'>
      <div className='sidebar'>
        <h1 className='logo'>
          spotify
        </h1>
        <div className='menu'>

          <div className='menu-item active'>
            <Home size={22}/>
            <span>Home</span>
          </div>
          
          <div className='menu-item'>
            <Search size={22}/>
            <span>search</span>
          </div>

          <div className='menu-item'>
            <Library size={22}/>
            <span>your Library</span>
          </div>

        </div>
        <button className='logout-btn' onClick={logout}><LogOut size={18}/>logout</button>
      </div>
     <div className='main'>
      <div className='topbar'>
        <h2>good evening</h2>
        <input type="text" placeholder='search songs' />
      </div>
      <div className='section'>
         <h3> recently played</h3>
         <div className='cards'>
          <div className='card'>
            <img src="https://i.scdn.co/image/ab67616d0000b273ff9ca10b55ce82ae553c8228" alt="" />
            <h4> top hits</h4>
            <p>best trending songs</p>
          </div>
          <div className='card'>
            <img src="https://i.scdn.co/image/ab67616d0000b273e3e3b64cea452f7d6af8f6e4" alt="" />
            <h4>chill mix</h4>
            <p>relax and enjoy</p>
          </div>
          <div className='card'>
            <img src="https://i.scdn.co/image/ab67616d0000b2734d6f4b5d3cba4c2f6c6f3f3d" alt="" />
            <h4>workout</h4>
            <p>gym energy tracks</p>
          </div>
         </div>
      </div>
     </div>
    </div>
  )
}
export default Dashboard