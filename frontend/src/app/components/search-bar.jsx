'use client';

import { Search } from 'lucide-react';

export default function SearchBar({ value, onChange }) {
  return (
    <div className="relative w-full max-w-md flex-1">
      <Search className="absolute  flex-1 left-3 top-1/2 -translate-y-1/2 transform text-gray-400 h-4 w-4" />
      <input
        type="text"
        placeholder="Search for..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="bg-white w-full pl-10 pr-4 py-2 border border-gray-300 rounded-full shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>
  );
}