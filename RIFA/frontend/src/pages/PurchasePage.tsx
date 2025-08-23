import { motion } from 'framer-motion'
import { PurchaseForm } from '../components/features/PurchaseForm'
import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'
import { RIFA_PRIZES } from '../data/prizes'

export const PurchasePage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <Link
            to="/"
            className="inline-flex items-center space-x-2 text-gray-600 hover:text-gray-800 transition-colors duration-200 mb-6"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Voltar ao início</span>
          </Link>
          
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Comprar sua <span className="gradient-text">Rifa</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Participe da nossa campanha e ajude o Corpo Coreográfico da Banda do Caximba! 
            Cada rifa custa apenas R$ 5,00 e você concorre a prêmios incríveis.
          </p>
        </motion.div>

        {/* Form */}
        <PurchaseForm />

        {/* Prêmios Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-16"
        >
          <div className="bg-white rounded-2xl shadow-lg p-8 max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                🎁 Prêmios da Rifa
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Confira os incríveis prêmios que você pode ganhar participando da nossa rifa!
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {RIFA_PRIZES.map((prize, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-gradient-to-br from-gray-50 to-white border-2 border-gray-100 rounded-xl p-6 text-center group hover:shadow-lg hover:border-gold-300 transition-all duration-300"
                >
                  {prize.image ? (
                    <div className="mx-auto w-32 h-32 mb-4 overflow-hidden rounded-lg shadow-lg relative">
                      <img 
                        src={prize.image} 
                        alt={prize.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                      {prize.isIllustrative && (
                        <div className="absolute top-1 right-1 bg-blue-500 text-white text-xs px-2 py-1 rounded-full">
                          Ilustrativa
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className={`mx-auto w-16 h-16 bg-gradient-to-br ${prize.color} rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                      <prize.icon className="h-8 w-8 text-white" />
                    </div>
                  )}
                  <div className="mb-3">
                    <span className="inline-block bg-gradient-to-r from-gold-500 to-gold-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                      {prize.position}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{prize.name}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{prize.description}</p>
                  {prize.value && (
                    <p className="text-sm font-semibold text-gold-600 mt-2">{prize.value}</p>
                  )}
                </motion.div>
              ))}
            </div>

            <div className="text-center mt-8 pt-8 border-t border-gray-200">
              <div className="bg-gradient-to-r from-gold-50 to-green-50 border border-gold-200 rounded-xl p-6 max-w-2xl mx-auto">
                <h3 className="text-xl font-bold text-gray-900 mb-3">🎯 Como funciona o sorteio?</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                  Cada rifa comprada te dá um número único. No sorteio, os números vencedores 
                  receberão os prêmios na ordem especificada acima. Quanto mais rifas você comprar, 
                  maiores suas chances de ganhar!
                </p>
                <div className="flex items-center justify-center space-x-4 text-sm text-gray-600">
                  <span className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                    <span>1º Lugar: Alexa</span>
                  </span>
                  <span className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-gray-500 rounded-full"></div>
                    <span>2º Lugar: Kit Paraná Banco</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <div className="bg-white rounded-2xl shadow-lg p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Como funciona?
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  step: "1",
                  title: "Escolha sua quantidade",
                  description: "Selecione quantas rifas deseja comprar (de 1 a 50)"
                },
                {
                  step: "2",
                  title: "Preencha seus dados",
                  description: "Informe nome, e-mail e telefone para identificação"
                },
                {
                  step: "3",
                  title: "Faça o pagamento",
                  description: "Pague com PIX, cartão de crédito ou débito"
                }
              ].map((item, index) => (
                <div key={index} className="text-center">
                  <div className="mx-auto w-12 h-12 bg-gradient-to-br from-gold-500 to-gold-600 rounded-full flex items-center justify-center text-white font-bold text-lg mb-4">
                    {item.step}
                  </div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">
                    {item.title}
                  </h4>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 pt-8 border-t border-gray-200">
              <h4 className="text-lg font-semibold text-gray-900 mb-4">
                Informações importantes
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-gray-600">
                <div className="text-left">
                  <p>• Cada rifa custa R$ 5,00</p>
                  <p>• Números únicos para cada rifa</p>
                  <p>• Confirmação por WhatsApp</p>
                </div>
                <div className="text-left">
                  <p>• Pagamento seguro via InfinitePay</p>
                  <p>• Suporte ao Corpo Coreográfico</p>
                  <p>• Prêmios para os ganhadores</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
