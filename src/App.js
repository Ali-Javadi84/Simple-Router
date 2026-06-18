import { BrowserRouter, Routes, Route , NavLink, Navigate } from 'react-router-dom';
import './App.css';
import { useState } from 'react';


import Home from "./pages/Home"
import Contact from "./pages/Contact"
import About from "./pages/About"
import Articles from './pages/Articles';


function App() {

  const [loggedIn]=useState(true)

  return (
    <div className="App">
      <BrowserRouter>
        <nav>
          <h1>My Articles</h1>
          <NavLink to="/">Home</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/contact">Contact</NavLink>
          <NavLink to="/test">test</NavLink>
        </nav>

        <Routes>

          <Route
          path='/mahdi' 
          element={loggedIn ? <p> Hello Mahdi</p> : <Navigate to='/'/>} />
          
          <Route path='/' element={<Home />} />
          <Route path='/about/*' element={<About />} />
          <Route path='/contact' element={<Contact />} />
          <Route path='/articles/:id' element={<Articles />} />
          <Route path='*' element={<Navigate to='/'/>} />
          <Route path='/test' element={(
            <div>
              <h2>test page</h2>
              <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Sint quasi ex aperiam, aut libero officia exercitationem consequatur cumque amet illum optio alias ea dolorem numquam accusamus excepturi velit iste nobis?</p>
            </div>
          )} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
