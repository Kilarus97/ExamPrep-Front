import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import {UserProvider} from './UserContext';
import Header from './core/layout/Header';
import Home from './core/layout/Home';
import Login from './features/users/Login';
import Register from './features/users/Register';
import Profile from './features/users/Profile';
import './core/global.scss';

const App = () => {
  let token = localStorage.getItem('token');
  if(token) token = JSON.parse(atob(token.split('.')[1]));
  const [user, setUser] = useState(token);

  return (
    <UserProvider>
      <BrowserRouter>
        <Header />
        <div className="container">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/profile" element={<Profile />} />
          </Routes>
        </div>
      </BrowserRouter>
    </UserProvider>
  );
}

export default App;
