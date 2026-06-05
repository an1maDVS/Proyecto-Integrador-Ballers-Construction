import React, { useState, useEffect } from 'react';
import LoginPage from './pages/LoginPage';
import UserWebPage from './pages/UserWebPage';
import CotizacionPage from './pages/CotizacionPage';
import ProyectosPage from './pages/ProyectosPage';
import AdminPage from './pages/AdminPage';

export default function App() {
  const [page, setPage] = useState('login');

  useEffect(() => {
    const adminLogged = localStorage.getItem('adminLogged');
    const userLogged  = localStorage.getItem('userLogged');
    if (adminLogged === 'true') setPage('admin');
    else if (userLogged === 'true') setPage('userweb');
  }, []);

  const navigate = (route) => setPage(route);

  const pages = {
    login:      <LoginPage      navigate={navigate} />,
    userweb:    <UserWebPage    navigate={navigate} />,
    cotizacion: <CotizacionPage navigate={navigate} />,
    proyectos:  <ProyectosPage  navigate={navigate} />,
    admin:      <AdminPage      navigate={navigate} />,
  };

  return pages[page] || <LoginPage navigate={navigate} />;
}
