import React from 'react'

export default function Card() {
  return (
    <div className="rounded-xl bg-white dark:bg-gray-800 shadow-md overflow-hidden p-4">
      <img
        src="https://images.unsplash.com/photo-1502691876148-a84978e59af8"
        alt="Card"
        className="rounded-lg w-full h-48 object-cover mb-4"
      />
      <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
        Card Title
      </h2>
      <p className="text-gray-600 dark:text-gray-300 text-sm">
        This is a sample card component that adapts to light and dark themes
        using Tailwind's dark mode classes.
      </p>
      <button className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
        Read More
      </button>
    </div>
  )
}