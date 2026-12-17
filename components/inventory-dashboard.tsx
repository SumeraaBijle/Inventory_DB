'use client'

import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { AlertTriangle, Archive, ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, Bell, Boxes, CalendarDays, Check, ChevronDown, ChevronLeft, ChevronRight, CircleHelp, Command, Download, Ellipsis, FileText, Filter, History, Leaf, LayoutDashboard, LogOut, Menu, Moon, MoreHorizontal, Package, PanelLeftClose, PanelLeftOpen, Plus, Search, Settings, ShieldCheck, ShoppingBasket, Sun, Truck, UserRound, Users, Warehouse, X } from 'lucide-react'
import { categories, initialCustomers, initialEmployees, initialPayments, initialProducts, initialPurchaseItems, initialSales, initialStockTransactions, initialWarehouses, suppliers as initialSuppliers, type Customer, type Employee, type Payment, type Product, type PurchaseItem, type Sale, type Supplier, type Transaction, type Warehouse as WarehouseRecord } from '@/lib/inventory-data'
import CustomerDirectory from './customer-directory'
import EmployeeDirectory from './employee-directory'
import SupplierDirectory from './supplier-directory'
import InventoryChatbot from './inventory-chatbot'
import ManagementPlaceholder from './management-placeholder'
import AccountPage from './account-page'
import InvenzoLogo from './invenzo-logo'
import PlasmaBackdrop from './plasma-backdrop'
import ProductThumbnail from './product-thumbnail'
import SupplierLogo from './supplier-logo'
import DashboardHome from './dashboard/dashboard-home'
import NotificationMenu from './dashboard/notification-menu'
import SalesPage from './sales/SalesPage'
import { apiFetch, clearAccessToken } from '@/lib/api'
const operationItems = [
  {key:'Overview',label:'Dashboard',icon:LayoutDashboard},{key:'Inventory',label:'Products',icon:Boxes},{key:'Orders',label:'Orders',icon:ShoppingBasket},{key:'Reports',label:'Reports',icon:FileText},
]
const transactionItems = [
  {key:'Sales',label:'Sales',icon:ShoppingBasket},{key:'Purchase Items',label:'Purchase Items',icon:Boxes},{key:'Payments',label:'Payments',icon:FileText},{key:'Stock Transactions',label:'Stock Transactions',icon:History},
]
const transactionColumns:Record<string,string[]> = {
  Sales:['SALE ID','CUSTOMER ID','EMPLOYEE ID','WAREHOUSE ID','SALE DATE','INVOICE NUMBER','SUBTOTAL (INR)','DISCOUNT (INR)','TAX (INR)','TOTAL (INR)','STATUS'],
  'Purchase Items':['PURCHASE ITEM ID','PURCHASE ID','PRODUCT ID','QUANTITY','UNIT COST (INR)','DISCOUNT (INR)','TAX (INR)','LINE TOTAL (INR)','SOURCE'],
  Payments:['PAYMENT ID','SALE ID','PAYMENT DATE','AMOUNT (INR)','METHOD','STATUS','SOURCE'],
  'Stock Transactions':['TRANSACTION ID','DATE','TYPE','PRODUCT','QUANTITY','STOCK BEFORE','STOCK AFTER','REASON','SOURCE'],
  Warehouses:['WAREHOUSE ID','NAME','LOCATION','STATUS','SOURCE'],
}
const peopleItems = [
  {key:'Customers',label:'Customers',icon:Users},{key:'Employees',label:'Employees',icon:Users},{key:'Admins',label:'Admins',icon:ShieldCheck},{key:'Suppliers',label:'Suppliers',icon:Truck},
]
const storeLocations = [
  {id:1,name:'Willow Market',meta:'Brooklyn · Store 01',badge:'Primary'},
  {id:2,name:'Willow Market',meta:'Queens · Store 02',badge:'Branch'},
  {id:3,name:'Willow Cold Hub',meta:'Jersey · Warehouse',badge:'Hub'},
]
const money = (n:number) => new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:2}).format(n)
const tableDate = (value:string) => new Date(value.replace(' ','T')).toLocaleString('en-IN',{day:'2-digit',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit',hour12:true}).replace(/\b(am|pm)\b/i,match=>match.toUpperCase())
const demoToday = new Date('2026-12-10T12:00:00')
const daysUntilExpiry = (value?:string) => value?Math.round((new Date(`${value}T12:00:00`).getTime()-demoToday.getTime())/86400000):Number.POSITIVE_INFINITY
const expiryLabel = (value:string) => {const days=daysUntilExpiry(value);return days<0?`Expired ${Math.abs(days)} days ago`:days===0?'Today':days===1?'Tomorrow':`In ${days} days`}
const expiryDateLabel = (value:string) => new Date(`${value}T12:00:00`).toLocaleDateString('en-IN',{month:'short',day:'numeric'})
const isRecord = (value:unknown):value is Record<string,unknown> => typeof value==='object'&&value!==null
type CurrentUser = {name:string;email:string}
const defaultCurrentUser:CurrentUser = {name:'Sumera Bijle',email:''}
const isCurrentUser = (value:unknown):value is CurrentUser => isRecord(value)&&typeof value.name==='string'&&value.name.trim().length>0&&typeof value.email==='string'&&value.email.includes('@')
const userInitials = (name:string) => name.split(/\s+/).filter(Boolean).slice(0,2).map(part=>part.charAt(0).toUpperCase()).join('')||'U'
type TransactionDateRange = 'All dates'|'Last 30 days'|'Last 90 days'|'This year'
const matchesRecordSearch = (record:object,query:string) => !query||Object.values(record).some(value=>String(value??'').toLowerCase().includes(query.trim().toLowerCase()))
const matchesDateRange = (value:string,range:TransactionDateRange) => {
  if(range==='All dates')return true
  const date=new Date(`${value.slice(0,10)}T12:00:00`)
  if(Number.isNaN(date.getTime()))return false
  const now=new Date()
  if(range==='This year')return date.getFullYear()===now.getFullYear()
  const start=new Date(now)
  start.setDate(start.getDate()-(range==='Last 30 days'?30:90))
  start.setHours(0,0,0,0)
  return date>=start&&date<=now
}
const isProduct = (value:unknown):value is Product => isRecord(value)&&typeof value.id==='number'&&typeof value.name==='string'&&typeof value.category==='string'&&typeof value.sku==='string'&&(value.image===undefined||typeof value.image==='string')&&typeof value.stock==='number'&&typeof value.price==='number'&&typeof value.supplier==='string'&&typeof value.threshold==='number'
const isEmployee = (value:unknown):value is Employee => isRecord(value)&&typeof value.id==='number'&&typeof value.name==='string'&&typeof value.gender==='string'&&typeof value.phone==='string'&&typeof value.email==='string'&&typeof value.salary==='number'&&typeof value.joiningDate==='string'
const isCustomer = (value:unknown):value is Customer => isRecord(value)&&typeof value.id==='number'&&typeof value.name==='string'&&typeof value.email==='string'&&typeof value.phone==='string'&&typeof value.address==='string'&&typeof value.city==='string'&&(value.customerType==='Regular'||value.customerType==='Wholesale')
const isSupplier = (value:unknown):value is Supplier => isRecord(value)&&typeof value.id==='number'&&typeof value.name==='string'&&typeof value.contact==='string'&&typeof value.phone==='string'&&typeof value.email==='string'&&typeof value.address==='string'&&typeof value.city==='string'
const isTransaction = (value:unknown):value is Transaction => isRecord(value)&&typeof value.id==='number'&&typeof value.productId==='number'&&typeof value.productName==='string'&&(value.type==='Product added'||value.type==='Stock received'||value.type==='Stock adjusted'||value.type==='Product archived')&&typeof value.quantity==='number'&&typeof value.unit==='string'&&(value.supplier===undefined||typeof value.supplier==='string')&&(value.unitCost===undefined||typeof value.unitCost==='number')&&typeof value.stockBefore==='number'&&typeof value.stockAfter==='number'&&typeof value.reason==='string'&&typeof value.createdAt==='string'&&(value.source===undefined||value.source==='Demo'||value.source==='Live')
const isSale = (value:unknown):value is Sale => isRecord(value)&&typeof value.id==='number'&&typeof value.customerId==='number'&&typeof value.employeeId==='number'&&typeof value.warehouseId==='number'&&typeof value.saleDate==='string'&&typeof value.invoiceNumber==='string'&&typeof value.subtotal==='number'&&typeof value.discountAmount==='number'&&typeof value.taxAmount==='number'&&typeof value.totalAmount==='number'&&typeof value.status==='string'
const isPurchaseItem = (value:unknown):value is PurchaseItem => isRecord(value)&&typeof value.id==='number'&&typeof value.purchaseId==='number'&&typeof value.productId==='number'&&typeof value.quantity==='number'&&typeof value.unitCost==='number'&&typeof value.discount==='number'&&typeof value.taxAmount==='number'&&typeof value.lineTotal==='number'&&(value.source===undefined||value.source==='Imported'||value.source==='Live')
const isPayment = (value:unknown):value is Payment => isRecord(value)&&typeof value.id==='number'&&typeof value.saleId==='number'&&typeof value.paymentDate==='string'&&typeof value.amount==='number'&&typeof value.method==='string'&&typeof value.status==='string'&&(value.source===undefined||value.source==='Demo'||value.source==='Live')
const isWarehouse = (value:unknown):value is WarehouseRecord => isRecord(value)&&typeof value.id==='number'&&typeof value.name==='string'&&typeof value.location==='string'&&typeof value.status==='string'&&(value.source===undefined||value.source==='Demo'||value.source==='Live')
function readStoredArray<T>(key:string,validate:(value:unknown)=>value is T):T[]|null{
  const raw=localStorage.getItem(key)
  if(raw===null)return null
  const parsed:unknown=JSON.parse(raw)
  if(!Array.isArray(parsed)||!parsed.every(validate))throw new Error(`Saved data for "${key}" is invalid.`)
  return parsed
}

export default function InventoryDashboard() {
  const [products,setProducts] = useState(initialProducts)
  const [customers,setCustomers] = useState(initialCustomers)
  const [employees,setEmployees] = useState(initialEmployees)
  const [suppliers,setSuppliers] = useState(initialSuppliers)
  const [sales,setSales] = useState(initialSales)
  const [purchaseItems,setPurchaseItems] = useState(initialPurchaseItems)
  const [payments,setPayments] = useState(initialPayments)
  const [warehouses,setWarehouses] = useState(initialWarehouses)
  const [transactions,setTransactions] = useState(initialStockTransactions)
  const [currentUser,setCurrentUser] = useState(defaultCurrentUser)
  const [active,setActive] = useState('Overview')
  const [query,setQuery] = useState('')
  const [recordQuery,setRecordQuery] = useState('')
  const [recordFilter,setRecordFilter] = useState('All records')
  const [dateRange,setDateRange] = useState<TransactionDateRange>('All dates')
  const [ordersQuery,setOrdersQuery] = useState('')
  const [orderFilter,setOrderFilter] = useState('All suppliers')
  const [category,setCategory] = useState('All categories')
  const [sort,setSort] = useState<'name'|'stock'|'category'>('name')
  const [modal,setModal] = useState<'product'|'receive'|'adjust'|'detail'|null>(null)
  const [selected,setSelected] = useState<Product|null>(null)
  const [notice,setNotice] = useState('')
  const [mobileNav,setMobileNav] = useState(false)
  const [sidebarHidden,setSidebarHidden] = useState(false)
  const [profileMenu,setProfileMenu] = useState(false)
  const [storeMenuOpen,setStoreMenuOpen] = useState(false)
  const [activeStoreId,setActiveStoreId] = useState(1)
  const [navQuery,setNavQuery] = useState('')
  const [todayLabel,setTodayLabel] = useState('')
  useEffect(()=>{
    setTodayLabel(new Date().toLocaleDateString('en-IN',{weekday:'long',year:'numeric',month:'long',day:'numeric'}).toUpperCase())
  },[])
  const [collapsedGroups,setCollapsedGroups] = useState<Record<string,boolean>>({})
  const [darkMode,setDarkMode] = useState(true)
  const [storageReady,setStorageReady] = useState(false)
  const [filter,setFilter] = useState('All items')
  const [form,setForm] = useState({name:'',category:categories[0],sku:'',stock:'',unit:'units',cost:'',price:'',supplier:suppliers[0].name,threshold:'10',expiry:'',image:''})
  const [reason,setReason] = useState('Delivery received')
  useEffect(()=>{
    setRecordQuery('')
    setRecordFilter('All records')
    setDateRange('All dates')
  },[active])
  useEffect(()=>{
    try{
      const savedProducts=readStoredArray('fieldnote-products',isProduct)
      const savedCustomers=readStoredArray('fieldnote-customers',isCustomer)
      const savedEmployees=readStoredArray('fieldnote-employees',isEmployee)
      const savedSuppliers=readStoredArray('fieldnote-suppliers',isSupplier)
      const savedSales=readStoredArray('fieldnote-sales',isSale)
      const savedPurchaseItems=readStoredArray('fieldnote-purchase-items',isPurchaseItem)
      const savedPayments=readStoredArray('fieldnote-payments',isPayment)
      const savedWarehouses=readStoredArray('fieldnote-warehouses',isWarehouse)
      const savedTransactions=readStoredArray('fieldnote-transactions',isTransaction)
      const savedTheme=localStorage.getItem('invenzo-theme')
      if(savedProducts)setProducts(savedProducts)
      if(savedCustomers)setCustomers(savedCustomers)
      if(savedEmployees)setEmployees(savedEmployees)
      if(savedSuppliers)setSuppliers(savedSuppliers)
      if(savedSales?.length)setSales(savedSales)
      if(savedPurchaseItems?.length)setPurchaseItems(savedPurchaseItems)
      if(savedPayments?.length)setPayments(savedPayments)
      if(savedWarehouses?.length)setWarehouses(savedWarehouses)
      if(savedTransactions?.length)setTransactions(savedTransactions)
      setDarkMode(savedTheme!=='light')
    }catch(error){
      console.error('Unable to load saved Invenzo data from browser storage.',error)
      setNotice('Saved data could not be loaded. Using the database screenshot records.')
    }finally{
      setStorageReady(true)
    }
  },[])
  useEffect(()=>{
    try{
      const demoNotice=sessionStorage.getItem('fieldnote-demo-notice')
      if(demoNotice){
        sessionStorage.removeItem('fieldnote-demo-notice')
        setNotice(demoNotice)
        setTimeout(()=>setNotice(current=>current===demoNotice?'':current),5000)
      }
      const savedProfile=sessionStorage.getItem('fieldnote-current-user')
      if(savedProfile===null)return
      const parsed:unknown=JSON.parse(savedProfile)
      if(!isCurrentUser(parsed))throw new Error('Saved profile has an invalid shape.')
      setCurrentUser(parsed)
    }catch(error){
      console.error('Unable to load the signed-in Invenzo profile.',error)
      setNotice('The signed-in profile could not be loaded from this browser session.')
    }
  },[])
  useEffect(()=>{
    document.documentElement.dataset.theme=darkMode?'dark':'light'
    if(storageReady){
      try{
        localStorage.setItem('invenzo-theme',darkMode?'dark':'light')
      }catch(error){
        console.error('Unable to save Invenzo theme preference.',error)
        setNotice('Your theme preference could not be saved.')
      }
    }
  },[darkMode,storageReady])
  useEffect(()=>{
    if(!storageReady)return
    try{
      localStorage.setItem('fieldnote-products',JSON.stringify(products))
      localStorage.setItem('fieldnote-customers',JSON.stringify(customers))
      localStorage.setItem('fieldnote-employees',JSON.stringify(employees))
      localStorage.setItem('fieldnote-suppliers',JSON.stringify(suppliers))
      localStorage.setItem('fieldnote-sales',JSON.stringify(sales))
      localStorage.setItem('fieldnote-purchase-items',JSON.stringify(purchaseItems))
      localStorage.setItem('fieldnote-payments',JSON.stringify(payments))
      localStorage.setItem('fieldnote-warehouses',JSON.stringify(warehouses))
      localStorage.setItem('fieldnote-transactions',JSON.stringify(transactions))
    }catch(error){
      console.error('Unable to save Invenzo data to browser storage.',error)
      setNotice('Changes could not be saved in this browser.')
    }
  },[products,customers,employees,suppliers,sales,purchaseItems,payments,warehouses,transactions,storageReady])
  const low = products.filter(p=>p.stock<=p.threshold)
  const expiring = products.filter(p=>daysUntilExpiry(p.expiry)<=3).sort((a,b)=>(a.expiry??'').localeCompare(b.expiry??''))
  const stockValue = products.reduce((sum,p)=>sum+p.stock*(p.cost??p.price),0)
  const activeLabel=active==='Inventory'?'Products':active==='Overview'?'Dashboard':active
  const sortedTransactions=[...transactions].sort((a,b)=>b.createdAt.localeCompare(a.createdAt))
  const transactionCount=active==='Sales'?sales.length:active==='Purchase Items'?purchaseItems.length:active==='Payments'?payments.length:active==='Stock Transactions'?transactions.length:active==='Warehouses'?warehouses.length:0
  const filteredSales=sales.filter(sale=>matchesRecordSearch(sale,recordQuery)&&(recordFilter==='All records'||sale.status===recordFilter)&&matchesDateRange(sale.saleDate,dateRange))
  const filteredPurchaseItems=purchaseItems.filter(item=>matchesRecordSearch(item,recordQuery)&&(recordFilter==='All records'||(item.source??'Imported')===recordFilter))
  const filteredPayments=payments.filter(payment=>matchesRecordSearch(payment,recordQuery)&&(recordFilter==='All records'||payment.status===recordFilter)&&matchesDateRange(payment.paymentDate,dateRange))
  const filteredWarehouses=warehouses.filter(warehouse=>matchesRecordSearch(warehouse,recordQuery)&&(recordFilter==='All records'||warehouse.status===recordFilter))
  const filteredTransactions=sortedTransactions.filter(transaction=>matchesRecordSearch(transaction,recordQuery)&&(recordFilter==='All records'||transaction.type===recordFilter)&&matchesDateRange(transaction.createdAt,dateRange))
  const visibleTransactionCount=active==='Sales'?filteredSales.length:active==='Purchase Items'?filteredPurchaseItems.length:active==='Payments'?filteredPayments.length:active==='Stock Transactions'?filteredTransactions.length:active==='Warehouses'?filteredWarehouses.length:0
  const transactionFilterOptions=active==='Sales'?['All records',...Array.from(new Set(sales.map(sale=>sale.status)))]:active==='Purchase Items'?['All records','Imported','Live']:active==='Payments'?['All records',...Array.from(new Set(payments.map(payment=>payment.status)))]:active==='Stock Transactions'?['All records',...Array.from(new Set(transactions.map(transaction=>transaction.type)))]:['All records',...Array.from(new Set(warehouses.map(warehouse=>warehouse.status)))]
  const visibleOrderSuppliers=suppliers.filter(supplier=>{
    const supplierProducts=products.filter(product=>product.supplier===supplier.name)
    const suggestions=low.filter(product=>product.supplier===supplier.name)
    const searchText=[supplier.name,supplier.city,...supplierProducts.map(product=>product.name)].join(' ').toLowerCase()
    const hasOutOfStock=supplierProducts.some(product=>product.stock===0)
    return (!ordersQuery||searchText.includes(ordersQuery.trim().toLowerCase()))&&(orderFilter==='All suppliers'||(orderFilter==='Needs reorder'&&suggestions.length>0)||(orderFilter==='Out of stock'&&hasOutOfStock))
  })
  const shown = useMemo(()=>products.filter(p=>(p.name.toLowerCase().includes(query.toLowerCase())||p.sku.toLowerCase().includes(query.toLowerCase())||p.supplier.toLowerCase().includes(query.toLowerCase()))&&(category==='All categories'||p.category===category)&&(filter==='All items'||(filter==='Out of stock'&&p.stock===0)||(filter==='Low stock'&&p.stock<=p.threshold)||(filter==='Expiring soon'&&daysUntilExpiry(p.expiry)<=3))).sort((a,b)=>sort==='stock'?a.stock-b.stock:sort==='category'?a.category.localeCompare(b.category):a.name.localeCompare(b.name)),[products,query,category,sort,filter])
  function flash(message:string){setNotice(message);setTimeout(()=>setNotice(''),2800)}
  function saveAccount(profile:CurrentUser){
    try{sessionStorage.setItem('fieldnote-current-user',JSON.stringify(profile));setCurrentUser(profile);flash('Account profile updated')}
    catch(error){console.error('Unable to save the Invenzo account profile.',error);flash('Profile changes could not be saved in this browser session')}
  }
  async function signOut(){
    try{
      sessionStorage.removeItem('fieldnote-current-user')
      sessionStorage.removeItem('fieldnote-auth-mode')
      sessionStorage.removeItem('fieldnote-demo-notice')
      clearAccessToken()
      await apiFetch('/api/auth/logout/', { method: 'POST' }).catch(() => undefined)
      window.location.assign('/')
    }catch(error){
      console.error('Unable to clear the signed-in Invenzo profile.',error)
      flash('Unable to sign out. Please try again.')
    }
  }
  function openModal(kind:'product'|'receive'|'adjust',product?:Product){
    setSelected(product??null)
    setForm(product?{name:product.name,category:product.category,sku:product.sku,stock:String(product.stock),unit:product.unit,cost:product.cost===undefined?'':String(product.cost),price:String(product.price),supplier:product.supplier,threshold:String(product.threshold),expiry:product.expiry??'',image:product.image??''}:{name:'',category:categories[0],sku:'',stock:'',unit:'units',cost:'',price:'',supplier:suppliers[0].name,threshold:'10',expiry:'',image:''})
    setModal(kind)
  }
  function recordTransaction(transaction:Omit<Transaction,'id'|'createdAt'|'source'>){
    setTransactions(prev=>[{...transaction,id:Date.now(),createdAt:new Date().toISOString(),source:'Live'},...prev])
  }
  async function selectProductImage(event:React.ChangeEvent<HTMLInputElement>){
    const file=event.currentTarget.files?.[0]
    event.currentTarget.value=''
    if(!file)return
    if(!['image/jpeg','image/png','image/webp'].includes(file.type)){
      flash('Choose a JPG, PNG, or WebP image.')
      return
    }
    if(file.size>5*1024*1024){
      flash('Choose an image smaller than 5 MB.')
      return
    }
    const objectUrl=URL.createObjectURL(file)
    try{
      const source=new window.Image()
      await new Promise<void>((resolve,reject)=>{
        source.onload=()=>resolve()
        source.onerror=()=>reject(new Error('The selected image could not be decoded.'))
        source.src=objectUrl
      })
      if(source.naturalWidth>10000||source.naturalHeight>10000)throw new Error('The selected image dimensions are too large.')
      const size=128
      const scale=Math.max(size/source.naturalWidth,size/source.naturalHeight)
      const width=source.naturalWidth*scale
      const height=source.naturalHeight*scale
      const canvas=document.createElement('canvas')
      canvas.width=size
      canvas.height=size
      const context=canvas.getContext('2d')
      if(!context)throw new Error('Image processing is unavailable in this browser.')
      context.fillStyle='#ffffff'
      context.fillRect(0,0,size,size)
      context.drawImage(source,(size-width)/2,(size-height)/2,width,height)
      setForm(current=>({...current,image:canvas.toDataURL('image/webp',.78)}))
    }catch(error){
      console.error('Unable to process the selected product image.',error)
      flash('This image could not be processed. Choose another image.')
    }finally{
      URL.revokeObjectURL(objectUrl)
    }
  }
  function submitProduct(e:React.FormEvent<HTMLFormElement>){
    e.preventDefault()
    const p:Product={id:selected?.id??Date.now(),name:form.name,category:form.category,sku:form.sku||`SKU-${Date.now().toString().slice(-5)}`,image:form.image||undefined,stock:Number(form.stock)||0,unit:form.unit,price:Number(form.price)||0,cost:form.cost?Number(form.cost):undefined,supplier:form.supplier,threshold:Number(form.threshold)||0,expiry:form.expiry||undefined}
    setProducts(prev=>selected?prev.map(item=>item.id===selected.id?p:item):[p,...prev])
    if(selected&&selected.stock!==p.stock)recordTransaction({productId:p.id,productName:p.name,type:'Stock adjusted',quantity:p.stock-selected.stock,unit:p.unit,stockBefore:selected.stock,stockAfter:p.stock,reason:'Stock updated while editing product'})
    if(!selected)recordTransaction({productId:p.id,productName:p.name,type:'Product added',quantity:p.stock,unit:p.unit,stockBefore:0,stockAfter:p.stock,reason:'Initial stock'})
    setModal(null)
    flash(selected?'Product details updated':'Product added to inventory')
  }
  function submitStock(e:React.FormEvent<HTMLFormElement>){
    e.preventDefault()
    const amount=Number(form.stock)||0
    if(!selected)return
    const receiving=modal==='receive'
    const stockAfter=receiving?selected.stock+amount:Math.max(0,selected.stock+amount)
    setProducts(prev=>prev.map(p=>p.id===selected.id?{...p,stock:stockAfter}:p))
    if(receiving){
      const unitCost=selected.cost??0
      const id=Math.max(0,...purchaseItems.map(item=>item.id))+1
      const purchaseId=Math.max(0,...purchaseItems.map(item=>item.purchaseId))+1
      setPurchaseItems(prev=>[...prev,{id,purchaseId,productId:selected.id,quantity:amount,unitCost,discount:0,taxAmount:0,lineTotal:amount*unitCost,source:'Live'}])
    }
    recordTransaction({productId:selected.id,productName:selected.name,type:receiving?'Stock received':'Stock adjusted',quantity:stockAfter-selected.stock,unit:selected.unit,supplier:selected.supplier,unitCost:selected.cost??0,stockBefore:selected.stock,stockAfter,reason})
    setModal(null)
    flash(`${receiving?'Delivery received':'Stock adjusted'} · ${reason}`)
  }
  function archiveProduct(product:Product){setProducts(prev=>prev.filter(p=>p.id!==product.id));recordTransaction({productId:product.id,productName:product.name,type:'Product archived',quantity:0,unit:product.unit,stockBefore:product.stock,stockAfter:product.stock,reason:'Product record archived'});setModal(null);flash(`${product.name} archived`)}
  function exportInventory(){const columns=['Product','SKU','Category','On hand','Reorder at','Selling price (INR)','Unit cost (INR)','Supplier','Expiry'];const rows=products.map(p=>[p.name,p.sku,p.category,p.stock,p.threshold,p.price,p.cost??'',p.supplier,p.expiry??'']);const csv=[columns,...rows].map(row=>row.map(value=>`"${String(value).replaceAll('"','""')}"`).join(',')).join('\n');const url=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));const link=document.createElement('a');link.href=url;link.download='inventory-inr.csv';link.click();URL.revokeObjectURL(url);flash('Inventory report exported')}
  const pageTitle=active==='Overview'?`Good morning, ${currentUser.name.trim().split(/\s+/)[0]||'there'}`:activeLabel
  const activeStore=storeLocations.find(store=>store.id===activeStoreId)??storeLocations[0]
  const attentionCount=low.length+expiring.length
  const normalizedNavQuery=navQuery.trim().toLowerCase()
  const navGroups=[
    {
      id:'operations',
      label:'OPERATIONS',
      ariaLabel:'Operations',
      items:operationItems.map(item=>({
        ...item,
        count:item.key==='Inventory'?products.length:undefined,
        alertCount:item.key==='Inventory'?attentionCount:0,
      })),
    },
    {
      id:'transactions',
      label:'TRANSACTIONS',
      ariaLabel:'Transactions',
      items:transactionItems.map(item=>({
        ...item,
        count:item.key==='Sales'?sales.length:item.key==='Purchase Items'?purchaseItems.length:item.key==='Payments'?payments.length:transactions.length,
        alertCount:0,
      })),
    },
    {
      id:'people',
      label:'PEOPLE & ACCESS',
      ariaLabel:'People and access',
      items:peopleItems.map(item=>({
        ...item,
        count:item.key==='Customers'?customers.length:item.key==='Employees'?employees.length:item.key==='Suppliers'?suppliers.length:undefined,
        alertCount:0,
      })),
    },
    {
      id:'admin',
      label:'ADMINISTRATION',
      ariaLabel:'Administration',
      items:[
        {key:'Warehouses',label:'Warehouses',icon:Warehouse,count:warehouses.length,alertCount:0},
        {key:'Settings',label:'Settings',icon:Settings,count:undefined,alertCount:0},
      ],
    },
  ]
  const visibleNavGroups=navGroups.map(group=>({
    ...group,
    items:normalizedNavQuery?group.items.filter(item=>item.label.toLowerCase().includes(normalizedNavQuery)):group.items,
  })).filter(group=>group.items.length>0)
  return <div className={sidebarHidden ? "app-shell sidebar-hidden" : "app-shell"}>
    <PlasmaBackdrop className="plasma-dashboard-backdrop" />
    <aside className={`sidebar ${mobileNav?'sidebar-open':''}`}>
      <div className="sidebar-brand-row">
        <a className="brand" href="#overview" onClick={()=>{setActive('Overview');setMobileNav(false)}}><span className="brand-mark"><InvenzoLogo/></span><span className="brand-copy"><b>Invenzo</b><small>MARKET OPERATIONS</small></span></a>
        <button className="sidebar-collapse-btn" type="button" aria-label="Collapse sidebar" title="Collapse sidebar" onClick={()=>{setSidebarHidden(true);setMobileNav(false)}}><PanelLeftClose size={15}/></button>
      </div>
      <div className="store-switcher-wrap">
        <button type="button" className={`store-switch ${storeMenuOpen?'is-open':''}`} aria-expanded={storeMenuOpen} onClick={()=>setStoreMenuOpen(open=>!open)}>
          <span className="store-icon"><Warehouse size={16}/></span>
          <span className="store-meta"><b>{activeStore.name}</b><small>{activeStore.meta}</small></span>
          <ChevronDown size={15} className="store-chevron"/>
        </button>
        {storeMenuOpen&&<div className="store-menu" role="menu" aria-label="Switch store location">
          {storeLocations.map(store=><button key={store.id} type="button" role="menuitemradio" aria-checked={store.id===activeStore.id} className={store.id===activeStore.id?'is-active':''} onClick={()=>{setActiveStoreId(store.id);setStoreMenuOpen(false);flash(`Switched to ${store.name} (${store.meta})`)}}>
            <span><b>{store.name}</b><small>{store.meta}</small></span>
            <span className="store-menu-right"><em>{store.badge}</em>{store.id===activeStore.id&&<Check size={13}/>}</span>
          </button>)}
        </div>}
      </div>
      <label className="sidebar-search">
        <Search size={14}/>
        <input type="text" aria-label="Filter navigation" placeholder="Jump to section..." value={navQuery} onChange={event=>setNavQuery(event.target.value)}/>
        {navQuery&&<button type="button" aria-label="Clear navigation filter" onClick={()=>setNavQuery('')}><X size={13}/></button>}
      </label>
      <div className="sidebar-scroll">
        {visibleNavGroups.map((group,groupIndex)=>{
          const collapsed=!normalizedNavQuery&&Boolean(collapsedGroups[group.id])
          return <div className={`nav-group ${groupIndex>0?'is-separated':''}`} key={group.id}>
            <button type="button" className="nav-caption-btn" aria-expanded={!collapsed} onClick={()=>setCollapsedGroups(prev=>({...prev,[group.id]:!prev[group.id]}))}>
              <span className="nav-caption">{group.label}</span>
              <ChevronDown size={13} className={`nav-caption-chevron ${collapsed?'is-collapsed':''}`}/>
            </button>
            {!collapsed&&<nav aria-label={group.ariaLabel}>
              {group.items.map(item=><button key={item.key} className={`nav-link ${active===item.key?'selected':''}`} onClick={()=>{setActive(item.key);setMobileNav(false)}}>
                <span className="nav-icon-wrap"><item.icon size={15}/></span>
                <span className="nav-label">{item.label}</span>
                {item.alertCount>0&&<span className="nav-alert" title={`${item.alertCount} items need attention`}>{item.alertCount}</span>}
                {item.count!==undefined&&<span className="nav-count">{item.count}</span>}
              </button>)}
            </nav>}
          </div>
        })}
        {visibleNavGroups.length===0&&<div className="sidebar-empty"><span>No matching view</span><button type="button" onClick={()=>setNavQuery('')}>Reset filter</button></div>}
      </div>
      <div className="sidebar-bottom">
        <button className="help-card" onClick={()=>{setActive('Help');setMobileNav(false)}}>
          <span className="help-icon"><CircleHelp size={16}/></span>
          <span><b>Need a hand?</b><small>Visit the help center</small></span>
          <ArrowUpRight size={14}/>
        </button>
        <div className="profile-wrap">
          <button className="profile" aria-label={`Open ${currentUser.name} profile menu`} aria-expanded={profileMenu} onClick={()=>setProfileMenu(open=>!open)}>
            <span className="avatar">{userInitials(currentUser.name)}<i className="avatar-dot" aria-hidden="true"/></span>
            <span><b>{currentUser.name}</b><small>Store manager</small></span>
            <MoreHorizontal size={17}/>
          </button>
          {profileMenu&&<div className="profile-menu">
            <button title="Open My Account" onClick={()=>{setActive('My Account');setProfileMenu(false);setMobileNav(false)}}><UserRound size={15}/> My Account</button>
            <button onClick={()=>{setActive('Employees');setProfileMenu(false);setMobileNav(false)}}><Users size={15}/> Manage employees</button>
            <button onClick={()=>setDarkMode(mode=>!mode)}>{darkMode?<Sun size={15}/>:<Moon size={15}/>} {darkMode?'Light mode':'Dark mode'}</button>
            <button className="profile-signout" onClick={signOut}><LogOut size={15}/> Sign out</button>
          </div>}
        </div>
      </div>
    </aside>
    {mobileNav&&<button className="nav-scrim" aria-label="Close navigation" onClick={()=>setMobileNav(false)}/>}
    <main className="main-content">
      <header className="topbar">
        <button className="sidebar-toggle icon-button" type="button" aria-label={sidebarHidden?'Show sidebar':'Hide sidebar'} title={sidebarHidden?'Show sidebar':'Hide sidebar'} aria-pressed={sidebarHidden} onClick={()=>setSidebarHidden(hidden=>!hidden)}>{sidebarHidden?<PanelLeftOpen size={18}/>:<PanelLeftClose size={18}/>}</button>
        <button className="mobile-menu icon-button" aria-label="Open navigation" onClick={()=>setMobileNav(true)}><Menu size={19}/></button>
        <div className="breadcrumbs">Inventory Database <ChevronRight size={14}/><span>{activeLabel}</span></div>
        <div className="top-actions">
          <button className="top-signout" type="button" onClick={signOut}><LogOut size={14}/> Sign out</button>
          <button className="icon-button theme-toggle" aria-label={darkMode?'Switch to light mode':'Switch to dark mode'} title={darkMode?'Switch to light mode':'Switch to dark mode'} onClick={()=>setDarkMode(mode=>!mode)}>{darkMode?<Sun size={18}/>:<Moon size={18}/>}</button>
          <NotificationMenu low={low.length} expiring={expiring.length} onLow={()=>{setFilter('Low stock');setActive('Inventory')}} onExpiry={()=>{setFilter('Expiring soon');setActive('Inventory')}} />
          <div className="top-user" aria-label={`Signed in as ${currentUser.name}`}>
            <span className="top-avatar">{userInitials(currentUser.name)}</span>
            <span className="top-user-copy"><b>{currentUser.name}</b>{currentUser.email&&<small>{currentUser.email}</small>}</span>
          </div>
        </div>
      </header>
      <AnimatePresence mode="wait" initial={false}>
      <motion.div key={active} className={`page-wrap ${active==='Overview'?'overview-page':''}`} initial={{opacity:0,y:9}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-5}} transition={{duration:.22,ease:'easeOut'}}>
        {active==='Sales'?<SalesPage sales={sales} customers={customers} employees={employees} warehouses={warehouses} payments={payments} products={products} loading={!storageReady} onSalesChange={setSales} onPaymentsChange={setPayments} onProductsChange={setProducts} onNotice={flash}/>:transactionItems.some(item=>item.key===active)||active==='Warehouses'?<section className="panel inventory-panel transaction-panel" aria-label={`${active} table`}>
          <div className="inventory-heading">
            <div><div className="section-overline">DATABASE TABLE</div><h2>{active} <span className="count-pill">{transactionCount}</span></h2></div>
            {(active==='Purchase Items'||active==='Stock Transactions')&&<div className="transaction-heading-actions"><button className="button button-light" onClick={()=>openModal('receive')}><Plus size={15}/> Receive stock</button></div>}
          </div>
          <div className="table-toolbar transaction-toolbar">
            <label className="search-box">
              <Search size={16}/>
              <input aria-label={`Search ${active.toLowerCase()}`} placeholder={`Search ${active.toLowerCase()}...`} value={recordQuery} onChange={event=>setRecordQuery(event.target.value)}/>
              {recordQuery&&<button aria-label="Clear search" onClick={()=>setRecordQuery('')}><X size={14}/></button>}
            </label>
            <div className="toolbar-filters">
              {(active==='Sales'||active==='Payments'||active==='Stock Transactions')&&<label className="select-wrap">
                <CalendarDays size={14}/>
                <select aria-label="Filter by date range" value={dateRange} onChange={event=>setDateRange(event.target.value as TransactionDateRange)}>
                  <option>All dates</option>
                  <option>Last 30 days</option>
                  <option>Last 90 days</option>
                  <option>This year</option>
                </select>
                <ChevronDown size={13}/>
              </label>}
              <label className="select-wrap">
                <Filter size={14}/>
                <select aria-label={`Filter ${active.toLowerCase()}`} value={recordFilter} onChange={event=>setRecordFilter(event.target.value)}>
                  {transactionFilterOptions.map(option=><option key={option}>{option}</option>)}
                </select>
                <ChevronDown size={13}/>
              </label>
            </div>
          </div>
          <div className="table-wrap">
            <table className="transaction-table">
              <thead><tr>{transactionColumns[active].map((column,index)=><th className={index===0?'unique-column-heading':''} key={column}>{column}</th>)}</tr></thead>
              <tbody>
                {active==='Sales'&&filteredSales.map(sale=><tr className="transaction-row" key={sale.id}>
                  <td><span className="table-id-chip">#{sale.id.toString().padStart(4,'0')}</span></td><td>{sale.customerId}</td><td>{sale.employeeId}</td><td>{sale.warehouseId}</td><td className="transaction-date">{tableDate(sale.saleDate)}</td><td><span className="table-ref-chip">{sale.invoiceNumber}</span></td><td>{money(sale.subtotal)}</td><td className="table-discount">{money(sale.discountAmount)}</td><td>{money(sale.taxAmount)}</td><td><span className="table-total-chip">{money(sale.totalAmount)}</span></td><td><span className={`transaction-type ${sale.status.toLowerCase()==='completed'||sale.status.toLowerCase()==='paid'?'source-live':sale.status.toLowerCase()==='refunded'?'source-refunded':'source-pending'}`}><i/>{sale.status}</span></td>
                </tr>)}
                {active==='Purchase Items'&&filteredPurchaseItems.map(item=><tr className="transaction-row" key={item.id}>
                  <td><span className="table-id-chip">#{item.id.toString().padStart(4,'0')}</span></td><td><span className="table-ref-chip">PO-{item.purchaseId.toString().padStart(3,'0')}</span></td><td>{item.productId}</td><td><span className="table-quantity-chip">{item.quantity}</span></td><td>{money(item.unitCost)}</td><td className="table-discount">{money(item.discount)}</td><td>{money(item.taxAmount)}</td><td><span className="table-total-chip">{money(item.lineTotal)}</span></td><td><span className={`transaction-type ${item.source==='Live'?'source-live':'source-demo'}`}><i/>{item.source??'Imported'}</span></td>
                </tr>)}
                {active==='Payments'&&filteredPayments.map(payment=><tr className="transaction-row payment-row" key={payment.id}>
                  <td><span className="table-id-chip">PAY-{payment.id.toString().padStart(4,'0')}</span></td><td><span className="table-ref-chip">SALE-{payment.saleId.toString().padStart(4,'0')}</span></td><td className="transaction-date">{tableDate(payment.paymentDate)}</td><td><span className="payment-amount">{money(payment.amount)}</span></td><td><span className="payment-method-chip">{payment.method}</span></td><td><span className={`payment-status-chip ${payment.status.toLowerCase()==='paid'?'is-paid':payment.status.toLowerCase()==='pending'?'is-pending':'is-refunded'}`}><i/>{payment.status}</span></td><td><span className="transaction-type payment-source-chip"><i/>{payment.source??'Demo'}</span></td>
                </tr>)}
                {active==='Warehouses'&&filteredWarehouses.map(warehouse=><tr className="transaction-row" key={warehouse.id}>
                  <td><span className="table-id-chip">WH-{warehouse.id.toString().padStart(3,'0')}</span></td><td><b>{warehouse.name}</b></td><td>{warehouse.location}</td><td><span className={`payment-status-chip ${warehouse.status.toLowerCase()==='active'?'is-paid':'is-pending'}`}><i/>{warehouse.status}</span></td><td><span className={`transaction-type ${warehouse.source==='Live'?'source-live':'source-demo'}`}><i/>{warehouse.source??'Demo'}</span></td>
                </tr>)}
                {active==='Stock Transactions'&&filteredTransactions.map(transaction=><tr className="transaction-row" key={transaction.id}>
                  <td><span className="table-id-chip">ST-{transaction.id.toString().padStart(4,'0')}</span></td><td className="transaction-date">{tableDate(transaction.createdAt)}</td><td><span className={`transaction-type ${transaction.type==='Stock received'?'source-live':transaction.type==='Stock adjusted'?'source-pending':'source-demo'}`}><i/>{transaction.type}</span></td><td><b>{transaction.productName}</b></td><td className={`transaction-quantity ${transaction.quantity>=0?'positive':'negative'}`}>{transaction.type==='Product archived'?'—':`${transaction.quantity>0?'+':''}${transaction.quantity} ${transaction.unit}`}</td><td>{transaction.stockBefore} {transaction.unit}</td><td><span className="table-quantity-chip">{transaction.stockAfter} {transaction.unit}</span></td><td className="transaction-reason">{transaction.reason}</td><td><span className={`transaction-type ${transaction.source==='Demo'?'source-demo':'source-live'}`}><i/>{transaction.source??'Live'}</span></td>
                </tr>)}
              </tbody>
            </table>
            {visibleTransactionCount===0&&<div className="empty-state"><span><History size={20}/></span><b>{transactionCount===0?`No ${active.toLowerCase()} records yet`:'No matching records'}</b><p>{transactionCount===0?(active==='Stock Transactions'?'Receive stock or update a product to create an audit entry.':active==='Purchase Items'?'Received stock will appear here as purchase items.':'No records are saved for this table in this browser.'):'Try changing the search or filters.'}</p>{transactionCount===0&&(active==='Stock Transactions'||active==='Purchase Items')&&<button onClick={()=>openModal('receive')}>Receive stock</button>}</div>}
          </div>
          <div className="table-bottom"><span>Showing <b>{visibleTransactionCount}</b> of <b>{transactionCount}</b> {active.toLowerCase()} records</span><span>Saved in this browser</span></div>
        </section>:<>
        {active!=='Admins'&&active!=='My Account'&&<div className="page-heading">
          <div>
            <div className="eyebrow">{todayLabel || '\u00a0'} <span>&middot;</span> INVENTORY DATABASE</div>
            <h1>{pageTitle}{active==='Overview'&&<span className="heading-dot">.</span>}</h1>
            <p>{active==='Overview'?'A live summary of products from your inventory records.':active==='Inventory'?'Products and stock from your database.':'Your store operations, all in one place.'}</p>
          </div>
          {active!=='Customers'&&active!=='Admins'&&active!=='My Account'&&<div className="heading-actions">
            <button className="button button-light" onClick={exportInventory}><Download size={15}/> Export</button>
            <button className="button button-primary" onClick={()=>openModal('product')}><Plus size={17}/> Add product</button>
          </div>}
        </div>}
        {active==='Customers'?<CustomerDirectory customers={customers}/>:active==='Admins'?<ManagementPlaceholder employees={employees.length} customers={customers.length} onOpenTeam={()=>setActive('Employees')} onOpenSettings={()=>setActive('Settings')} onOpenOverview={()=>setActive('Overview')}/>:active==='My Account'?<AccountPage profile={currentUser} onSave={saveAccount}/>:active==='Overview'||active==='Inventory'?<>
          {active==="Overview"&&<DashboardHome
              products={products}
              name={currentUser.name}
              low={low}
              expiring={expiring}
              stockValue={stockValue}
              loading={!storageReady}
              onOpenInventory={nextFilter=>{setActive('Inventory');if(nextFilter)setFilter(nextFilter)}}
              onOpenOrders={()=>{setActive('Orders');flash('Purchase order planner opened with suggested quantities')}}
              onSelectProduct={product=>{setSelected(product);setModal('detail')}}
              onDiscount={product=>{setProducts(previous=>previous.map(item=>item.id===product.id?{...item,price:Math.round(item.price*.8*100)/100}:item));flash(product.name+' marked 20% off')}}
              onScannedSku={sku=>{const match=products.find(product=>product.sku.toLowerCase()===sku.toLowerCase());if(match){setSelected(match);setModal('detail')}else{setForm(previous=>({...previous,sku}));setModal('product')}}}
            />}
          <section className="panel inventory-panel">
            <div className="inventory-heading">
              <div><div className="section-overline">DATABASE INVENTORY</div><h2>Inventory <span className="count-pill">{products.length}</span></h2></div>
              <button className="dots-button" aria-label="Inventory options" onClick={()=>flash('Inventory view options')}><Ellipsis size={20}/></button>
            </div>
            <div className="table-toolbar">
              <label className="search-box">
                <Search size={16}/>
                <input aria-label="Search products" placeholder="Search name, SKU or barcode..." value={query} onChange={e=>setQuery(e.target.value)}/>
                {query&&<button aria-label="Clear search" onClick={()=>setQuery('')}><X size={14}/></button>}
                <kbd><Command size={11}/> K</kbd>
              </label>
              <div className="toolbar-filters">
                <label className="select-wrap">
                  <Filter size={14}/>
                  <select aria-label="Filter by category" value={category} onChange={e=>setCategory(e.target.value)}>
                    <option>All categories</option>
                    {categories.filter(c=>products.some(p=>p.category===c)).map(c=><option key={c}>{c}</option>)}
                  </select>
                  <ChevronDown size={13}/>
                </label>
                <label className="select-wrap">
                  <select aria-label="Filter stock status" value={filter} onChange={e=>setFilter(e.target.value)}>
                    <option>All items</option>
                    <option>Out of stock</option>
                    <option>Low stock</option>
                    <option>Expiring soon</option>
                  </select>
                  <ChevronDown size={13}/>
                </label>
                <button className="filter-button" aria-label="Sort inventory" onClick={()=>setSort(sort==='name'?'stock':sort==='stock'?'category':'name')}>
                  <ArrowDown size={14}/><span>Sort</span>
                </button>
              </div>
            </div>
            <div className="table-wrap">
              <table className="inventory-data-table">
                <thead>
                  <tr>
                    <th className="unique-column-heading">SKU</th>
                    <th><button onClick={()=>setSort('name')}>PRODUCT <ArrowDown size={13}/></button></th>
                    <th><button onClick={()=>setSort('category')}>CATEGORY</button></th>
                    <th>ON HAND</th>
                    <th>REORDER AT</th>
                    <th>PRICE (INR)</th>
                    <th>SUPPLIER</th>
                    <th>EXPIRY</th>
                    <th aria-label="Actions"/>
                  </tr>
                </thead>
                <tbody>
                  {shown.map(p=><tr className={p.stock===0?'out-of-stock-row':p.stock<=p.threshold?'low-stock-row':''} key={p.id} onClick={()=>{setSelected(p);setModal('detail')}}>
                    <td className="sku-cell unique-key-cell">{p.sku}</td>
                    <td><div className="product-cell"><span><b>{p.name}</b><small>{p.description??'—'}</small></span></div></td>
                    <td><span className="category-pill">{p.category}</span></td>
                    <td><div className="stock-cell"><b className={p.stock===0?'stock-zero':p.stock<=p.threshold?'stock-low':''}>{p.stock}</b><span>{p.unit}</span>{p.stock===0&&<small className="out-of-stock-label">Out of stock</small>}</div></td>
                    <td>{p.threshold} <span className="muted-cell">{p.unit}</span></td>
                    <td className="price-cell">{money(p.price)}</td>
                    <td className="supplier-cell">{p.supplier}</td>
                    <td><span className={`expiry-date-pill ${p.expiry&&daysUntilExpiry(p.expiry)<=3?'expiring':''}`}>{p.expiry?expiryDateLabel(p.expiry):'—'}</span></td>
                    <td><button className="row-menu" aria-label={`Open ${p.name} details`} onClick={e=>{e.stopPropagation();setSelected(p);setModal('detail')}}><MoreHorizontal size={17}/></button></td>
                  </tr>)}
                </tbody>
              </table>
              {shown.length===0&&<div className="empty-state"><span><Search size={20}/></span><b>No products found</b><p>Try a different search or clear your filters.</p><button onClick={()=>{setQuery('');setCategory('All categories');setFilter('All items')}}>Clear filters</button></div>}
            </div>
            <div className="table-bottom"><span>Showing <b>{shown.length}</b> of <b>{products.length}</b> products</span><div className="pagination"><button aria-label="Previous page" disabled><ChevronLeft size={15}/></button><span>1</span><button aria-label="Next page" disabled><ChevronRight size={15}/></button></div></div>
          </section>
        </>:active==='Orders'?<section className="panel alternate-panel"><div className="alternate-icon"><ShoppingBasket/></div><div className="section-overline">INVENTORY DATABASE</div><h2>Orders &amp; reorder planning</h2><p>Review stock levels by supplier and receive inventory.</p><div className="table-toolbar transaction-toolbar"><label className="search-box"><Search size={16}/><input aria-label="Search orders" placeholder="Search supplier or product..." value={ordersQuery} onChange={event=>setOrdersQuery(event.target.value)}/>{ordersQuery&&<button aria-label="Clear order search" onClick={()=>setOrdersQuery('')}><X size={14}/></button>}</label><label className="select-wrap"><Filter size={14}/><select aria-label="Filter orders" value={orderFilter} onChange={event=>setOrderFilter(event.target.value)}><option>All suppliers</option><option>Needs reorder</option><option>Out of stock</option></select><ChevronDown size={13}/></label></div><div className="operation-grid">{visibleOrderSuppliers.map(supplier=>{const items=products.filter(product=>product.supplier===supplier.name);const suggested=low.filter(product=>product.supplier===supplier.name);const shownItems=suggested.length?suggested:items.slice(0,1);return <article className="operation-card" key={supplier.id}><div><b>{supplier.name}</b><small>{suggested.length} reorder suggestions · {items.length} products</small></div>{shownItems.map(product=><button key={product.id} onClick={()=>openModal('adjust',product)}><span>{product.name}</span><b className={product.stock===0?'stock-zero':''}>{product.stock===0?'Out of stock':`${product.stock} ${product.unit}`}</b></button>)}</article>})}{visibleOrderSuppliers.length===0&&<div className="empty-state"><span><Search size={20}/></span><b>No matching suppliers</b><p>Try changing the search or supplier filter.</p></div>}</div><div className="alternate-actions"><button className="button button-primary" onClick={()=>openModal('receive')}><Plus size={16}/> Quick receive</button><button className="button button-light" onClick={()=>setActive('Overview')}>View reorder planner</button></div></section>:active==='Suppliers'?<SupplierDirectory suppliers={suppliers} products={products} onViewProducts={(supplierName)=>{setCategory('All categories');setQuery(supplierName);setFilter('All items');setActive('Inventory')}}/>:active==='Employees'?<EmployeeDirectory employees={employees}/>:active==='Help'?<section className="panel alternate-panel"><div className="alternate-icon"><CircleHelp/></div><div className="section-overline">INVENZO SUPPORT</div><h2>Help center</h2><p>Quick guides for the inventory workspace.</p><div className="report-grid"><article><span>Add inventory</span><b>Use Add product to create a record.</b></article><article><span>Update stock</span><b>Open a product and choose Receive or Adjust stock.</b></article><article><span>Export data</span><b>Use Export to download an INR inventory CSV.</b></article><article><span>Manage records</span><b>Use Suppliers and Employees to review database contacts.</b></article></div><div className="alternate-actions"><button className="button button-primary" onClick={()=>setActive('Inventory')}>Open inventory</button><button className="button button-light" onClick={()=>setActive('Overview')}>Back to overview</button></div></section>:active==='Reports'?<section className="panel alternate-panel"><div className="alternate-icon"><FileText/></div><div className="section-overline">INVENTORY DATABASE</div><h2>Store reports</h2><p>Current inventory totals and product status.</p><div className="report-grid"><article><span>Inventory value (INR)</span><b>{money(stockValue)}</b></article><article><span>Low stock</span><b>{low.length}</b></article><article><span>Expired / expiring</span><b>{expiring.length}</b></article><article><span>Products</span><b>{products.length}</b></article></div><div className="alternate-actions"><button className="button button-primary" onClick={exportInventory}><Download size={15}/> Export inventory report</button><button className="button button-light" onClick={()=>setActive('Overview')}>Back to overview</button></div></section>:<section className="panel alternate-panel"><div className="alternate-icon"><Settings/></div><div className="section-overline">INVENTORY DATABASE</div><h2>Workspace settings</h2><p>Manage store information and inventory preferences.</p><div className="settings-grid"><label>Store name<input defaultValue="Inventory Store"/></label><label>Location<input defaultValue="Mumbai, India"/></label><label>Currency<select defaultValue="INR"><option value="INR">INR - Indian Rupee</option></select></label><label>Inventory threshold<input type="number" defaultValue="10" min="0"/></label></div><div className="alternate-actions"><button className="button button-primary" onClick={()=>flash('Store settings saved')}><Check size={15}/> Save settings</button><button className="button button-light" onClick={()=>setActive('Overview')}>Back to overview</button></div></section>}
        </>}
        <footer className="page-footer"><span><span className="footer-leaf"><Leaf size={12}/></span> Good things grow here.</span><span>Last synced just now <i/> All changes saved</span></footer>
      </motion.div>
      </AnimatePresence>
    </main>
    <InventoryChatbot products={products} suppliers={suppliers} employees={employees}/>
    {notice&&<div role="status" className="toast"><span><Check size={15}/></span>{notice}<button aria-label="Dismiss notification" onClick={()=>setNotice('')}><X size={14}/></button></div>}
    {modal && (
      <div className="modal-backdrop" onMouseDown={event => {
        if (event.target === event.currentTarget) setModal(null)
      }}>
        <section className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
          <div className="modal-header">
            <div>
              <div className="section-overline">
                {modal === 'detail' ? 'PRODUCT DETAIL' : modal === 'receive' ? 'INVENTORY · DELIVERY' : modal === 'adjust' ? 'INVENTORY · ADJUSTMENT' : 'INVENTORY · PRODUCT'}
              </div>
              <h2 id="modal-title">
                {modal === 'detail' ? selected?.name : modal === 'receive' ? 'Receive delivery' : modal === 'adjust' ? 'Adjust stock' : selected ? 'Edit product' : 'Add a product'}
              </h2>
            </div>
            <button className="icon-button" aria-label="Close dialog" onClick={() => setModal(null)}><X size={18} /></button>
          </div>
          {modal === 'detail' && selected ? (
            <div className="detail-content">
              <div className="detail-stock">
                <span>Available stock</span>
                <b>{selected.stock} <small>{selected.unit}</small></b>
                <span className={selected.stock <= selected.threshold ? 'detail-low' : ''}>
                  {selected.stock <= selected.threshold ? 'Below reorder point' : 'In good shape'} · reorder at {selected.threshold}
                </span>
              </div>
              <div className="detail-grid">
                <span>SKU / database ID</span><b>{selected.sku}</b>
                <span>Category</span><b>{selected.category}</b>
                <span>{selected.cost === undefined ? 'Price' : 'Purchase / selling price'}</span>
                <b>{selected.cost === undefined ? money(selected.price) : `${money(selected.cost)} / ${money(selected.price)}`}</b>
                <span>Supplier</span><b>{selected.supplier}</b>
                {selected.description && <><span>Description</span><b>{selected.description}</b></>}
                {selected.expiry && <><span>Expiry date</span><b>{new Date(`${selected.expiry}T12:00:00`).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</b></>}
              </div>
              <div className="modal-actions">
                <button className="button button-light" onClick={() => archiveProduct(selected)}><Archive size={15} /> Archive</button>
                <button className="button button-light" onClick={() => openModal('adjust', selected)}>Adjust stock</button>
                <button className="button button-primary" onClick={() => openModal('product', selected)}>Edit product</button>
              </div>
            </div>
          ) : (
            <form onSubmit={modal === 'product' ? submitProduct : submitStock}>
              <div className="form-grid">
                {modal === 'product' ? (
                  <>
                    <label className="form-field full">Product name<input required autoFocus placeholder="Product name" value={form.name} onChange={event => setForm({ ...form, name: event.target.value })} /></label>
                    <label className="form-field">SKU / database ID<input placeholder="Auto-generated if blank" value={form.sku} onChange={event => setForm({ ...form, sku: event.target.value })} /></label>
                    <label className="form-field">Category<select value={form.category} onChange={event => setForm({ ...form, category: event.target.value })}>{categories.map(value => <option key={value}>{value}</option>)}</select></label>
                    <label className="form-field">Quantity<input type="number" min="0" required value={form.stock} onChange={event => setForm({ ...form, stock: event.target.value })} /></label>
                    <label className="form-field">Unit<input required value={form.unit} onChange={event => setForm({ ...form, unit: event.target.value })} /></label>
                    <label className="form-field">Purchase price (INR)<input type="number" min="0" step="0.01" value={form.cost} onChange={event => setForm({ ...form, cost: event.target.value })} /></label>
                    <label className="form-field">Selling price (INR)<input type="number" min="0" step="0.01" required value={form.price} onChange={event => setForm({ ...form, price: event.target.value })} /></label>
                    <label className="form-field">Supplier<select value={form.supplier} onChange={event => setForm({ ...form, supplier: event.target.value })}>{suppliers.map(supplier => <option key={supplier.id}>{supplier.name}</option>)}</select></label>
                    <label className="form-field">Reorder threshold<input type="number" min="0" value={form.threshold} onChange={event => setForm({ ...form, threshold: event.target.value })} /></label>
                    <label className="form-field full">Expiry date<input type="date" value={form.expiry} onChange={event => setForm({ ...form, expiry: event.target.value })} /></label>
                    <div className="form-field full">
                      <span>Product image</span>
                      <div className="product-image-picker">
                        <ProductThumbnail name={form.name||'New product'} category={form.category} image={form.image}/>
                        <label className="button button-light product-image-button">
                          {form.image?'Change image':'Choose image'}
                          <input type="file" accept="image/jpeg,image/png,image/webp" onChange={selectProductImage}/>
                        </label>
                        {form.image&&<button type="button" className="product-image-remove" onClick={()=>setForm(current=>({...current,image:''}))}>Remove</button>}
                      </div>
                      <small className="product-image-help">JPG, PNG, or WebP up to 5 MB. Images are cropped and saved in this browser.</small>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="receive-product">
                      <span className="product-swatch swatch-dairy"><Package size={16} /></span>
                      <span><b>{selected?.name ?? 'Select a product'}</b><small>{selected?.sku ?? 'Choose a product to update stock'}</small></span>
                      <select aria-label="Product to update" value={selected?.id ?? ''} onChange={event => setSelected(products.find(product => product.id === Number(event.target.value)) ?? null)}>
                        <option value="">Choose product</option>
                        {products.map(product => <option key={product.id} value={product.id}>{product.name}</option>)}
                      </select>
                    </div>
                    <label className="form-field full">{modal === 'receive' ? 'Quantity received' : 'Quantity change'}<input type="number" min={modal === 'receive' ? '1' : undefined} required autoFocus value={form.stock} onChange={event => setForm({ ...form, stock: event.target.value })} placeholder={modal === 'receive' ? 'e.g. 24' : 'Use a negative number to remove stock'} /></label>
                    <label className="form-field full">Reason for change<select value={reason} onChange={event => setReason(event.target.value)}><option>Delivery received</option><option>Damaged goods</option><option>Waste / spoilage</option><option>Cycle count correction</option><option>Store transfer</option><option>Other</option></select></label>
                    <label className="form-field full">Delivery note / reference<input placeholder="Optional: invoice or batch reference" /></label>
                  </>
                )}
              </div>
              <div className="modal-actions">
                <button type="button" className="button button-light" onClick={() => setModal(null)}>Cancel</button>
                <button type="submit" className="button button-primary" disabled={modal !== 'product' && !selected}>
                  {modal === 'product' ? selected ? 'Save changes' : 'Add product' : modal === 'receive' ? 'Receive stock' : 'Apply adjustment'} <ArrowRight size={14} />
                </button>
              </div>
            </form>
          )}
        </section>
      </div>
    )}
  </div>
}
