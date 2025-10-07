'use client'
import Image from 'next/image'
import { motion } from 'framer-motion'

type ProjectCardProps = {
  title: string
  category: string
  image: string
}

export default function ProjectCard({ title, category, image }: ProjectCardProps) {
  return (
    <div className="relative group overflow-hidden cursor-pointer">
      <Image
        src={image}
        alt={title}
        width={400}
        height={400}
        className="w-full h-72 object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <motion.div
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
        className="absolute inset-0 bg-yellow-400/90 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition"
      >
        <span className="text-2xl mb-2">🔍</span>
        <h3 className="font-semibold text-gray-900">{title}</h3>
        <p className="text-sm text-gray-800 mt-1 px-4">
          Creative & professional project design with modern style.
        </p>
      </motion.div>
    </div>
  )
}
