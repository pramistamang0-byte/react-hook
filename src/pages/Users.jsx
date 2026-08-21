import React from 'react'
import { useNavigate } from 'react-router'

function Users() {
  const navigate = useNavigate()

  return (
    <div>
      <h1>Users</h1>
      <button
        type="button"
        className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        onClick={() => navigate('/user/create')}
      >
        Create user
      </button>
    </div>
  )
}

export default Users