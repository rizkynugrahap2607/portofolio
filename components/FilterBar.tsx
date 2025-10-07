'use client'

type FilterBarProps = {
  filter: string
  setFilter: (f: string) => void
}

export default function FilterBar({ filter, setFilter }: FilterBarProps) {
  const categories = ['ALL', 'GRAPHIC', 'VIDEOS', 'WEBDESIGN', 'BRANDING']

  return (
    <div className="flex flex-wrap justify-center gap-6 text-sm font-medium border-b border-gray-200 pb-2">
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => setFilter(cat)}
          className={`pb-1 relative ${
            filter === cat
              ? 'text-yellow-500 after:w-full after:bg-yellow-400'
              : 'text-gray-500 hover:text-gray-800 after:w-0 hover:after:w-full after:bg-yellow-400'
          } after:absolute after:left-0 after:bottom-0 after:h-[2px] after:transition-all after:duration-300`}
        >
          {cat}
        </button>
      ))}
    </div>
  )
}
