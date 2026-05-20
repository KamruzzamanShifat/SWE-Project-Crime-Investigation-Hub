import React, { useContext } from 'react';
import { Link } from 'react-router';
import logo from './logo2.png'
import { authcontext } from '../provider/authprovider';

const Navbar = () => {
  const { user, logout } = useContext(authcontext)
    return (
        <div className="navbar bg-[#151617] py-2 px-8">
  <div className="navbar-start">
    
    <img src={logo} alt="" className="w-[40px]"/>
  </div>
  <div className="navbar-center hidden lg:flex  w-[400px] font-cinzel text-beige text-xl">
    
    <ul className="menu menu-horizontal px-1  w-[100%] flex justify-between">
      <Link to='/'><li><a>Home</a></li></Link>
      <Link to='user'><li><a>Cases</a></li></Link>
      <Link to='about'><li><a>About</a></li></Link>
      <Link to='contact'><li><a>Contact</a></li></Link>
    </ul>
  </div>
  <div className="navbar-end">
        {user && user?.email ? (
          <div className="flex gap-4 items-center">
            <button className="px-6 py-2 rounded-md border border-[#c8b79a] text-[#c8b79a] 
             font-semibold tracking-wider uppercase bg-transparent 
             hover:bg-[#c8b79a] hover:text-black transition-all duration-300" onClick={logout}>Logout</button>
          </div>
        ) : (
          <div className="flex gap-2">

          <Link 
  to="/login"
  className="px-4 h-[30px] text-center flex justify-center items-center rounded-md border border-[#c8b79a] text-[#c8b79a] 
             font-semibold tracking-wider uppercase bg-transparent 
             hover:bg-[#c8b79a] hover:text-black transition-all duration-300"
>
  Login
</Link>

<Link 
  to="/register"
  className="px-4 h-[30px] flex justify-center items-center rounded-md border border-[#c8b79a] text-[#c8b79a] 
             font-semibold tracking-wider uppercase bg-transparent 
             hover:bg-[#c8b79a] hover:text-black transition-all duration-300 ml-3"
>
  Register
</Link></div>
        )}
      </div>
</div>
    );
};

export default Navbar;