import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Menu, X, Music, Users, Instagram, Youtube } from 'lucide-react'

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const location = useLocation()

  const navItems = [
    { path: '/', label: 'Início' },
    { path: '/sobre', label: 'Sobre' },
    { path: '/comprar', label: 'Comprar Rifa' },
    { path: '/admin', label: 'Admin' }
  ]

  const isActive = (path: string) => location.pathname === path

  return (
    <header className="bg-green-50/90 backdrop-blur-md border-b border-green-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="relative">
                             <Music className="h-8 w-8 text-red-500 group-hover:text-red-600 transition-colors duration-300" />
               <motion.div
                 className="absolute inset-0 bg-red-500 rounded-full opacity-20"
                 animate={{ scale: [1, 1.2, 1] }}
                 transition={{ duration: 2, repeat: Infinity }}
               />
            </div>
            <div className="hidden sm:block">
              <h1 className="text-xl font-bold gradient-text">Banda do Caximba</h1>
              <p className="text-xs text-gray-600">Corpo Coreográfico</p>
            </div>
            {/* Social Media Icons */}
            <div className="hidden sm:flex items-center space-x-3 ml-4">
              <motion.a
                href="https://www.instagram.com/bandamusicaldocaximba/"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="text-gray-600 hover:text-red-500 transition-colors duration-200"
              >
                <Instagram className="h-4 w-4" />
              </motion.a>
              <motion.a
                href="https://www.youtube.com/@vimenro"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="text-gray-600 hover:text-red-500 transition-colors duration-200"
              >
                <Youtube className="h-4 w-4" />
              </motion.a>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`relative px-3 py-2 text-sm font-medium transition-colors duration-200 ${
                  isActive(item.path)
                    ? 'text-red-600'
                    : 'text-green-700 hover:text-red-500'
                }`}
              >
                {item.label}
                {isActive(item.path) && (
                  <motion.div
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-red-500"
                    layoutId="activeTab"
                    initial={false}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </Link>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden md:block">
            <Link
              to="/comprar"
              className="btn-primary inline-flex items-center space-x-2"
            >
              <Users className="h-4 w-4" />
              <span>Comprar Rifa</span>
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-red-500 transition-colors duration-200"
            >
              {isMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-gray-200"
          >
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsMenuOpen(false)}
                                     className={`block px-3 py-2 rounded-md text-base font-medium transition-colors duration-200 ${
                     isActive(item.path)
                       ? 'text-red-600 bg-red-50'
                       : 'text-gray-700 hover:text-red-500 hover:bg-gray-50'
                   }`}
                >
                  {item.label}
                </Link>
              ))}
              <div className="pt-4">
                <Link
                  to="/comprar"
                  onClick={() => setIsMenuOpen(false)}
                  className="btn-primary w-full text-center"
                >
                  Comprar Rifa
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </header>
  )
}
