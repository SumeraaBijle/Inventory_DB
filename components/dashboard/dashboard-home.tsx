'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { Activity, AlertTriangle, Boxes, CalendarClock, CircleDollarSign, ScanLine, TrendingDown } from 'lucide-react'
import type { Product } from '@/lib/inventory-data'
import LandingScene from '@/components/landing-scenes'
import MetricCard, { type MetricData } from './metric-card'
import { CategoryDonut, MovementPanel, SalesPurchaseChart, VelocityPanel } from './analytics-panels'
import { ActivityPanel, ExpiryPanel, InsightsPanel, LowStockPanel, SupplierPanel } from './operations-panels'
import { CommandPalette, ScannerModal } from './dashboard-utilities'
import styles from './dashboard.module.css'
import DashboardMotion from './dashboard-motion'

const money=(value:number)=>new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0}).format(value)

function AnimatedCount({value}:{value:number}) {
  const [count,setCount]=useState(0)
  useEffect(()=>{const start=performance.now();let frame=0;const tick=(now:number)=>{const t=Math.min(1,(now-start)/700);setCount(Math.round(value*(1-Math.pow(1-t,4))));if(t<1)frame=requestAnimationFrame(tick)};frame=requestAnimationFrame(tick);return()=>cancelAnimationFrame(frame)},[value])
  return <>{count}</>
}

export default function DashboardHome({products,low,expiring,stockValue,loading,name,onOpenInventory,onOpenOrders,onSelectProduct,onDiscount,onScannedSku}:{products:Product[];low:Product[];expiring:Product[];stockValue:number;loading:boolean;name:string;onOpenInventory:(filter?:string)=>void;onOpenOrders:()=>void;onSelectProduct:(p:Product)=>void;onDiscount:(p:Product)=>void;onScannedSku:(sku:string)=>void}) {
  const [scanner,setScanner]=useState(false),[palette,setPalette]=useState(false)
  useEffect(()=>{const keydown=(event:KeyboardEvent)=>{if((event.ctrlKey||event.metaKey)&&event.key.toLowerCase()==='k'){event.preventDefault();setPalette(true)}if(event.key==='Escape'){setPalette(false);setScanner(false)}};window.addEventListener('keydown',keydown);return()=>window.removeEventListener('keydown',keydown)},[])
  const expiredCost=products.filter(p=>p.expiry&&new Date(`${p.expiry}T23:59:59`).getTime()<Date.now()).reduce((sum,p)=>sum+p.stock*(p.cost??p.price),0)
  const metrics:MetricData[]=[
    {label:'Stock value',value:stockValue,display:money,note:'Recorded unit cost × on-hand',change:'+4.8%',trend:'good',icon:Boxes,tone:'violet',spark:[2,4,3,5,4,7,6,8,10]},
    {label:'Low-stock items',value:low.length,note:'Need a reorder',change:'−2 items',trend:'good',icon:AlertTriangle,tone:'amber',spark:[9,8,8,6,7,5,4,5,3]},
    {label:'Expiring soon',value:expiring.length,note:'Within 3 days',change:'+1 item',trend:'bad',icon:CalendarClock,tone:'rose',spark:[3,2,4,3,5,4,7,6,8]},
    {label:'Today’s sales',value:48650,display:money,note:'Sample transactions',change:'+8.2%',trend:'good',icon:CircleDollarSign,tone:'mint',spark:[3,4,4,5,6,5,8,7,10]},
    {label:'Inventory turnover',value:3.8,display:n=>`${n.toFixed(1)}×`,note:'Annualized · sample',change:'+0.4×',trend:'good',icon:Activity,tone:'blue',spark:[4,4,5,4,6,7,6,8,9]},
    {label:'Wastage cost',value:expiredCost,display:money,note:'Expired stock at unit cost',change:'−6.1%',trend:'good',icon:TrendingDown,tone:'rose',spark:[9,8,8,7,7,6,5,5,4]},
  ]
  const firstName=name.trim().split(/\s+/)[0]||'there'
  return <div className={styles.home} data-dashboard-motion={styles.home}>
    <DashboardMotion/>
    <section className={styles.hero}>
      <div className={styles.heroCopy}>
        <small><i/> LIVE INVENTORY SNAPSHOT</small>
        <h2>Good morning, {firstName}<em>.</em></h2>
        <p>Your store at a glance. Keep the essentials moving and spot what needs attention.</p>
        <div className={styles.heroChips}>
          <button onClick={()=>onOpenInventory()}><Boxes size={14}/><span><b><AnimatedCount value={products.length}/></b> products tracked</span></button>
          <button onClick={()=>onOpenInventory('Low stock')}><AlertTriangle size={14}/><span><b><AnimatedCount value={low.length}/></b> need attention</span></button>
          <button onClick={()=>onOpenInventory('Expiring soon')}><CalendarClock size={14}/><span><b><AnimatedCount value={expiring.length}/></b> expiry alerts</span></button>
        </div>
      </div>
      <div className={styles.heroArt}><LandingScene kind="dashboard" className={styles.heroScene}/><span><i/> Live</span></div>
    </section>
    <div className={styles.sectionTitle}><b>STORE OVERVIEW</b><span>Week over week · sample analytics labeled</span></div>
    <section className={styles.metricGrid} aria-label="Store key performance indicators">{metrics.map((metric,index)=><MetricCard key={metric.label} metric={metric} loading={loading} delay={index*.055}/>)}</section>
    <div className={styles.analyticsGrid}><SalesPurchaseChart/><CategoryDonut/></div>
    <VelocityPanel/>
    <div className={styles.twoColumn}><MovementPanel/><SupplierPanel/></div>
    <ExpiryPanel products={expiring} onSelect={onSelectProduct} onDiscount={onDiscount}/>
    <LowStockPanel products={low} onOrders={onOpenOrders} onSelect={onSelectProduct}/>
    <div className={styles.twoColumn}><ActivityPanel/><InsightsPanel/></div>
    <button className={styles.scanButton} onClick={()=>setScanner(true)}><ScanLine size={17}/> Scan item</button>
    <AnimatePresence>{scanner&&<ScannerModal products={products} onClose={()=>setScanner(false)} onSubmit={sku=>{setScanner(false);onScannedSku(sku)}}/>}</AnimatePresence>
    <AnimatePresence>{palette&&<CommandPalette products={products} onClose={()=>setPalette(false)} onSelect={p=>{setPalette(false);onSelectProduct(p)}} onOrders={()=>{setPalette(false);onOpenOrders()}}/>}</AnimatePresence>
  </div>
}
