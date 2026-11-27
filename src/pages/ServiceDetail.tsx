import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useStore } from '../store/useStore';
import { Star, MapPin, Award, IndianRupee, Phone, Mail } from 'lucide-react';

export default function ServiceDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getProvider, addBooking, user } = useStore();
  const p = id ? getProvider(id) : undefined;

  const [form, setForm] = React.useState({
    customerName: user?.name || '',
    customerPhone: '',
    address: '',
    date: '',
    time: '',
    notes: '',
  });
  const [done, setDone] = React.useState(false);

  if (!p) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <p className="text-slate-500">Worker not found.</p>
        <button onClick={() => navigate('/services')} className="mt-4 text-brand-600">← Back to services</button>
      </div>
    );
  }

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.customerName || !form.customerPhone || !form.address || !form.date) {
      alert('Please fill all required fields');
      return;
    }
    addBooking({
      providerId: p.id,
      providerName: p.name,
      category: p.category,
      customerName: form.customerName,
      customerPhone: form.customerPhone,
      address: form.address,
      date: form.date,
      time: form.time,
      notes: form.notes,
    });
    setDone(true);
  };

  if (done) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <div className="bg-white rounded-xl shadow p-8">
          <div className="text-5xl mb-4">✅</div>
          <h2 className="text-2xl font-bold text-slate-900">Booking Confirmed!</h2>
          <p className="text-slate-600 mt-2">
            {p.name} ko aapki request bhej di gayi hai. Woh jald hi contact karenge.
          </p>
          <button onClick={() => navigate('/bookings')} className="mt-6 px-6 py-2 bg-brand-600 text-white rounded-lg">
            View My Bookings
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 grid md:grid-cols-3 gap-8">
      <div className="md:col-span-2">
        <button onClick={() => navigate(-1)} className="text-sm text-brand-600 mb-4">← Back</button>
        <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6">
          <div className="flex items-start gap-4">
            <img src={p.avatar} alt={p.name} className="w-20 h-20 rounded-full bg-slate-100" />
            <div className="flex-1">
              <h1 className="text-2xl font-bold text-slate-900">{p.name}</h1>
              <p className="text-brand-600 font-medium">{p.title}</p>
              <div className="flex flex-wrap items-center gap-4 mt-2 text-sm text-slate-600">
                <span className="flex items-center gap-1"><Star className="w-4 h-4 text-yellow-500 fill-yellow-500" /> {p.rating || 'New'} ({p.reviews} reviews)</span>
                <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> {p.location}</span>
                <span className="flex items-center gap-1"><Award className="w-4 h-4" /> {p.experience} yrs exp</span>
              </div>
            </div>
          </div>

          <div className="mt-6">
            <h3 className="font-semibold text-slate-900">About</h3>
            <p className="text-slate-600 mt-2">{p.description}</p>
          </div>

          <div className="mt-6 grid sm:grid-cols-2 gap-4">
            <div className="bg-slate-50 rounded-lg p-4">
              <div className="text-xs text-slate-500">Category</div>
              <div className="font-medium">{p.category}</div>
            </div>
            <div className="bg-slate-50 rounded-lg p-4">
              <div className="text-xs text-slate-500">Price</div>
              <div className="font-medium text-brand-600 flex items-center gap-1">
                <IndianRupee className="w-4 h-4" />{p.price} / {p.priceType === 'per_hour' ? 'hour' : 'job'}
              </div>
            </div>
            <div className="bg-slate-50 rounded-lg p-4">
              <div className="text-xs text-slate-500">Phone</div>
              <div className="font-medium flex items-center gap-1"><Phone className="w-4 h-4" /> {p.phone}</div>
            </div>
            <div className="bg-slate-50 rounded-lg p-4">
              <div className="text-xs text-slate-500">Email</div>
              <div className="font-medium flex items-center gap-1 text-sm"><Mail className="w-4 h-4" /> {p.email}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Booking form */}
      <div>
        <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6 sticky top-20">
          <h2 className="text-lg font-bold text-slate-900 mb-4">Book this service</h2>
          <form onSubmit={submit} className="space-y-3">
            <input
              required
              placeholder="Your Name *"
              value={form.customerName}
              onChange={(e) => setForm({ ...form, customerName: e.target.value })}
              className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500"
            />
            <input
              required
              placeholder="Phone Number *"
              value={form.customerPhone}
              onChange={(e) => setForm({ ...form, customerPhone: e.target.value })}
              className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500"
            />
            <textarea
              required
              placeholder="Full Address *"
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              rows={2}
              className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500"
            />
            <div className="grid grid-cols-2 gap-2">
              <input
                required
                type="date"
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
                className="px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500"
              />
              <input
                type="time"
                value={form.time}
                onChange={(e) => setForm({ ...form, time: e.target.value })}
                className="px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500"
              />
            </div>
            <textarea
              placeholder="Additional notes (optional)"
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
              rows={2}
              className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500"
            />
            <button type="submit" className="w-full py-2.5 bg-brand-600 text-white rounded-lg font-semibold hover:bg-brand-700">
              Confirm Booking
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
