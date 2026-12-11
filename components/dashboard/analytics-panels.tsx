'use client'

import { useState } from 'react'
import { Area, AreaChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { Activity, ChevronRight, TrendingDown, TrendingUp } from 'lucide-react'
import { salesPurchaseSeries, stockCategoryMix, supermarketMockProducts, weeklyStockMovement } from '@/lib/dashboard-mock-data'
import styles from './dashboard.module.css'

const money = (value: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(value)

export function SalesPurchaseChart() {
  const [range, setRange] = useState<7 | 30 | 90>(7)
  const data = salesPurchaseSeries.slice(-range)
  return <section className={styles.panel+' '+styles.salesPanel}><header className={styles.panelHeader}><div><small>PERFORMANCE</small><h2>Sales vs purchases</h2><p>Daily store activity - demo data</p></div><div className={styles.rangeTabs}>{([7, 30, 90] as const).map(days => <button key={days} onClick={() => setRange(days)} className={range === days ? styles.selectedTab : ''} aria-pressed={range === days}>{days}D</button>)}</div></header><div className={styles.legend}><span><i className={styles.salesKey}/>Sales</span><span><i className={styles.purchaseKey}/>Purchases</span></div><div className={styles.salesChart}><ResponsiveContainer width="100%" height="100%"><AreaChart data={data} margin={{ top: 10, right: 4, bottom: 0, left: 0 }}><defs><linearGradient id="sales-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#bd83ef" stopOpacity={.35}/><stop offset="100%" stopColor="#bd83ef" stopOpacity={0}/></linearGradient></defs><CartesianGrid vertical={false} stroke="rgba(227,211,242,.08)"/><XAxis dataKey="label" tick={{ fill: '#958ba1', fontSize: 9 }} tickLine={false} axisLine={false} minTickGap={24}/><YAxis hide domain={[0, 'dataMax + 5000']} tickFormatter={value => new Intl.NumberFormat('en-IN',{notation:'compact'}).format(Number(value))}/><Tooltip formatter={(value, name) => [money(Number(value)), String(name).charAt(0).toUpperCase()+String(name).slice(1)]} contentStyle={{ background: '#211d29', border: '1px solid rgba(222,201,247,.18)', borderRadius: 10, color: '#f0eaf6', fontSize: 10 }} labelStyle={{ color: '#d7c3e7' }}/><Area type="monotone" dataKey="sales" stroke="#bd83ef" strokeWidth={2.5} fill="url(#sales-fill)" activeDot={{ r: 4, fill: '#ead3ff' }}/><Area type="monotone" dataKey="purchases" stroke="#58d4c1" strokeWidth={2} strokeDasharray="5 4" fill="transparent" activeDot={{ r: 3 }}/></AreaChart></ResponsiveContainer></div></section>
}

export function CategoryDonut() {
  return <section className={styles.panel+' '+styles.categoryPanel}><header className={styles.panelHeader}><div><small>ASSORTMENT - DEMO</small><h2>Stock by category</h2></div><ChevronRight size={16}/></header><div className={styles.donut}><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={stockCategoryMix} dataKey="percent" nameKey="name" innerRadius={48} outerRadius={70} paddingAngle={2} stroke="none">{stockCategoryMix.map(item=><Cell key={item.name} fill={item.color}/>)}</Pie><Tooltip formatter={(value,name)=>[String(value)+'%',String(name)]} contentStyle={{ background:'#211d29',border:'1px solid rgba(222,201,247,.18)',borderRadius:9,color:'#f0eaf6',fontSize:10 }}/></PieChart></ResponsiveContainer><div className={styles.donutCenter}><b>20</b><small>products</small></div></div><div className={styles.categoryList}>{stockCategoryMix.map(item=><div key={item.name}><i style={{background:item.color}}/><span>{item.name}</span><b>{item.percent}%</b></div>)}</div></section>
}

export function VelocityPanel() {
  const items = [...supermarketMockProducts]
  const fast = items.sort((a,b)=>b.weeklyUnits-a.weeklyUnits).slice(0,5)
  const slow = [...items].sort((a,b)=>a.weeklyUnits-b.weeklyUnits).slice(0,5)
  const rows = (list: typeof fast) => list.map((item,index)=><div className={styles.velocityRow} key={item.sku}><small>{String(index+1).padStart(2,'0')}</small><span>{item.name}<i>{item.category}</i></span><div><i style={{width:`${Math.max(10,item.weeklyUnits/Math.max(...list.map(product=>product.weeklyUnits))*100)}%`}}/></div><b>{item.weeklyUnits}<small>/wk</small></b></div>)
  return <section className={`${styles.panel} ${styles.velocityPanel}`}><header className={styles.panelHeader}><div><small>PRODUCT MOMENTUM · DEMO</small><h2>Fast &amp; slow movers</h2></div><span>20 SKUs</span></header><div className={styles.velocityColumns}><div><h3><TrendingUp size={14}/> Fast-moving</h3>{rows(fast)}</div><div><h3><TrendingDown size={14}/> Slow-moving</h3>{rows(slow)}</div></div></section>
}

export function MovementPanel() {
  return <section className={`${styles.panel} ${styles.movementPanel}`}><header className={styles.panelHeader}><div><small>STOCK ACTIVITY</small><h2>Movement this week</h2><p>Receipts and adjustments · demo</p></div><Activity size={17}/></header><div className={styles.heatmap}><div>{['M','T','W','T','F','S','S'].map((d,i)=><small key={i}>{d}</small>)}</div><section>{weeklyStockMovement.map((n,i)=><i key={i} className={styles[`heat${Math.min(5,Math.ceil(n/2))}`]} title={`${n} stock movements`}/>)}</section></div><div className={styles.heatLegend}><small>Less</small>{[1,2,3,4,5].map(n=><i key={n} className={styles[`heat${n}`]}/>)}<small>More</small></div></section>
}
