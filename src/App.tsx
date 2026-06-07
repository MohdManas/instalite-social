import React, { useEffect } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { Toaster } from '@/components/ui/sonner';
import { useAuthStore } from '@/store/useAuthStore';
import { api } from '@/lib/api-client';
import { User } from '@shared/types';
export default function App() {
  const loginAction = useAuthStore(s => s.login);
  const isAuthenticated = useAuthStore(s => s.isAuthenticated);
  const location = useLocation();
  const navigate = useNavigate();
  useEffect(() => {
    const hydrateAuth = async () => {
      const savedUserId = localStorage.getItem('aura_user_id');
      const isAuth = localStorage.getItem('aura_auth') === 'true';
      if (savedUserId && isAuth && !isAuthenticated) {
        try {
          const user = await api<User>(`/api/users/${savedUserId}`);
          loginAction(user);
        } catch (e) {
          console.error('Session restoration failed', e);
          localStorage.removeItem('aura_user_id');
          localStorage.removeItem('aura_auth');
        }
      }
    };
    hydrateAuth();
  }, [isAuthenticated, loginAction]);
  useEffect(() => {
    if (isAuthenticated && location.pathname === '/') {
      navigate('/home');
    }
  }, [isAuthenticated, location.pathname, navigate]);
  return (
    <>
      <Outlet />
      <Toaster richColors position="top-center" />
    </>
  );
}