import { useState } from 'react';

export default function SearchFilter({ onSearch }) {
  const [query, setQuery] = useState('');
  return (
    <div className="flex gap-2 items-center my-4">
      <input
        type="text"
        className="px-4 py-2 rounded-lg border border-gold bg-black text-white"
        placeholder="Search teams or players..."
        value={query}
        onChange={e => setQuery(e.target.value)}
      />
      <button
        className="bg-gold text-black px-4 py-2 rounded-lg font-bold"
        onClick={() => onSearch(query)}
      >
        Search
      </button>
    </div>
  );
}
