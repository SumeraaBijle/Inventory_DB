'use client'

import { useEffect, useMemo, useState } from 'react'
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { ArrowDownToLine, ArrowUpRight, FileSpreadsheet, Plus, Printer, ReceiptText, TrendingUp } from 'lucide-react'
import type { Customer, Employee, Payment, Product, Sale, Warehouse } from '@/lib/inventory-data'
import { joinSales, salesTrendMock, saleStatusLabel, type SaleLine, type SalePaymentMode } from '@/lib/sales-mock-data'
import { Filters, type SalesFiltersState } from './Filters'
import { InvoiceDrawer } from './InvoiceDrawer'
import { NewSaleModal } from './NewSaleModal'
import { SalesTable } from './SalesTable'
import { SummaryCards } from './SummaryCards'
import styles from './sales.module.css'

const currency=(n:number)=>new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0}).format(n)
const initialFilters:SalesFiltersState={range:'All time',start:'',end:'',employee:'All employees',warehouse:'All warehouses',status:'All statuses',search:''}
export default function SalesPage({sales,customers,employees,warehouses,payments,products,loading,onSalesChange,onPaymentsChange,onProductsChange,onNotice}:{sales:Sale[];customers:Customer[];employees:Employee[];warehouses:Warehouse[];payments:Payment[];products:Product[];loading:boolean;onSalesChange:(sales:Sale[])=>void;onPaymentsChange:(payments:Payment[])=>void;onProductsChange:(products:Product[])=>void;onNotice:(message:string)=>void}) {
  const joined=useMemo(()=>joinSales(sales,customers,employees,warehouses,payments),[sales,customers,employees,warehouses,payments])
  const [filters,setFilters]=useState(initialFilters);const [query,setQuery]=useState('');const [selected,setSelected]=useState<(typeof joined)[number]|null>(null);const [newSale,setNewSale]=useState(false);const [trendMode,setTrendMode]=useState<'Daily'|'Weekly'>('Daily')
  const [lineItems,setLineItems]=useState<Record<number,SaleLine[]>>({});const [lineItemsReady,setLineItemsReady]=useState(false)
  useEffect(()=>{try{const saved=localStorage.getItem('invenzo-sale-lines');if(saved){const parsed:unknown=JSON.parse(saved);if(parsed&&typeof parsed==='object'&&!Array.isArray(parsed))setLineItems(parsed as Record<number,SaleLine[]>)} }catch(error){console.error('Unable to load saved invoice line items.',error)}finally{setLineItemsReady(true)}},[])
  useEffect(()=>{if(!lineItemsReady)return;try{localStorage.setItem('invenzo-sale-lines',JSON.stringify(lineItems))}catch(error){console.error('Unable to save invoice line items.',error)}},[lineItems,lineItemsReady])
  useEffect(()=>{const timer=setTimeout(()=>setQuery(filters.search.trim().toLowerCase()),250);return()=>clearTimeout(timer)},[filters.search])
  const filtered=useMemo(()=>joined.filter(s=>{
    const d=new Date(s.saleDate.replace(' ','T'));const now=new Date();let dateMatch=true
    if(filters.range==='Today')dateMatch=d.toDateString()===now.toDateString()
    if(filters.range==='7D'||filters.range==='30D'){const days=filters.range==='7D'?7:30;dateMatch=d>=new Date(now.getTime()-days*86400000)&&d<=now}
    if(filters.range==='Custom'&&(filters.start||filters.end)){dateMatch=(!filters.start||d>=new Date(`${filters.start}T00:00:00`))&&(!filters.end||d<=new Date(`${filters.end}T23:59:59`))}
    const text=[s.invoiceNumber,s.customerName,s.employeeName].join(' ').toLowerCase()
    return dateMatch&&(!query||text.includes(query))&&(filters.employee==='All employees'||s.employeeName===filters.employee)&&(filters.warehouse==='All warehouses'||s.warehouseName===filters.warehouse)&&(filters.status==='All statuses'||saleStatusLabel(s.status)===filters.status)
  }),[joined,filters,query])
  const chartData=useMemo(()=>trendMode==='Daily'?salesTrendMock:salesTrendMock.filter((_,i)=>i%7===0).map((d,i)=>({...d,label:`Week ${i+1}`,sales:salesTrendMock.slice(i*7,i*7+7).reduce((n,x)=>n+x.sales,0)})),[trendMode])
  const csv=()=>{
    const header=['Sale ID','Customer','Customer ID','Employee','Employee ID','Warehouse','Warehouse ID','Sale Date','Invoice Number','Subtotal INR','Discount INR','Tax INR','Total INR','Payment mode','Status']
    const rows=filtered.map(s=>[s.id,s.customerName,s.customerId,s.employeeName,s.employeeId,`${s.warehouseName} - ${s.warehouseLocation}`,s.warehouseId,s.saleDate,s.invoiceNumber,s.subtotal,s.discountAmount,s.taxAmount,s.totalAmount,s.paymentMode,saleStatusLabel(s.status)])
    const content=[header,...rows].map(r=>r.map(x=>`"${String(x).replaceAll('"','""')}"`).join(',')).join('\n');download(content,'invenzo-sales.csv','text/csv;charset=utf-8')
  }
  const excel=()=>{const content=[['Invoice','Customer','Employee','Warehouse','Sale date','Subtotal','Discount','Tax','Total','Payment','Status'],...filtered.map(s=>[s.invoiceNumber,s.customerName,s.employeeName,s.warehouseName,s.saleDate,s.subtotal,s.discountAmount,s.taxAmount,s.totalAmount,s.paymentMode,saleStatusLabel(s.status)])].map(r=>r.join('\t')).join('\n');download(content,'invenzo-sales.xls','application/vnd.ms-excel;charset=utf-8')}
  const print=(sale?:(typeof joined)[number])=>{if(sale)setSelected(sale);window.setTimeout(()=>window.print(),120)}
  const create=(sale:Sale,mode:SalePaymentMode,lines:SaleLine[])=>{onSalesChange([sale,...sales]);onPaymentsChange([{id:sale.id,saleId:sale.id,paymentDate:sale.saleDate,amount:sale.totalAmount,method:mode,status:'Paid',source:'Demo'},...payments]);setLineItems(current=>({...current,[sale.id]:lines}));onProductsChange(products.map(product=>{const line=lines.find(item=>item.productId===product.id);return line?{...product,stock:Math.max(0,product.stock-line.quantity)}:product}));onNotice(`Invoice ${sale.invoiceNumber} generated`)}
  const refund=(sale:(typeof joined)[number])=>{onSalesChange(sales.map(row=>row.id===sale.id?{...row,status:'Refunded'}:row));onPaymentsChange(payments.map(p=>p.saleId===sale.id?{...p,status:'Refunded'}:p));const lines=lineItems[sale.id];if(lines)onProductsChange(products.map(product=>{const line=lines.find(item=>item.productId===product.id);return line?{...product,stock:product.stock+line.quantity}:product}));setSelected(null);onNotice(`${sale.invoiceNumber} marked refunded`)}
  const remove=(sale:(typeof joined)[number])=>{if(!window.confirm(`Delete invoice ${sale.invoiceNumber}?`))return;onSalesChange(sales.filter(row=>row.id!==sale.id));onPaymentsChange(payments.filter(p=>p.saleId!==sale.id));const lines=lineItems[sale.id];if(lines)onProductsChange(products.map(product=>{const line=lines.find(item=>item.productId===product.id);return line?{...product,stock:product.stock+line.quantity}:product}));setLineItems(current=>{const next={...current};delete next[sale.id];return next});onNotice(`${sale.invoiceNumber} deleted`)}
  const duplicate=(sale:(typeof joined)[number])=>{const id=Date.now();const copy={...sale,id,invoiceNumber:`INV${id.toString().slice(-6)}`,saleDate:new Date().toISOString().slice(0,19).replace('T',' '),status:'Completed'};onSalesChange([{id:copy.id,customerId:copy.customerId,employeeId:copy.employeeId,warehouseId:copy.warehouseId,saleDate:copy.saleDate,invoiceNumber:copy.invoiceNumber,subtotal:copy.subtotal,discountAmount:copy.discountAmount,taxAmount:copy.taxAmount,totalAmount:copy.totalAmount,status:copy.status},...sales]);const lines=lineItems[sale.id];if(lines){setLineItems(current=>({...current,[id]:lines}));onProductsChange(products.map(product=>{const line=lines.find(item=>item.productId===product.id);return line?{...product,stock:Math.max(0,product.stock-line.quantity)}:product}))}onNotice(`Invoice duplicated as ${copy.invoiceNumber}`)}
  return <div className={styles.salesPage}>
    <div className={styles.salesTitle}><div><span className={styles.overline}>SALES · STORE PERFORMANCE</span><h2>Sales, at a glance.</h2><p>Track every invoice, see what is moving, and keep checkout running smoothly.</p></div><div className={styles.titleActions}><div className={styles.exportGroup}><button onClick={csv}><ArrowDownToLine size={14}/>CSV</button><button onClick={excel}><FileSpreadsheet size={14}/>Excel</button><button onClick={()=>print()}><Printer size={14}/>PDF</button></div><button className={styles.primaryButton} onClick={()=>setNewSale(true)}><Plus size={16}/>New sale</button></div></div>
    <SummaryCards sales={joined} loading={loading}/>
    <section className={styles.trendPanel}><div className={styles.trendHead}><div><span className={styles.overline}>REVENUE SNAPSHOT · DEMO TREND</span><h3><TrendingUp size={17}/>Sales performance</h3><p>Daily sales movement across the last 30 days.</p></div><div className={styles.trendTools}><b>{currency(sales.reduce((sum,s)=>sum+s.totalAmount,0))}<small>all invoices</small></b><div>{(['Daily','Weekly'] as const).map(mode=><button key={mode} className={trendMode===mode?styles.activeMode:''} onClick={()=>setTrendMode(mode)}>{mode}</button>)}</div></div></div><div className={styles.trendChart}><ResponsiveContainer width="100%" height="100%"><AreaChart data={chartData} margin={{top:8,right:8,left:0,bottom:0}}><defs><linearGradient id="salesArea" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#b87aef" stopOpacity={.35}/><stop offset="100%" stopColor="#b87aef" stopOpacity={0}/></linearGradient></defs><CartesianGrid vertical={false} stroke="rgba(226,208,242,.07)"/><XAxis dataKey="label" tick={{fill:'#9f94ab',fontSize:10}} tickLine={false} axisLine={false} minTickGap={25}/><YAxis hide/><Tooltip formatter={value=>currency(Number(value))} contentStyle={{background:'#211c2a',border:'1px solid rgba(213,181,241,.2)',borderRadius:12,color:'#f5eff9',fontSize:12}}/><Area dataKey="sales" type="monotone" stroke="#c78af5" strokeWidth={2.4} fill="url(#salesArea)" activeDot={{r:4,fill:'#e5c8ff'}}/></AreaChart></ResponsiveContainer></div></section>
    <Filters value={filters} onChange={setFilters} employees={[...new Set(joined.map(s=>s.employeeName))]} warehouses={[...new Set(joined.map(s=>s.warehouseName))]} onExport={csv}/>
    <SalesTable sales={filtered} loading={loading} selectedId={selected?.id} onSelect={setSelected} onDelete={remove} onDuplicate={duplicate} onPrint={print}/>
    <div className={styles.exportFooter}><span>{filtered.length} invoices · Saved in this browser</span><button onClick={csv}><ArrowDownToLine size={14}/>Export filtered sales</button><span className={styles.dbHint}>Demo analytics · Connect sales_items to show production line details</span></div>
    <InvoiceDrawer sale={selected} products={products} lineItems={lineItems} onClose={()=>setSelected(null)} onRefund={refund} onPrint={print}/>
    <NewSaleModal open={newSale} products={products} customers={customers} employees={employees} warehouses={warehouses} onClose={()=>setNewSale(false)} onCreate={create}/>
  </div>
}
function download(content:string,name:string,type:string){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([content],{type}));a.download=name;a.click();URL.revokeObjectURL(a.href)}
