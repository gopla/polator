const SegmentedTabs = ({ tabs, value, onChange }) => {
  return (
    <div className="grid grid-cols-3 border-t border-gray-100 bg-white">
      {tabs.map((tab) => {
        const isActive = tab.key === value
        const Icon = tab.icon

        return (
          <button
            key={tab.key}
            type="button"
            onClick={() => onChange(tab.key)}
            className={`flex flex-col items-center gap-1 py-3 text-xs font-medium transition-colors ${
              isActive ? 'text-brand-red' : 'text-gray-400'
            }`}
          >
            {Icon && <Icon size={22} strokeWidth={isActive ? 2.5 : 2} />}
            <span>{tab.label}</span>
            <span
              className={`h-1 w-6 rounded-full transition-colors ${
                isActive ? 'bg-brand-red' : 'bg-transparent'
              }`}
            />
          </button>
        )
      })}
    </div>
  )
}

export default SegmentedTabs
