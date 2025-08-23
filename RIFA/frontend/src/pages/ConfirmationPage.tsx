import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { CheckCircle, Download, Mail, Home, Users } from 'lucide-react'

export const ConfirmationPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="mx-auto w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mb-6">
            <CheckCircle className="h-12 w-12 text-green-600" />
          </div>
          
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Parabéns! 🎉
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Sua rifa foi registrada com sucesso! Você está participando da campanha 
            do Corpo Coreográfico da Banda do Caximba.
          </p>
        </motion.div>

        {/* Confirmation Details */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="card mb-8"
        >
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Detalhes da Compra</h2>
            <p className="text-gray-600">Guarde essas informações em segurança</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">Informações do Cliente</h3>
              <div className="space-y-2 text-left">
                <div className="flex justify-between">
                  <span className="text-gray-600">Nome:</span>
                  <span className="font-medium">João Silva</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">E-mail:</span>
                  <span className="font-medium">joao@email.com</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Telefone:</span>
                  <span className="font-medium">(41) 99999-9999</span>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">Detalhes da Rifa</h3>
              <div className="space-y-2 text-left">
                <div className="flex justify-between">
                  <span className="text-gray-600">Quantidade:</span>
                  <span className="font-medium">3 rifas</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Valor total:</span>
                  <span className="font-medium text-gold-600">R$ 15,00</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Status:</span>
                  <span className="font-medium text-green-600">Confirmado</span>
                </div>
              </div>
            </div>
          </div>

          {/* Numbers Display */}
          <div className="bg-gold-50 border border-gold-200 rounded-xl p-6 mb-6">
            <h3 className="text-lg font-semibold text-gold-800 mb-4 text-center">
              Seus Números da Sorte
            </h3>
            <div className="grid grid-cols-3 gap-4 max-w-md mx-auto">
              {['001', '002', '003'].map((number, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white border-2 border-gold-300 rounded-lg p-4 text-center shadow-md"
                >
                  <span className="text-3xl font-bold text-gold-600">{number}</span>
                </motion.div>
              ))}
            </div>
            <p className="text-sm text-gold-700 text-center mt-4">
              Estes são seus números únicos para o sorteio!
            </p>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="btn-secondary inline-flex items-center space-x-2">
              <Download className="h-4 w-4" />
              <span>Baixar Comprovante</span>
            </button>
            <button className="btn-primary inline-flex items-center space-x-2">
              <Mail className="h-4 w-4" />
              <span>Reenviar E-mail</span>
            </button>
          </div>
        </motion.div>

        {/* Next Steps */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="card mb-8"
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            Próximos Passos
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: Mail,
                title: "Confirmação por WhatsApp",
                description: "Você receberá uma mensagem no WhatsApp com todos os detalhes da sua compra e números da sorte."
              },
              {
                icon: Users,
                title: "Acompanhe o Sorteio",
                description: "Fique atento às nossas redes sociais para acompanhar o sorteio e resultados."
              },
              {
                icon: Home,
                title: "Visite Nosso Site",
                description: "Continue acompanhando as novidades da Banda do Caximba em nosso site."
              }
            ].map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                className="text-center"
              >
                <div className="mx-auto w-16 h-16 bg-gradient-to-br from-gold-500 to-gold-600 rounded-full flex items-center justify-center mb-4">
                  <step.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center"
        >
          <div className="bg-gradient-to-r from-gold-500 to-gold-600 rounded-2xl p-8 lg:p-12 text-white">
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">
              Apoie Nossa Causa
            </h2>
            <p className="text-xl text-gold-100 mb-8 max-w-3xl mx-auto">
              Que tal comprar mais algumas rifas? Cada compra ajuda diretamente 
              o Corpo Coreográfico da Banda do Caximba a continuar seu trabalho cultural.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/comprar"
                className="inline-flex items-center space-x-3 bg-white text-gold-600 font-bold text-lg px-8 py-4 rounded-xl shadow-2xl hover:bg-gray-50 transition-all duration-300"
              >
                <span>Comprar Mais Rifas</span>
                <Users className="h-5 w-5" />
              </Link>
              <Link
                to="/"
                className="inline-flex items-center space-x-3 border-2 border-white text-white font-bold text-lg px-8 py-4 rounded-xl hover:bg-white hover:text-gold-600 transition-all duration-300"
              >
                <span>Voltar ao Início</span>
                <Home className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </motion.div>

        {/* Important Notes */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-12 text-center"
        >
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-blue-800 mb-4">
              Informações Importantes
            </h3>
            <div className="text-sm text-blue-700 space-y-2">
              <p>• Guarde seus números da sorte em local seguro</p>
              <p>• O sorteio será realizado após o término da campanha</p>
              <p>• Os ganhadores serão notificados por WhatsApp e telefone</p>
              <p>• Em caso de dúvidas, entre em contato conosco</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
