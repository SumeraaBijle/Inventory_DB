'use client'

import { useState } from 'react'
import { Users } from 'lucide-react'
import type { Customer } from '@/lib/inventory-data'
import DirectoryFilters, { matchesDirectorySearch } from './directory-filters'
import styles from './directory-table.module.css'

type CustomerDirectoryProps = {
  customers: Customer[]
}

export default function CustomerDirectory({ customers }: CustomerDirectoryProps) {
  const [query, setQuery] = useState('')
  const [customerType, setCustomerType] = useState('All customers')
  const filteredCustomers = customers.filter(customer =>
    matchesDirectorySearch(customer, query) &&
    (customerType === 'All customers' || customer.customerType === customerType),
  )

  return (
    <section className={`${styles.directory} panel`}>
      <header className={styles.heading}>
        <span className={styles.icon} aria-hidden="true">
          <Users size={22} />
        </span>
        <div>
          <span className={styles.overline}>CUSTOMER RECORDS</span>
          <h2>Customer directory</h2>
          <p>Customer contact and account types from your database.</p>
        </div>
      </header>

      <DirectoryFilters
        searchValue={query}
        onSearchChange={setQuery}
        searchLabel="Search customers"
        filterValue={customerType}
        onFilterChange={setCustomerType}
        filterLabel="Customer type"
        filterOptions={['All customers', 'Regular', 'Wholesale']}
      />

      <div className={styles.tableWrap} role="region" aria-label="Customer records" tabIndex={0}>
        <table className={`${styles.table} ${styles.customerTable}`}>
          <caption className={styles.visuallyHidden}>Customer contact details and account types</caption>
          <thead>
            <tr>
              <th scope="col">Customer</th>
              <th scope="col" className={styles.uniqueHeading}>Email</th>
              <th scope="col">Phone</th>
              <th scope="col">Address</th>
              <th scope="col">City</th>
              <th scope="col">Customer type</th>
            </tr>
          </thead>
          <tbody>
            {filteredCustomers.map((customer, index) => {
              const initials = customer.name.slice(0, 2).toUpperCase()
              return (
                <tr key={customer.id}>
                  <td>
                    <div className={styles.customerName}>
                      <span className={`${styles.avatar} ${styles[`avatar${index % 3}`]}`}>{initials}</span>
                      <span className={styles.name}>{customer.name}</span>
                    </div>
                  </td>
                  <td><a className={`${styles.contactLink} ${styles.uniqueValue}`} href={`mailto:${customer.email}`}>{customer.email}</a></td>
                  <td><a className={styles.contactLink} href={`tel:${customer.phone}`}>{customer.phone}</a></td>
                  <td>{customer.address}</td>
                  <td>{customer.city}</td>
                  <td>
                    <span className={`${styles.customerType} ${customer.customerType === 'Wholesale' ? styles.wholesale : ''}`}>
                      {customer.customerType}
                    </span>
                  </td>
                </tr>
              )
            })}
            {filteredCustomers.length === 0 && <tr><td colSpan={6}>No matching customer records.</td></tr>}
          </tbody>
        </table>
      </div>
      <p className={styles.recordCount}>Showing {filteredCustomers.length} of {customers.length} customer records</p>
    </section>
  )
}
