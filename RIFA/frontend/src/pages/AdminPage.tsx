import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Users, 
  DollarSign, 
  TrendingUp, 
  FileText, 
  Eye, 
  Download,
  Search,
  Filter,
  Calendar
} from 'lucide-react'

interface RaffleData {
  id: string
  customerName: string
  email: string
  phone: string
  quantity: number
  totalValue: number
  status: 'pending' | 'paid' | 'cancelled'
  numbers: string[]
  createdAt: string
}

export const AdminPage = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState<'all' | 'pending' | 'paid' | 'cancelled'>('all')

  // Mock data
  const mockRaffles: RaffleData[] = [
    {
      id: '1',
      customerName: 'João Silva',
      email: 'joao@email.com',
      phone: '(41) 99999-9999',
      quantity: 3,
      totalValue: 15.00,
      status: 'paid',
      numbers: ['001', '002', '003'],
      createdAt: '2024-01-15T10:30:00Z'
    },
    {
      id: '2',
      customerName: 'Maria Santos',
      email: 'maria@email.com',
      phone: '(41) 88888-8888',
      quantity: 1,
      totalValue: 5.00,
      status: 'pending',
      numbers: ['004'],
      createdAt: '2024-01-15T11:15:00Z'
    },
    {
      id: '3',
      customerName: 'Pedro Costa',
      email: 'pedro@email.com',
      phone: '(41) 77777-7777',
      quantity: 5,
      totalValue: 25.00,
      status: 'paid',
      numbers: ['005', '006', '007', '008', '009'],
      createdAt: '2024-01-15T12:00:00Z'
    }
  ]

  const stats = {
    totalRaffles: mockRaffles.length,
    totalRevenue: mockRaffles.reduce((sum, raffle) => sum + raffle.totalValue, 0),
    paidRaffles: mockRaffles.filter(r => r.status === 'paid').length,
    pendingRaffles: mockRaffles.filter(r => r.status === 'pending').length
  }

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    if (username === 'admin' && password === 'admin123') {
      setIsLoggedIn(true)
    } else {
      alert('Credenciais inválidas!')
    }
  }

  const filteredRaffles = mockRaffles.filter(raffle => {
    const matchesSearch = raffle.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         raffle.email.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || raffle.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'paid': return 'bg-green-100 text-green-800'
      case 'pending': return 'bg-yellow-100 text-yellow-800'
      case 'cancelled': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case 'paid': return 'Pago'
      case 'pending': return 'Pendente'
      case 'cancelled': return 'Cancelado'
      default: return 'Desconhecido'
    }
  }

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-md w-full mx-auto px-4"
        >
          <div className="card">
            <div className="text-center mb-8">
              <div className="mx-auto w-16 h-16 bg-gradient-to-br from-gold-500 to-gold-600 rounded-full flex items-center justify-center mb-4">
                <Users className="h-8 w-8 text-white" />
              </div>
              <h1 className="text-2xl font-bold text-gray-900">Área Administrativa</h1>
              <p className="text-gray-600">Faça login para acessar o painel</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Usuário
                </label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="input-field"
                  placeholder="Digite seu usuário"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Senha
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="input-field"
                  placeholder="Digite sua senha"
                  required
                />
              </div>

              <button type="submit" className="w-full btn-primary">
                Entrar
              </button>
            </form>

            <div className="mt-6 text-center text-sm text-gray-500">
              <p>Usuário: admin</p>
              <p>Senha: admin123</p>
            </div>
          </div>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold text-gray-900">
                Painel Administrativo
              </h1>
              <p className="text-gray-600">Gerencie as vendas de rifas da Banda do Caximba</p>
            </div>
            <button
              onClick={() => setIsLoggedIn(false)}
              className="text-gray-600 hover:text-gray-800 transition-colors duration-200"
            >
              Sair
            </button>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              {
                title: 'Total de Rifas',
                value: stats.totalRaffles,
                icon: FileText,
                color: 'from-blue-500 to-blue-600'
              },
              {
                title: 'Receita Total',
                value: `R$ ${stats.totalRevenue.toFixed(2).replace('.', ',')}`,
                icon: DollarSign,
                color: 'from-green-500 to-green-600'
              },
              {
                title: 'Rifas Pagas',
                value: stats.paidRaffles,
                icon: TrendingUp,
                color: 'from-gold-500 to-gold-600'
              },
              {
                title: 'Rifas Pendentes',
                value: stats.pendingRaffles,
                icon: Users,
                color: 'from-yellow-500 to-yellow-600'
              }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-lg p-6 border border-gray-100"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                    <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  </div>
                  <div className={`w-12 h-12 bg-gradient-to-r ${stat.color} rounded-lg flex items-center justify-center`}>
                    <stat.icon className="h-6 w-6 text-white" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Raffles Table */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden"
        >
          <div className="p-6 border-b border-gray-200">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
              <h2 className="text-xl font-bold text-gray-900">Rifas Vendidas</h2>
              
              <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4">
                {/* Search */}
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Buscar por nome ou e-mail..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent"
                  />
                </div>

                {/* Status Filter */}
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value as any)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent"
                >
                  <option value="all">Todos os status</option>
                  <option value="paid">Pago</option>
                  <option value="pending">Pendente</option>
                  <option value="cancelled">Cancelado</option>
                </select>

                {/* Export Button */}
                <button className="btn-secondary inline-flex items-center space-x-2">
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
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Cliente
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Rifas
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Valor
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Data
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Ações
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredRaffles.map((raffle) => (
                  <tr key={raffle.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <div className="text-sm font-medium text-gray-900">
                          {raffle.customerName}
                        </div>
                        <div className="text-sm text-gray-500">{raffle.email}</div>
                        <div className="text-sm text-gray-500">{raffle.phone}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{raffle.quantity}</div>
                      <div className="text-xs text-gray-500">
                        {raffle.numbers.join(', ')}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">
                        R$ {raffle.totalValue.toFixed(2).replace('.', ',')}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(raffle.status)}`}>
                        {getStatusText(raffle.status)}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {formatDate(raffle.createdAt)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <button className="text-gold-600 hover:text-gold-900 transition-colors duration-200">
                        <Eye className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredRaffles.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500">Nenhuma rifa encontrada com os filtros aplicados.</p>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  )
}
