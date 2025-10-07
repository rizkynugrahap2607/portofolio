'use client'
import { useState } from 'react'
import ProjectCard from '../../../components/ProjectCard'
import FilterBar from '../../../components/FilterBar'
import { redirect } from 'next/navigation'


const projects = [
  { id: 1, title: 'Design Project', category: 'GRAPHIC', image: '/images/sample.jpg' },
  { id: 2, title: 'Building', category: 'WEBDESIGN', image: '/images/sample.jpg' },
  { id: 3, title: 'Architecture', category: 'GRAPHIC', image: '/images/sample.jpg' },
  { id: 4, title: 'Snow Mountain', category: 'VIDEOS', image: '/images/sample.jpg' },
  { id: 5, title: 'Airplane', category: 'BRANDING', image: '/images/sample.jpg' },
  { id: 6, title: 'Design Project', category: 'GRAPHIC', image: '/images/sample.jpg' },
  { id: 7, title: 'Ferris Wheel', category: 'WEBDESIGN', image: '/images/sample.jpg' },
  { id: 8, title: 'Foggy Mountain', category: 'VIDEOS', image: '/images/sample.jpg' },
  { id: 9, title: 'Landscape', category: 'BRANDING', image: '/images/sample.jpg' },
]

const handleButtonClick = () => {
        redirect('/home');
    };

export default function ProjectsPage() {
  const [filter, setFilter] = useState('ALL')

  const filteredProjects =
    filter === 'ALL' ? projects : projects.filter((p) => p.category === filter)

  return (
    <section className="max-w-6xl mx-auto p-6 text-center">
      <h2 className="text-3xl font-bold tracking-wide">
        MY <span className="text-yellow-400">PROJECTS</span>
      </h2>
      <p className="text-gray-500 mb-6">awesome projects</p>

      <FilterBar filter={filter} setFilter={setFilter} />

      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {filteredProjects.map((proj) => (
          <ProjectCard key={proj.id} {...proj} />
        ))}
      </div>

      <div>
        <button onClick={handleButtonClick}>Go to home page</button>
      </div>
    </section>


  )
}
