import { Calendar, MapPin } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

export default function EventCard({ event }) {
  const navigate = useNavigate();
  return (
    <Link to={`/events/${event.id}`} className="group block">
      <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 hover:-translate-y-1 h-full flex flex-col">
        <div className="relative h-48 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10" />
          <img 
            src={event.imageUrl} 
            alt={event.title} 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute top-4 right-4 z-20">
            <span className="bg-white/90 backdrop-blur-sm text-primary px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider">
              {event.category}
            </span>
          </div>
        </div>
        
        <div className="p-5 flex-grow flex flex-col">
          <h3 className="text-xl font-bold text-slate-900 mb-2 line-clamp-1 group-hover:text-primary transition-colors">
            {event.title}
          </h3>
          <p className="text-slate-600 text-sm mb-4 line-clamp-2">
            {event.description}
          </p>
          
          <div className="mt-auto space-y-2 text-sm text-slate-500">
            <div className="flex items-center gap-2">
              <Calendar size={16} className="text-secondary" />
              <span>{new Date(event.date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })}</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin size={16} className="text-accent" />
              <span className="truncate">{event.location}</span>
            </div>
          </div>
          
          <div className="mt-4 pt-4 border-t border-slate-100 flex justify-end">
            <button 
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                navigate(`/register/${event.id}`);
              }}
              className="px-4 py-2 text-sm font-semibold text-primary bg-primary/10 hover:bg-primary/20 rounded-lg transition-colors"
            >
              Register
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
}
