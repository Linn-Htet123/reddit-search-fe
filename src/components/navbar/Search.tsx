"use client";

import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { Button } from "../ui/button";
import { Loader2, Search as SearchIcon } from "lucide-react";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "../ui/tooltip";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "../ui/command";

type SearchProps = {
   placeholder?: string;
   autoFocus?: boolean;
   className?: string;
   onSubmit?: () => void;
};

type Suggestion = {
   id: string;
   type: "question" | "subject" | "answer";
   text: string;
};

const SUGGESTIONS: Suggestion[] = [
   { id: "1", type: "question", text: "How to use Next.js 15 with React Server Components?" },
   { id: "2", type: "subject", text: "Advanced Tailwind CSS" },
   { id: "3", type: "question", text: "What are the benefits of using Shadcn UI?" },
   { id: "4", type: "answer", text: "Server Actions allow you to run code on the server directly..." },
   { id: "5", type: "subject", text: "JavaScript Algorithms" },
   { id: "6", type: "question", text: "How to manage state in Next.js?" },
   { id: "7", type: "subject", text: "React Hooks Deep Dive" },
   { id: "8", type: "question", text: "Styling strategies in modern web development" },
];

const Search = ({ placeholder = "Search...", autoFocus = false, className = "", onSubmit }: SearchProps) => {
   const [query, setQuery] = useState("");
   const [suggestions, setSuggestions] = useState<Suggestion[]>(SUGGESTIONS);
   const [isLoading, setIsLoading] = useState(false);
   const [isListVisible, setListVisible] = useState(false);
   const router = useRouter();
   const containerRef = useRef<HTMLDivElement>(null);

   useEffect(() => {
      const debounceTimeout = setTimeout(() => {
         if (query.length > 0) {
            setIsLoading(true);
            setTimeout(() => {
               const filteredSuggestions = SUGGESTIONS.filter((item) =>
                  item.text.toLowerCase().includes(query.toLowerCase())
               );
               setSuggestions(filteredSuggestions);
               setIsLoading(false);
            }, 500);
         } else {
            setSuggestions([]);
         }
      }, 300);

      return () => clearTimeout(debounceTimeout);
   }, [query]);

   useEffect(() => {
      const handleClickOutside = (event: MouseEvent) => {
         if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
            setListVisible(false);
         }
      };
      document.addEventListener("mousedown", handleClickOutside);
      return () => document.removeEventListener("mousedown", handleClickOutside);
   }, []);

   const performSearch = () => {
      if (!query) return;
      setListVisible(false);
      onSubmit?.();
      router.push(`/search?q=${encodeURIComponent(query)}`);
   };

   const handleSelect = (suggestionText: string) => {
      setQuery(suggestionText); // Update input text on select
      setListVisible(false);
      router.push(`/search?q=${encodeURIComponent(suggestionText)}`);
      onSubmit?.();
   };

   const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === "Enter") {
         performSearch();
      }
   };

   return (
      <div ref={containerRef} className={`flex w-full max-w-xl items-start ${className}`}>
         <Command className="relative flex-grow rounded-l-full border border-r-0 border-gray-300 bg-white dark:border-gray-700 dark:bg-black">
            <div className="relative flex items-center">
               <CommandInput
                  value={query}
                  onValueChange={setQuery}
                  onFocus={() => setListVisible(true)}
                  onKeyDown={handleKeyDown}
                  placeholder={placeholder}
                  autoFocus={autoFocus}
                  className="h-16 w-full rounded-l-full bg-transparent pl-4 pr-10 text-base focus:outline-none"
               />
               {isLoading && (
                  <Loader2 className="absolute right-3 top-1/2 h-5 w-5 -translate-y-1/2 animate-spin text-gray-500" />
               )}
            </div>

            {isListVisible && (
               <div className="absolute top-full z-50 mt-2 w-full">
                  <CommandList className="rounded-md border bg-popover text-popover-foreground shadow-md">
                     {!isLoading && suggestions.length === 0 && <CommandEmpty>No results found.</CommandEmpty>}
                     {suggestions.length > 0 && (
                        <CommandGroup>
                           {suggestions.map((item) => (
                              <CommandItem
                                 key={item.id}
                                 value={item.text}
                                 onSelect={() => handleSelect(item.text)}
                                 className="cursor-pointer"
                              >
                                 {item.text}
                              </CommandItem>
                           ))}
                        </CommandGroup>
                     )}
                  </CommandList>
               </div>
            )}
         </Command>

         <TooltipProvider>
            <Tooltip>
               <TooltipTrigger asChild>
                  <Button
                     size="icon"
                     className="h-9.5 w-16 flex-shrink-0 rounded-r-full border border-gray-300 bg-gray-100 hover:bg-gray-200 dark:border-gray-700 dark:bg-gray-800 dark:hover:bg-gray-700"
                     aria-label="Search"
                     onClick={performSearch}
                  >
                     <SearchIcon className="h-5 w-5 text-gray-600 dark:text-gray-300" />
                  </Button>
               </TooltipTrigger>
               <TooltipContent>
                  <p>Search</p>
               </TooltipContent>
            </Tooltip>
         </TooltipProvider>
      </div>
   );
};

export default Search;
