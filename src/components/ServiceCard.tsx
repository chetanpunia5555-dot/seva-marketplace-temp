import { Link } from 'react-router-dom';
import { type Provider } from '../types';
import { Star, MapPin, IndianRupee } from 'lucide-react';

export default function ServiceCard({ p }: { p: Provider }) {
  return (
    <Link
      to={`/services/${p.id}`}
      className="block bg-white rounded-xl shadow-sm hover:shadow-md transition border border-slate-100 overflow-hidden"
    >
      <div className="p-5">
        <div className="flex items-start gap-3">
          <img src={p.avatar} alt={p.name} className="w-14 h-14 rounded-full bg-slate-100" />
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-slate-900 truncate">{p.name}</h3>
            <p className="text-sm text-brand-600 font-medium">{p.title}</p>
            <div className="flex items-center gap-1 text-xs text-slate-500 mt-1">
              <MapPin className="w-3 h-3" /> {p.location}
            </div>
          </div>
          <span className={`text-xs px-2 py-1 rounded-full ${p.available ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
            {p.available ? 'Available' : 'Busy'}
          </span>
        </div>

        <p className="text-sm text-slate-600 mt-3 line-clamp-2">{p.description}</p>

        <div className="flex items-center justify-between mt-4 pt-3 border-t border-slate-100">
          <div className="flex items-center gap-1 text-sm">
            <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
            <span className="font-medium">{p.rating || 'New'}</span>
            <span className="text-slate-400">({p.reviews})</span>
          </div>
          <div className="flex items-center gap-1 font-bold text-brand-600">
            <IndianRupee className="w-4 h-4" />
            {p.price}
            <span className="text-xs text-slate-500 font-normal">/{p.priceType === 'per_hour' ? 'hr' : 'job'}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
