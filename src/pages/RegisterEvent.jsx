import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { dummyEvents } from '../data/dummyEvents';
import { useAuth } from '../context/AuthContext';
import { ArrowLeft, User, Mail, Phone, MessageSquare } from 'lucide-react';

export default function RegisterEvent() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  
  const event = dummyEvents.find(e => e.id === id);

  const [formData, setFormData] = useState({
    name: user ? user.name : '',
    email: user ? user.email : '',
    phone: '',
    message: ''
  });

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

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Save to localStorage
    const newRegistration = {
      id: Math.random().toString(36).substr(2, 9),
      eventId: event.id,
      eventDetails: event,
      registrationInfo: formData,
      status: 'Registered',
      date: new Date().toISOString()
    };
    
    const existingRegistrations = JSON.parse(localStorage.getItem('eventify_registrations') || '[]');
    localStorage.setItem('eventify_registrations', JSON.stringify([...existingRegistrations, newRegistration]));

    alert(`Successfully registered for ${event.title}!`);
    navigate('/profile');
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12 relative">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <button 
          onClick={() => navigate(-1)}
          className="absolute -top-6 left-4 md:-left-12 p-2 rounded-full text-slate-500 hover:text-slate-900 hover:bg-slate-200 transition-colors"
          title="Go Back"
        >
          <ArrowLeft size={24} />
        </button>

        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100">
          <div className="bg-gradient-to-r from-primary via-secondary to-accent p-8 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-black/20" />
            <div className="relative z-10">
              <span className="inline-block px-3 py-1 bg-white/20 rounded-full text-white text-sm font-semibold mb-3">
                Registration
              </span>
              <h1 className="text-3xl md:text-4xl font-extrabold text-white mb-2">{event.title}</h1>
              <p className="text-white/90">
                {new Date(event.date).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })} • {event.location}
              </p>
            </div>
          </div>
          
          <form onSubmit={handleSubmit} className="p-8 md:p-12 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Name */}
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Full Name</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <User size={18} className="text-slate-400" />
                  </div>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="block w-full pl-10 pr-3 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-primary transition-colors bg-slate-50"
                    placeholder="John Doe"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Email Address</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Mail size={18} className="text-slate-400" />
                  </div>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="block w-full pl-10 pr-3 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-primary transition-colors bg-slate-50"
                    placeholder="you@example.com"
                  />
                </div>
              </div>
            </div>

            {/* Phone */}
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Phone Number</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Phone size={18} className="text-slate-400" />
                </div>
                <input
                  type="tel"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  className="block w-full pl-10 pr-3 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-primary transition-colors bg-slate-50"
                  placeholder="+1 (555) 000-0000"
                />
              </div>
            </div>

            {/* Message */}
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Optional Message (e.g. Diet requirements)</label>
              <div className="relative">
                <div className="absolute top-3 left-3 pointer-events-none">
                  <MessageSquare size={18} className="text-slate-400" />
                </div>
                <textarea
                  name="message"
                  rows="4"
                  value={formData.message}
                  onChange={handleChange}
                  className="block w-full pl-10 pr-3 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-primary transition-colors bg-slate-50"
                  placeholder="Any special requests or notes..."
                ></textarea>
              </div>
            </div>

            <div className="pt-4">
              <button
                type="submit"
                className="w-full py-4 rounded-xl font-bold text-white text-lg bg-gradient-to-r from-primary to-secondary hover:shadow-lg hover:shadow-primary/30 transform transition-all hover:-translate-y-0.5"
              >
                Confirm Registration
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
