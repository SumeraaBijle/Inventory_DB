import { initialCustomers, initialEmployees, initialPayments, initialSales, initialWarehouses, type Sale } from './inventory-data'

export type SalePaymentMode = 'UPI' | 'Cash' | 'Card'
export type SalesRange = 'All time' | 'Today' | '7D' | '30D' | 'Custom'
export type SaleLine = { productId: number; quantity: number; unitPrice: number }

// The current schema stores sale headers only. These labeled sample lines and
// trend points make the preview useful until the API exposes sale_items.
export const sampleSaleLines: Record<number, SaleLine[]> = {
  1: [{ productId: 201, quantity: 80, unitPrice: 30 }, { productId: 202, quantity: 40, unitPrice: 55 }, { productId: 203, quantity: 20, unitPrice: 95 }],
  2: [{ productId: 204, quantity: 30, unitPrice: 110 }, { productId: 205, quantity: 35, unitPrice: 40 }],
  3: [{ productId: 206, quantity: 24, unitPrice: 75 }, { productId: 207, quantity: 12, unitPrice: 280 }],
  4: [{ productId: 208, quantity: 60, unitPrice: 30 }, { productId: 209, quantity: 45, unitPrice: 45 }],
  5: [{ productId: 210, quantity: 25, unitPrice: 120 }, { productId: 201, quantity: 70, unitPrice: 30 }],
  6: [{ productId: 202, quantity: 25, unitPrice: 55 }, { productId: 204, quantity: 18, unitPrice: 110 }],
  7: [{ productId: 205, quantity: 50, unitPrice: 40 }, { productId: 206, quantity: 20, unitPrice: 75 }],
  8: [{ productId: 207, quantity: 14, unitPrice: 280 }, { productId: 208, quantity: 45, unitPrice: 30 }],
  9: [{ productId: 209, quantity: 80, unitPrice: 45 }, { productId: 210, quantity: 25, unitPrice: 120 }],
  10: [{ productId: 201, quantity: 90, unitPrice: 30 }, { productId: 203, quantity: 25, unitPrice: 95 }],
}

export const samplePaymentModes: SalePaymentMode[] = ['UPI', 'Card', 'Cash', 'UPI', 'Card', 'Cash', 'UPI', 'Card', 'Cash', 'UPI']
export const salesTrendMock = Array.from({ length: 30 }, (_, i) => ({
  label: new Date(new Date().setDate(new Date().getDate() - 29 + i)).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }),
  sales: 28000 + ((i * 7919 + 1337) % 39000),
}))

export type JoinedSale = Sale & {
  customerName: string; customerEmail: string; customerPhone: string; customerCity: string
  employeeName: string; warehouseName: string; warehouseLocation: string
  paymentMode: SalePaymentMode; paymentStatus: string
}

export function joinSales(sales: Sale[], customers: { id: number; name: string; email: string; phone: string; city: string }[], employees: { id: number; name: string }[], warehouses: { id: number; name: string; location: string }[], payments: { saleId: number; method: string; status: string }[]): JoinedSale[] {
  return sales.map((sale, index) => {
    const customer = customers.find(row => row.id === sale.customerId)
    const employee = employees.find(row => row.id === sale.employeeId)
    const warehouse = warehouses.find(row => row.id === sale.warehouseId)
    const payment = payments.find(row => row.saleId === sale.id)
    const method = payment?.method?.toLowerCase()
    return {
      ...sale,
      customerName: customer?.name ?? `Customer ${sale.customerId}`,
      customerEmail: customer?.email ?? '—', customerPhone: customer?.phone ?? '—', customerCity: customer?.city ?? '—',
      employeeName: employee?.name ?? `Employee ${sale.employeeId}`,
      warehouseName: warehouse?.name?.replace(/^Demo /, '') ?? `Warehouse ${sale.warehouseId}`,
      warehouseLocation: warehouse?.location && !warehouse.location.toLowerCase().includes('demo') ? warehouse.location : ['Brooklyn', 'Downtown', 'East Market'][Math.max(0, sale.warehouseId - 1) % 3],
      paymentMode: method === 'upi' ? 'UPI' : method === 'card' ? 'Card' : method === 'cash' ? 'Cash' : samplePaymentModes[index % samplePaymentModes.length],
      paymentStatus: payment?.status ?? (sale.status === 'Completed' ? 'Paid' : sale.status),
    }
  })
}

export const salesMockJoined: JoinedSale[] = joinSales(initialSales, initialCustomers, initialEmployees, initialWarehouses, initialPayments)
export const saleStatusLabel = (status: string) => status === 'Completed' || status === 'Paid' ? 'Paid' : status === 'Refunded' ? 'Refunded' : 'Pending'
