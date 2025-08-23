import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { CheckCircle, Clock, DollarSign, FileText, Users, Download, Eye, CheckSquare, XSquare, Copy, Clipboard } from 'lucide-react'
import { paymentsApi } from '../services/api'

interface Payment {
  _id: string
  customerName: string
  customerEmail: string
  customerPhone: string
  amount: number
  status: string
  method: string
  createdAt: string
  quantity: number
  ticketNumbers?: string[]
  paymentId?: string
  paymentData?: any
  approvalNotes?: string
  approvedBy?: string
  approvalDate?: string
}

interface Stats {
  totalPayments: number
  totalRevenue: number
  paidPayments: number
  pendingPayments: number
  totalRifas: number
  rifasPagas: number
  rifasPendentes: number
  rifasRejeitadas: number
}

export const AdminPage: React.FC = () => {
  const [payments, setPayments] = useState<Payment[]>([])
  const [stats, setStats] = useState<Stats>({
    totalPayments: 0,
    totalRevenue: 0,
    paidPayments: 0,
    pendingPayments: 0,
    totalRifas: 0,
    rifasPagas: 0,
    rifasPendentes: 0,
    rifasRejeitadas: 0
  })
  const [isLoading, setIsLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [currentUser, setCurrentUser] = useState<any>(null)
  const [showApprovalModal, setShowApprovalModal] = useState(false)
  const [selectedPayment, setSelectedPayment] = useState<Payment | null>(null)
  const [approvalNotes, setApprovalNotes] = useState('')
  const [approvalStatus, setApprovalStatus] = useState<'APPROVED' | 'REJECTED' | 'CANCELLED'>('APPROVED')
  
  const navigate = useNavigate()

  useEffect(() => {
    // Verificar se está autenticado
    const token = localStorage.getItem('adminToken')
    const userData = localStorage.getItem('adminUser')
    
    if (!token) {
      navigate('/admin/login')
      return
    }

    if (userData) {
      try {
        setCurrentUser(JSON.parse(userData))
      } catch (error) {
        console.error('Erro ao parsear dados do usuário:', error)
      }
    }

    loadData()
  }, [navigate])

  const loadData = async () => {
    try {
      const [statsData, paymentsData] = await Promise.all([
        paymentsApi.getStats(),
        paymentsApi.getAllWithDetails()
      ])
      
      setStats(statsData)
      setPayments(paymentsData)
    } catch (error: any) {
      console.error('Erro ao carregar dados:', error)
      // Se der erro de autenticação, redirecionar para login
      if (error.response?.status === 401) {
        localStorage.removeItem('adminToken')
        localStorage.removeItem('adminUser')
        navigate('/admin/login')
      }
    } finally {
      setIsLoading(false)
    }
  }

  const handleStatusUpdate = async (paymentId: string, newStatus: 'APPROVED' | 'REJECTED' | 'CANCELLED', notes?: string) => {
    try {
      const adminUser = currentUser?.name || 'Admin'
      await paymentsApi.updateStatus(paymentId, newStatus, notes, adminUser)
      // Recarregar dados após atualização
      await loadData()
    } catch (error) {
      console.error('Erro ao atualizar status:', error)
      alert('Erro ao atualizar status do pagamento')
    }
  }

  const openApprovalModal = (payment: Payment, status: 'APPROVED' | 'REJECTED' | 'CANCELLED') => {
    setSelectedPayment(payment)
    setApprovalNotes('')
    setApprovalStatus(status)
    setShowApprovalModal(true)
  }

  const handleApproval = async () => {
    if (!selectedPayment) return
    
    try {
      await handleStatusUpdate(selectedPayment._id, approvalStatus, approvalNotes)
      setShowApprovalModal(false)
      setSelectedPayment(null)
      setApprovalNotes('')
    } catch (error) {
      console.error('Erro na aprovação:', error)
    }
  }

  const closeApprovalModal = () => {
    setShowApprovalModal(false)
    setSelectedPayment(null)
    setApprovalNotes('')
  }

  const handleExportCSV = async () => {
    try {
      const response = await paymentsApi.exportCSV()
      const blob = new Blob([response.csv], { type: 'text/csv;charset=utf-8;' })
      const link = document.createElement('a')
      const url = URL.createObjectURL(blob)
      link.setAttribute('href', url)
      link.setAttribute('download', response.filename)
      link.style.visibility = 'hidden'
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
    } catch (error) {
      console.error('Erro ao exportar CSV:', error)
      alert('Erro ao exportar CSV')
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('adminToken')
    localStorage.removeItem('adminUser')
    navigate('/admin/login')
  }

  const filteredPayments = payments.filter(payment => {
    const matchesSearch = payment.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         payment.customerEmail.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || payment.status.toLowerCase() === statusFilter.toLowerCase()
    return matchesSearch && matchesStatus
  })

  const getStatusBadge = (status: string) => {
    const statusMap: Record<string, { bg: string; text: string; label: string }> = {
      'APPROVED': { bg: 'bg-green-100', text: 'text-green-800', label: 'Aprovado' },
      'PENDING': { bg: 'bg-yellow-100', text: 'text-yellow-800', label: 'Pendente' },
      'REJECTED': { bg: 'bg-red-100', text: 'text-red-800', label: 'Rejeitado' },
      'CANCELLED': { bg: 'bg-gray-100', text: 'text-gray-800', label: 'Cancelado' }
    }
    
    const config = statusMap[status] || statusMap['PENDING']
    return (
      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${config.bg} ${config.text}`}>
        {config.label}
      </span>
    )
  }

    const getStatusActions = (payment: Payment) => {
    if (payment.status === 'PENDING') {
      return (
        <div className="flex space-x-2">
          <button
            onClick={() => handleStatusUpdate(payment._id, 'APPROVED')}
            className="text-green-600 hover:text-green-900 transition-colors duration-200"
            title="Aprovar"
          >
            <CheckSquare className="h-4 w-4" />
          </button>
          <button
            onClick={() => handleStatusUpdate(payment._id, 'REJECTED')}
            className="text-red-600 hover:text-red-900 transition-colors duration-200"
            title="Rejeitar"
          >
            <XSquare className="h-4 w-4" />
          </button>
        </div>
      )
    }
    return null
  }

  const getTicketCodesDisplay = (payment: Payment) => {
    if (payment.status === 'APPROVED' && payment.ticketNumbers && payment.ticketNumbers.length > 0) {
      return (
        <div className="w-full">
          <div className="flex items-center justify-between mb-2">
                                     <span className="text-xs font-medium text-gray-900">Códigos das Rifas:</span>
            <button
              onClick={() => copyTicketCodes(payment.ticketNumbers!)}
              className="text-[#BF0706] hover:text-[#047616] transition-colors duration-200"
              title="Copiar todos os códigos"
            >
              <Clipboard className="h-3 w-3" />
            </button>
          </div>
          <div className="max-h-32 overflow-y-auto scrollbar-thin scrollbar-thumb-gold-300 scrollbar-track-gray-100">
            <div className="space-y-1 pr-2">
              {payment.ticketNumbers.map((code, index) => (
                <div key={index} className="text-xs bg-[#3E844C]/20 text-gray-900 px-2 py-1 rounded font-mono border border-[#047616] break-all">
                  {code}
                </div>
              ))}
            </div>
          </div>
        </div>
      )
    }
    return <span className="text-gray-400 text-sm">-</span>
  }

  const copyTicketCodes = async (codes: string[]) => {
    try {
      const codesText = codes.join('\n');
      await navigator.clipboard.writeText(codesText);
      alert('Códigos das rifas copiados para a área de transferência!');
    } catch (error) {
      console.error('Erro ao copiar códigos:', error);
      alert('Erro ao copiar códigos das rifas');
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gold-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Carregando dados...</p>
            </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold text-gray-900">Painel Administrativo</h1>
              <p className="text-[#3E844C]">Gerencie as vendas de rifas da Banda do Caximba</p>
              {currentUser && (
                <p className="text-sm text-[#BF0706] mt-1">
                  Logado como: <span className="font-medium">{currentUser.name}</span>
                </p>
              )}
            </div>
            <div className="flex items-center space-x-4">
              {currentUser && (
                <div className="text-right">
                  <p className="text-sm text-[#3E844C]">Usuário</p>
                  <p className="text-sm font-medium text-gray-900">{currentUser.email}</p>
            </div>
              )}
            <button
                onClick={handleLogout}
              className="text-[#3E844C] hover:text-[#BF0706] transition-colors duration-200"
            >
              Sair
            </button>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-xl shadow-lg p-6 border border-gray-100"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total de Rifas</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.totalRifas || 0}</p>
                </div>
                <div className="w-12 h-12 bg-gradient-to-r from-gold-500 to-gold-600 rounded-lg flex items-center justify-center">
                  <FileText className="h-6 w-6 text-white" />
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-xl shadow-lg p-6 border border-gray-100"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Receita Total</p>
                  <p className="text-2xl font-bold text-gray-900">R$ {stats.totalRevenue.toFixed(2).replace('.', ',')}</p>
                </div>
                <div className="w-12 h-12 bg-gradient-to-r from-[#3E844C] to-[#047616] rounded-lg flex items-center justify-center">
                  <DollarSign className="h-6 w-6 text-white" />
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white rounded-xl shadow-lg p-6 border border-gray-100"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Rifas Pagas</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.rifasPagas || 0}</p>
                </div>
                <div className="w-12 h-12 bg-gradient-to-r from-[#3E844C] to-[#047616] rounded-lg flex items-center justify-center">
                  <CheckCircle className="h-6 w-6 text-white" />
                </div>
              </div>
            </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
                className="bg-white rounded-xl shadow-lg p-6 border border-gray-100"
              >
                <div className="flex items-center justify-between">
                  <div>
                  <p className="text-sm font-medium text-gray-600">Rifas Pendentes</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.rifasPendentes || 0}</p>
                  </div>
                <div className="w-12 h-12 bg-gradient-to-r from-[#3E844C] to-[#047616] rounded-lg flex items-center justify-center">
                  <Clock className="h-6 w-6 text-white" />
                  </div>
                </div>
              </motion.div>

              {/* Card Rifas Rejeitadas */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="bg-white rounded-xl shadow-lg p-6 border border-gray-100"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Rifas Rejeitadas</p>
                    <p className="text-2xl font-bold text-gray-900">{stats.rifasRejeitadas || 0}</p>
                  </div>
                  <div className="w-12 h-12 bg-gradient-to-r from-gray-600 to-gray-800 rounded-lg flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6 text-white">
                      <circle cx="12" cy="12" r="10"></circle>
                      <line x1="15" y1="9" x2="9" y2="15"></line>
                      <line x1="9" y1="9" x2="15" y2="15"></line>
                    </svg>
                  </div>
                </div>
              </motion.div>


          </div>
        </motion.div>

        {/* Payments Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden"
        >
          <div className="p-6 border-b border-gray-200">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
                             <h2 className="text-xl font-bold text-gray-900">Rifas Vendidas</h2>
              <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4">
                <div className="relative">
                  <svg className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <circle cx="11" cy="11" r="8"></circle>
                    <path d="m21 21-4.3-4.3"></path>
                  </svg>
                  <input
                    type="text"
                    placeholder="Buscar por nome ou e-mail..."
                    className="pl-10 pr-4 py-2 border border-[#3E844C] rounded-lg focus:ring-2 focus:ring-[#047616] focus:border-transparent"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <select
                  className="px-4 py-2 border border-[#3E844C] rounded-lg focus:ring-2 focus:ring-[#047616] focus:border-transparent"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                >
                  <option value="all">Todos os status</option>
                  <option value="approved">Aprovado</option>
                  <option value="pending">Pendente</option>
                  <option value="rejected">Rejeitado</option>
                  <option value="cancelled">Cancelado</option>
                </select>
                <button
                  onClick={handleExportCSV}
                  className="btn-secondary inline-flex items-center space-x-2"
                >
                  <Download className="h-4 w-4" />
                  <span>Exportar</span>
                </button>
              </div>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Cliente</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Rifas</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Valor</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Códigos das Rifas</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Rastreamento</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Data</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ações</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredPayments.map((payment) => (
                  <tr key={payment._id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <div className="text-sm font-medium text-gray-900">{payment.customerName}</div>
                        <div className="text-sm text-gray-500">{payment.customerEmail}</div>
                        <div className="text-sm text-gray-500">{payment.customerPhone}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{payment.quantity}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">R$ {payment.amount.toFixed(2).replace('.', ',')}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {getStatusBadge(payment.status)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {getTicketCodesDisplay(payment)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-xs text-gray-600">
                        {payment.paymentId && (
                          <div className="mb-1">
                            <span className="font-medium">ID:</span> {payment.paymentId}
                          </div>
                        )}
                        {payment.approvedBy && (
                          <div className="mb-1">
                            <span className="font-medium">Aprovado por:</span> {payment.approvedBy}
                          </div>
                        )}
                        {payment.approvalNotes && (
                          <div className="mb-1">
                            <span className="font-medium">Notas:</span> {payment.approvalNotes}
                          </div>
                        )}
                        {!payment.paymentId && !payment.approvedBy && (
                          <span className="text-gray-400">Aguardando processamento</span>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {(() => {
                        const date = new Date(payment.createdAt);
                        // Converter para hora local (UTC + offset)
                        const localDate = new Date(date.getTime() - (date.getTimezoneOffset() * 60000));
                        return `${localDate.toLocaleDateString('pt-BR')} ${localDate.toLocaleTimeString('pt-BR')}`;
                      })()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex space-x-2">
                        {/* Botão Aprovar - sempre visível */}
                        <button
                          onClick={() => openApprovalModal(payment, 'APPROVED')}
                          className="inline-flex items-center px-3 py-1 border border-transparent text-xs font-medium rounded-md text-white bg-[#047616] hover:bg-[#3E844C] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#047616] transition-colors duration-200"
                        >
                          <CheckSquare className="h-3 w-3 mr-1" />
                          Aprovado
                        </button>
                        
                        {/* Botão Cancelar - sempre visível */}
                        <button
                          onClick={() => openApprovalModal(payment, 'CANCELLED')}
                          className="inline-flex items-center px-3 py-1 border border-transparent text-xs font-medium rounded-md text-white bg-[#BF0706] hover:bg-[#BF0706]/80 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#BF0706] transition-colors duration-200"
                        >
                          <XSquare className="h-3 w-3 mr-1" />
                          Cancelado
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>

      {/* Modal de Aprovação */}
      {showApprovalModal && selectedPayment && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 max-w-md w-full mx-4">
            <h3 className="text-lg font-bold text-gray-900 mb-4">
              {approvalStatus === 'APPROVED' ? 'Aprovar' : approvalStatus === 'REJECTED' ? 'Rejeitar' : 'Cancelar'} Pagamento
            </h3>
            
            <div className="mb-4">
              <p className="text-sm text-gray-600 mb-2">Cliente: <span className="font-medium">{selectedPayment.customerName}</span></p>
              <p className="text-sm text-gray-600 mb-2">Valor: <span className="font-medium">R$ {selectedPayment.amount.toFixed(2).replace('.', ',')}</span></p>
              <p className="text-sm text-gray-600 mb-2">Rifas: <span className="font-medium">{selectedPayment.quantity}</span></p>
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Status
              </label>
              <select
                value={approvalStatus}
                onChange={(e) => setApprovalStatus(e.target.value as 'APPROVED' | 'REJECTED' | 'CANCELLED')}
                className="w-full px-3 py-2 border border-[#3E844C] rounded-lg focus:ring-2 focus:ring-[#047616] focus:border-transparent"
              >
                <option value="APPROVED">Aprovar</option>
                <option value="REJECTED">Rejeitar</option>
                <option value="CANCELLED">Cancelar</option>
              </select>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Notas de Aprovação
              </label>
              <textarea
                value={approvalNotes}
                onChange={(e) => setApprovalNotes(e.target.value)}
                placeholder="Digite notas sobre a aprovação..."
                className="w-full px-3 py-2 border border-[#3E844C] rounded-lg focus:ring-2 focus:ring-[#047616] focus:border-transparent"
                rows={3}
              />
            </div>

            <div className="flex space-x-3">
              <button
                onClick={handleApproval}
                className={`flex-1 px-4 py-2 rounded-lg transition-colors duration-200 ${
                  approvalStatus === 'APPROVED' 
                    ? 'bg-[#047616] text-white hover:bg-[#3E844C]' 
                    : approvalStatus === 'REJECTED'
                    ? 'bg-[#BF0706] text-white hover:bg-[#BF0706]/80'
                    : 'bg-gray-600 text-white hover:bg-gray-700'
                }`}
              >
                {approvalStatus === 'APPROVED' ? 'Aprovar' : approvalStatus === 'REJECTED' ? 'Rejeitar' : 'Cancelar'}
              </button>
              <button
                onClick={closeApprovalModal}
                className="flex-1 bg-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-400 transition-colors duration-200"
              >
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
