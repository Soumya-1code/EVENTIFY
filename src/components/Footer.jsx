import { Link } from 'react-router-dom';
import { CalendarDays, Mail, MessageCircle, Globe } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 py-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="bg-gradient-to-br from-primary to-secondary p-1.5 rounded-lg text-white">
                <CalendarDays size={20} />
              </div>
              <span className="text-xl font-bold text-white">Eventify</span>
            </Link>
            <p className="text-slate-400 max-w-sm">
              Your ultimate destination for discovering and managing college, tech, cultural, and sports events. Experience the vibrant moments.
            </p>
          </div>
          
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="hover:text-primary transition-colors">Home</Link></li>
              <li><Link to="/events" className="hover:text-primary transition-colors">Browse Events</Link></li>
              <li><Link to="/login" className="hover:text-primary transition-colors">Login / Signup</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-white font-semibold mb-4">Connect</h3>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-secondary transition-colors p-2 bg-slate-800 rounded-full">
                <MessageCircle size={20} />
              </a>
              <a href="#" className="hover:text-primary transition-colors p-2 bg-slate-800 rounded-full">
                <Globe size={20} />
              </a>
              <a href="#" className="hover:text-accent transition-colors p-2 bg-slate-800 rounded-full">
                <Mail size={20} />
              </a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-slate-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-sm">
          <p>&copy; {new Date().getFullYear()} Eventify Platform. All rights reserved.</p>
          <div className="mt-4 md:mt-0 space-x-4">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
