import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, Music, Users, Star, Trophy } from 'lucide-react'
import { RIFA_PRIZES } from '../data/prizes'

export const HomePage = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-green-500 to-red-500 text-white">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width=%2260%22%20height=%2260%22%20viewBox=%220%200%2060%2060%22%20xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cg%20fill=%22none%22%20fill-rule=%22evenodd%22%3E%3Cg%20fill=%22%23ffffff%22%20fill-opacity=%220.1%22%3E%3Ccircle%20cx=%2230%22%20cy=%2230%22%20r=%222%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')]"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <div className="space-y-4">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="inline-flex items-center space-x-2 bg-gold-500/20 backdrop-blur-sm border border-gold-400/30 rounded-full px-4 py-2"
                >
                  <Star className="h-4 w-4 text-gold-300" />
                  <span className="text-sm font-medium text-gold-200">Corpo Coreográfico</span>
                </motion.div>
                
                <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
                  <span className="block">Rifa da</span>
                  <span className="block text-gold-400">Banda do Caximba</span>
                </h1>
                
                <p className="text-xl lg:text-2xl text-green-100 leading-relaxed">
                  Ajude-nos a continuar nossa missão cultural! Cada rifa comprada 
                  contribui para o desenvolvimento do nosso corpo coreográfico.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-center space-x-4 text-green-100">
                  <div className="flex items-center space-x-2">
                    <Trophy className="h-5 w-5 text-gold-400" />
                    <span>R$ 5,00 por rifa</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Users className="h-5 w-5 text-gold-400" />
                    <span>Números únicos</span>
                  </div>
                </div>

                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Link
                    to="/comprar"
                    className="inline-flex items-center space-x-3 bg-gradient-to-r from-gold-500 to-gold-600 text-white font-bold text-lg px-8 py-4 rounded-xl shadow-2xl hover:from-gold-600 hover:to-gold-700 transition-all duration-300 transform hover:shadow-gold-500/25"
                  >
                    <span>Comprar Minha Rifa</span>
                    <ArrowRight className="h-5 w-5" />
                  </Link>
                </motion.div>
              </div>
            </motion.div>

            {/* Visual Element */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="relative"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-gold-400/20 to-transparent rounded-full blur-3xl"></div>
                <div className="relative bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/20">
                  <div className="text-center space-y-6">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                      className="mx-auto w-32 h-32 bg-gradient-to-br from-gold-400 to-gold-600 rounded-full flex items-center justify-center"
                    >
                      <Music className="h-16 w-16 text-white" />
                    </motion.div>
                    <div className="space-y-2">
                      <h3 className="text-2xl font-bold text-gold-300">Música & Dança</h3>
                      <p className="text-green-200">Unindo tradição e inovação</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Por que participar?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Sua participação na rifa vai muito além de uma simples compra. 
              É um investimento na cultura e na arte da nossa comunidade.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Music,
                title: "Apoio Cultural",
                description: "Contribua para o desenvolvimento artístico e cultural da nossa região."
              },
              {
                icon: Users,
                title: "Comunidade",
                description: "Faça parte de uma rede de apoiadores que valoriza a tradição musical."
              },
              {
                icon: Star,
                title: "Prêmios",
                description: "Além de ajudar uma causa nobre, você concorre a prêmios incríveis!"
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="card text-center group hover:shadow-xl transition-all duration-300"
              >
                <div className="mx-auto w-16 h-16 bg-gradient-to-br from-gold-500 to-gold-600 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Prêmios Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              🎁 Prêmios da Rifa
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Confira os incríveis prêmios que você pode ganhar participando da nossa rifa!
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {RIFA_PRIZES.map((prize, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="card text-center group hover:shadow-xl transition-all duration-300 border-2 hover:border-gold-300"
              >
                {prize.image ? (
                  <div className="mx-auto w-40 h-40 mb-6 overflow-hidden rounded-lg shadow-lg">
                    <img 
                      src={prize.image} 
                      alt={prize.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    {prize.isIllustrative && (
                      <div className="absolute top-2 right-2 bg-blue-500 text-white text-xs px-2 py-1 rounded-full">
                        Ilustrativa
                      </div>
                    )}
                  </div>
                ) : (
                  <div className={`mx-auto w-20 h-20 bg-gradient-to-br ${prize.color} rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                    <prize.icon className="h-10 w-10 text-white" />
                  </div>
                )}
                <div className="mb-4">
                  <span className="inline-block bg-gradient-to-r from-gold-500 to-gold-600 text-white text-sm font-bold px-3 py-1 rounded-full mb-2">
                    {prize.position}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{prize.name}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{prize.description}</p>
                {prize.value && (
                  <p className="text-sm font-semibold text-gold-600 mt-2">{prize.value}</p>
                )}
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <div className="bg-gradient-to-r from-gold-50 to-green-50 border border-gold-200 rounded-2xl p-8 max-w-2xl mx-auto">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">🎯 Como funciona?</h3>
              <p className="text-gray-600 mb-6">
                Cada rifa comprada te dá um número único. No sorteio, os números vencedores 
                receberão os prêmios na ordem especificada acima.
              </p>
              <Link
                to="/comprar"
                className="inline-flex items-center space-x-2 bg-gradient-to-r from-gold-500 to-gold-600 text-white font-bold px-6 py-3 rounded-xl hover:from-gold-600 hover:to-gold-700 transition-all duration-300"
              >
                <span>Participar Agora</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-red-500 to-green-500">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-white">
              Pronto para fazer a diferença?
            </h2>
            <p className="text-xl text-gold-100 leading-relaxed">
              Cada rifa comprada é um passo em direção ao futuro da nossa cultura musical. 
              Junte-se a nós nesta jornada!
            </p>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link
                to="/comprar"
                className="inline-flex items-center space-x-3 bg-white text-gold-600 font-bold text-lg px-8 py-4 rounded-xl shadow-2xl hover:bg-gray-50 transition-all duration-300"
              >
                <span>Comprar Agora</span>
                <ArrowRight className="h-5 w-5" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
