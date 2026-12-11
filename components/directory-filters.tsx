'use client'

import { ChevronDown, Filter, Search } from 'lucide-react'
import styles from './directory-table.module.css'

type DirectoryFiltersProps = {
  searchValue: string
  onSearchChange: (value: string) => void
  searchLabel: string
  filterValue: string
  onFilterChange: (value: string) => void
  filterLabel: string
  filterOptions: string[]
}

export const matchesDirectorySearch = (record: object, query: string) =>
  !query.trim() || Object.values(record).some(value => String(value ?? '').toLowerCase().includes(query.trim().toLowerCase()))

export default function DirectoryFilters({
  searchValue,
  onSearchChange,
  searchLabel,
  filterValue,
  onFilterChange,
  filterLabel,
  filterOptions,
}: DirectoryFiltersProps) {
  return (
    <div className={styles.toolbar}>
      <label className={styles.search}>
        <Search size={16} aria-hidden="true" />
        <input
          aria-label={searchLabel}
          placeholder={searchLabel}
          value={searchValue}
          onChange={event => onSearchChange(event.target.value)}
        />
      </label>
      <label className={styles.filter}>
        <Filter size={14} aria-hidden="true" />
        <span className={styles.visuallyHidden}>{filterLabel}</span>
        <select aria-label={filterLabel} value={filterValue} onChange={event => onFilterChange(event.target.value)}>
          {filterOptions.map(option => <option key={option}>{option}</option>)}
        </select>
        <ChevronDown size={13} aria-hidden="true" />
      </label>
    </div>
  )
}
