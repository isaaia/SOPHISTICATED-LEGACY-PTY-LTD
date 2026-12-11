import { useMemo, useState } from 'react';
import { Check, Plus, Search, X } from 'lucide-react';
import { CategoryFilter, Product, SortOption } from '../types';
import { ProductVisual } from './ProductVisual';

interface CatalogSectionProps {
  products: Product[];
  selectedCategory: CategoryFilter;
  onSelectCategory: (cat: CategoryFilter) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onQuickAdd: (product: Product) => void;
  onInspectProduct: (product: Product) => void;
}

const CATEGORIES: CategoryFilter[] = ['All', 'Computers', 'Phones', 'Cables'];

export function CatalogSection({
  products,
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  onQuickAdd,
  onInspectProduct,
}: CatalogSectionProps) {
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const list = products.filter((item) => {
      const matchesCategory =
        selectedCategory === 'All' || item.category === selectedCategory;

      if (!matchesCategory) return false;
      if (!query) return true;

      const haystack = [
        item.name,
        item.category,
        item.sku,
        item.shortDesc,
        ...item.specs.map((s) => `${s.label} ${s.value}`),
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(query);
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return [...list].sort((a, b) => Number(b.featured) - Number(a.featured));
  }, [products, selectedCategory, searchQuery, sortBy]);

  const handleAdd = (product: Product) => {
    onQuickAdd(product);
    setJustAddedId(product.id);
    window.setTimeout(() => {
      setJustAddedId((curr) => (curr === product.id ? null : curr));
    }, 1200);
  };

  return (
    <section id="catalog" className="py-12 lg:py-16">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading & Count */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#111317]">
              Product Catalog
            </h2>
            <p className="text-sm text-[#5C6370] mt-1">
              Computers · Smartphones · Certified Cables
            </p>
          </div>
          <p className="text-xs font-mono tabular-nums text-[#5C6370]">
            Showing {filteredProducts.length} of {products.length} items
          </p>
        </div>

        {/* Search, Category Filter Tabs & Sort Toolbar */}
        <div className="bg-white border border-[#E2E5E9] rounded-lg p-4 mb-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {/* Interactive Category Segmented Tabs */}
          <div
            role="tablist"
            aria-label="Product categories"
            className="flex flex-wrap items-center gap-1 p-1 bg-[#F8F9FA] border border-[#E2E5E9] rounded-md w-full lg:w-auto"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onSelectCategory(category)}
                  className={`flex-1 sm:flex-initial px-4 py-2 min-h-[38px] text-xs font-semibold rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#0F4C81] text-white'
                      : 'text-[#4A505C] hover:text-[#111317] hover:bg-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Search Input & Sort Select */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto">
            <div className="relative flex-1 sm:w-72">
              <label htmlFor="catalog-search" className="sr-only">
                Search catalog
              </label>
              <Search
                className="w-4 h-4 text-[#5C6370] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="catalog-search"
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search model, spec, or SKU..."
                className="w-full min-h-[42px] pl-10 pr-9 text-sm bg-[#F8F9FA] border border-[#E2E5E9] rounded-md text-[#111317] placeholder:text-[#5C6370] focus:outline-none focus:border-[#0F4C81] focus:bg-white"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="Clear search query"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#5C6370] hover:text-[#111317] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="shrink-0">
              <label htmlFor="catalog-sort" className="sr-only">
                Sort products
              </label>
              <select
                id="catalog-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="w-full sm:w-auto min-h-[42px] px-3.5 text-sm bg-[#F8F9FA] border border-[#E2E5E9] rounded-md text-[#111317] focus:outline-none focus:border-[#0F4C81] cursor-pointer"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>

        {/* Product Grid or Empty State */}
        {filteredProducts.length === 0 ? (
          <div className="bg-white border border-[#E2E5E9] rounded-lg p-12 text-center">
            <p className="font-display text-lg font-semibold text-[#111317]">
              No matching electronics found
            </p>
            <p className="text-sm text-[#5C6370] mt-1 mb-5">
              Try adjusting your search query or switching back to all product categories.
            </p>
            <button
              type="button"
              onClick={() => {
                onSearchChange('');
                onSelectCategory('All');
              }}
              className="px-5 py-2.5 min-h-[42px] text-sm font-medium text-white bg-[#0F4C81] hover:bg-[#0B3A63] rounded-md transition-colors cursor-pointer"
            >
              Reset Catalog Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {filteredProducts.map((product) => {
              const isAdded = justAddedId === product.id;
              return (
                <article
                  key={product.id}
                  className="group bg-white border border-[#E2E5E9] rounded-lg overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-sm"
                >
                  {/* Visual Container */}
                  <button
                    type="button"
                    onClick={() => onInspectProduct(product)}
                    className="block w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#0F4C81]"
                    aria-label={`View specifications for ${product.name}`}
                  >
                    <ProductVisual
                      imageUrl={product.imageUrl}
                      svgKey={product.svgKey}
                      name={product.name}
                      category={product.category}
                    />
                  </button>

                  {/* Uniform Card Body */}
                  <div className="p-5 flex-1 flex flex-col">
                    <div className="flex items-center justify-between gap-2 text-xs text-[#5C6370] mb-1.5">
                      <span>
                        {product.category} · {product.stockStatus}
                      </span>
                      <span className="font-mono">{product.sku}</span>
                    </div>

                    <h3 className="font-display text-base font-semibold text-[#111317] leading-snug mb-1.5">
                      <button
                        type="button"
                        onClick={() => onInspectProduct(product)}
                        className="text-left hover:text-[#0F4C81] transition-colors cursor-pointer"
                      >
                        {product.name}
                      </button>
                    </h3>

                    <p className="text-sm text-[#4A505C] line-clamp-2 mb-5">
                      {product.shortDesc}
                    </p>

                    {/* Aligned Baseline Price + Action */}
                    <div className="mt-auto pt-4 border-t border-[#ECEEF1] flex items-center justify-between gap-3">
                      <span className="font-mono text-base font-medium text-[#111317] tabular-nums">
                        R{product.price.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                      </span>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => onInspectProduct(product)}
                          className="px-3 py-2 min-h-[38px] text-xs font-medium text-[#4A505C] hover:text-[#111317] hover:bg-[#ECEEF1] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          Specs
                        </button>
                        <button
                          type="button"
                          onClick={() => handleAdd(product)}
                          className={`inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[38px] text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                            isAdded
                              ? 'bg-[#0E7C5B] text-white'
                              : 'bg-[#0F4C81] hover:bg-[#0B3A63] text-white'
                          }`}
                        >
                          {isAdded ? (
                            <>
                              <Check className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Added</span>
                            </>
                          ) : (
                            <>
                              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Add to Bag</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
