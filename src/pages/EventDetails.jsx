import { useParams, useNavigate } from 'react-router-dom';
import { dummyEvents } from '../data/dummyEvents';
import { useAuth } from '../context/AuthContext';
import { Calendar, MapPin, Tag, ArrowLeft, Share2, Heart, Edit, Trash2 } from 'lucide-react';
import { useState } from 'react';

export default function EventDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [isRegistered, setIsRegistered] = useState(false);
  const [isLiked, setIsLiked] = useState(false);

  // Find event by ID
  const event = dummyEvents.find(e => e.id === id);

  if (!event) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50">
        <h2 className="text-3xl font-bold text-slate-800 mb-4">Event Not Found</h2>
        <button onClick={() => navigate('/events')} className="text-primary hover:underline">
          Back to Events
        </button>
      </div>
    );
  }

  const isOrganizer = user?.role === 'organizer';
  
  const handleRegister = () => {
    if (!user) {
      navigate('/login');
      return;
    }
    navigate(`/register/${event.id}`);
  };

  const handleAction = (action) => {
    alert(`${action} action triggered for event ID: ${event.id}`);
  };

  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      {/* Hero Banner */}
      <div className="relative h-96 w-full">
        <div className="absolute inset-0 bg-black/40 z-10" />
        <img 
          src={event.imageUrl} 
          alt={event.title} 
          className="w-full h-full object-cover"
        />
        <button 
          onClick={() => navigate(-1)}
          className="absolute top-6 left-6 z-20 bg-white/20 hover:bg-white/40 backdrop-blur-md p-2 rounded-full text-white transition-colors"
        >
          <ArrowLeft size={24} />
        </button>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-32 relative z-20">
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100">
          <div className="p-8 md:p-12">
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 mb-8">
              <div>
                <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary font-bold text-sm tracking-wide mb-4">
                  {event.category}
                </span>
                <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 leading-tight mb-4">
                  {event.title}
                </h1>
              </div>
              
              <div className="flex items-center gap-3">
                <button 
                  onClick={() => setIsLiked(!isLiked)}
                  className={`p-3 rounded-full border-2 transition-colors ${
                    isLiked ? 'bg-red-50 border-red-100 text-red-500' : 'bg-white border-slate-100 text-slate-400 hover:bg-slate-50'
                  }`}
                >
                  <Heart size={24} className={isLiked ? 'fill-current' : ''} />
                </button>
                <button className="p-3 rounded-full bg-white border-2 border-slate-100 text-slate-400 hover:bg-slate-50 transition-colors">
                  <Share2 size={24} />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              <div className="col-span-2 space-y-8">
                <section>
                  <h3 className="text-2xl font-bold text-slate-900 mb-4">About this event</h3>
                  <p className="text-lg text-slate-600 leading-relaxed">
                    {event.description}
                  </p>
                  <p className="mt-4 text-lg text-slate-600 leading-relaxed">
                    Join us for an unforgettable experience. This event brings together the best minds and talents to showcase incredible skills, foster networking, and create lasting memories. Make sure to reserve your spot early!
                  </p>
                </section>
              </div>

              <div className="space-y-6">
                <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100 space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-white p-3 rounded-xl shadow-sm text-secondary">
                      <Calendar size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900">Date and Time</h4>
                      <p className="text-slate-600 mt-1">
                        {new Date(event.date).toLocaleDateString('en-US', { 
                          weekday: 'long', 
                          year: 'numeric', 
                          month: 'long', 
                          day: 'numeric' 
                        })}
                      </p>
                      <p className="text-slate-500 text-sm">10:00 AM - 6:00 PM</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="bg-white p-3 rounded-xl shadow-sm text-accent">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900">Location</h4>
                      <p className="text-slate-600 mt-1">{event.location}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="bg-white p-3 rounded-xl shadow-sm text-primary">
                      <Tag size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900">Tags</h4>
                      <p className="text-slate-600 mt-1">{event.category}, Featured, 2026</p>
                    </div>
                  </div>
                </div>

                {/* Actions based on role */}
                <div className="pt-4">
                  {isOrganizer ? (
                    <div className="flex flex-col gap-3">
                      <button 
                        onClick={() => handleAction('Edit')}
                        className="w-full flex items-center justify-center gap-2 py-4 rounded-xl font-bold text-white bg-slate-800 hover:bg-slate-700 transition-colors shadow-lg"
                      >
                        <Edit size={20} /> Edit Event
                      </button>
                      <button 
                        onClick={() => handleAction('Delete')}
                        className="w-full flex items-center justify-center gap-2 py-4 rounded-xl font-bold text-red-500 bg-red-50 hover:bg-red-100 transition-colors border border-red-100"
                      >
                        <Trash2 size={20} /> Cancel Event
                      </button>
                    </div>
                  ) : (
                    <button 
                      onClick={handleRegister}
                      className={`w-full py-4 rounded-xl font-bold text-lg shadow-xl transition-all transform hover:-translate-y-1 bg-gradient-to-r from-primary via-secondary to-accent text-white hover:shadow-primary/30`}
                    >
                      Register Now
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
