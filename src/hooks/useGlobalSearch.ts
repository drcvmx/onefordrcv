import { useState, useMemo, useCallback } from "react";
import { searchIndex, SearchResult } from "@/data/searchIndex";

interface GroupedResults {
  product: SearchResult[];
  therapy: SearchResult[];
  guide: SearchResult[];
  course: SearchResult[];
  video: SearchResult[];
  retreat: SearchResult[];
}

interface UseGlobalSearchReturn {
  query: string;
  setQuery: (query: string) => void;
  results: SearchResult[];
  groupedResults: GroupedResults;
  isSearching: boolean;
  totalResults: number;
  clearSearch: () => void;
}

// Simple fuzzy search - matches if query terms are found in search text
function fuzzyMatch(searchText: string, query: string): boolean {
  const normalizedQuery = query.toLowerCase().trim();
  const terms = normalizedQuery.split(/\s+/).filter(t => t.length > 1);
  
  if (terms.length === 0) return false;
  
  // Check if all terms are found in the search text
  return terms.every(term => {
    // Direct match
    if (searchText.includes(term)) return true;
    
    // Fuzzy match - allow 1 character difference for terms > 3 chars
    if (term.length > 3) {
      const words = searchText.split(/\s+/);
      return words.some(word => {
        if (Math.abs(word.length - term.length) > 2) return false;
        let differences = 0;
        const minLen = Math.min(word.length, term.length);
        for (let i = 0; i < minLen; i++) {
          if (word[i] !== term[i]) differences++;
          if (differences > 1) return false;
        }
        return differences <= 1;
      });
    }
    
    return false;
  });
}

export function useGlobalSearch(): UseGlobalSearchReturn {
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    if (query.trim().length < 2) return [];
    
    return searchIndex
      .filter(item => fuzzyMatch(item.searchText, query))
      .slice(0, 20); // Limit total results
  }, [query]);

  const groupedResults = useMemo(() => {
    const groups: GroupedResults = {
      product: [],
      therapy: [],
      guide: [],
      course: [],
      video: [],
      retreat: []
    };

    results.forEach(result => {
      if (groups[result.type].length < 4) { // Max 4 per category
        groups[result.type].push(result);
      }
    });

    return groups;
  }, [results]);

  const clearSearch = useCallback(() => {
    setQuery("");
  }, []);

  return {
    query,
    setQuery,
    results,
    groupedResults,
    isSearching: query.length >= 2,
    totalResults: results.length,
    clearSearch
  };
}

// Category labels in Spanish
export const categoryLabels: Record<SearchResult['type'], { label: string; icon: string }> = {
  product: { label: "Productos", icon: "📿" },
  therapy: { label: "Terapias", icon: "🙏" },
  guide: { label: "Guía Espiritual", icon: "📖" },
  course: { label: "Escuela", icon: "🎓" },
  video: { label: "Comunidad", icon: "🎬" },
  retreat: { label: "Retiros", icon: "🏔️" }
};
