import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, ArrowRight, Star } from 'lucide-react';
import EventCard from '../components/EventCard';
import { dummyEvents, categories } from '../data/dummyEvents';

export default function Home() {
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/events?search=${encodeURIComponent(searchTerm)}`);
    }
  };

  const featuredEvents = dummyEvents.slice(0, 3);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-slate-900 pt-24 pb-32">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1459749411175-04bf5292ceea?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" 
            alt="Concert background" 
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/80 via-secondary/60 to-accent/80 mix-blend-multiply" />
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold text-white tracking-tight mb-6 animate-fade-in-up">
            Discover Incredible <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-accent">
              Events Near You
            </span>
          </h1>
          <p className="mt-4 text-xl text-slate-200 max-w-2xl mx-auto mb-10">
            Join thousands of people connecting through tech symposiums, cultural fests, sports tournaments, and business summits.
          </p>
          
          <form onSubmit={handleSearch} className="max-w-2xl mx-auto relative group">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search className="h-6 w-6 text-slate-400 group-focus-within:text-primary transition-colors" />
            </div>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="block w-full pl-12 pr-32 py-4 border-0 rounded-full text-lg shadow-2xl focus:ring-4 focus:ring-primary/50 transition-all bg-white/95 backdrop-blur-sm"
              placeholder="Search for events, artists, or venues..."
            />
            <button
              type="submit"
              className="absolute inset-y-2 right-2 flex items-center justify-center px-6 rounded-full bg-gradient-to-r from-primary to-secondary text-white font-bold hover:shadow-lg hover:shadow-primary/40 transition-all transform hover:-translate-y-0.5"
            >
              Search
            </button>
          </form>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-slate-900">Explore by Category</h2>
            <div className="mt-2 w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full" />
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {categories.map((category) => (
              <Link
                key={category}
                to={`/events?category=${category}`}
                className="group relative overflow-hidden rounded-2xl aspect-video flex items-center justify-center shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-slate-800 to-slate-900 group-hover:from-primary group-hover:to-secondary transition-colors duration-300 opacity-90" />
                <span className="relative z-10 text-white font-bold text-xl tracking-wide">
                  {category}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Events Section */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-10">
            <div>
              <div className="flex items-center gap-2 text-accent font-semibold mb-2">
                <Star size={20} fill="currentColor" />
                <span>Featured</span>
              </div>
              <h2 className="text-3xl font-bold text-slate-900">Upcoming Highlights</h2>
            </div>
            <Link 
              to="/events" 
              className="hidden md:flex items-center gap-2 text-primary font-semibold hover:text-secondary transition-colors"
            >
              View all events <ArrowRight size={20} />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
          
          <div className="mt-10 text-center md:hidden">
            <Link 
              to="/events" 
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border-2 border-primary text-primary font-bold hover:bg-primary hover:text-white transition-colors"
            >
              View all events <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Call to Action for Organizers */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-secondary via-primary to-slate-900" />
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-white opacity-10 blur-3xl" />
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 rounded-full bg-white opacity-10 blur-3xl" />
        
        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Are you an event organizer?
          </h2>
          <p className="text-xl text-white/80 mb-10">
            Create, manage, and promote your events to thousands of eager attendees. Experience the power of Eventify.
          </p>
          <Link 
            to="/login" 
            className="inline-block px-8 py-4 rounded-full bg-white text-primary font-bold text-lg shadow-xl hover:scale-105 transition-transform"
          >
            Start Organizing Today
          </Link>
        </div>
      </section>
    </div>
  );
}
