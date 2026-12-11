'use client'

import { useEffect } from 'react'
import { useReducedMotion } from 'framer-motion'
import styles from './dashboard.module.css'

export default function DashboardMotion() {
  const reduced = useReducedMotion()
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(`[data-dashboard-motion="${styles.home}"]`)
    if (!root) return
    const targets = Array.from(root.querySelectorAll<HTMLElement>([
      `.${styles.hero}`, `.${styles.heroCopy} > *`, `.${styles.metricGrid} > *`,
      `.${styles.analyticsGrid} > *`, `.${styles.velocityPanel}`,
      `.${styles.twoColumn} > *`, `.${styles.expiryPanel}`, `.${styles.lowPanel}`,
    ].join(',')))
    if (reduced || !('IntersectionObserver' in window)) {
      targets.forEach(target => { target.dataset.dashboardVisible = 'true' })
      return
    }
    root.dataset.dashboardMotionReady = 'true'
    targets.forEach((target,index) => {
      target.dataset.dashboardItem = 'true'
      target.style.setProperty('--dashboard-delay', `${(index % 4) * 75}ms`)
    })
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting || !(entry.target instanceof HTMLElement)) return
        entry.target.dataset.dashboardVisible = 'true'
        observer.unobserve(entry.target)
      })
    }, { threshold: .08, rootMargin: '0px 0px -18px 0px' })
    targets.forEach(target => observer.observe(target))
    return () => { observer.disconnect(); delete root.dataset.dashboardMotionReady }
  }, [reduced])
  return null
}
