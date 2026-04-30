import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import { NavLink, Outlet } from 'react-router-dom'
import './App.css'


function App() {
// const [count, setCount] = useState(0)
const linkstyle=({isActive})=>({
color:isActive?"red":"blue",
  display:"block",
  margin:"10px",
  textDecoration:"none"
});
  return (
  <div>
   <nav style={{border:"1px solid black",padding:"10px"}}>
    <NavLink to="/"style={linkstyle}>Home</NavLink>
    <NavLink to="/About"style={linkstyle}>About</NavLink>
    <NavLink to="/Contact"style={linkstyle}>Contact</NavLink>
   </nav>
   <Outlet/>
   </div>
  );
}

export default App
