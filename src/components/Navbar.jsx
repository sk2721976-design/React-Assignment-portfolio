import { NavLink } from 'react-router'; 

const Navbar=()=>{
  return (
    <nav>
      {/* Links to our separate pages */}
      <NavLink to="/">Home</NavLink>
      <NavLink to="/projects">Projects</NavLink>
      <NavLink to="/services">Services</NavLink>
      <NavLink to="/contact">Contact</NavLink>
    </nav>
  );
}

export default Navbar;