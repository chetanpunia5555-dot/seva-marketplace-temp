import React from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../store/useStore';
import { CATEGORIES } from '../data/mockData';
import ServiceCard from '../components/ServiceCard';
import { Search, ArrowRight, ShieldCheck, Clock, Wallet } from 'lucide-react';

export default function Home() {
  const { providers } = useStore();
  const [q, setQ] = React.useState('');
  const featured = providers.slice(0, 6);

  const filtered = q
    ? providers.filter((p) =>
        (p.name + p.title + p.category + p.description + p.location).toLowerCase().includes(q.toLowerCase())
      )
    : [];

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-brand-600 to-brand-700 text-white">
        <div className="max-w-7xl mx-auto px-4 py-16 md:py-24">
          <h1 className="text-3xl md:text-5xl font-bold leading-tight">
            Ghar ka kaam, ek click mein.
          </h1>
          <p className="mt-4 text-lg text-blue-100 max-w-2xl">
            Jhadu-pocha, plumbing, bijli, mistri, doodh delivery — verified local workers ka marketplace. Apna price set karo, apna kaam book karo.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-3 max-w-2xl">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search service, worker, location..."
                className="w-full pl-10 pr-4 py-3 rounded-lg text-slate-900 focus:outline-none"
              />
            </div>
            <Link to="/services" className="px-6 py-3 bg-white text-brand-700 font-semibold rounded-lg hover:bg-blue-50 flex items-center justify-center gap-2">
              Browse All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {q && filtered.length > 0 && (
            <div className="mt-4 bg-white rounded-lg shadow-lg max-w-2xl divide-y divide-slate-100">
              {filtered.slice(0, 5).map((p) => (
                <Link key={p.id} to={`/services/${p.id}`} className="block px-4 py-3 hover:bg-slate-50 text-slate-900">
                  <span className="font-medium">{p.name}</span> <span className="text-slate-500 text-sm">— {p.category} · {p.location}</span>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold text-slate-900 mb-6">Popular Categories</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {CATEGORIES.map((c) => (
            <Link
              key={c.name}
              to={`/services?cat=${encodeURIComponent(c.name)}`}
              className="bg-white rounded-xl p-4 text-center hover:shadow-md transition border border-slate-100"
            >
              <div className="text-3xl">{c.emoji}</div>
              <div className="font-semibold text-slate-900 mt-2 text-sm">{c.name}</div>
              <div className="text-xs text-slate-500 mt-1">{c.desc}</div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-slate-900">Featured Workers</h2>
          <Link to="/services" className="text-brand-600 font-medium hover:underline">View all →</Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {featured.map((p) => (
            <ServiceCard key={p.id} p={p} />
          ))}
        </div>
      </section>

      {/* Why us */}
      <section className="bg-white py-12">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-3 gap-8 text-center">
          <div>
            <ShieldCheck className="w-10 h-10 mx-auto text-brand-600" />
            <h3 className="font-semibold mt-3">Verified Workers</h3>
            <p className="text-sm text-slate-600 mt-1">Background checked, rated by customers.</p>
          </div>
          <div>
            <Wallet className="w-10 h-10 mx-auto text-brand-600" />
            <h3 className="font-semibold mt-3">Transparent Pricing</h3>
            <p className="text-sm text-slate-600 mt-1">Worker khud apna price set karta hai. No hidden charges.</p>
          </div>
          <div>
            <Clock className="w-10 h-10 mx-auto text-brand-600" />
            <h3 className="font-semibold mt-3">Quick Booking</h3>
            <p className="text-sm text-slate-600 mt-1">Minutes mein book karo, same day service.</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-4 py-12 text-center">
        <h2 className="text-2xl font-bold text-slate-900">Kaam karne wale ho? Register karo!</h2>
        <p className="text-slate-600 mt-2">Apni skills list karo, apna price set karo, aur customers se direct connect karo.</p>
        <Link to="/register-provider" className="inline-block mt-5 px-6 py-3 bg-brand-600 text-white rounded-lg font-semibold hover:bg-brand-700">
          Become a Provider
        </Link>
      </section>
    </div>
  );
}
