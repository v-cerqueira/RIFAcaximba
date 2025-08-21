import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Music, Users, Award, Heart, Calendar, MapPin, Mail, Star, Trophy, Globe } from 'lucide-react'

export const AboutPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-red-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-green-500 to-red-500 text-white py-20">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width=%2260%22%20height=%2260%22%20viewBox=%220%200%2060%2060%22%20xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cg%20fill=%22none%22%20fill-rule=%22evenodd%22%3E%3Cg%20fill=%22%23ffffff%22%20fill-opacity=%220.1%22%3E%3Ccircle%20cx=%2230%22%20cy=%2230%22%20r=%222%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')]"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
              Sobre a <span className="text-gold-400">Banda do Caximba</span>
            </h1>
            <p className="text-xl lg:text-2xl text-green-100 max-w-4xl mx-auto leading-relaxed">
              Uma jornada de 14 anos transformando vidas através da música e da dança na comunidade do Caximba.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        
        {/* Nossa História */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Text Content */}
            <div className="space-y-6">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">
                Nossa História de Conquistas
              </h2>
              <div className="space-y-4 text-lg text-gray-600 leading-relaxed">
                <p>
                  Fundada em <strong>novembro de 2011</strong>, a Banda Musical do Caximba nasceu do sonho 
                  de um grupo de músicos apaixonados que acreditavam no poder transformador da música.
                </p>
                <p>
                  De um pequeno grupo inicial, crescemos para uma formação impressionante de 
                  <strong> 80 componentes</strong>, unindo música e movimento em apresentações únicas e emocionantes.
                </p>
                <p>
                  Ao longo de nossa jornada, conquistamos <strong>quase 300 prêmios</strong>, 
                  consolidando-nos como uma das principais referências culturais da região de Curitiba.
                </p>
              </div>
              
              {/* Stats */}
              <div className="grid grid-cols-3 gap-6 pt-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-gold-600">14</div>
                  <div className="text-sm text-gray-600">Anos de História</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-gold-600">80</div>
                  <div className="text-sm text-gray-600">Componentes</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-gold-600">300</div>
                  <div className="text-sm text-gray-600">Prêmios</div>
                </div>
              </div>
            </div>

            {/* Visual Element */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="bg-gradient-to-br from-gold-500 to-gold-600 rounded-3xl p-8 text-white text-center">
                <div className="space-y-6">
                  {/* Imagem da banda em formação */}
                  <div className="mx-auto w-24 h-24 bg-white/20 rounded-full flex items-center justify-center mb-4">
                    <img 
                      src="/images/Vitor1.jpg" 
                      alt="Banda em formação" 
                      className="w-full h-full object-cover rounded-full"
                    />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold mb-2">14 Anos</h3>
                    <p className="text-gold-100">de tradição e conquistas</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* O Maestro Vitor Rodrigues */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="bg-white rounded-2xl shadow-xl p-8 lg:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Text Content */}
              <div className="space-y-6">
                <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">
                  Nosso Maestro
                </h2>
                <div className="space-y-4 text-lg text-gray-600 leading-relaxed">
                  <p>
                    <strong>Vitor Rodrigues</strong> é o maestro visionário que transformou a Banda Musical 
                    do Caximba em uma das principais referências culturais da região.
                  </p>
                  <p>
                    Com sua dedicação incansável e expertise musical, o Maestro Vitor tem sido 
                    fundamental no sucesso da banda, guiando nossos jovens músicos e dançarinos 
                    em uma jornada de excelência artística.
                  </p>
                  <p>
                    Sua liderança inspirou a conquista de centenas de prêmios e a formação de 
                    gerações de artistas que hoje brilham em todo o Brasil.
                  </p>
                </div>
              </div>

              {/* Visual Element */}
              <div className="text-center">
                <div className="relative mx-auto w-32 h-32 mb-6">
                  {/* Foto principal do Maestro Vitor */}
                  <img 
                    src="/images/Vitor2.jpg" 
                    alt="Maestro Vitor Rodrigues" 
                    className="w-full h-full object-cover rounded-full border-4 border-gold-500 shadow-xl"
                  />
                  {/* Efeito de brilho */}
                  <div className="absolute inset-0 rounded-full bg-gradient-to-br from-gold-400/20 to-transparent"></div>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Maestro Vitor Rodrigues</h3>
                <p className="text-gray-600">Líder e inspiração da nossa banda</p>
                
                {/* Galeria de fotos adicionais */}
                <div className="flex justify-center space-x-2 mt-4">
                  <img 
                    src="/images/Vitor1.jpg" 
                    alt="Maestro Vitor Rodrigues" 
                    className="w-12 h-12 object-cover rounded-lg border-2 border-gold-300 hover:border-gold-500 transition-colors duration-200 cursor-pointer"
                  />
                  <img 
                    src="/images/vitor3.jpg" 
                    alt="Maestro Vitor Rodrigues" 
                    className="w-12 h-12 object-cover rounded-lg border-2 border-gold-300 hover:border-gold-500 transition-colors duration-200 cursor-pointer"
                  />
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Impacto Social */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Mais que Música, uma Ferramenta de Inclusão
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              No bairro Caximba, nossa banda atua como um projeto de inclusão social, 
              oferecendo oportunidades e transformando vidas através da arte.
            </p>
            
            {/* Imagem representativa da comunidade */}
            <div className="mt-8 flex justify-center">
              <div className="relative w-32 h-32 rounded-full overflow-hidden border-4 border-green-500 shadow-lg">
                <img 
                  src="/images/vitor3.jpg" 
                  alt="Comunidade e ensaios" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-green-500/20"></div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Heart,
                title: "Inclusão Social",
                description: "Oferecemos oportunidades para jovens da comunidade através da música e dança."
              },
              {
                icon: Users,
                title: "Formação Humana",
                description: "Desenvolvemos não apenas artistas, mas cidadãos conscientes e responsáveis."
              },
              {
                icon: Star,
                title: "Transformação",
                description: "A arte como instrumento de mudança social e desenvolvimento pessoal."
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
                <div className="mx-auto w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Nossos Programas */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Nossos Programas
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Oferecemos uma variedade de programas para diferentes idades e níveis de experiência
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Music,
                title: "Banda Musical",
                description: "Formação musical completa para instrumentos de sopro e percussão.",
                age: "8+ anos"
              },
              {
                icon: Users,
                title: "Corpo Coreográfico",
                description: "Dança contemporânea e coreografia para apresentações musicais.",
                age: "10+ anos"
              },
              {
                icon: Award,
                title: "Formação Avançada",
                description: "Programas especializados para músicos e dançarinos experientes.",
                age: "14+ anos"
              }
            ].map((program, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="card text-center group hover:shadow-xl transition-all duration-300"
              >
                <div className="mx-auto w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <program.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{program.title}</h3>
                <p className="text-gray-600 leading-relaxed mb-4">{program.description}</p>
                <span className="inline-block bg-green-100 text-green-800 text-sm font-medium px-3 py-1 rounded-full">
                  {program.age}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Seção Especial: Rumo ao México! */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="bg-gradient-to-r from-green-500 to-red-500 rounded-3xl p-8 lg:p-12 text-white text-center relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width=%2260%22%20height=%2260%22%20viewBox=%220%200%2060%2060%22%20xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cg%20fill=%22none%22%20fill-rule=%22evenodd%22%3E%3Cg%20fill=%22%23ffffff%22%20fill-opacity=%220.1%22%3E%3Ccircle%20cx=%2230%22%20cy=%2230%22%20r=%222%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')]"></div>
            </div>
            
            <div className="relative z-10">
              <div className="flex items-center justify-center mb-6">
                <Globe className="h-12 w-12 text-white mr-4" />
                <h2 className="text-4xl lg:text-5xl font-bold">
                  Nosso Próximo Desafio: O Mundial no México!
                </h2>
              </div>
              
              <div className="space-y-6 max-w-4xl mx-auto">
                <p className="text-xl lg:text-2xl text-gold-100 leading-relaxed">
                  A Banda do Caximba tem a <strong>honra de se preparar para representar o Brasil</strong> 
                  no <strong>Campeonato Mundial de Bandas no México</strong>!
                </p>
                
                <p className="text-lg lg:text-xl text-gold-100 leading-relaxed">
                  Para realizar este sonho e levar o nome da nossa comunidade para o mundo, 
                  criamos uma rifa. <strong>Cada bilhete comprado é um passo que damos juntos em direção ao México.</strong>
                </p>
              </div>

              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="mt-10"
              >
                <Link
                  to="/comprar"
                  className="inline-flex items-center space-x-4 bg-white text-gold-700 font-bold text-xl px-10 py-5 rounded-2xl shadow-2xl hover:bg-gray-50 transition-all duration-300 transform hover:shadow-white/25"
                >
                  <span>APOIE NOSSO SONHO - COMPRAR RIFA</span>
                  <Star className="h-6 w-6" />
                </Link>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Contact & Location */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-white rounded-2xl shadow-xl p-8 lg:p-12"
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Venha nos Conhecer
            </h2>
            <p className="text-xl text-gray-600">
              Estamos sempre abertos a novos membros e visitantes
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center space-y-4">
              <div className="mx-auto w-16 h-16 bg-gradient-to-br from-gold-500 to-gold-600 rounded-full flex items-center justify-center">
                <MapPin className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900">Localização</h3>
              <p className="text-gray-600">
                Colégio Estadual Prof Maria Gai Grendel<br />
                Estr. Delegado Bruno de Almeida, 9001<br />
                Caximba, Curitiba - PR, 81490-000
              </p>
            </div>

            <div className="text-center space-y-4">
              <div className="mx-auto w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center">
                <Calendar className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900">Horários</h3>
              <p className="text-gray-600">
                Segunda a Sexta<br />
                14h às 18h<br />
                Sábados: 9h às 12h
              </p>
            </div>

            <div className="text-center space-y-4">
              <div className="mx-auto w-16 h-16 bg-gradient-to-br from-red-500 to-red-600 rounded-full flex items-center justify-center">
                <Mail className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900">Contato</h3>
              <p className="text-gray-600">
                <Mail className="inline h-4 w-4 mr-2" />
                contato@bandadocaximba.com
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
