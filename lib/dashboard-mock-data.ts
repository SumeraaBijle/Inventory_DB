export type SupermarketMockProduct = {
  sku: string
  name: string
  category: 'Dairy' | 'Grocery' | 'Beverages' | 'Snacks' | 'Frozen' | 'Personal care'
  quantity: number
  cost: number
  supplier: string
  expiry: string
  weeklyUnits: number
}

export const supermarketMockProducts: SupermarketMockProduct[] = [
  { sku: 'DAI-101', name: 'Amul Taaza Milk 1L', category: 'Dairy', quantity: 50, cost: 25, supplier: 'Mother Dairy', expiry: '2026-12-15', weeklyUnits: 286 },
  { sku: 'DAI-102', name: 'Mother Dairy Curd 500g', category: 'Dairy', quantity: 35, cost: 30, supplier: 'Mother Dairy', expiry: '2026-12-12', weeklyUnits: 184 },
  { sku: 'DAI-103', name: 'Amul Paneer 200g', category: 'Dairy', quantity: 25, cost: 90, supplier: 'Amul Distributors', expiry: '2026-12-13', weeklyUnits: 162 },
  { sku: 'DAI-104', name: 'Amul Butter 100g', category: 'Dairy', quantity: 40, cost: 45, supplier: 'Amul Distributors', expiry: '2027-03-10', weeklyUnits: 148 },
  { sku: 'GRO-201', name: 'India Gate Basmati Rice 5kg', category: 'Grocery', quantity: 74, cost: 410, supplier: 'North Star Foods', expiry: '2027-09-18', weeklyUnits: 94 },
  { sku: 'GRO-202', name: 'Aashirvaad Atta 5kg', category: 'Grocery', quantity: 82, cost: 220, supplier: 'North Star Foods', expiry: '2027-07-20', weeklyUnits: 118 },
  { sku: 'GRO-203', name: 'Fortune Sunflower Oil 1L', category: 'Grocery', quantity: 65, cost: 112, supplier: 'Daily Staples Co.', expiry: '2027-05-01', weeklyUnits: 101 },
  { sku: 'GRO-204', name: 'Tata Salt 1kg', category: 'Grocery', quantity: 97, cost: 19, supplier: 'Daily Staples Co.', expiry: '2028-02-01', weeklyUnits: 86 },
  { sku: 'BEV-301', name: 'Real Fruit Power Mango 1L', category: 'Beverages', quantity: 44, cost: 82, supplier: 'Refresh Beverages', expiry: '2027-01-08', weeklyUnits: 92 },
  { sku: 'BEV-302', name: 'Bisleri Water 1L', category: 'Beverages', quantity: 126, cost: 12, supplier: 'Refresh Beverages', expiry: '2027-12-01', weeklyUnits: 242 },
  { sku: 'BEV-303', name: 'Paper Boat Aam Panna  pack', category: 'Beverages', quantity: 39, cost: 24, supplier: 'Refresh Beverages', expiry: '2027-02-10', weeklyUnits: 71 },
  { sku: 'SNK-401', name: 'Lay’s Classic Chips 50g', category: 'Snacks', quantity: 28, cost: 17, supplier: 'Snack World Traders', expiry: '2027-01-14', weeklyUnits: 176 },
  { sku: 'SNK-402', name: 'Parle-G Biscuits 250g', category: 'Snacks', quantity: 105, cost: 22, supplier: 'Snack World Traders', expiry: '2027-04-22', weeklyUnits: 202 },
  { sku: 'SNK-403', name: 'Haldiram Bhujia 200g', category: 'Snacks', quantity: 61, cost: 48, supplier: 'Snack World Traders', expiry: '2027-03-18', weeklyUnits: 89 },
  { sku: 'FRZ-501', name: 'McCain French Fries  frozen', category: 'Frozen', quantity: 22, cost: 115, supplier: 'Cold Chain Supply', expiry: '2027-01-18', weeklyUnits: 64 },
  { sku: 'FRZ-502', name: 'Amul Vanilla Ice Cream 1L', category: 'Frozen', quantity: 18, cost: 142, supplier: 'Cold Chain Supply', expiry: '2027-01-03', weeklyUnits: 47 },
  { sku: 'PER-601', name: 'Dove Cream Beauty Bar', category: 'Personal care', quantity: 48, cost: 52, supplier: 'Care Products Agency', expiry: '2028-01-01', weeklyUnits: 52 },
  { sku: 'PER-602', name: 'Colgate Strong Teeth 150g', category: 'Personal care', quantity: 36, cost: 61, supplier: 'Care Products Agency', expiry: '2028-04-12', weeklyUnits: 39 },
  { sku: 'GRO-205', name: 'Maggi 2-Minute Noodles  pack', category: 'Grocery', quantity: 19, cost: 12, supplier: 'Daily Staples Co.', expiry: '2027-06-12', weeklyUnits: 38 },
  { sku: 'DAI-105', name: 'Mother Dairy Lassi 200ml', category: 'Dairy', quantity: 21, cost: 18, supplier: 'Mother Dairy', expiry: '2026-12-12', weeklyUnits: 133 },
]

export type SalesPoint = { label: string; sales: number; purchases: number }
const seriesBaseDate = new Date('2026-12-10T12:00:00')

export const salesPurchaseSeries: SalesPoint[] = Array.from({ length: 90 }, (_, index) => {
  const date = new Date(seriesBaseDate)
  date.setDate(date.getDate() - (89 - index))
  const weekly = Math.sin(index * .72) * 6200 + Math.cos(index * .31) * 3400
  const weekend = date.getDay() === 0 || date.getDay() === 6 ? 8200 : 0
  return {
    label: date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }),
    sales: Math.max(9200, Math.round(34600 + weekly + weekend)),
    purchases: Math.max(7800, Math.round(23800 + Math.cos(index * .48) * 5100 + (index % 11 === 0 ? 9500 : 0))),
  }
})

export const stockCategoryMix = [
  { name: 'Dairy', percent: 28, color: '#bd83ef' },
  { name: 'Grocery', percent: 24, color: '#8f6bd0' },
  { name: 'Beverages', percent: 16, color: '#52cfc2' },
  { name: 'Snacks', percent: 13, color: '#e29bd4' },
  { name: 'Frozen', percent: 10, color: '#7aa8ea' },
  { name: 'Personal care', percent: 9, color: '#8c829e' },
]

export const supplierPerformance = { onTimePercent: 96, pendingOrders: 3, openValue: 28450 }

export const dashboardActivity = [
  { title: 'Sale #1042 completed', detail: 'Counter 02 · Willow Market', time: '2 min ago', kind: 'sale' },
  { title: 'Stock received from Mother Dairy', detail: '18 items added to inventory', time: '18 min ago', kind: 'receive' },
  { title: 'Paneer is below reorder point', detail: 'Current stock: 4 units', time: '42 min ago', kind: 'alert' },
]

export const dashboardSuggestions = [
  { title: 'Weekend dairy demand', text: 'Curd demand rises on weekends. Plan a 40-unit reorder.', type: 'trend' },
  { title: 'Expiry opportunity', text: 'Lassi reaches expiry in 2 days. Consider a 20% markdown.', type: 'expiry' },
  { title: 'Stockout forecast', text: 'Paneer may run out in 3 days at its current sales pace.', type: 'forecast' },
]

export const weeklyStockMovement = [3, 5, 4, 7, 6, 9, 5, 4, 8, 6, 10, 7, 6, 9, 5, 3, 7, 8, 6, 10, 7, 5, 8, 6, 4, 7, 9, 6, 8, 10, 5, 7, 4, 8, 6]
