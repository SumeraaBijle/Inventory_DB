export type Product = {
  id: number
  name: string
  category: string
  sku: string
  image?: string
  description?: string
  stock: number
  unit: string
  price: number
  cost?: number
  supplier: string
  threshold: number
  expiry?: string
  lot?: string
}

export type Supplier = {
  id: number
  name: string
  contact: string
  phone: string
  email: string
  address: string
  city: string
}

export type Employee = {
  id: number
  name: string
  gender: string
  phone: string
  email: string
  salary: number
  joiningDate: string
}

export type Customer = {
  id: number
  name: string
  email: string
  phone: string
  address: string
  city: string
  customerType: 'Regular' | 'Wholesale'
}

export type Transaction = {
  id: number
  productId: number
  productName: string
  type: 'Product added' | 'Stock received' | 'Stock adjusted' | 'Product archived'
  quantity: number
  unit: string
  supplier?: string
  unitCost?: number
  stockBefore: number
  stockAfter: number
  reason: string
  createdAt: string
  source?: 'Demo' | 'Live'
}

export type Sale = {
  id: number
  customerId: number
  employeeId: number
  warehouseId: number
  saleDate: string
  invoiceNumber: string
  subtotal: number
  discountAmount: number
  taxAmount: number
  totalAmount: number
  status: string
}

export type PurchaseItem = {
  id: number
  purchaseId: number
  productId: number
  quantity: number
  unitCost: number
  discount: number
  taxAmount: number
  lineTotal: number
  source?: 'Imported' | 'Live'
}

export type Payment = {
  id: number
  saleId: number
  paymentDate: string
  amount: number
  method: string
  status: string
  source?: 'Demo' | 'Live'
}

export type Warehouse = {
  id: number
  name: string
  location: string
  status: string
  source?: 'Demo' | 'Live'
}

export const categories = [
  'Dairy',
  'Snacks',
  'Beverages',
  'Personal Care',
  'Cleaning',
  'Fruits',
  'Vegetables',
  'Bakery',
  'Frozen Foods',
  'Staples',
]

export const suppliers: Supplier[] = [
  { id: 1, name: 'Fresh Dairy Distributors', contact: 'Samiksha Dhondkar', phone: '9876543210', email: 'freshdairy@example.com', address: '12 Market Road', city: 'Mumbai' },
  { id: 2, name: 'Snack World Traders', contact: 'Sumera Bijle', phone: '9876543211', email: 'snackworld@example.com', address: '15 Wholesale Street', city: 'Thane' },
  { id: 3, name: 'Beverage Supply Co', contact: 'Nidhi Sadaye', phone: '9876543212', email: 'beverage@example.com', address: '22 Station Road', city: 'Navi Mumbai' },
  { id: 4, name: 'Care Products Agency', contact: 'Janhavi Sonawane', phone: '9876543213', email: 'careproducts@example.com', address: '18 Central Avenue', city: 'Mumbai' },
  { id: 5, name: 'Clean Home Suppliers', contact: 'Arya Cholap', phone: '9876543214', email: 'cleanhome@example.com', address: '25 Industrial Area', city: 'Thane' },
  { id: 6, name: 'Green Farm Produce', contact: 'Siddhi Chikane', phone: '9876543215', email: 'greenfarm@example.com', address: 'Farm Road', city: 'Nashik' },
  { id: 7, name: 'Fresh Vegetable Mart', contact: 'Omkar Birajdar', phone: '9876543216', email: 'freshveg@example.com', address: 'Vegetable Market', city: 'Pune' },
  { id: 8, name: 'Bake House Wholesale', contact: 'Samar Sawant', phone: '9876543217', email: 'bakehouse@example.com', address: 'Bakery Lane', city: 'Mumbai' },
  { id: 9, name: 'Frozen Food Traders', contact: 'Pooja Singh', phone: '9876543218', email: 'frozenfoods@example.com', address: '10 Cold Storage Road', city: 'Thane' },
  { id: 10, name: 'Grain & Staples Supply', contact: 'Vijay Deshmukh', phone: '9876543219', email: 'grainstaples@example.com', address: '30 Grain Market', city: 'Navi Mumbai' },
]

