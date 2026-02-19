import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X, ArrowRight } from "lucide-react";
import { useGlobalSearch, categoryLabels } from "@/hooks/useGlobalSearch";
import { SearchResult } from "@/data/searchIndex";

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const navigate = useNavigate();
  const inputRef = useRef<HTMLInputElement>(null);
  const { query, setQuery, groupedResults, isSearching, totalResults, clearSearch } = useGlobalSearch();
  const [selectedIndex, setSelectedIndex] = useState(0);

  // Focus input when modal opens
  useEffect(() => {
    if (isOpen && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  // Reset on close
  useEffect(() => {
    if (!isOpen) {
      clearSearch();
      setSelectedIndex(0);
    }
  }, [isOpen, clearSearch]);

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;

      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex(prev => Math.min(prev + 1, totalResults - 1));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex(prev => Math.max(prev - 1, 0));
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose, totalResults]);

  const handleResultClick = (result: SearchResult) => {
    if (result.url) {
      navigate(result.url);
    }
    onClose();
  };

  const allResults = Object.values(groupedResults).flat();

  const renderResults = () => {
    if (!isSearching) {
      return (
        <div className="py-12 text-center text-muted-foreground">
          <Search size={48} className="mx-auto mb-4 opacity-30" />
          <p>Escribe al menos 2 caracteres para buscar</p>
        </div>
      );
    }

    if (totalResults === 0) {
      return (
        <div className="py-12 text-center text-muted-foreground">
          <p className="text-lg">No se encontraron resultados</p>
          <p className="mt-2 text-sm">Intenta con otras palabras</p>
        </div>
      );
    }

    const categories = Object.entries(groupedResults).filter(([, items]) => items.length > 0);

    return (
      <div className="py-4 space-y-6">
        {categories.map(([type, items]) => {
          const typeKey = type as SearchResult['type'];
          const { label, icon } = categoryLabels[typeKey];

          return (
            <div key={type}>
              <h3 className="px-4 mb-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider flex items-center gap-2">
                <span>{icon}</span>
                {label}
                <span className="text-muted-foreground/60">({items.length})</span>
              </h3>
              <div className="space-y-1">
                {items.map((result, idx) => {
                  const globalIndex = allResults.findIndex(r => r.id === result.id && r.type === result.type);
                  const isSelected = globalIndex === selectedIndex;

                  return (
                    <motion.button
                      key={`${result.type}-${result.id}`}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      onClick={() => handleResultClick(result)}
                      className={`w-full flex items-center gap-4 px-4 py-3 text-left transition-colors rounded-lg ${
                        isSelected
                          ? "bg-primary/10 text-foreground"
                          : "hover:bg-muted/50"
                      }`}
                    >
                      {result.image && (
                        <div className="w-12 h-12 rounded-lg overflow-hidden flex-shrink-0 bg-muted">
                          <img
                            src={result.image}
                            alt={result.title}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      )}
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-foreground truncate">
                          {result.title}
                        </p>
                        {result.subtitle && (
                          <p className="text-sm text-muted-foreground truncate">
                            {result.subtitle}
                          </p>
                        )}
                      </div>
                      {result.price && (
                        <span className="text-sm font-medium text-primary flex-shrink-0">
                          {result.price}
                        </span>
                      )}
                      <ArrowRight size={16} className="text-muted-foreground flex-shrink-0" />
                    </motion.button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60] flex items-start justify-center pt-20 md:pt-32 px-4"
          onClick={onClose}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-foreground/60 backdrop-blur-sm" />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl bg-card rounded-2xl shadow-2xl overflow-hidden"
          >
            {/* Search Input */}
            <div className="flex items-center gap-4 px-6 py-4 border-b border-border">
              <Search size={20} className="text-muted-foreground flex-shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar en ONE Somos Uno..."
                className="flex-1 bg-transparent text-lg text-foreground placeholder:text-muted-foreground focus:outline-none"
              />
              {query && (
                <button
                  onClick={() => setQuery("")}
                  className="p-1 hover:bg-muted rounded-full transition-colors"
                >
                  <X size={18} className="text-muted-foreground" />
                </button>
              )}
              <button
                onClick={onClose}
                className="px-3 py-1 text-xs font-medium text-muted-foreground bg-muted rounded-md hover:bg-muted/80 transition-colors"
              >
                ESC
              </button>
            </div>

            {/* Results */}
            <div className="max-h-[60vh] overflow-y-auto">
              {renderResults()}
            </div>

            {/* Footer hint */}
            {totalResults > 0 && (
              <div className="px-4 py-3 border-t border-border bg-muted/30 text-xs text-muted-foreground text-center">
                Presiona <kbd className="px-1.5 py-0.5 bg-muted rounded text-foreground">↑</kbd> <kbd className="px-1.5 py-0.5 bg-muted rounded text-foreground">↓</kbd> para navegar · <kbd className="px-1.5 py-0.5 bg-muted rounded text-foreground">Enter</kbd> para seleccionar
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
