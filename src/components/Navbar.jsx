import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { CalendarDays, LogOut, Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center gap-2">
            <Link to="/" className="flex items-center gap-2">
              <div className="bg-gradient-to-br from-primary to-secondary p-2 rounded-lg text-white">
                <CalendarDays size={24} />
              </div>
              <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary via-secondary to-accent">
                Eventify
              </span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-slate-600 hover:text-primary transition-colors font-medium">Home</Link>
            <Link to="/events" className="text-slate-600 hover:text-primary transition-colors font-medium">Events</Link>
            {user?.role === 'organizer' && (
              <Link to="/create-event" className="text-slate-600 hover:text-primary transition-colors font-medium">Create Event</Link>
            )}
            
            {user ? (
              <div className="flex items-center gap-4 ml-4">
                <Link to="/profile" className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-accent to-secondary flex items-center justify-center text-white font-bold">
                    {user.name.charAt(0)}
                  </div>
                  <span className="font-medium text-slate-800">{user.name}</span>
                </Link>
                <button 
                  onClick={handleLogout}
                  className="p-2 text-slate-400 hover:text-red-500 transition-colors"
                  title="Logout"
                >
                  <LogOut size={20} />
                </button>
              </div>
            ) : (
              <Link to="/login" className="px-6 py-2 rounded-full bg-gradient-to-r from-primary to-secondary text-white font-medium hover:shadow-lg hover:shadow-primary/30 transition-all transform hover:-translate-y-0.5">
                Login
              </Link>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-slate-500 hover:text-primary p-2"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 py-4 px-4 space-y-4 shadow-lg absolute w-full">
          <Link to="/" className="block text-slate-600 hover:text-primary font-medium" onClick={() => setIsMobileMenuOpen(false)}>Home</Link>
          <Link to="/events" className="block text-slate-600 hover:text-primary font-medium" onClick={() => setIsMobileMenuOpen(false)}>Events</Link>
          {user?.role === 'organizer' && (
            <Link to="/create-event" className="block text-slate-600 hover:text-primary font-medium" onClick={() => setIsMobileMenuOpen(false)}>Create Event</Link>
          )}
          
          {user ? (
            <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
              <Link to="/profile" className="flex items-center gap-3" onClick={() => setIsMobileMenuOpen(false)}>
                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-accent to-secondary flex items-center justify-center text-white font-bold text-lg">
                  {user.name.charAt(0)}
                </div>
                <div>
                  <div className="font-medium text-slate-800">{user.name}</div>
                  <div className="text-xs text-slate-500 capitalize">{user.role}</div>
                </div>
              </Link>
              <button 
                onClick={() => { handleLogout(); setIsMobileMenuOpen(false); }}
                className="p-2 text-slate-400 hover:text-red-500"
              >
                <LogOut size={24} />
              </button>
            </div>
          ) : (
            <div className="pt-4 border-t border-slate-100">
              <Link 
                to="/login" 
                className="block w-full text-center py-3 rounded-xl bg-gradient-to-r from-primary to-secondary text-white font-medium"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Login / Signup
              </Link>
            </div>
          )}
        </div>
      )}
    </nav>
  );
}
