import React from 'react'
import { Sidebar } from './Sidebar'

export const Layout = ({ children }) => {
  return (
    <div className="min-h-screen bg-bg flex">
      <Sidebar />
      <main className="flex-1 lg:ml-64">
        <div className="max-w-6xl mx-auto px-5 py-8">
          {children}
        </div>
      </main>
    </div>
  )
}