'use client'

import { useEffect } from 'react'

export default function LandingReveal() {
  useEffect(() => {
    const page = document.querySelector<HTMLElement>('[data-landing-page]')
    if (!page) return

    const sections = Array.from(page.querySelectorAll<HTMLElement>('[data-reveal]'))
    const cards = Array.from(page.querySelectorAll<HTMLElement>([
      '[class*="previewTile"]', '[class*="previewNote"]', '[class*="workspaceCard"]',
      '[class*="featureCard"]', '[class*="salesOverview"]', '[class*="insightCard"]',
      '[class*="workflowStep"]', '[class*="securityCard"]', '[class*="faqItem"]',
      '[class*="sceneBadge"]', '[class*="preview"]', '[class*="heroCopy"] > p',
      '[class*="closingActions"] > *',
      '[class*="eyebrow"]', '[class*="heroActions"] > *', '[class*="scene"]',
      '[class*="workspaceHeading"]', '[class*="featuresHeading"]',
      '[class*="insightsHeading"]', '[class*="securityHeading"]',
      '[class*="faqHeading"]', '[class*="closingCta"]',
      '[class*="footerTop"]', '[class*="footerBottom"]',
      '[class*="salesChart"]', '[class*="chartCaption"]',
    ].join(',')))
    const tabs = Array.from(page.querySelectorAll<HTMLElement>('[class*="navActions"] > *, [class*="footerNav"] > *, [class*="heroActions"] > *'))
    const targets = [...new Set([...sections, ...cards, ...tabs])]
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced || !('IntersectionObserver' in window)) {
      targets.forEach(target => { target.dataset.revealed = 'true' })
      return
    }

    page.dataset.revealReady = 'true'
    targets.forEach((target, index) => {
      target.dataset.revealTarget = 'true'
      target.style.setProperty('--reveal-delay', `${(index % 6) * 65}ms`)
    })
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting || !(entry.target instanceof HTMLElement)) return
        entry.target.dataset.revealed = 'true'
        observer.unobserve(entry.target)
      })
    }, { threshold: 0.1, rootMargin: '0px 0px -18px 0px' })

    targets.forEach(target => observer.observe(target))

    return () => {
      observer.disconnect()
      delete page.dataset.revealReady
    }
  }, [])

  return null
}
