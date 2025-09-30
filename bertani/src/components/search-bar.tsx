"use client";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";
import { FC, useEffect, useState } from "react";
import { useDebounce } from "use-debounce";
import { useQueryState } from "nuqs";
import { cn } from "@/lib/utils";

interface SearchBarProps {
  className?: string;
  input: (value: string) => void;
}

const SearchBar: FC<SearchBarProps> = ({ className, input }) => {
  const [search, setSearch] = useQueryState("search", {
    defaultValue: "",
  });
  const [debouncedValue] = useDebounce(search, 500);

  useEffect(() => {
    input(search);
  }, [search, input]);
  return (
    <div className={cn("flex items-center space-x-2 ", className)}>
      <div className="relative w-full">
        <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none ">
          <Search className="text-gray-500 h-5 w-5 " />
        </div>
        <Input
          type="text"
          placeholder="Search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="px-10 bg-white"
        />
      </div>
    </div>
  );
};

export default SearchBar;
