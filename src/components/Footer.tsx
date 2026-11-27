import { Wrench } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 mt-16">
      <div className="max-w-7xl mx-auto px-4 py-10 grid md:grid-cols-3 gap-8">
        <div>
          <div className="flex items-center gap-2 font-bold text-xl text-white mb-3">
            <Wrench className="w-6 h-6" /> Seva Marketplace
          </div>
          <p className="text-sm">Local services & skilled workers ka marketplace. Koi bhi register karke apna kaam aur price list kar sakta hai.</p>
        </div>
        <div>
          <h4 className="font-semibold text-white mb-3">Categories</h4>
          <ul className="text-sm space-y-1">
            <li>Cleaning (Jhadu-Pocha)</li>
            <li>Plumbing & Electrical</li>
            <li>Carpentry (Mistri)</li>
            <li>Milk Delivery & Cooking</li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-white mb-3">Contact</h4>
          <p className="text-sm">support@sevamarketplace.com</p>
          <p className="text-sm">+91 98765 43210</p>
        </div>
      </div>
      <div className="border-t border-slate-800 text-center text-xs py-4 text-slate-500">
        © 2026 Seva Marketplace. All rights reserved.
      </div>
    </footer>
  );
}
