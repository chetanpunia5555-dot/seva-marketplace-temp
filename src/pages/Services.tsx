import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { useStore } from '../store/useStore';
import ServiceCard from '../components/ServiceCard';
import CategoryFilter from '../components/CategoryFilter';

export default function Services() {
  const { providers } = useStore();
  const [params, setParams] = useSearchParams();
  const cat = params.get('cat') || '';
  const [search, setSearch] = React.useState('');

  const filtered = providers.filter((p) => {
    if (cat && p.category !== cat) return false;
    if (search) {
      const q = search.toLowerCase();
      if (!(p.name + p.title + p.description + p.location).toLowerCase().includes(q)) return false;
    }
    return true;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-slate-900 mb-4">All Services & Workers</h1>

      <div className="flex flex-col md:flex-row gap-3 mb-6">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by name, skill, location..."
          className="flex-1 px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500"
        />
      </div>

      <div className="mb-6">
        <CategoryFilter
          selected={cat}
          onSelect={(c) => {
            if (c) setParams({ cat: c }); else setParams({});
          }}
        />
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-16 text-slate-500">
          <p className="text-lg">Koi worker nahi mila.</p>
          <p className="text-sm mt-1">Filter change karo ya pehle register karo.</p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((p) => (
            <ServiceCard key={p.id} p={p} />
          ))}
        </div>
      )}
    </div>
  );
}
