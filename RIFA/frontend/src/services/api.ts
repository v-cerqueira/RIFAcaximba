import axios from 'axios'

// Configuração base da API
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3001/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Interceptor para adicionar token de autenticação
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('adminToken')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Interceptor para tratamento de erros
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('adminToken')
      localStorage.removeItem('adminUser')
      window.location.href = '/admin/login'
    }
    return Promise.reject(error)
  }
)

// Tipos para pagamento
export interface CreatePaymentRequest {
  userId: string;
  raffleId: string;
  amount: number;
  method: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  quantity: number;
}

export interface PaymentResponse {
  id: string;
  amount: number;
  status: string;
  method: string;
  paymentUrl: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  createdAt: string;
}

// Métodos da API
export const authApi = {
  login: (email: string, password: string): Promise<any> =>
    api.post('/auth/login', { email, password }).then(res => res.data),
  register: (data: any): Promise<any> =>
    api.post('/auth/register', data).then(res => res.data),
  profile: (): Promise<any> =>
    api.get('/auth/profile').then(res => res.data),
}

export const paymentsApi = {
  create: (data: CreatePaymentRequest): Promise<PaymentResponse> =>
    api.post('/payments', data).then(res => res.data),
  getStatus: (id: string): Promise<any> =>
    api.get(`/payments/${id}/status`).then(res => res.data),
  getAll: (): Promise<any> =>
    api.get('/payments').then(res => res.data),
  getById: (id: string): Promise<any> =>
    api.get(`/payments/${id}`).then(res => res.data),
  updateStatus: (id: string, status: string, notes?: string, adminUser?: string): Promise<any> =>
    api.patch(`/payments/${id}/status`, { status, notes, adminUser }).then(res => res.data),
    getStats: (): Promise<any> => {
    // Calcular estatísticas a partir da lista de pagamentos
    return api.get('/payments').then(res => {
      const payments = res.data;
      
      console.log('Dados recebidos:', payments);
      
      // Calcular total de rifas (soma de todas as quantidades)
      const totalRifas = payments.reduce((sum: number, p: any) => sum + (Number(p.quantity) || 1), 0);
      
      // Calcular rifas pagas (soma das quantidades das rifas aprovadas)
      const paidPayments = payments.filter((p: any) => 
        p.payment_status === 'approved' || p.payment_status === 'APPROVED'
      );
      const rifasPagas = paidPayments.reduce((sum: number, p: any) => sum + (Number(p.quantity) || 1), 0);
      
      // Calcular rifas pendentes (soma das quantidades das rifas pendentes)
      const pendingPayments = payments.filter((p: any) => 
        p.payment_status === 'pending' || p.payment_status === 'PENDING'
      );
      const rifasPendentes = pendingPayments.reduce((sum: number, p: any) => sum + (Number(p.quantity) || 1), 0);
      
      // Calcular rifas rejeitadas (soma das quantidades das rifas rejeitadas)
      const rejectedPayments = payments.filter((p: any) => 
        p.payment_status === 'rejected' || p.payment_status === 'REJECTED'
      );
      const rifasRejeitadas = rejectedPayments.reduce((sum: number, p: any) => sum + (Number(p.quantity) || 1), 0);
      
      // Calcular receita total (soma dos valores das rifas aprovadas)
      const totalRevenue = paidPayments.reduce((sum: number, p: any) => sum + (Number(p.total_amount) || 0), 0);

      console.log('Estatísticas calculadas:', {
        totalRifas,
        totalRevenue,
        rifasPagas,
        rifasPendentes,
        rifasRejeitadas,
        totalPayments: payments.length,
        paidPayments: paidPayments.length,
        pendingPayments: pendingPayments.length
      });

      return {
        totalRifas,
        totalRevenue: Number(totalRevenue.toFixed(2)),
        rifasPagas,
        rifasPendentes,
        rifasRejeitadas,
        totalPayments: payments.length,
      };
    });
  },
  getAllWithDetails: (): Promise<any> => {
    // Mapear dados da lista de pagamentos para o formato esperado
    return api.get('/payments').then(res => {
      const payments = res.data;
      return payments.map((payment: any) => ({
        _id: payment.id,
        customerName: payment.customer_name,
        customerEmail: payment.customer_email,
        customerPhone: payment.customer_phone,
        amount: Number(payment.total_amount),
        status: payment.payment_status?.toUpperCase() || 'PENDING',
        method: payment.payment_method,
        createdAt: payment.created_at,
        quantity: payment.quantity || 1,
        ticketNumbers: payment.ticket_numbers || [],
        paymentId: payment.payment_id,
        paymentData: payment.payment_data,
        approvalNotes: payment.approval_notes,
        approvedBy: payment.approved_by,
        approvalDate: payment.approval_date,
      }));
    });
  },

  exportCSV: (): Promise<any> => {
    // Gerar CSV a partir da lista de pagamentos
    return api.get('/payments').then(res => {
      const payments = res.data;
      const csvHeaders = 'Cliente,Email,Telefone,Rifas,Valor,Status,Método,Data\n';
      const csvRows = payments.map((payment: any) => {
        const date = new Date(payment.created_at).toLocaleDateString('pt-BR');
        return `"${payment.customer_name}","${payment.customer_email}","${payment.customer_phone}","1","R$ ${Number(payment.total_amount).toFixed(2).replace('.', ',')}","${payment.payment_status}","${payment.payment_method}","${date}"`;
      }).join('\n');
      
      const csv = csvHeaders + csvRows;
      
      return {
        csv,
        filename: `rifas_${new Date().toISOString().split('T')[0]}.csv`
      };
    });
  },
}

export default api
