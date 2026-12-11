'use client'

import { CalendarDays, Filter, Search, X } from 'lucide-react'
import type { SalesRange } from '@/lib/sales-mock-data'
import styles from './sales.module.css'

export type SalesFiltersState = { range: SalesRange; start: string; end: string; employee: string; warehouse: string; status: string; search: string }
export function Filters({ value, onChange, employees, warehouses, onExport }: { value: SalesFiltersState; onChange: (value: SalesFiltersState) => void; employees: string[]; warehouses: string[]; onExport: () => void }) {
  const set = (key: keyof SalesFiltersState, next: string) => onChange({ ...value, [key]: next })
  return <div className={styles.filters}>
    <label className={styles.search}><Search size={16}/><input aria-label="Search sales" placeholder="Search invoices, customers, employees..." value={value.search} onChange={e=>set('search',e.target.value)}/>{value.search&&<button onClick={()=>set('search','')} aria-label="Clear search"><X size={14}/></button>}</label>
    <div className={styles.filterControls}>
      <label className={styles.select}><CalendarDays size={14}/><select aria-label="Date range" value={value.range} onChange={e=>set('range',e.target.value)}><option value="All time">All time</option><option value="Today">Today</option><option value="7D">Last 7 days</option><option value="30D">Last 30 days</option><option value="Custom">Custom range</option></select></label>
      {value.range==='Custom'&&<><input className={styles.dateInput} aria-label="Start date" type="date" value={value.start} onChange={e=>set('start',e.target.value)}/><input className={styles.dateInput} aria-label="End date" type="date" value={value.end} onChange={e=>set('end',e.target.value)}/></>}
      <label className={styles.select}><Filter size={14}/><select aria-label="Filter employee" value={value.employee} onChange={e=>set('employee',e.target.value)}><option value="All employees">All employees</option>{employees.map(name=><option key={name}>{name}</option>)}</select></label>
      <label className={styles.select}><select aria-label="Filter warehouse" value={value.warehouse} onChange={e=>set('warehouse',e.target.value)}><option value="All warehouses">All warehouses</option>{warehouses.map(name=><option key={name}>{name}</option>)}</select></label>
      <label className={styles.select}><select aria-label="Filter status" value={value.status} onChange={e=>set('status',e.target.value)}><option value="All statuses">All statuses</option><option>Paid</option><option>Pending</option><option>Refunded</option></select></label>
      <button className={styles.ghostButton} onClick={onExport}>Export</button>
    </div>
  </div>
}
