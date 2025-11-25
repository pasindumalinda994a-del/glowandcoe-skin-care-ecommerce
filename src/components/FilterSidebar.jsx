import React from 'react';

const tags = [
  'After Sun',
  'All Skin',
  'Body',
  'Daily',
  'Detox',
  'Oily',
  'Dry',
  'Combination',
  'Anti Age',
  'Hydra',
  'Purite',
  'Nutri',
  'Eye Care',
  'Cleansers + Scrub + Toners + Mist',
  'Mask',
  'Serum',
  'Day',
  'Night',
  'Oil',
  'Toner',
  'Mist',
  'Scrub',
  'Gel Cream'
];

const generalFilters = ['Eye Care', 'Cleansers + Scrub + Toners + Mist'];
const discountRanges = [
  { label: '10% - 20%', min: 10, max: 20 },
  { label: '20% - 50%', min: 20, max: 50 }
];

const FilterSidebar = ({ filters, onFilterChange, onAfterChange = () => {} }) => {
  const getFilterCount = (filterType) => {
    return filters[filterType].length;
  };

  return (
    <div className="w-full bg-silk-silver/30 rounded-2xl p-6 h-fit lg:sticky lg:top-28">
      <h3 className="text-xl font-semibold text-obsidian mb-6">Filters</h3>
      
      {/* In General */}
      <div className="mb-8">
        <h4 className="font-medium text-obsidian mb-4">
          In General
        </h4>
        <div className="flex flex-col gap-2">
          {generalFilters.map((label) => {
            const isActive = filters.tags.includes(label);
            return (
              <button
                key={label}
                onClick={() => {
                  onFilterChange('tags', label);
                  onAfterChange();
                }}
                className={`flex items-center justify-between px-4 py-2 text-sm rounded-lg border transition-all duration-200 ${
                  isActive
                    ? 'bg-rose-luxe text-pearl-white border-rose-luxe'
                    : 'bg-pearl-white text-obsidian border-silk-silver hover:border-rose-luxe'
                }`}
              >
                <span>{label}</span>
                {isActive && (
                  <span className="text-xs font-semibold uppercase tracking-[0.2em]">
                    Selected
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Tags */}
      <div className="mb-8">
        <h4 className="font-medium text-obsidian mb-4">
          Tags ({getFilterCount('tags')})
        </h4>
        <div className="space-y-3 max-h-48 overflow-y-auto">
          {tags.map(tag => (
            <label key={tag} className="flex items-center space-x-3 cursor-pointer">
              <input
                type="checkbox"
                checked={filters.tags.includes(tag)}
                onChange={() => {
                  onFilterChange('tags', tag);
                  onAfterChange();
                }}
                className="w-4 h-4 text-rose-luxe border-silk-silver rounded focus:ring-rose-luxe"
              />
              <span className="text-platinum-grey">{tag}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Discount */}
      <div className="mb-8">
        <h4 className="font-medium text-obsidian mb-4">
          Discount ({getFilterCount('discountRanges')})
        </h4>
        <div className="space-y-3">
          {discountRanges.map(range => (
            <label key={range.label} className="flex items-center space-x-3 cursor-pointer">
              <input
                type="checkbox"
                checked={filters.discountRanges.includes(range.label)}
                onChange={() => {
                  onFilterChange('discountRanges', range.label);
                  onAfterChange();
                }}
                className="w-4 h-4 text-rose-luxe border-silk-silver rounded focus:ring-rose-luxe"
              />
              <span className="text-platinum-grey">{range.label}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FilterSidebar;