export const initialEmployees: Employee[] = [
  { id: 1, name: 'Sumera Bijle', gender: 'Female', phone: '9876543210', email: 'Sumera@gmail.com', salary: 25000, joiningDate: '2024-01-15' },
  { id: 2, name: 'Samiksha Dhondkar', gender: 'Female', phone: '9876543211', email: 'Samiksha@gmail.com', salary: 30000, joiningDate: '2024-02-10' },
  { id: 3, name: 'Omkar Birajdar', gender: 'Male', phone: '9876543212', email: 'Omkar@gmail.com', salary: 28000, joiningDate: '2024-03-05' },
  { id: 4, name: 'Nidhi Sadaye', gender: 'Female', phone: '9876543213', email: 'Nidhi@gmail.com', salary: 32000, joiningDate: '2024-04-20' },
  { id: 5, name: 'Samar Sawant', gender: 'Female', phone: '9876543214', email: 'Samar@gmail.com', salary: 27000, joiningDate: '2024-05-12' },
  { id: 6, name: 'Janhavi Sonawane', gender: 'Female', phone: '9876543215', email: 'Janhavi@gmail.com', salary: 35000, joiningDate: '2024-06-18' },
  { id: 7, name: 'Rohan xyz', gender: 'Male', phone: '9876543216', email: 'Rohan@gmail.com', salary: 29000, joiningDate: '2024-07-22' },
  { id: 8, name: 'xyz abc', gender: 'Male', phone: '9876543217', email: 'xyz@gmail.com', salary: 31000, joiningDate: '2024-08-14' },
  { id: 9, name: 'Aarav Sharma', gender: 'Male', phone: '9876543218', email: 'Aarav@gmail.com', salary: 32000, joiningDate: '2024-09-10' },
  { id: 10, name: 'Anjali Verma', gender: 'Female', phone: '9876543219', email: 'Anjali@gmail.com', salary: 34000, joiningDate: '2024-10-15' },
]

export const initialCustomers: Customer[] = [
  { id: 1, name: 'Nidhi', email: 'nidhi@gmail.com', phone: '9876543210', address: 'Sector 10', city: 'Panvel', customerType: 'Regular' },
  { id: 2, name: 'Janhavi', email: 'janhavi@gmail.com', phone: '9876543211', address: 'Sector 5', city: 'Thane', customerType: 'Wholesale' },
  { id: 3, name: 'samiksha', email: 'sam@gmail.com', phone: '9876543212', address: 'Sector 2', city: 'Mumbai', customerType: 'Regular' },
  { id: 4, name: 'sumera', email: 'sumera@gmail.com', phone: '9876543213', address: 'Sector 8', city: 'Navi Mumbai', customerType: 'Regular' },
  { id: 5, name: 'samar', email: 'samar@gmail.com', phone: '9876543214', address: 'Sector 12', city: 'Pune', customerType: 'Wholesale' },
  { id: 6, name: 'om', email: 'om@gmail.com', phone: '9876543215', address: 'Sector 4', city: 'Nashik', customerType: 'Regular' },
  { id: 7, name: 'arya', email: 'arya@gmail.com', phone: '9876543216', address: 'Sector 7', city: 'Mumbai', customerType: 'Wholesale' },
  { id: 8, name: 'siddhi', email: 'siddhi@gmail.com', phone: '9876543217', address: 'Sector 9', city: 'Panvel', customerType: 'Regular' },
  { id: 9, name: 'srushti', email: 'srushti@gmail.com', phone: '9876543218', address: 'Sector 3', city: 'Thane', customerType: 'Regular' },
  { id: 10, name: 'tanvi', email: 'tanvi@gmail.com', phone: '9876543219', address: 'Sector 6', city: 'Pune', customerType: 'Wholesale' },
]

const defaultReorderThreshold = 10

