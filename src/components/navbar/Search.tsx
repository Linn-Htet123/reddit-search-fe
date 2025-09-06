'use client';

import { useState, useCallback, useEffect, useRef } from 'react';
import { useDebounce } from 'use-debounce';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { SearchIcon, X } from 'lucide-react';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '../ui/tooltip';
import { SearchSuggestions } from './SearchSuggestion';
import { useTranslations } from 'next-intl';

const fetchSuggestions = async (query: string): Promise<string[]> => {
   await new Promise((resolve) => setTimeout(resolve, 300));
   const allSuggestions = [
      'React',
      'Redux',
      'Next.js',
      'TypeScript',
      'JavaScript',
      'Node.js',
      'Express',
      'MongoDB',
      'PostgreSQL',
      'GraphQL',
      'Vue.js',
      'Angular',
      'Svelte',
      'Tailwind CSS',
      'Sass',
      'Webpack',
      'Babel',
      'ESLint',
      'Jest',
      'Cypress',
   ];
   return allSuggestions.filter((suggestion) => suggestion.toLowerCase().includes(query.toLowerCase()));
};

interface SearchProps {
   placeholder?: string;
}

export default function Search({ placeholder = 'Search...' }: SearchProps) {
   const [query, setQuery] = useState('');
   const [debouncedQuery] = useDebounce(query, 300);
   const [suggestions, setSuggestions] = useState<string[]>([]);
   const [selectedIndex, setSelectedIndex] = useState(-1);
   const [isLoading, setIsLoading] = useState(false);
   const [isFocused, setIsFocused] = useState(false);
   const t = useTranslations();
   const containerRef = useRef<HTMLDivElement>(null);

   const fetchSuggestionsCallback = useCallback(async (q: string) => {
      if (q.trim() === '') {
         setSuggestions([]);
         return;
      }
      setIsLoading(true);
      const results = await fetchSuggestions(q);
      setSuggestions(results);
      setIsLoading(false);
   }, []);

   useEffect(() => {
      if (debouncedQuery && isFocused) {
         fetchSuggestionsCallback(debouncedQuery);
      } else {
         setSuggestions([]);
      }
   }, [debouncedQuery, fetchSuggestionsCallback, isFocused]);

   useEffect(() => {
      const handleClickOutside = (event: MouseEvent) => {
         if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
            setIsFocused(false);
         }
      };
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
   }, []);

   const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const newValue = e.target.value;
      setQuery(newValue);
      setSelectedIndex(-1);
   };

   const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === 'ArrowDown') {
         e.preventDefault();
         setSelectedIndex((prev) => (prev < suggestions.length - 1 ? prev + 1 : prev));
      } else if (e.key === 'ArrowUp') {
         e.preventDefault();
         setSelectedIndex((prev) => (prev > 0 ? prev - 1 : -1));
      } else if (e.key === 'Enter' && selectedIndex >= 0) {
         setQuery(suggestions[selectedIndex]);
         setSuggestions([]);
         setSelectedIndex(-1);
      } else if (e.key === 'Escape') {
         setSuggestions([]);
         setSelectedIndex(-1);
      }
   };

   const handleSuggestionClick = (suggestion: string) => {
      setQuery(suggestion);
      setSuggestions([]);
      setSelectedIndex(-1);
   };

   const handleFocus = () => {
      setIsFocused(true);
   };

   const clearInput = () => {
      setQuery('');
      setSuggestions([]);
      setSelectedIndex(-1);
   };

   const performSearch = () => {
      if (query.trim()) {
         // console.log('Searching for:', query);
      }
   };

   return (
      <div ref={containerRef} className="relative w-full max-w-2xl mx-auto">
         <div className="relative flex items-center w-full">
            <SearchIcon className="absolute left-4 h-5 w-5 text-gray-600 dark:text-gray-300" />
            <Input
               type="text"
               placeholder={placeholder}
               value={query}
               onChange={handleInputChange}
               onKeyDown={handleKeyDown}
               onFocus={handleFocus}
               className="w-full h-10 pl-12 pr-20 border border-input rounded-full focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
               aria-label="Search input"
               aria-autocomplete="list"
               aria-controls="suggestions-list"
               aria-expanded={suggestions.length > 0}
            />

            {query && (
               <Button
                  variant="ghost"
                  size="icon"
                  onClick={clearInput}
                  className="absolute rounded-full right-16 p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-200 dark:text-gray-400 dark:hover:text-gray-200"
               >
                  <X className="h-4 w-4" />
               </Button>
            )}

            <TooltipProvider>
               <Tooltip>
                  <TooltipTrigger asChild>
                     <Button
                        size="icon"
                        className="absolute right-0 h-10 w-16 flex-shrink-0 rounded-r-full border border-gray-300 bg-gray-100 hover:bg-gray-200 dark:border-gray-700 dark:bg-gray-800 dark:hover:bg-gray-700"
                        aria-label={t('search-button')}
                        onClick={performSearch}
                     >
                        <SearchIcon className="h-5 w-5 text-gray-600 dark:text-gray-300" />
                     </Button>
                  </TooltipTrigger>
                  <TooltipContent>
                     <p>{t('search-button')}</p>
                  </TooltipContent>
               </Tooltip>
            </TooltipProvider>
         </div>

         {isLoading && isFocused && (
            <div
               className="text-center mt-1 p-2 bg-background border rounded-md shadow-sm absolute z-10 max-w-2xl w-full"
               aria-live="polite"
            >
               Loading...
            </div>
         )}

         {!isLoading && isFocused && (
            <SearchSuggestions
               suggestions={suggestions}
               selectedIndex={selectedIndex}
               onSelect={handleSuggestionClick}
               className="absolute z-10 mt-1 w-full max-w-2xl overflow-y-auto rounded-md border bg-background shadow-sm"
            />
         )}
      </div>
   );
}
