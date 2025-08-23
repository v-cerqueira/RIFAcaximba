import React, { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { CheckCircle, XCircle, Clock, ExternalLink } from 'lucide-react'
import { paymentsApi } from '../services/api'

interface PaymentStatus {
  success: boolean
  paid: boolean
  amount: number
  capture_method: string
  receipt_url?: string
}

export const PaymentPage: React.FC = () => {
  const [searchParams] = useSearchParams()
  const [paymentStatus, setPaymentStatus] = useState<PaymentStatus | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [retryCount, setRetryCount] = useState(0)
  const [isChecking, setIsChecking] = useState(false)
  const maxRetries = 3

  // Parâmetros retornados pela InfinitePay
  const orderNsu = searchParams.get('order_nsu')
  const captureMethod = searchParams.get('capture_method')
  const receiptUrl = searchParams.get('receipt_url')

  useEffect(() => {
    const checkPaymentStatus = async () => {
      if (!orderNsu) {
        setError('ID do pedido não encontrado')
        setIsLoading(false)
        return
      }

      // Evitar chamadas simultâneas
      if (isChecking) {
        return
      }

      setIsChecking(true)

      try {
        // Verificar status do pagamento
        const status = await paymentsApi.getStatus(orderNsu)
        console.log('Payment status received:', status)
        setPaymentStatus(status)
      } catch (err) {
        console.error('Erro ao verificar status:', err)
        
        // Verificar se ainda há tentativas disponíveis
        if (retryCount < maxRetries) {
          setRetryCount(prev => prev + 1)
          // Tentar novamente em 5 segundos (pode ser que o webhook ainda não processou)
          setTimeout(() => {
            checkPaymentStatus()
          }, 5000)
          return
        } else {
          // Máximo de tentativas atingido
          setError('Não foi possível verificar o status do pagamento após várias tentativas')
          setIsLoading(false)
        }
      } finally {
        if (retryCount >= maxRetries) {
          setIsLoading(false)
        }
        setIsChecking(false)
      }
    }

    checkPaymentStatus()
  }, [orderNsu, isChecking])

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center"
        >
          <Clock className="h-16 w-16 mx-auto mb-4 text-gold-600 animate-pulse" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Verificando pagamento...</h2>
          <p className="text-gray-600">Aguarde um momento</p>
        </motion.div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <XCircle className="h-16 w-16 mx-auto mb-4 text-red-600" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Erro na verificação</h2>
          <p className="text-gray-600 mb-6">{error}</p>
          <button
            onClick={() => window.location.href = '/'}
            className="btn-primary"
          >
            Voltar ao início
          </button>
        </motion.div>
      </div>
    )
  }

  if (!paymentStatus) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <XCircle className="h-16 w-16 mx-auto mb-4 text-red-600" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Status não encontrado</h2>
          <p className="text-gray-600 mb-6">Não foi possível verificar o status do pagamento</p>
          <button
            onClick={() => window.location.href = '/'}
            className="btn-primary"
          >
            Voltar ao início
          </button>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-2xl w-full"
      >
        <div className="card text-center">
          {paymentStatus.paid ? (
            // Pagamento aprovado
            <>
              <div className="mx-auto w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
                <CheckCircle className="h-12 w-12 text-green-600" />
              </div>
              <h1 className="text-3xl font-bold text-gray-900 mb-4">Pagamento Aprovado!</h1>
              <p className="text-gray-600 mb-8">Sua rifa foi registrada com sucesso</p>

              <div className="bg-green-50 border border-green-200 rounded-xl p-6 mb-6">
                <h3 className="text-lg font-semibold text-green-800 mb-4">Detalhes do Pagamento</h3>
                <div className="space-y-3 text-left">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Status:</span>
                    <span className="font-medium text-green-600">Aprovado</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Método:</span>
                    <span className="font-medium capitalize">
                      {captureMethod === 'pix' ? 'PIX' : 
                       captureMethod === 'credit_card' ? 'Cartão de Crédito' : 
                       captureMethod === 'debit_card' ? 'Cartão de Débito' : 
                       captureMethod}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Valor:</span>
                    <span className="font-medium">R$ {(paymentStatus.amount / 100).toFixed(2).replace('.', ',')}</span>
                  </div>
                </div>
              </div>

              {receiptUrl && (
                <div className="mb-6">
                  <a
                    href={receiptUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-2 text-gold-600 hover:text-gold-700 transition-colors"
                  >
                    <ExternalLink className="h-4 w-4" />
                    <span>Ver comprovante</span>
                  </a>
                </div>
              )}

              <div className="space-y-4">
                <button
                  onClick={() => window.location.href = '/'}
                  className="btn-primary w-full"
                >
                  Comprar Mais Rifas
                </button>
                <p className="text-sm text-gray-500">
                  Uma confirmação será enviada por WhatsApp para você
                </p>
              </div>
            </>
          ) : (
            // Pagamento pendente ou rejeitado
            <>
              <div className="mx-auto w-20 h-20 bg-yellow-100 rounded-full flex items-center justify-center mb-6">
                <Clock className="h-12 w-12 text-yellow-600" />
              </div>
              <h1 className="text-3xl font-bold text-gray-900 mb-4">Pagamento em Processamento</h1>
              <p className="text-gray-600 mb-8">
                Seu pagamento está sendo processado. Você receberá uma confirmação em breve.
              </p>

              <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6 mb-6">
                <h3 className="text-lg font-semibold text-yellow-800 mb-4">Informações</h3>
                <p className="text-sm text-yellow-700">
                  O processamento pode levar alguns minutos. Se você já realizou o pagamento, 
                  aguarde a confirmação automática.
                </p>
              </div>

              <div className="space-y-4">
                <button
                  onClick={() => window.location.reload()}
                  className="btn-secondary w-full mb-2"
                >
                  Verificar Status Novamente
                </button>
                <button
                  onClick={() => window.location.href = '/'}
                  className="btn-primary w-full"
                >
                  Voltar ao Início
                </button>
                <p className="text-sm text-gray-500">
                  Em caso de dúvidas, entre em contato conosco
                </p>
              </div>
            </>
          )}
        </div>
      </motion.div>
    </div>
  )
}
