import React from "react";
import { Input } from "../ui/input";
import { Search as SearchIcon } from "lucide-react";

const Search = () => {
   return (
      <div className="relative">
         <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <SearchIcon className="h-5 w-5 text-muted-foreground" />
         </div>
         <Input
            id="search"
            name="search"
            className="block w-full pl-10 rounded-full"
            placeholder="Search..."
            type="search"
         />
      </div>
   );
};

export default Search;
