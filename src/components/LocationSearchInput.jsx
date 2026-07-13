import { useEffect, useRef, useState } from 'react';
import { searchPlaces } from '../utils/geocode';

export default function LocationSearchInput({ icon, placeholder, value, onSelect }) {
  const [query, setQuery] = useState(value || '');
  const [suggestions, setSuggestions] = useState([]);
  const [open, setOpen] = useState(false);
  const debounceRef = useRef(null);

  useEffect(() => {
    setQuery(value || '');
  }, [value]);

  const handleChange = (e) => {
    const v = e.target.value;
    setQuery(v);
    clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(async () => {
      const results = await searchPlaces(v);
      setSuggestions(results);
      setOpen(results.length > 0);
    }, 400);
  };

  const handlePick = (place) => {
    setQuery(place.label);
    setOpen(false);
    onSelect(place);
  };

  return (
    <div className="relative">
      <div className="flex items-center gap-3 border border-ink/10 rounded-lg px-4 py-3 bg-white">
        {icon}
        <input
          value={query}
          onChange={handleChange}
          onFocus={() => suggestions.length > 0 && setOpen(true)}
          placeholder={placeholder}
          className="flex-1 outline-none text-sm bg-transparent"
        />
      </div>
      {open && (
        <div className="absolute z-20 top-full left-0 right-0 mt-1 bg-white border border-ink/10 rounded-lg shadow-lg max-h-56 overflow-y-auto">
          {suggestions.map((s, i) => (
            <button
              type="button"
              key={i}
              onClick={() => handlePick(s)}
              className="block w-full text-left px-4 py-2.5 text-sm hover:bg-ink/5 truncate"
            >
              {s.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
