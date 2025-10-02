function FilterButtons({ currentFilter, onFilterChange }) {
  const filters = [
    { key: 'all', label: 'All' },
    { key: 'active', label: 'Active' },
    { key: 'completed', label: 'Completed' }
  ]

  return (
    <div className="flex gap-2 mb-6 p-1 bg-surface rounded-lg w-fit">
      {filters.map((filter) => (
        <button
          key={filter.key}
          onClick={() => onFilterChange(filter.key)}
          className={`
            px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200
            ${currentFilter === filter.key
              ? 'bg-primary text-white shadow-lg'
              : 'text-textSecondary hover:text-text hover:bg-surface/50'
            }
          `}
        >
          {filter.label}
        </button>
      ))}
    </div>
  )
}

export default FilterButtons