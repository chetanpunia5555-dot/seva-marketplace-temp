import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../store/useStore';

export default function Login() {
  const { login } = useStore();
  const navigate = useNavigate();
  const [name, setName] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [role, setRole] = React.useState<'customer' | 'provider'>('customer');

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name) { alert('Name required'); return; }
    login(name, email, role);
    navigate(role === 'provider' ? '/dashboard' : '/');
  };

  return (
    <div className="max-w-md mx-auto px-4 py-16">
      <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-8">
        <h1 className="text-2xl font-bold text-slate-900 mb-2">Login / Register</h1>
        <p className="text-slate-600 mb-6 text-sm">Demo mode: any name works.</p>
        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Name *</label>
            <input required value={name} onChange={(e) => setName(e.target.value)}
              className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">I am a</label>
            <select value={role} onChange={(e) => setRole(e.target.value as any)}
              className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500">
              <option value="customer">Customer (need services)</option>
              <option value="provider">Service Provider (worker)</option>
            </select>
          </div>
          <button type="submit" className="w-full py-2.5 bg-brand-600 text-white rounded-lg font-semibold hover:bg-brand-700">
            Continue
          </button>
        </form>
      </div>
    </div>
  );
}
