import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { paymentsApi } from '../../services/api'
import { RIFA_PRIZES } from '../../data/prizes'

export const PurchaseForm: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '(41) 99999-9999',
    quantity: 1,
  })

  const [currentStep, setCurrentStep] = useState<'form' | 'payment'>('form')
  const [isLoading, setIsLoading] = useState(false)

  // Preço por rifa
  const PRICE_PER_RAFFLE = 5.0

  // Calcular valor total dinamicamente
  const totalAmount = formData.quantity * PRICE_PER_RAFFLE

  const handleQuantityChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const quantity = parseInt(e.target.value)
    setFormData(prev => ({ ...prev, quantity }))
  }

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, '')
    
    if (value.length >= 2) {
      value = `(${value.slice(0, 2)}) ${value.slice(2)}`
    }
    if (value.length >= 9) {
      value = `${value.slice(0, 9)}-${value.slice(9)}`
    }
    
    setFormData(prev => ({ ...prev, phone: value }))
  }



  const handlePaymentRedirect = async () => {
    try {
      setIsLoading(true)
      
      // Criar o registro no banco apenas quando o cliente confirmar o pagamento
      const paymentData = {
        userId: 'temp-user-id', // Será tratado pelo backend
        raffleId: 'temp-raffle-id', // Será tratado pelo backend
        amount: totalAmount,
        method: 'pix',
        customerName: formData.name,
        customerEmail: formData.email,
        customerPhone: formData.phone,
        quantity: formData.quantity,
      }

      const response = await paymentsApi.create(paymentData)
      
      // Redirecionar para a página de pagamento
      if (response.paymentUrl) {
        window.location.href = response.paymentUrl
      }
    } catch (error) {
      console.error('Erro ao criar pagamento:', error)
      alert('Erro ao processar solicitação. Tente novamente.')
      setIsLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    
    try {
      const response = await paymentsApi.create({
        userId: 'temp-user-id',
        raffleId: 'temp-raffle-id',
        amount: totalAmount,
        method: 'pix',
        customerName: formData.name,
        customerEmail: formData.email,
        customerPhone: formData.phone,
        quantity: formData.quantity,
      })
      
      if (response.paymentUrl) {
        window.location.href = response.paymentUrl
      } else {
        alert('Erro ao processar pagamento')
      }
    } catch (error) {
      alert('Erro ao processar pagamento')
    } finally {
      setIsLoading(false)
    }
  }

  const handleInputChange = (field: keyof typeof formData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  if (currentStep === 'payment') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-2xl mx-auto"
      >
        <div className="card text-center">
          <div className="mx-auto w-20 h-20 bg-gold-100 rounded-full flex items-center justify-center mb-6">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gold-600"></div>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Redirecionando para Pagamento</h2>
          <p className="text-gray-600 mb-8">
            Você será redirecionado para a página de pagamento da InfinitePay
          </p>

          <div className="bg-gray-50 border border-gray-200 rounded-xl p-6 mb-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Resumo do Pedido</h3>
            <div className="space-y-3 text-left">
              <div className="flex justify-between">
                <span className="text-gray-600">Nome:</span>
                <span className="font-medium">{formData.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Email:</span>
                <span className="font-medium">{formData.email}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Telefone:</span>
                <span className="font-medium">{formData.phone}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Quantidade de rifas:</span>
                <span className="font-medium">{formData.quantity}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Valor por rifa:</span>
                <span className="font-medium">R$ {PRICE_PER_RAFFLE.toFixed(2).replace('.', ',')}</span>
              </div>
              <div className="border-t pt-3">
                <div className="flex justify-between text-lg font-bold">
                  <span>Total:</span>
                  <span className="text-gold-600">R$ {totalAmount.toFixed(2).replace('.', ',')}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <button
              onClick={() => handlePaymentRedirect()}
              className="btn-primary w-full"
              disabled={isLoading}
            >
              {isLoading ? (
                <div className="flex items-center justify-center space-x-2">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  <span>Criando pagamento...</span>
                </div>
              ) : (
                'Ir para Pagamento'
              )}
            </button>
            <button
              onClick={() => setCurrentStep('form')}
              className="text-gray-600 hover:text-gray-800 transition-colors duration-200"
            >
              Voltar e editar
            </button>
          </div>
        </div>
      </motion.div>
    )
  }



  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-2xl mx-auto"
    >
      <div className="card">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Comprar Rifas</h2>
          <p className="text-gray-600">Preencha seus dados para continuar</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Nome Completo *
            </label>
            <input
              type="text"
              required
              className="input-field"
              placeholder="Digite seu nome completo"
              value={formData.name}
              onChange={(e) => handleInputChange('name', e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email *
            </label>
            <input
              type="email"
              required
              className="input-field"
              placeholder="Digite seu email"
              value={formData.email}
              onChange={(e) => handleInputChange('email', e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
              <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
              </svg>
              Telefone *
            </label>
            <div className="relative">
              <svg className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <input
                type="tel"
                name="phone"
                className="input-field pl-10"
                placeholder="(41) 99999-9999"
                value={formData.phone}
                onChange={handlePhoneChange}
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Quantidade de Rifas *
            </label>
            <div className="relative">
              <svg className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              <select
                name="quantity"
                className="input-field pl-10"
                value={formData.quantity}
                onChange={handleQuantityChange}
                required
              >
                {Array.from({ length: 50 }, (_, i) => i + 1).map(num => (
                  <option key={num} value={num}>
                    {num} rifa{num > 1 ? 's' : ''} - R$ {(num * PRICE_PER_RAFFLE).toFixed(2).replace('.', ',')}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Resumo do Pedido */}
          <div className="bg-gray-50 border border-gray-200 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Resumo do Pedido</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Quantidade de rifas:</span>
                <span className="font-medium">{formData.quantity}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Valor por rifa:</span>
                <span className="font-medium">R$ {PRICE_PER_RAFFLE.toFixed(2).replace('.', ',')}</span>
              </div>
              <div className="border-t pt-3">
                <div className="flex justify-between text-lg font-bold">
                  <span>Total:</span>
                  <span className="text-gold-600">R$ {totalAmount.toFixed(2).replace('.', ',')}</span>
                </div>
              </div>
            </div>
            
            {/* Prêmios Info */}
            <div className="mt-4 pt-4 border-t border-gray-200">
              <div className="text-center">
                <p className="text-sm text-gray-600 mb-2">🎁 Você concorre a prêmios incríveis:</p>
                <div className="flex flex-wrap justify-center gap-2 text-xs">
                  {RIFA_PRIZES.slice(0, 3).map((prize, index) => (
                    <span 
                      key={index}
                      className={`px-2 py-1 rounded-full ${
                        index === 0 ? 'bg-yellow-100 text-yellow-800' :
                        index === 1 ? 'bg-gray-100 text-gray-800' :
                        'bg-green-100 text-green-800'
                      }`}
                    >
                      {prize.position} {prize.name}
                    </span>
                  ))}
                </div>
                <p className="text-xs text-gray-500 mt-2">+ mais 2 prêmios para os vencedores!</p>
              </div>
            </div>
          </div>

          <motion.button
            type="submit"
            disabled={isLoading}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="btn-primary w-full"
          >
            {isLoading ? (
              <div className="flex items-center justify-center space-x-2">
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                <span>Processando...</span>
              </div>
            ) : (
              `Revisar Pedido - R$ ${totalAmount.toFixed(2).replace('.', ',')}`
            )}
          </motion.button>
        </form>
      </div>
    </motion.div>
  )
}
