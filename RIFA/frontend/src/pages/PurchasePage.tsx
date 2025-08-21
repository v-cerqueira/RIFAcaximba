import { motion } from 'framer-motion'
import { PurchaseForm } from '../components/features/PurchaseForm'
import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'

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
                  description: "Selecione quantas rifas deseja comprar (de 1 a 10)"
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
                  <p>• Confirmação por e-mail</p>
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
