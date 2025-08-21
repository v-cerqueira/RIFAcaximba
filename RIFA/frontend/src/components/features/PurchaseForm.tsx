import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { toast } from 'react-hot-toast'
import { User, Mail, Phone, Hash, CreditCard, QrCode } from 'lucide-react'

interface PurchaseFormData {
  name: string
  email: string
  phone: string
  quantity: number
  paymentMethod: 'pix' | 'credit_card' | 'debit_card'
}

export const PurchaseForm: React.FC = () => {
  const [isLoading, setIsLoading] = useState(false)
  const [step, setStep] = useState<'form' | 'payment' | 'confirmation'>('form')
  
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
    reset
  } = useForm<PurchaseFormData>({
    defaultValues: {
      quantity: 1,
      paymentMethod: 'pix'
    }
  })

  const watchedQuantity = watch('quantity')
  const watchedPaymentMethod = watch('paymentMethod')
  const totalValue = watchedQuantity * 5.00

  const onSubmit = async (data: PurchaseFormData) => {
    setIsLoading(true)
    
    try {
      // TODO: Implementar chamada real para API
      console.log('Dados da rifa:', data)
      
      // Simular chamada para API
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      // Simular sucesso
      toast.success('Rifa criada com sucesso! Redirecionando para pagamento...')
      setStep('payment')
      
    } catch (error) {
      toast.error('Erro ao processar solicitação. Tente novamente.')
    } finally {
      setIsLoading(false)
    }
  }

  const handlePayment = async () => {
    setIsLoading(true)
    
    try {
      // Simular processamento de pagamento
      await new Promise(resolve => setTimeout(resolve, 3000))
      
      toast.success('Pagamento confirmado! Sua rifa foi registrada.')
      setStep('confirmation')
      
    } catch (error) {
      toast.error('Erro no pagamento. Tente novamente.')
    } finally {
      setIsLoading(false)
    }
  }

  if (step === 'payment') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-2xl mx-auto"
      >
        <div className="card text-center">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Pagamento</h2>
            <p className="text-gray-600">Escolha sua forma de pagamento preferida</p>
          </div>

          <div className="space-y-6">
            {/* Payment Methods */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { id: 'pix', label: 'PIX', icon: QrCode, description: 'Pagamento instantâneo' },
                { id: 'credit_card', label: 'Cartão de Crédito', icon: CreditCard, description: 'Visa, Mastercard, etc.' },
                { id: 'debit_card', label: 'Cartão de Débito', icon: CreditCard, description: 'Débito automático' }
              ].map((method) => (
                <motion.button
                  key={method.id}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handlePayment()}
                  className={`p-6 border-2 rounded-xl transition-all duration-200 ${
                    watchedPaymentMethod === method.id
                      ? 'border-gold-500 bg-gold-50'
                      : 'border-gray-200 hover:border-gold-300'
                  }`}
                >
                  <method.icon className="h-8 w-8 mx-auto mb-3 text-gold-600" />
                  <h3 className="font-semibold text-gray-900 mb-2">{method.label}</h3>
                  <p className="text-sm text-gray-600">{method.description}</p>
                </motion.button>
              ))}
            </div>

            {/* Order Summary */}
            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Resumo do Pedido</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Quantidade de rifas:</span>
                  <span className="font-medium">{watchedQuantity}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Valor por rifa:</span>
                  <span className="font-medium">R$ 5,00</span>
                </div>
                <div className="border-t pt-3">
                  <div className="flex justify-between text-lg font-bold">
                    <span>Total:</span>
                    <span className="text-gold-600">R$ {totalValue.toFixed(2).replace('.', ',')}</span>
                  </div>
                </div>
              </div>
            </div>

            <button
              onClick={() => setStep('form')}
              className="text-gray-600 hover:text-gray-800 transition-colors duration-200"
            >
              ← Voltar ao formulário
            </button>
          </div>
        </div>
      </motion.div>
    )
  }

  if (step === 'confirmation') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-2xl mx-auto"
      >
        <div className="card text-center">
          <div className="mb-8">
            <div className="mx-auto w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
              <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Parabéns!</h2>
            <p className="text-gray-600">Sua rifa foi registrada com sucesso</p>
          </div>

          <div className="space-y-6">
            <div className="bg-gold-50 border border-gold-200 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-gold-800 mb-4">Números da Sorte</h3>
              <div className="grid grid-cols-5 gap-3">
                {Array.from({ length: watchedQuantity }, (_, i) => (
                  <div key={i} className="bg-white border-2 border-gold-300 rounded-lg p-3 text-center">
                    <span className="text-2xl font-bold text-gold-600">
                      {String(Math.floor(Math.random() * 1000)).padStart(3, '0')}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="text-sm text-gray-600">
              <p>Um e-mail de confirmação foi enviado para seu endereço.</p>
              <p>Mantenha seus números da sorte em segurança!</p>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                setStep('form')
                reset()
              }}
              className="btn-primary"
            >
              Comprar Mais Rifas
            </motion.button>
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
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Comprar Rifa</h2>
          <p className="text-gray-600">
            Preencha seus dados e escolha a quantidade de rifas que deseja comprar
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Personal Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900">Informações Pessoais</h3>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nome Completo
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  {...register('name', { required: 'Nome é obrigatório' })}
                  className="input-field pl-10"
                  placeholder="Digite seu nome completo"
                />
              </div>
              {errors.name && (
                <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                E-mail
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="email"
                  {...register('email', { 
                    required: 'E-mail é obrigatório',
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: 'E-mail inválido'
                    }
                  })}
                  className="input-field pl-10"
                  placeholder="seu@email.com"
                />
              </div>
              {errors.email && (
                <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Telefone (com DDD)
              </label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="tel"
                  {...register('phone', { 
                    required: 'Telefone é obrigatório',
                    pattern: {
                      value: /^\([0-9]{2}\) [0-9]{4,5}-[0-9]{4}$/,
                      message: 'Formato: (41) 99999-9999'
                    }
                  })}
                  className="input-field pl-10"
                  placeholder="(41) 99999-9999"
                />
              </div>
              {errors.phone && (
                <p className="mt-1 text-sm text-red-600">{errors.phone.message}</p>
              )}
            </div>
          </div>

          {/* Quantity Selection */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900">Quantidade de Rifas</h3>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Selecione a quantidade
              </label>
              <div className="relative">
                <Hash className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <select
                  {...register('quantity', { required: true })}
                  className="input-field pl-10"
                >
                  {[1,2,3,4,5,6,7,8,9,10].map(num => (
                    <option key={num} value={num}>
                      {num} rifa{num > 1 ? 's' : ''} - R$ {(num * 5).toFixed(2).replace('.', ',')}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="bg-gray-50 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Resumo do Pedido</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Quantidade de rifas:</span>
                <span className="font-medium">{watchedQuantity}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Valor por rifa:</span>
                <span className="font-medium">R$ 5,00</span>
              </div>
              <div className="border-t pt-3">
                <div className="flex justify-between text-lg font-bold">
                  <span>Total:</span>
                  <span className="text-gold-600">R$ {totalValue.toFixed(2).replace('.', ',')}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <motion.button
            type="submit"
            disabled={isLoading}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full btn-primary text-lg py-4 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <div className="flex items-center justify-center space-x-2">
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                <span>Processando...</span>
              </div>
            ) : (
              `Continuar para Pagamento - R$ ${totalValue.toFixed(2).replace('.', ',')}`
            )}
          </motion.button>
        </form>
      </div>
    </motion.div>
  )
}
