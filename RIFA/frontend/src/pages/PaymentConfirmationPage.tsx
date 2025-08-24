import React, { useEffect, useState } from 'react'
import { CheckCircle, Clock, MessageCircle } from 'lucide-react'

interface PaymentConfirmationPageProps {
  // Props podem ser adicionadas conforme necessário
}

const PaymentConfirmationPage: React.FC<PaymentConfirmationPageProps> = () => {
  const [countdown, setCountdown] = useState(5)

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer)
          // Redirecionar para a página inicial após 5 segundos
          window.location.href = '/'
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-2xl p-8 text-center">
        {/* Ícone de sucesso */}
        <div className="mx-auto w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
          <CheckCircle className="w-12 h-12 text-green-600" />
        </div>

        {/* Título */}
        <h1 className="text-2xl font-bold text-gray-900 mb-4">
          Pagamento Recebido!
        </h1>

        {/* Mensagem principal */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
          <div className="flex items-center justify-center mb-3">
            <MessageCircle className="w-6 h-6 text-blue-600 mr-2" />
            <span className="text-blue-800 font-semibold">Mensagem Importante</span>
          </div>
          <p className="text-blue-700 text-sm leading-relaxed">
            Após a validação do pagamento será enviado os números via WhatsApp
          </p>
        </div>

        {/* Status do pagamento */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
          <div className="flex items-center justify-center mb-2">
            <Clock className="w-5 h-5 text-yellow-600 mr-2" />
            <span className="text-yellow-800 font-medium">Status: Aguardando Validação</span>
          </div>
          <p className="text-yellow-700 text-xs">
            O processamento pode levar alguns minutos
          </p>
        </div>

        {/* Informações adicionais */}
        <div className="space-y-3 text-sm text-gray-600 mb-6">
          <p>✅ Seu pagamento foi registrado com sucesso</p>
          <p>📱 Os números serão enviados para o WhatsApp cadastrado</p>
          <p>⏰ Aguarde a confirmação da validação</p>
        </div>

        {/* Redirecionamento automático */}
        <div className="text-center">
          <p className="text-gray-500 text-sm mb-2">
            Redirecionando automaticamente em:
          </p>
          <div className="text-2xl font-bold text-blue-600 mb-4">
            {countdown}s
          </div>
          <button
            onClick={() => window.location.href = '/'}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors"
          >
            Voltar ao Início
          </button>
        </div>

        {/* Footer */}
        <div className="mt-8 pt-6 border-t border-gray-200">
          <p className="text-xs text-gray-500">
            Em caso de dúvidas, entre em contato conosco
          </p>
        </div>
      </div>
    </div>
  )
}

export default PaymentConfirmationPage