export const initialProducts: Product[] = [
  { id: 101, name: 'Laptop', category: 'Dairy', sku: 'DB-101', description: 'HP Laptop', stock: 20, unit: 'units', price: 55000, supplier: suppliers[0].name, threshold: defaultReorderThreshold },
  { id: 102, name: 'Mouse', category: 'Snacks', sku: 'DB-102', description: 'Wireless Mouse', stock: 50, unit: 'units', price: 500, supplier: suppliers[1].name, threshold: defaultReorderThreshold },
  { id: 103, name: 'Keyboard', category: 'Snacks', sku: 'DB-103', description: 'USB Keyboard', stock: 30, unit: 'units', price: 1200, supplier: suppliers[1].name, threshold: defaultReorderThreshold },
  { id: 104, name: 'Monitor', category: 'Beverages', sku: 'DB-104', description: 'LED Monitor', stock: 15, unit: 'units', price: 12000, supplier: suppliers[2].name, threshold: defaultReorderThreshold },
  { id: 105, name: 'Printer', category: 'Beverages', sku: 'DB-105', description: 'Laser Printer', stock: 10, unit: 'units', price: 8500, supplier: suppliers[0].name, threshold: defaultReorderThreshold },
  { id: 106, name: 'Headphones', category: 'Personal Care', sku: 'DB-106', description: 'Bluetooth Headphones', stock: 25, unit: 'units', price: 1500, supplier: suppliers[3].name, threshold: defaultReorderThreshold },
  { id: 107, name: 'Webcam', category: 'Personal Care', sku: 'DB-107', description: 'HD Webcam', stock: 18, unit: 'units', price: 2200, supplier: suppliers[3].name, threshold: defaultReorderThreshold },
  { id: 108, name: 'Pendrive', category: 'Cleaning', sku: 'DB-108', description: '64GB Pendrive', stock: 40, unit: 'units', price: 700, supplier: suppliers[4].name, threshold: defaultReorderThreshold },
  { id: 109, name: 'Router', category: 'Cleaning', sku: 'DB-109', description: 'WiFi Router', stock: 12, unit: 'units', price: 2500, supplier: suppliers[3].name, threshold: defaultReorderThreshold },
  { id: 110, name: 'Speaker', category: 'Personal Care', sku: 'DB-110', description: 'Bluetooth Speaker', stock: 16, unit: 'units', price: 3000, supplier: suppliers[1].name, threshold: defaultReorderThreshold },
  { id: 201, name: 'Amul Milk', category: 'Dairy', sku: 'DAI-001', stock: 50, unit: 'units', cost: 25, price: 30, supplier: suppliers[0].name, threshold: defaultReorderThreshold, expiry: '2026-12-15' },
  { id: 202, name: 'Amul Butter', category: 'Dairy', sku: 'DAI-002', stock: 40, unit: 'units', cost: 45, price: 55, supplier: suppliers[1].name, threshold: defaultReorderThreshold, expiry: '2027-03-10' },
  { id: 203, name: 'Milky-Mist Cheese', category: 'Dairy', sku: 'DAI-003', stock: 30, unit: 'units', cost: 80, price: 95, supplier: suppliers[2].name, threshold: defaultReorderThreshold, expiry: '2027-04-20' },
  { id: 204, name: 'Amul Paneer', category: 'Dairy', sku: 'DAI-004', stock: 25, unit: 'units', cost: 90, price: 110, supplier: suppliers[0].name, threshold: defaultReorderThreshold, expiry: '2026-12-10' },
  { id: 205, name: 'Mother Dairy Curd', category: 'Dairy', sku: 'DAI-005', stock: 35, unit: 'units', cost: 30, price: 40, supplier: suppliers[1].name, threshold: defaultReorderThreshold, expiry: '2026-12-05' },
  { id: 206, name: 'Amul Cream', category: 'Dairy', sku: 'DAI-006', stock: 20, unit: 'units', cost: 60, price: 75, supplier: suppliers[2].name, threshold: defaultReorderThreshold, expiry: '2026-12-20' },
  { id: 207, name: 'Amul Ghee', category: 'Dairy', sku: 'DAI-007', stock: 10, unit: 'units', cost: 250, price: 280, supplier: suppliers[2].name, threshold: defaultReorderThreshold, expiry: '2027-08-15' },
  { id: 208, name: 'Mother Dairy Lassi', category: 'Dairy', sku: 'DAI-008', stock: 35, unit: 'units', cost: 20, price: 30, supplier: suppliers[1].name, threshold: defaultReorderThreshold, expiry: '2026-12-08' },
  { id: 209, name: 'Amul Chocolate Milk', category: 'Dairy', sku: 'DAI-009', stock: 40, unit: 'units', cost: 35, price: 45, supplier: suppliers[0].name, threshold: defaultReorderThreshold, expiry: '2027-02-25' },
  { id: 210, name: 'Mother Dairy Cheese', category: 'Dairy', sku: 'DAI-010', stock: 30, unit: 'units', cost: 100, price: 120, supplier: suppliers[1].name, threshold: defaultReorderThreshold, expiry: '2027-05-15' },
]

