'use client'

import { animate, motion, useMotionValue, useTransform } from 'framer-motion'
import { useEffect } from 'react'
import { ArrowDownRight, ArrowUpRight, BadgeIndianRupee, ReceiptText, Sparkles, Users } from 'lucide-react'
import type { JoinedSale } from '@/lib/sales-mock-data'
import styles from './sales.module.css'

const inr = (value: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(value)
const metrics = (sales: JoinedSale[]) => {
  const total = sales.reduce((sum, sale) => sum + sale.totalAmount, 0)
  const discount = sales.reduce((sum, sale) => sum + sale.discountAmount, 0)
  const top = Object.entries(sales.reduce<Record<string, number>>((acc, sale) => { acc[sale.employeeName] = (acc[sale.employeeName] ?? 0) + sale.totalAmount; return acc }, {})).sort((a,b) => b[1]-a[1])[0]?.[0] ?? '—'
  return [
    { label: 'Total sales', value: inr(total), raw:total, change: '+12.8%', icon: BadgeIndianRupee, tone: 'violet', points: [18, 27, 23, 42, 35, 57, 68] },
    { label: 'Discount given', value: inr(discount), raw:discount, change: '+4.2%', icon: Sparkles, tone: 'amber', points: [32, 24, 36, 29, 48, 41, 53] },
    { label: 'Average bill', value: inr(sales.length ? total / sales.length : 0), raw:sales.length ? total / sales.length : 0, change: '+8.1%', icon: ReceiptText, tone: 'cyan', points: [24, 37, 31, 44, 42, 61, 70] },
    { label: 'Invoices', value: String(sales.length), raw:sales.length, change: '+6.4%', icon: Users, tone: 'green', points: [21, 36, 30, 45, 39, 59, 72] },
    { label: 'Top employee', value: top, raw:null, change: 'by sales value', icon: Sparkles, tone: 'pink', points: [25, 30, 27, 51, 47, 66, 63] },
  ]
}

export function SummaryCards({ sales, loading=false }: { sales: JoinedSale[]; loading?:boolean }) {
  if(loading)return <div className={styles.summaryGrid} aria-label="Loading sales summary">{Array.from({length:5},(_,i)=><div className={`${styles.summaryCard} ${styles.skeletonCard}`} key={i}><i/><i/><i/></div>)}</div>
  return <div className={styles.summaryGrid}>{metrics(sales).map((metric, index) => {
    const Icon = metric.icon
    return <motion.article className={`${styles.summaryCard} ${styles[metric.tone]}`} key={metric.label} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * .05 }}>
      <div className={styles.summaryTop}><span>{metric.label}</span><i><Icon size={16}/></i></div>
      <strong title={metric.value}>{metric.raw===null?metric.value:<CountUp value={metric.raw} currency={metric.label!=='Invoices'}/>}</strong>
      <div className={styles.summaryBottom}><span className={styles.change}><ArrowUpRight size={13}/>{metric.change}<small>vs last week · demo</small></span><svg viewBox="0 0 100 32" aria-hidden="true"><polyline points={metric.points.map((p, i) => `${i * 16},${30-p*.32}`).join(' ')} /></svg></div>
    </motion.article>
  })}</div>
}
function CountUp({value,currency}:{value:number;currency:boolean}){const count=useMotionValue(0);const text=useTransform(count,n=>currency?inr(n):Math.round(n).toLocaleString('en-IN'));useEffect(()=>{const controls=animate(count,value,{duration:.8,ease:'easeOut'});return controls.stop},[count,value]);return <motion.span>{text}</motion.span>}
