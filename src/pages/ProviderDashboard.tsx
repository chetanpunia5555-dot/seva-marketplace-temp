import { useStore } from '../store/useStore';
import { Calendar, Phone, MapPin, CheckCircle } from 'lucide-react';

export default function ProviderDashboard() {
  const { bookings, updateBookingStatus, providers, user } = useStore();

  // Find provider record matching logged-in user (by name) if any
  const myProvider = providers.find((p) => p.name === user?.name);
  const myBookings = myProvider
    ? bookings.filter((b) => b.providerId === myProvider.id)
    : bookings;

  const stats = {
    total: myBookings.length,
    pending: myBookings.filter((b) => b.status === 'pending').length,
    completed: myBookings.filter((b) => b.status === 'completed').length,
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-slate-900 mb-2">Provider Dashboard</h1>
      <p className="text-slate-600 mb-6">
        {myProvider ? `Welcome, ${myProvider.name} (${myProvider.category})` : 'All incoming bookings (demo view)'}
      </p>

      <div className="grid sm:grid-cols-3 gap-4 mb-8">
        <div className="bg-white rounded-xl p-5 border border-slate-100">
          <div className="text-sm text-slate-500">Total Bookings</div>
          <div className="text-3xl font-bold text-slate-900 mt-1">{stats.total}</div>
        </div>
        <div className="bg-white rounded-xl p-5 border border-slate-100">
          <div className="text-sm text-slate-500">Pending</div>
          <div className="text-3xl font-bold text-yellow-600 mt-1">{stats.pending}</div>
        </div>
        <div className="bg-white rounded-xl p-5 border border-slate-100">
          <div className="text-sm text-slate-500">Completed</div>
          <div className="text-3xl font-bold text-green-600 mt-1">{stats.completed}</div>
        </div>
      </div>

      <h2 className="text-lg font-semibold text-slate-900 mb-4">Incoming Requests</h2>
      {myBookings.length === 0 ? (
        <div className="text-center py-12 text-slate-500 bg-white rounded-xl border border-slate-100">
          No bookings yet.
        </div>
      ) : (
        <div className="space-y-4">
          {myBookings.map((b) => (
            <div key={b.id} className="bg-white rounded-xl border border-slate-100 p-5">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div>
                  <div className="font-semibold text-slate-900">{b.customerName}</div>
                  <div className="text-sm text-slate-600 flex items-center gap-1"><Phone className="w-3 h-3" /> {b.customerPhone}</div>
                  <div className="text-sm text-slate-600 flex items-center gap-1"><MapPin className="w-3 h-3" /> {b.address}</div>
                  <div className="text-sm text-slate-600 flex items-center gap-1"><Calendar className="w-3 h-3" /> {b.date} {b.time}</div>
                  {b.notes && <div className="text-xs text-slate-500 mt-1">Note: {b.notes}</div>}
                </div>
                <div className="flex items-center gap-2">
                  <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                    b.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                    b.status === 'accepted' ? 'bg-blue-100 text-blue-700' :
                    b.status === 'completed' ? 'bg-green-100 text-green-700' :
                    'bg-red-100 text-red-700'
                  }`}>{b.status}</span>
                  {b.status === 'pending' && (
                    <>
                      <button onClick={() => updateBookingStatus(b.id, 'accepted')} className="px-3 py-1.5 bg-blue-600 text-white rounded-md text-sm hover:bg-blue-700">Accept</button>
                      <button onClick={() => updateBookingStatus(b.id, 'cancelled')} className="px-3 py-1.5 bg-red-100 text-red-700 rounded-md text-sm hover:bg-red-200">Reject</button>
                    </>
                  )}
                  {b.status === 'accepted' && (
                    <button onClick={() => updateBookingStatus(b.id, 'completed')} className="flex items-center gap-1 px-3 py-1.5 bg-green-600 text-white rounded-md text-sm hover:bg-green-700">
                      <CheckCircle className="w-4 h-4" /> Mark Complete
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
