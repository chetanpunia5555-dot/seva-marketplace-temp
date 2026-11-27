import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../store/useStore';
import { type ServiceCategory } from '../types';
import { CATEGORIES } from '../data/mockData';

export default function RegisterProvider() {
  const { addProvider, login, user } = useStore();
  const navigate = useNavigate();

  const [form, setForm] = React.useState({
    name: user?.name || '',
    phone: '',
    email: user?.email || '',
    category: 'Cleaning' as ServiceCategory,
    title: '',
    description: '',
    price: 300,
    priceType: 'per_job' as 'per_hour' | 'per_job',
    experience: 1,
    location: '',
  });
  const [done, setDone] = React.useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.title || !form.location) {
      alert('Please fill all required fields');
      return;
    }
    addProvider({
      name: form.name,
      phone: form.phone,
      email: form.email,
      category: form.category,
      title: form.title,
      description: form.description,
      price: Number(form.price),
      priceType: form.priceType,
      experience: Number(form.experience),
      location: form.location,
      available: true,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(form.name)}`,
    });
    if (!user) login(form.name, form.email, 'provider');
    setDone(true);
  };

  if (done) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <div className="bg-white rounded-xl shadow p-8">
          <div className="text-5xl mb-4">🎉</div>
          <h2 className="text-2xl font-bold text-slate-900">Registration Successful!</h2>
          <p className="text-slate-600 mt-2">Aapka profile live ho gaya hai. Customers ab aapko book kar sakte hain.</p>
          <div className="flex gap-3 justify-center mt-6">
            <button onClick={() => navigate('/services')} className="px-6 py-2 bg-brand-600 text-white rounded-lg">View Services</button>
            <button onClick={() => navigate('/dashboard')} className="px-6 py-2 border border-slate-200 rounded-lg">My Dashboard</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-slate-900 mb-2">Register as Service Provider</h1>
      <p className="text-slate-600 mb-6">Apni skills, experience aur price set karo. Koi bhi register kar sakta hai!</p>

      <form onSubmit={submit} className="bg-white rounded-xl shadow-sm border border-slate-100 p-6 space-y-4">
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Full Name *</label>
            <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Phone *</label>
            <input required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
            <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Location / Area *</label>
            <input required value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })}
              placeholder="e.g. Noida Sector 12"
              className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500" />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Service Category *</label>
          <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value as ServiceCategory })}
            className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500">
            {CATEGORIES.map((c) => <option key={c.name} value={c.name}>{c.emoji} {c.name}</option>)}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Service Title *</label>
          <input required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })}
            placeholder="e.g. Expert Home Cleaning"
            className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500" />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Description</label>
          <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })}
            rows={3} placeholder="Apne kaam ke baare mein batao..."
            className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500" />
        </div>

        <div className="grid sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Your Price (₹) *</label>
            <input required type="number" min={0} value={form.price} onChange={(e) => setForm({ ...form, price: Number(e.target.value) })}
              className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Price Type</label>
            <select value={form.priceType} onChange={(e) => setForm({ ...form, priceType: e.target.value as any })}
              className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500">
              <option value="per_job">Per Job</option>
              <option value="per_hour">Per Hour</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Experience (yrs)</label>
            <input type="number" min={0} value={form.experience} onChange={(e) => setForm({ ...form, experience: Number(e.target.value) })}
              className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500" />
          </div>
        </div>

        <button type="submit" className="w-full py-3 bg-brand-600 text-white rounded-lg font-semibold hover:bg-brand-700">
          Register & Go Live
        </button>
      </form>
    </div>
  );
}
