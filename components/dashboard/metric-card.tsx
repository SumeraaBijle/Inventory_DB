'use client'

import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDownRight, ArrowUpRight, type LucideIcon } from 'lucide-react'
import styles from './dashboard.module.css'

export type MetricData = { label: string; value: number; display?: (value: number) => string; note: string; change: string; trend: 'good' | 'bad'; icon: LucideIcon; tone: string; spark: number[] }

export default function MetricCard({ metric, loading, delay = 0 }: { metric: MetricData; loading: boolean; delay?: number }) {
  const [count, setCount] = useState(0)
  const reduced = useReducedMotion()
  useEffect(() => {
    if (reduced) { setCount(metric.value); return }
    let frame = 0
    const start = performance.now()
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / 800)
      setCount(metric.value * (1 - Math.pow(1 - progress, 4)))
      if (progress < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [metric.value, reduced])
  const min = Math.min(...metric.spark), max = Math.max(...metric.spark), spread = max - min || 1
  const points = metric.spark.map((value, index) => `${index * 100 / (metric.spark.length - 1)},${28 - (value - min) / spread * 23}`).join(' ')
  const Icon = metric.icon
  const TrendIcon = metric.change.startsWith('−') ? ArrowDownRight : ArrowUpRight
  return <motion.article className={styles.metric} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .4, delay }}>
    <div className={styles.metricHead}><span>{metric.label}</span><i className={`${styles.metricIcon} ${styles[metric.tone]}`}><Icon size={17}/></i></div>
    {loading ? <div className={styles.skeletonValue}/> : <strong>{metric.display ? metric.display(count) : Math.round(count).toLocaleString('en-IN')}</strong>}
    <div className={styles.metricFoot}><span>{metric.note}</span><b className={metric.trend === 'bad' ? styles.badTrend : styles.goodTrend}><TrendIcon size={13}/>{metric.change}</b></div>
    <svg className={styles.sparkline} viewBox="0 0 100 30" preserveAspectRatio="none" aria-hidden="true"><polyline points={points}/></svg>
  </motion.article>
}
