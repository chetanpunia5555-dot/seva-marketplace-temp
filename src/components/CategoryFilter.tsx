import { CATEGORIES } from '../data/mockData';

export default function CategoryFilter({ selected, onSelect }: { selected: string; onSelect: (c: string) => void }) {
  return (
    <div className="flex flex-wrap gap-2">
      <button
        onClick={() => onSelect('')}
        className={`px-3 py-1.5 rounded-full text-sm border transition ${
          selected === '' ? 'bg-brand-600 text-white border-brand-600' : 'bg-white text-slate-700 border-slate-200 hover:border-brand-400'
        }`}
      >
        All
      </button>
      {CATEGORIES.map((c) => (
        <button
          key={c.name}
          onClick={() => onSelect(c.name)}
          className={`px-3 py-1.5 rounded-full text-sm border transition flex items-center gap-1 ${
            selected === c.name ? 'bg-brand-600 text-white border-brand-600' : 'bg-white text-slate-700 border-slate-200 hover:border-brand-400'
          }`}
        >
          <span>{c.emoji}</span> {c.name}
        </button>
      ))}
    </div>
  );
}
