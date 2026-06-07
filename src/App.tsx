import React, { useEffect, useCallback } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { Toaster } from '@/components/ui/sonner';
import { useAuthStore } from '@/store/useAuthStore';
import { api } from '@/lib/api-client';
import { User } from '@shared/types';
export default function App() {
  const login = useAuthStore(s => s.login);
  const isAuthenticated = useAuthStore(s => s.isAuthenticated);
  const location = useLocation();
  const navigate = useNavigate();
  const hydrateAuth = useCallback(async () => {
    const savedUserId = localStorage.getItem('aura_user_id');
    const isAuth = localStorage.getItem('aura_auth') === 'true';
    if (savedUserId && isAuth && !isAuthenticated) {
      try {
        const user = await api<User>(`/api/users/${savedUserId}`);
        login(user);
      } catch (e) {
        console.error('Session restoration failed', e);
        localStorage.removeItem('aura_user_id');
        localStorage.removeItem('aura_auth');
      }
    }
  }, [isAuthenticated, login]);
  useEffect(() => {
    hydrateAuth();
  }, [hydrateAuth]);
  useEffect(() => {
    if (isAuthenticated && location.pathname === '/') {
      navigate('/home');
    }
    if (!isAuthenticated && location.pathname !== '/' && !localStorage.getItem('aura_auth')) {
      navigate('/');
    }
  }, [isAuthenticated, location.pathname, navigate]);
  return (
    <>
      <Outlet />
      <Toaster richColors position="top-center" />
    </>
  );
}