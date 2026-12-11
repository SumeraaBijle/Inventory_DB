'use client'

import { useState } from 'react'
import { ArrowRight, Truck } from 'lucide-react'
import type { Product, Supplier } from '@/lib/inventory-data'
import DirectoryFilters, { matchesDirectorySearch } from './directory-filters'
import styles from './directory-table.module.css'

type SupplierDirectoryProps = {
  suppliers: Supplier[]
  products: Product[]
  onViewProducts: (supplierName: string) => void
}

export default function SupplierDirectory({
  suppliers,
  products,
  onViewProducts,
}: SupplierDirectoryProps) {
  const [query, setQuery] = useState('')
  const [city, setCity] = useState('All locations')
  const cityOptions = ['All locations', ...Array.from(new Set(suppliers.map(supplier => supplier.city)))]
  const filteredSuppliers = suppliers.filter(supplier =>
    matchesDirectorySearch(supplier, query) &&
    (city === 'All locations' || supplier.city === city),
  )

  return (
    <section className={`${styles.directory} panel`}>
      <header className={styles.heading}>
        <span className={styles.icon} aria-hidden="true">
          <Truck size={22} />
        </span>
        <div>
          <span className={styles.overline}>DATABASE CONTACTS</span>
          <h2>Supplier directory</h2>
          <p>Supplier contacts and locations from your database.</p>
        </div>
      </header>

      <DirectoryFilters
        searchValue={query}
        onSearchChange={setQuery}
        searchLabel="Search suppliers"
        filterValue={city}
        onFilterChange={setCity}
        filterLabel="Filter by location"
        filterOptions={cityOptions}
      />

      <div className={styles.tableWrap} role="region" aria-label="Supplier records" tabIndex={0}>
        <table className={`${styles.table} ${styles.supplierTable}`}>
          <caption className={styles.visuallyHidden}>Supplier contacts, locations, and product counts</caption>
          <thead>
            <tr>
              <th scope="col">Supplier</th>
              <th scope="col">Contact</th>
              <th scope="col">Phone</th>
              <th scope="col" className={styles.uniqueHeading}>Email</th>
              <th scope="col">Address</th>
              <th scope="col">City</th>
              <th scope="col">Products</th>
            </tr>
          </thead>
          <tbody>
            {filteredSuppliers.map((supplier) => {
              const productCount = products.filter((product) => product.supplier === supplier.name).length

              return (
                <tr key={supplier.id}>
                  <td>
                    <div className={styles.supplierName}>
                      <span className={styles.supplierNameText}>{supplier.name}<small>SUP-{supplier.id.toString().padStart(3,'0')}</small></span>
                    </div>
                  </td>
                  <td>{supplier.contact}</td>
                  <td>
                    <a className={styles.contactLink} href={`tel:${supplier.phone}`}>
                      {supplier.phone}
                    </a>
                  </td>
                  <td>
                    <a className={`${styles.contactLink} ${styles.uniqueValue}`} href={`mailto:${supplier.email}`}>
                      {supplier.email}
                    </a>
                  </td>
                  <td>{supplier.address}</td>
                  <td><span className={styles.locationChip}>{supplier.city}</span></td>
                  <td>
                    <button className={styles.productsLink} onClick={() => onViewProducts(supplier.name)}>
                      <span>{productCount}</span>{productCount === 1 ? 'product' : 'products'}
                      <ArrowRight size={14} aria-hidden="true" />
                    </button>
                  </td>
                </tr>
              )
            })}
            {filteredSuppliers.length === 0 && <tr><td colSpan={7}>No matching supplier records.</td></tr>}
          </tbody>
        </table>
      </div>
      <p className={styles.recordCount}>Showing {filteredSuppliers.length} of {suppliers.length} supplier records</p>
    </section>
  )
}
