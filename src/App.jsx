// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Navbar from './components/navbar';
import Home from './pages/home';
import Projects from './pages/Projects';
import Services from './pages/Services';
import Contact from './pages/Contact';
import { Route, Router, Routes } from 'react-router';

const App=()=> {
  return (
    <>
    {/* // Router enables navigation between the separate components */}
      <Navbar/>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/Projects" element={<Projects/>} />
        <Route path="/services" element={<Services/>} />
        <Route path="/contact" element={<Contact/>} />
      </Routes>
    </>
  );
}

export default App;