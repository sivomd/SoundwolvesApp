import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Zap, Calendar, Users, User, Ticket, Crown, Network } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useAuth } from '@/contexts/AuthContext';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { user, logout } = useAuth();

  const navItems = [
    { path: '/', label: 'Discover', icon: Zap },
    { path: '/events', label: 'Events', icon: Calendar },
    { path: '/djs', label: 'DJs', icon: Users },
    { path: '/social', label: 'Social', icon: Network, highlight: true },
    { path: '/tickets', label: 'Tickets', icon: Ticket },
    { path: '/membership', label: 'Wolves Pass', icon: Crown }
  ];

  const handleLogout = async () => {
    await logout();
    setIsOpen(false);
    window.location.href = '/';
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-card border-b border-border/50" data-testid="navbar">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center space-x-2 group" data-testid="navbar-logo">
            <img
              src="https://customer-assets.emergentagent.com/job_dj-wolves-app/artifacts/tjj77kbh_SoundWolves.png"
              alt="SoundWolves Logo"
              className="h-8 object-contain"
            />
            <span className="font-display font-bold text-xl tracking-tight hidden sm:block">
              <span className="text-foreground">SOUND</span>
              <span className="text-gradient-gold">WOLVES</span>
            </span>
          </Link>

          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path || (item.path === '/social' && location.pathname.startsWith('/social'));
              return (
                <Link key={item.path} to={item.path}>
                  <Button
                    variant={isActive ? 'default' : 'ghost'}
                    size="sm"
                    className={cn(
                      'flex items-center gap-2',
                      isActive && 'shadow-glow',
                      item.highlight && !isActive && 'text-cyan-400 hover:text-cyan-300 hover:bg-cyan-400/10'
                    )}
                  >
                    <Icon className={cn('w-4 h-4', item.highlight && !isActive && 'text-cyan-400')} />
                    {item.label}
                  </Button>
                </Link>
              );
            })}
          </div>

          <div className="hidden md:flex items-center space-x-3">
            {user ? (
              <>
                <Link to="/profile">
                  <Button variant="ghost" size="sm" className="flex items-center gap-2" data-testid="navbar-user-btn">
                    <User className="w-4 h-4" />
                    {user.name || user.email}
                  </Button>
                </Link>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleLogout}
                  data-testid="navbar-logout-btn"
                >
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Link to="/login">
                  <Button variant="ghost" size="sm" data-testid="navbar-login-btn">
                    Login
                  </Button>
                </Link>
                <Link to="/membership">
                  <Button variant="premium" size="sm">
                    Get VIP Access
                  </Button>
                </Link>
              </>
            )}
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-foreground hover:text-primary transition-colors"
            data-testid="navbar-mobile-menu-btn"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden py-4 space-y-2 animate-fade-in">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    'flex items-center gap-3 px-4 py-3 rounded-lg transition-all',
                    isActive
                      ? 'bg-primary text-primary-foreground shadow-glow'
                      : item.highlight
                        ? 'text-cyan-400 hover:bg-cyan-400/10'
                        : 'text-foreground hover:bg-muted'
                  )}
                >
                  <Icon className={cn('w-5 h-5', item.highlight && !isActive && 'text-cyan-400')} />
                  <span className="font-medium">{item.label}</span>
                </Link>
              );
            })}
            <div className="pt-4 space-y-2">
              {user ? (
                <>
                  <Link to="/profile" onClick={() => setIsOpen(false)}>
                    <Button variant="outline" className="w-full justify-start">
                      <User className="w-5 h-5 mr-2" />
                      {user.name || user.email}
                    </Button>
                  </Link>
                  <Button variant="destructive" className="w-full" onClick={handleLogout}>
                    Logout
                  </Button>
                </>
              ) : (
                <>
                  <Link to="/login" onClick={() => setIsOpen(false)}>
                    <Button variant="outline" className="w-full">
                      Login / Sign Up
                    </Button>
                  </Link>
                  <Link to="/membership" onClick={() => setIsOpen(false)}>
                    <Button variant="premium" className="w-full">
                      Get VIP Access
                    </Button>
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};
