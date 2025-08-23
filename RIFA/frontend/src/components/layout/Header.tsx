import React from 'react'
import { Link, useLocation } from 'react-router-dom'

export const Header: React.FC = () => {
  const location = useLocation()

  const isActive = (path: string) => {
    return location.pathname === path
  }

  return (
    <header className="bg-white shadow-lg border-b border-[#3E844C]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3">
                    <div className="w-14 h-14 rounded-lg flex items-center justify-center overflow-hidden">
          <img 
            src="/images/logo.jpg" 
            alt="Logo Banda Musical do Caximba" 
            className="w-full h-full object-cover"
          />
        </div>
                          <span className="text-xl font-bold text-[#BF0706]">RIFA</span>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex space-x-8">
            <Link
              to="/"
              className={`px-3 py-2 text-sm font-medium transition-colors duration-200 ${
                isActive('/') 
                  ? 'text-[#BF0706] border-b-2 border-[#BF0706]' 
                  : 'text-[#013B09] hover:text-[#BF0706]'
              }`}
            >
              Início
            </Link>
            <Link
              to="/sobre"
              className={`px-3 py-2 text-sm font-medium transition-colors duration-200 ${
                isActive('/sobre') 
                  ? 'text-[#BF0706] border-b-2 border-[#BF0706]' 
                  : 'text-[#013B09] hover:text-[#BF0706]'
              }`}
            >
              Sobre
            </Link>
            <Link
              to="/comprar"
              className={`px-3 py-2 text-sm font-medium transition-colors duration-200 ${
                isActive('/comprar') 
                  ? 'text-[#BF0706] border-b-2 border-[#BF0706]' 
                  : 'text-[#013B09] hover:text-[#BF0706]'
              }`}
            >
              Comprar
            </Link>
            <Link
              to="/admin/login"
              className={`px-3 py-2 text-sm font-medium transition-colors duration-200 ${
                isActive('/admin/login') || isActive('/admin')
                  ? 'text-[#BF0706] border-b-2 border-[#BF0706]' 
                  : 'text-[#BF0706] hover:text-[#047616]'
              }`}
            >
              Admin
            </Link>
          </nav>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button className="text-gray-600 hover:text-gray-900">
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}
