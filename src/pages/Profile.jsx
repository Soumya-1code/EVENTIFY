import { useAuth } from '../context/AuthContext';
import { dummyEvents } from '../data/dummyEvents';
import EventCard from '../components/EventCard';
import { Mail, User, Shield, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Profile() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  if (!user) {
    navigate('/login');
    return null;
  }

  const isOrganizer = user.role === 'organizer';

  // For Organizer: Dummy logic (last 2 events)
  const organizerEvents = dummyEvents.slice(3, 5);

  // For User: Load from localStorage
  const userRegistrations = JSON.parse(localStorage.getItem('eventify_registrations') || '[]');
  const displayedEvents = isOrganizer ? organizerEvents : userRegistrations.map(r => r.eventDetails);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Profile Card */}
        <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden mb-12 relative">
          <div className="h-32 bg-gradient-to-r from-primary via-secondary to-accent"></div>
          
          <div className="px-8 pb-8 relative">
            <div className="flex flex-col md:flex-row items-center md:items-end gap-6 -mt-16 mb-8">
              <div className="w-32 h-32 rounded-full bg-white p-2 shadow-lg">
                <div className="w-full h-full rounded-full bg-gradient-to-tr from-accent to-secondary flex items-center justify-center text-white font-bold text-5xl">
                  {user.name.charAt(0)}
                </div>
              </div>
              <div className="text-center md:text-left flex-grow">
                <h1 className="text-3xl font-bold text-slate-900">{user.name}</h1>
                <div className="flex items-center justify-center md:justify-start gap-2 text-slate-500 mt-1">
                  <Mail size={16} />
                  <span>{user.email}</span>
                </div>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-slate-100 text-slate-700 font-semibold capitalize">
                {isOrganizer ? <Shield size={18} className="text-secondary" /> : <User size={18} className="text-primary" />}
                {user.role}
              </div>
            </div>

            <div className="flex justify-center md:justify-end border-t border-slate-100 pt-6">
              <button 
                onClick={handleLogout}
                className="flex items-center gap-2 text-red-500 hover:bg-red-50 px-6 py-2 rounded-xl transition-colors font-semibold"
              >
                <LogOut size={20} />
                Sign Out
              </button>
            </div>
          </div>
        </div>

        {/* Dashboard Section */}
        <div>
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-slate-900">
              {isOrganizer ? 'My Created Events' : 'My Registered Events'}
            </h2>
            {isOrganizer && (
              <button 
                onClick={() => navigate('/create-event')}
                className="px-6 py-2 rounded-full bg-slate-900 text-white font-medium hover:bg-slate-800 transition-colors"
              >
                Create New
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {isOrganizer ? (
              displayedEvents.map(event => (
                <EventCard key={event.id} event={event} />
              ))
            ) : (
              userRegistrations.map(reg => (
                <div key={reg.id} className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                  <div className="flex justify-between items-start mb-4">
                    <span className="inline-block px-3 py-1 bg-green-100 text-green-700 font-semibold text-xs rounded-full uppercase tracking-wider">
                      {reg.status}
                    </span>
                    <span className="text-slate-400 text-sm">ID: {reg.id.toUpperCase()}</span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">{reg.eventDetails?.title || 'Unknown Event'}</h3>
                  <p className="text-slate-500 mb-4">
                    {new Date(reg.eventDetails?.date || reg.date).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}
                  </p>
                  <button 
                    onClick={() => navigate(`/events/${reg.eventId}`)}
                    className="text-primary font-medium hover:text-secondary transition-colors"
                  >
                    View Event Details &rarr;
                  </button>
                </div>
              ))
            )}
          </div>

          {displayedEvents.length === 0 && (
            <div className="bg-white rounded-3xl p-12 text-center shadow-sm border border-slate-100">
              <p className="text-slate-500 mb-6 text-lg">
                {isOrganizer 
                  ? "You haven't created any events yet." 
                  : "You haven't registered for any events yet."}
              </p>
              <button 
                onClick={() => navigate(isOrganizer ? '/create-event' : '/events')}
                className="px-6 py-3 rounded-full bg-gradient-to-r from-primary to-secondary text-white font-bold hover:shadow-lg transition-all"
              >
                {isOrganizer ? 'Create Event' : 'Browse Events'}
              </button>
            </div>
          )}
        </div>

        {/* Achievements Section (User Only) */}
        {!isOrganizer && (
          <div className="mt-16">
            <h2 className="text-2xl font-bold text-slate-900 mb-8">My Achievements & Participation</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-gradient-to-br from-primary/10 to-primary/5 rounded-2xl p-6 border border-primary/20 flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-white shrink-0">
                  🏆
                </div>
                <div>
                  <h3 className="font-bold text-lg text-slate-900">First Place - TechNova Hackathon</h3>
                  <p className="text-slate-600 mt-1">Awarded for building the best AI-powered accessibility tool.</p>
                  <span className="text-sm text-primary mt-2 block font-medium">Issued June 2026</span>
                </div>
              </div>
              <div className="bg-gradient-to-br from-secondary/10 to-secondary/5 rounded-2xl p-6 border border-secondary/20 flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center text-white shrink-0">
                  📜
                </div>
                <div>
                  <h3 className="font-bold text-lg text-slate-900">Certificate of Participation</h3>
                  <p className="text-slate-600 mt-1">CyberSecurity Workshop Participant.</p>
                  <span className="text-sm text-secondary mt-2 block font-medium">Issued Oct 2026</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
