import React, { useEffect, useState } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { Toaster } from '@/components/ui/sonner';
export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  useEffect(() => {
    const auth = localStorage.getItem('aura_auth') === 'true';
    setIsAuthenticated(auth);
    // Simple redirect if logged in and at /
    if (auth && location.pathname === '/') {
      navigate('/home');
    }
  }, [location, navigate]);
  return (
    <>
      <Outlet />
      <Toaster richColors position="top-center" />
    </>
  );
}