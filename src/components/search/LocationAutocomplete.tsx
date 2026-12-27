import React, { useEffect, useRef, useState } from 'react';
import { MapPin, X } from 'lucide-react';
import { LOCATION_SUGGESTIONS } from '@/data/locations';
import type { LocationSuggestion } from '@/types';
import { cn } from '@/lib/utils';

interface LocationAutocompleteProps {
  value: string;
  onChange: (value: string) => void;
  onSelectSuggestion?: (suggestion: LocationSuggestion) => void;
  placeholder?: string;
  className?: string;
}

export function LocationAutocomplete({
  value,
  onChange,
  onSelectSuggestion,
  placeholder = 'City, locality, or PIN code (e.g. Bengaluru, 400018)',
  className,
}: LocationAutocompleteProps) {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const containerRef = useRef<HTMLDivElement>(null);

  const filtered = LOCATION_SUGGESTIONS.filter((item) => {
    const q = value.trim().toLowerCase();
    if (!q) return item.tier === 'Metro' || item.tier === 'Tier 1';
    return (
      item.label.toLowerCase().includes(q) ||
      item.city.toLowerCase().includes(q) ||
      item.state.toLowerCase().includes(q) ||
      (item.locality && item.locality.toLowerCase().includes(q)) ||
      (item.pinCode && item.pinCode.includes(q))
    );
  }).slice(0, 7);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!open && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
      setOpen(true);
      return;
    }
    if (e.key === 'Escape') {
      setOpen(false);
      return;
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((i) => Math.min(i + 1, filtered.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === 'Enter' && open && activeIndex >= 0 && filtered[activeIndex]) {
      e.preventDefault();
      const chosen = filtered[activeIndex];
      onChange(chosen.locality ? `${chosen.locality}, ${chosen.city}` : chosen.city);
      onSelectSuggestion?.(chosen);
      setOpen(false);
    }
  };

  return (
    <div ref={containerRef} className={cn('relative w-full', className)}>
      <div className="relative flex items-center">
        <MapPin className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#77968B]" />
        <input
          type="text"
          value={value}
          onFocus={() => setOpen(true)}
          onChange={(e) => {
            onChange(e.target.value);
            setOpen(true);
            setActiveIndex(-1);
          }}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          aria-label="Search city, locality, or PIN code"
          aria-expanded={open}
          role="combobox"
          aria-autocomplete="list"
          className="h-12 w-full rounded-xl border border-[#142B35]/15 bg-white pl-10 pr-9 text-sm text-[#142B35] placeholder:text-[#263B43]/50 focus:border-[#142B35] focus:outline-none"
        />
        {value && (
          <button
            type="button"
            onClick={() => {
              onChange('');
              setOpen(true);
            }}
            aria-label="Clear location"
            className="absolute right-3 text-[#263B43]/50 hover:text-[#142B35] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {open && filtered.length > 0 && (
        <ul
          role="listbox"
          className="absolute left-0 right-0 z-40 mt-2 max-h-72 overflow-y-auto rounded-2xl border border-[#142B35]/12 bg-white p-1.5 shadow-xl"
        >
          {filtered.map((item, idx) => (
            <li key={item.label}>
              <button
                type="button"
                role="option"
                aria-selected={idx === activeIndex}
                onClick={() => {
                  onChange(item.locality ? `${item.locality}, ${item.city}` : item.city);
                  onSelectSuggestion?.(item);
                  setOpen(false);
                }}
                className={cn(
                  'flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm transition-colors cursor-pointer',
                  idx === activeIndex ? 'bg-[#F7F6F2] text-[#142B35]' : 'text-[#263B43] hover:bg-[#F7F6F2]'
                )}
              >
                <span className="flex items-center gap-2.5">
                  <MapPin className="h-3.5 w-3.5 text-[#77968B] shrink-0" />
                  <span className="font-medium">{item.label}</span>
                </span>
                <span className="rounded-full bg-[#142B35]/6 px-2 py-0.5 text-[10px] font-medium text-[#142B35]">
                  {item.tier}
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
