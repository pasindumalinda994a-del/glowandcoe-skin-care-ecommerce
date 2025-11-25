import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import FilterSidebar from './FilterSidebar';

const DEFAULT_SORT_OPTIONS = [
  { value: 'relevance', label: 'Sort by Relevance' },
  { value: 'price-low', label: 'Price: Low to High' },
  { value: 'price-high', label: 'Price: High to Low' },
  { value: 'name', label: 'Name: A to Z' },
];

const CatalogLayout = ({
  hero = null,
  breadcrumbs = [],
  filters,
  onFilterChange,
  sortBy,
  onSortChange,
  sortOptions = DEFAULT_SORT_OPTIONS,
  children,
}) => {
  const hasHero = Boolean(hero);

  const renderBreadcrumbs = () => {
    if (!breadcrumbs.length) return null;
    return (
      <nav className="flex items-center flex-wrap gap-x-2 gap-y-1 text-xs sm:text-sm text-platinum-grey">
        {breadcrumbs.map(({ label, to }, index) => {
          const isLast = index === breadcrumbs.length - 1;
          return (
            <React.Fragment key={`${label}-${index}`}>
              {to ? (
                <Link to={to} className="hover:text-rose-luxe transition-colors">
                  {label}
                </Link>
              ) : (
                <span className={isLast ? 'text-obsidian underline' : ''}>{label}</span>
              )}
              {!isLast && <span>{'>'}</span>}
            </React.Fragment>
          );
        })}
      </nav>
    );
  };

  const sortOptionsToRender = useMemo(
    () => sortOptions.map(({ value, label }) => ({ value, label })),
    [sortOptions]
  );

  return (
    <>
      {hero}
      <div
        className={`min-h-screen bg-gradient-to-b from-[#FAFAFA] via-[#F7F7F7] to-[#FAFAFA] ${
          hasHero ? '' : 'pt-24 sm:pt-28'
        }`}
      >
        {/* Breadcrumbs */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-16 pt-8">
          {renderBreadcrumbs()}
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-16 py-8">
          <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
            {/* Desktop Filter Sidebar */}
            <aside className="hidden lg:block w-64 flex-shrink-0">
              <FilterSidebar filters={filters} onFilterChange={onFilterChange} />
            </aside>

            {/* Main Content */}
            <div className="flex-1 min-w-0">
              {/* Controls */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 mb-6 lg:mb-8">
                <div className="flex items-center gap-3 justify-between sm:justify-end">
                  <label className="text-sm font-medium text-platinum-grey hidden sm:block">Sort:</label>
                  <select
                    value={sortBy}
                    onChange={(e) => onSortChange(e.target.value)}
                    className="flex-1 sm:flex-none px-4 py-2.5 text-sm sm:text-base border border-silk-silver rounded-xl bg-pearl-white text-obsidian focus:ring-2 focus:ring-rose-luxe focus:border-transparent transition-all duration-200 shadow-sm hover:shadow-md"
                  >
                    {sortOptionsToRender.map(({ value, label }) => (
                      <option key={value} value={value}>
                        {label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Content */}
              {children}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CatalogLayout;


