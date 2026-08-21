import React from 'react'
import { NavLink } from 'react-router'

function Header() {
  return (
    <header className="border-b border-slate-200 bg-white shadow-sm">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <span className="text-xl font-bold tracking-tight text-slate-900">React Hooks</span>
        <div className="flex items-center gap-6 text-sm font-medium text-slate-600">
          <NavLink className="transition-colors hover:text-blue-600" to="/home">Home</NavLink>
          <NavLink className="transition-colors hover:text-blue-600" to="/about">About</NavLink>
          <NavLink className="transition-colors hover:text-blue-600" to="/users">Users</NavLink>
        </div>
      </nav>
    </header>

  )
}

export default Header