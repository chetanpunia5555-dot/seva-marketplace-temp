import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useStore } from '../store/useStore';
import { Wrench, LogOut, Menu, X } from 'lucide-react';

export default function Navbar() {
  const { user, logout } = useStore();
  const [open, setOpen] = React.useState(false);
  const loc = useLocation();

  const linkCls = (path: string) =>
    `px-3 py-2 rounded-md text-sm font-medium transition ${
      loc.pathname === path ? 'bg-brand-600 text-white' : 'text-slate-700 hover:bg-slate-100'
    }`;

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link to="/" className="flex items-center gap-2 font-bold text-xl text-brand-600">
            <Wrench className="w-6 h-6" />
            Seva Marketplace
          </Link>

          <div className="hidden md:flex items-center gap-2">
            <Link to="/" className={linkCls('/')}>Home</Link>
            <Link to="/services" className={linkCls('/services')}>Services</Link>
            <Link to="/register-provider" className={linkCls('/register-provider')}>Become Provider</Link>
            {user && <Link to="/bookings" className={linkCls('/bookings')}>My Bookings</Link>}
            {user?.role === 'provider' && <Link to="/dashboard" className={linkCls('/dashboard')}>Dashboard</Link>}
            {user ? (
              <button onClick={logout} className="flex items-center gap-1 px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-md">
                <LogOut className="w-4 h-4" /> Logout
              </button>
            ) : (
              <Link to="/login" className="px-4 py-2 bg-brand-600 text-white rounded-md text-sm font-medium hover:bg-brand-700">
                Login / Register
              </Link>
            )}
          </div>

          <button className="md:hidden" onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden px-4 pb-4 flex flex-col gap-2">
          <Link to="/" onClick={() => setOpen(false)} className={linkCls('/')}>Home</Link>
          <Link to="/services" onClick={() => setOpen(false)} className={linkCls('/services')}>Services</Link>
          <Link to="/register-provider" onClick={() => setOpen(false)} className={linkCls('/register-provider')}>Become Provider</Link>
          {user && <Link to="/bookings" onClick={() => setOpen(false)} className={linkCls('/bookings')}>My Bookings</Link>}
          {user?.role === 'provider' && <Link to="/dashboard" onClick={() => setOpen(false)} className={linkCls('/dashboard')}>Dashboard</Link>}
          {user ? (
            <button onClick={() => { logout(); setOpen(false); }} className="text-left px-3 py-2 text-red-600">Logout</button>
          ) : (
            <Link to="/login" onClick={() => setOpen(false)} className="px-3 py-2 bg-brand-600 text-white rounded-md">Login / Register</Link>
          )}
        </div>
      )}
    </nav>
  );
}
