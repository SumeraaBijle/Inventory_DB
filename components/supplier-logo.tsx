import { Boxes, CalendarDays, Leaf, Package, ShieldCheck } from 'lucide-react'
import styles from './supplier-logo.module.css'

type SupplierLogoProps = {
  name: string
  index?: number
}

const palettes = [styles.forest, styles.violet, styles.blue, styles.rose, styles.amber]

function getLogoIcon(name: string) {
  const supplier = name.toLowerCase()
  if (/farm|produce|vegetable|fresh/.test(supplier)) return Leaf
  if (/snack|grain|bake|staples/.test(supplier)) return Boxes
  if (/beverage|dairy/.test(supplier)) return Package
  if (/care|clean|home/.test(supplier)) return ShieldCheck
  if (/frozen/.test(supplier)) return CalendarDays
  return Package
}

export default function SupplierLogo({ name, index = 0 }: SupplierLogoProps) {
  const Icon = getLogoIcon(name)
  const initials = name
    .split(/\s+/)
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()

  return (
    <span className={`${styles.logo} ${palettes[index % palettes.length]}`} aria-hidden="true">
      <Icon size={17} strokeWidth={2} />
      <span>{initials}</span>
    </span>
  )
}
