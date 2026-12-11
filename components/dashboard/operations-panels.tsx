'use client'

import { useState } from 'react'
import { CalendarClock, PackageCheck, AlertTriangle, ShoppingCart, Truck, Sparkles, BellRing, ShieldAlert, TrendingUp, ArrowRight, Activity } from 'lucide-react'
import type { Product } from '@/lib/inventory-data'
import { dashboardActivity, dashboardSuggestions, supplierPerformance } from '@/lib/dashboard-mock-data'
import styles from './dashboard.module.css'

const money = (value:number) => new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0}).format(value)

function DiscountAction({ product, onDiscount }:{product:Product;onDiscount:(p:Product)=>void}) {
  const [done,setDone]=useState(false)
  return done?<span className={styles.discountDone}>20% discount applied</span>:<button className={styles.discountAction} onClick={()=>{setDone(true);onDiscount(product)}}>Mark discounted</button>
}

export function ExpiryPanel({ products,onSelect,onDiscount }:{products:Product[];onSelect:(p:Product)=>void;onDiscount:(p:Product)=>void}) {
  const upcoming=products.filter(p=>p.expiry&&new Date(`${p.expiry}T23:59:59`).getTime()>=Date.now()&&new Date(`${p.expiry}T23:59:59`).getTime()<=Date.now()+14*86400000)
  return <section className={`${styles.panel} ${styles.expiryPanel}`}><header className={styles.panelHeader}><div><small>NEXT 14 DAYS</small><h2>Expiry timeline</h2><p>Prioritize stock while there’s time to act.</p></div><CalendarClock size={17}/></header><div className={styles.expiryStrip}>{Array.from({length:14},(_,i)=>{const date=new Date();date.setHours(12,0,0,0);date.setDate(date.getDate()+i);const count=upcoming.filter(p=>p.expiry===date.toISOString().slice(0,10)).length;return <div key={i} className={count?(i<=2?styles.expiryUrgent:i<=5?styles.expirySoon:styles.expiryLater):''}><small>{date.toLocaleDateString('en-IN',{weekday:'short'}).slice(0,1)}</small><b>{date.getDate()}</b><i>{count||''}</i></div>})}</div><div className={styles.expiryList}>{products.slice(0,3).map(p=><article key={p.id}><button className={styles.expiryProduct} onClick={()=>onSelect(p)}><i/><span><b>{p.name}</b><small>{p.expiry?new Date(`${p.expiry}T12:00:00`).toLocaleDateString('en-IN',{day:'numeric',month:'short'}):'No date'} · {p.stock} {p.unit}</small></span></button>{p.expiry&&new Date(`${p.expiry}T23:59:59`).getTime()>=Date.now()&&<DiscountAction product={p} onDiscount={onDiscount}/>}</article>)}</div></section>
}

export function LowStockPanel({products,onOrders,onSelect}:{products:Product[];onOrders:()=>void;onSelect:(p:Product)=>void}) {
  return <section className={`${styles.panel} ${styles.lowPanel}`}><header className={styles.panelHeader}><div><small>REPLENISHMENT</small><h2>Low-stock watch</h2><p>Suggested quantities from each reorder threshold.</p></div><button className={styles.primarySmall} onClick={onOrders}><ShoppingCart size={14}/>Create purchase order</button></header><div className={styles.lowTable}><div className={styles.lowHead}><span>PRODUCT</span><span>ON HAND</span><span>SUGGESTED</span><span>SUPPLIER</span><span/></div>{products.slice(0,5).map(p=><div className={styles.lowRow} key={p.id}><span><b>{p.name}</b><small>{p.sku}</small></span><span>{p.stock} {p.unit}</span><b>{Math.max(p.threshold*2-p.stock,p.threshold)} {p.unit}</b><span>{p.supplier}</span><button onClick={onOrders}>Reorder</button></div>)}{products.length===0&&<div className={styles.emptyRow}><PackageCheck size={17}/>All items are above their reorder point.</div>}</div></section>
}

export function SupplierPanel() {
  return <section className={`${styles.panel} ${styles.supplierPanel}`}><header className={styles.panelHeader}><div><small>SUPPLIER HEALTH - DEMO</small><h2>Reliable replenishment</h2></div><Truck size={17}/></header><div className={styles.supplierScore}><b>{supplierPerformance.onTimePercent}%</b><span>on-time delivery</span></div><div className={styles.supplierBar}><i style={{width:`${supplierPerformance.onTimePercent}%`}}/></div><footer><span><b>{supplierPerformance.pendingOrders}</b> pending orders</span><span>{money(supplierPerformance.openValue)} open value</span></footer></section>
}

export function ActivityPanel() {
  const icons=[ShoppingCart,PackageCheck,AlertTriangle]
  return <section className={`${styles.panel} ${styles.activityPanel}`}><header className={styles.panelHeader}><div><small>STORE ACTIVITY - DEMO</small><h2>Recent activity</h2></div><span className={styles.demoPill}>DEMO</span></header><div className={styles.activityList}>{dashboardActivity.map((item,i)=>{const Icon=icons[i];return <article key={item.title}><i><Icon size={14}/></i><span><b>{item.title}</b><small>{item.detail}</small></span><time>{item.time}</time></article>})}</div></section>
}

export function InsightsPanel() {
  const icons=[TrendingUp,BellRing,ShieldAlert]
  return <section className={`${styles.panel} ${styles.insightsPanel}`}><header className={styles.panelHeader}><div><small>ASSISTED PLANNING</small><h2>AI insights</h2></div><span className={styles.demoPill}><Sparkles size={11}/>DEMO</span></header>{dashboardSuggestions.map((item,i)=>{const Icon=icons[i];return <article className={styles.insightRow} key={item.title}><i><Icon size={14}/></i><span><b>{item.title}</b><small>{item.text}</small></span><ArrowRight size={13}/></article>})}<p className={styles.sourceNote}>Suggestions use the included sample dataset.</p></section>
}
