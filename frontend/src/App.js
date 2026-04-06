import React, { useRef, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import { AuthProvider, useAuth } from '@/contexts/AuthContext';
import { api } from '@/lib/api';
import { Navbar } from '@/components/Navbar';
import { BottomNav } from '@/components/BottomNav';
import { LiveChat } from '@/components/LiveChat';
import { Toaster } from '@/components/ui/sonner';
import Home from '@/pages/Home';
import Events from '@/pages/Events';
import DJs from '@/pages/DJs';
import Tickets from '@/pages/Tickets';
import Membership from '@/pages/Membership';
import Profile from '@/pages/Profile';
import Login from '@/pages/Login';
import DJProfileSetup from '@/pages/DJProfileSetup';
import DJDashboard from '@/pages/DJDashboard';
import EventDetail from '@/pages/EventDetail';
import DJDetail from '@/pages/DJDetail';
import SocialNetworking from '@/pages/SocialNetworking';
import DJRegister from '@/pages/DJRegister';
import '@/App.css';

function AuthCallback() {
  const hasProcessed = useRef(false);
  const navigate = useNavigate();
  const { checkAuth } = useAuth();

  useEffect(() => {
    if (hasProcessed.current) return;
    hasProcessed.current = true;

    const hash = window.location.hash;
    const params = new URLSearchParams(hash.substring(1));
    const sessionId = params.get('session_id');

    if (!sessionId) {
      navigate('/login', { replace: true });
      return;
    }

    api.post('/api/auth/google/callback', { session_id: sessionId })
      .then(() => checkAuth())
      .then(() => navigate('/', { replace: true }))
      .catch(() => navigate('/login', { replace: true }));
  }, [navigate, checkAuth]);

  return (
    <div className="min-h-screen flex items-center justify-center" data-testid="auth-callback-loading">
      <div className="text-center">
        <div className="animate-spin w-10 h-10 border-4 border-primary border-t-transparent rounded-full mx-auto mb-4" />
        <p className="text-muted-foreground">Signing you in...</p>
      </div>
    </div>
  );
}

function AppRouter() {
  const location = useLocation();

  // Check URL fragment for session_id synchronously during render
  if (location.hash?.includes('session_id=')) {
    return <AuthCallback />;
  }

  return (
    <>
      <Navbar />
      <main className="min-h-screen">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/events" element={<Events />} />
          <Route path="/djs" element={<DJs />} />
          <Route path="/tickets" element={<Tickets />} />
          <Route path="/membership" element={<Membership />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dj-profile-setup" element={<DJProfileSetup />} />
          <Route path="/dj-dashboard" element={<DJDashboard />} />
          <Route path="/event/:id" element={<EventDetail />} />
          <Route path="/dj/:id" element={<DJDetail />} />
          <Route path="/social" element={<SocialNetworking />} />
          <Route path="/dj-register" element={<DJRegister />} />
        </Routes>
      </main>
      <BottomNav />
      <LiveChat />
      <Toaster />
    </>
  );
}

function App() {
  return (
    <div className="App min-h-screen bg-background text-foreground">
      <BrowserRouter>
        <AuthProvider>
          <AppRouter />
        </AuthProvider>
      </BrowserRouter>
    </div>
  );
}

export default App;
