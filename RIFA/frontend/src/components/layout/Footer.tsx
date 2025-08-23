import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Music, Heart, Instagram, Youtube } from 'lucide-react'

export const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Music className="h-8 w-8 text-gold-500" />
              <h3 className="text-xl font-bold">Banda do Caximba</h3>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              Corpo Coreográfico dedicado a promover a cultura musical e artística 
              da nossa comunidade através da dança e da música.
            </p>
            <div className="flex space-x-4">
              <motion.a
                href="https://www.instagram.com/bandamusicaldocaximba/"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="text-gray-400 hover:text-gold-500 transition-colors duration-200"
              >
                <Instagram className="h-5 w-5" />
              </motion.a>
              <motion.a
                href="https://www.youtube.com/@vimenro"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="text-gray-400 hover:text-gold-500 transition-colors duration-200"
              >
                <Youtube className="h-5 w-5" />
              </motion.a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-gold-500">Links Rápidos</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-300 hover:text-gold-500 transition-colors duration-200">
                  Início
                </Link>
              </li>
              <li>
                <Link to="/sobre" className="text-gray-300 hover:text-gold-500 transition-colors duration-200">
                  Sobre Nós
                </Link>
              </li>
              <li>
                <Link to="/comprar" className="text-gray-300 hover:text-gold-500 transition-colors duration-200">
                  Comprar Rifa
                </Link>
              </li>
              <li>
                <Link to="/admin/login" className="text-gray-300 hover:text-gold-500 transition-colors duration-200">
                  Área Admin
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-gold-500">Contato</h4>
            <div className="space-y-2 text-sm text-gray-300">
              <p>📍 Colégio Estadual Prof Maria Gai Grendel</p>
              <p>📍 Estr. Delegado Bruno de Almeida, 9001 - Caximba, Curitiba - PR, 81490-000</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm">
              © {currentYear} Banda Musical do Caximba. Todos os direitos reservados.
            </p>
            <div className="flex items-center space-x-2 text-sm text-gray-400">
              <span>Feito com</span>
              <Heart className="h-4 w-4 text-red-500 animate-pulse" />
              <span>para nossa comunidade</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