export const initialSales: Sale[] = [
  { id: 1, customerId: 1, employeeId: 1, warehouseId: 1, saleDate: '2026-01-05 10:30:00', invoiceNumber: 'INV001', subtotal: 5000, discountAmount: 200, taxAmount: 864, totalAmount: 5664, status: 'Completed' },
  { id: 2, customerId: 2, employeeId: 2, warehouseId: 1, saleDate: '2026-01-06 11:15:00', invoiceNumber: 'INV002', subtotal: 3000, discountAmount: 100, taxAmount: 522, totalAmount: 3422, status: 'Completed' },
  { id: 3, customerId: 3, employeeId: 3, warehouseId: 2, saleDate: '2026-01-07 12:00:00', invoiceNumber: 'INV003', subtotal: 7500, discountAmount: 500, taxAmount: 1260, totalAmount: 8260, status: 'Completed' },
  { id: 4, customerId: 4, employeeId: 4, warehouseId: 2, saleDate: '2026-01-08 14:20:00', invoiceNumber: 'INV004', subtotal: 4200, discountAmount: 200, taxAmount: 720, totalAmount: 4720, status: 'Completed' },
  { id: 5, customerId: 5, employeeId: 5, warehouseId: 1, saleDate: '2026-01-09 15:10:00', invoiceNumber: 'INV005', subtotal: 6000, discountAmount: 300, taxAmount: 1026, totalAmount: 6726, status: 'Completed' },
  { id: 6, customerId: 6, employeeId: 6, warehouseId: 3, saleDate: '2026-01-10 10:45:00', invoiceNumber: 'INV006', subtotal: 2500, discountAmount: 100, taxAmount: 432, totalAmount: 2832, status: 'Completed' },
  { id: 7, customerId: 7, employeeId: 7, warehouseId: 3, saleDate: '2026-01-11 13:30:00', invoiceNumber: 'INV007', subtotal: 8000, discountAmount: 500, taxAmount: 1350, totalAmount: 8850, status: 'Completed' },
  { id: 8, customerId: 8, employeeId: 8, warehouseId: 2, saleDate: '2026-01-12 16:00:00', invoiceNumber: 'INV008', subtotal: 3500, discountAmount: 150, taxAmount: 603, totalAmount: 3953, status: 'Completed' },
  { id: 9, customerId: 9, employeeId: 9, warehouseId: 1, saleDate: '2026-01-13 11:30:00', invoiceNumber: 'INV009', subtotal: 9000, discountAmount: 500, taxAmount: 1530, totalAmount: 10030, status: 'Completed' },
  { id: 10, customerId: 10, employeeId: 10, warehouseId: 3, saleDate: '2026-01-14 17:00:00', invoiceNumber: 'INV010', subtotal: 4500, discountAmount: 200, taxAmount: 774, totalAmount: 5074, status: 'Completed' },
]

export const initialPurchaseItems: PurchaseItem[] = [
  { id: 1, purchaseId: 1, productId: 1, quantity: 10, unitCost: 500, discount: 50, taxAmount: 855, lineTotal: 5805, source: 'Imported' },
  { id: 2, purchaseId: 1, productId: 2, quantity: 5, unitCost: 1200, discount: 100, taxAmount: 1070, lineTotal: 6970, source: 'Imported' },
  { id: 3, purchaseId: 2, productId: 3, quantity: 20, unitCost: 150, discount: 100, taxAmount: 520, lineTotal: 3420, source: 'Imported' },
  { id: 4, purchaseId: 2, productId: 4, quantity: 8, unitCost: 750, discount: 200, taxAmount: 1040, lineTotal: 6840, source: 'Imported' },
  { id: 5, purchaseId: 3, productId: 5, quantity: 15, unitCost: 300, discount: 150, taxAmount: 765, lineTotal: 5115, source: 'Imported' },
  { id: 6, purchaseId: 3, productId: 6, quantity: 10, unitCost: 900, discount: 200, taxAmount: 1600, lineTotal: 10400, source: 'Imported' },
  { id: 7, purchaseId: 4, productId: 7, quantity: 25, unitCost: 80, discount: 100, taxAmount: 350, lineTotal: 2250, source: 'Imported' },
  { id: 8, purchaseId: 4, productId: 8, quantity: 12, unitCost: 450, discount: 100, taxAmount: 940, lineTotal: 6240, source: 'Imported' },
  { id: 9, purchaseId: 5, productId: 9, quantity: 6, unitCost: 1500, discount: 300, taxAmount: 1620, lineTotal: 10320, source: 'Imported' },
  { id: 10, purchaseId: 5, productId: 10, quantity: 30, unitCost: 100, discount: 150, taxAmount: 495, lineTotal: 3345, source: 'Imported' },
]

export const initialPayments: Payment[] = initialSales.map(sale=>({
  id:sale.id,
  saleId:sale.id,
  paymentDate:sale.saleDate,
  amount:sale.totalAmount,
  method:'Cash',
  status:'Paid',
  source:'Demo',
}))

export const initialWarehouses: Warehouse[] = [1,2,3].map(id=>({
  id,
  name:`Demo Warehouse ${id}`,
  location:'Demo location',
  status:'Demo',
  source:'Demo',
}))

export const initialStockTransactions: Transaction[] = [
  { id:1, productId:201, productName:'Amul Milk', type:'Product added', quantity:50, unit:'units', stockBefore:0, stockAfter:50, reason:'Demo initial stock', createdAt:'2026-01-02T09:00:00.000Z', source:'Demo' },
  { id:2, productId:202, productName:'Amul Butter', type:'Stock received', quantity:10, unit:'units', supplier:'Snack World Traders', unitCost:45, stockBefore:40, stockAfter:50, reason:'Demo supplier delivery', createdAt:'2026-01-03T10:30:00.000Z', source:'Demo' },
  { id:3, productId:204, productName:'Amul Paneer', type:'Stock adjusted', quantity:-2, unit:'units', stockBefore:25, stockAfter:23, reason:'Demo cycle count correction', createdAt:'2026-01-04T11:15:00.000Z', source:'Demo' },
]
