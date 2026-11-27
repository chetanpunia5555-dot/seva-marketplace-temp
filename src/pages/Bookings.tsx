import { useStore } from '../store/useStore';
import { Calendar, Phone, MapPin } from 'lucide-react';

export default function Bookings() {
  const { bookings, user } = useStore();

  const myBookings = user
    ? bookings.filter((b) => b.customerName === user.name || b.customerPhone)
    : bookings;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-slate-900 mb-6">My Bookings</h1>
      {myBookings.length === 0 ? (
        <div className="text-center py-16 text-slate-500 bg-white rounded-xl border border-slate-100">
          <p className="text-lg">No bookings yet.</p>
          <p className="text-sm mt-1">Browse services and book your first one!</p>
        </div>
      ) : (
        <div className="space-y-4">
          {myBookings.map((b) => (
            <div key={b.id} className="bg-white rounded-xl border border-slate-100 p-5">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div>
                  <div className="font-semibold text-slate-900">{b.providerName} <span className="text-slate-400 font-normal text-sm">· {b.category}</span></div>
                  <div className="text-sm text-slate-600 flex items-center gap-1 mt-1"><Calendar className="w-3 h-3" /> {b.date} {b.time}</div>
                  <div className="text-sm text-slate-600 flex items-center gap-1"><MapPin className="w-3 h-3" /> {b.address}</div>
                  <div className="text-sm text-slate-600 flex items-center gap-1"><Phone className="w-3 h-3" /> {b.customerPhone}</div>
                </div>
                <span className={`text-xs px-3 py-1.5 rounded-full font-medium self-start ${
                  b.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                  b.status === 'accepted' ? 'bg-blue-100 text-blue-700' :
                  b.status === 'completed' ? 'bg-green-100 text-green-700' :
                  'bg-red-100 text-red-700'
                }`}>{b.status.toUpperCase()}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
