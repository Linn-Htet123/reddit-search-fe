'use client';

import { SearchIcon } from 'lucide-react';

interface SearchSuggestionsProps {
   suggestions: string[];
   selectedIndex: number;
   onSelect: (value: string) => void;
   className?: string;
}

export function SearchSuggestions({ suggestions, selectedIndex, onSelect, className }: SearchSuggestionsProps) {
   if (!suggestions.length) return null;

   return (
      <ul
         id="suggestions-list"
         className={`mt-1 bg-background border rounded-md shadow-sm absolute z-10 max-w-2xl w-full 
                    max-h-80 overflow-y-auto scrollbar-hide ${className}`}
         role="listbox"
      >
         {suggestions.map((suggestion, index) => (
            <li
               key={suggestion}
               className={`flex items-center px-4 py-2 cursor-pointer hover:bg-muted ${
                  index === selectedIndex ? 'bg-muted' : ''
               }`}
               onClick={() => onSelect(suggestion)}
               role="option"
               aria-selected={index === selectedIndex}
            >
               <SearchIcon className="mr-3 h-4 w-4 text-gray-500" />
               {suggestion}
            </li>
         ))}
      </ul>
   );
}
