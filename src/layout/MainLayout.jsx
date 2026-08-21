import React from 'react'
import { Outlet } from 'react-router'
import Footer from '../components/shared/Footer'
import Header from '../components/shared/Header'

function MainLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
        <Header />
        <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-8">
          <Outlet />
        </main>
        <Footer/>
    </div>
  )
}

export default MainLayout