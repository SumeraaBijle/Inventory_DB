'use client'

import { useState } from 'react'
import { Users } from 'lucide-react'
import type { Employee } from '@/lib/inventory-data'
import DirectoryFilters, { matchesDirectorySearch } from './directory-filters'
import styles from './directory-table.module.css'

const salary = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

const formatJoiningDate = (value: string) =>
  new Date(`${value}T12:00:00`).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })

export default function EmployeeDirectory({ employees }: { employees: Employee[] }) {
  const [query, setQuery] = useState('')
  const [gender, setGender] = useState('All employees')
  const genderOptions = ['All employees', ...Array.from(new Set(employees.map(employee => employee.gender)))]
  const filteredEmployees = employees.filter(employee =>
    matchesDirectorySearch(employee, query) &&
    (gender === 'All employees' || employee.gender === gender),
  )

  return (
    <section className={`${styles.directory} panel`}>
      <header className={styles.heading}>
        <span className={styles.icon} aria-hidden="true">
          <Users size={22} />
        </span>
        <div>
          <span className={styles.overline}>DATABASE STAFF</span>
          <h2>Employee directory</h2>
          <p>Employee contact and payroll records from your database.</p>
        </div>
      </header>

      <DirectoryFilters
        searchValue={query}
        onSearchChange={setQuery}
        searchLabel="Search employees"
        filterValue={gender}
        onFilterChange={setGender}
        filterLabel="Filter by gender"
        filterOptions={genderOptions}
      />

      <div className={styles.tableWrap} role="region" aria-label="Employee records" tabIndex={0}>
        <table className={styles.table}>
          <caption className={styles.visuallyHidden}>Employee contact, joining, and salary records</caption>
          <thead>
            <tr>
              <th scope="col">Employee</th>
              <th scope="col">Gender</th>
              <th scope="col">Phone</th>
              <th scope="col" className={styles.uniqueHeading}>Email</th>
              <th scope="col">Joining date</th>
              <th scope="col">Monthly salary</th>
            </tr>
          </thead>
          <tbody>
            {filteredEmployees.map((employee, index) => {
              const initials = employee.name
                .split(/\s+/)
                .map((part) => part[0])
                .slice(0, 2)
                .join('')
                .toUpperCase()

              return (
                <tr key={employee.id}>
                  <td>
                    <div className={styles.employee}>
                      <span className={`${styles.avatar} ${styles[`avatar${index % 3}`]}`}>{initials}</span>
                      <span className={styles.name}>{employee.name}</span>
                    </div>
                  </td>
                  <td>{employee.gender}</td>
                  <td>
                    <a className={styles.contactLink} href={`tel:${employee.phone}`}>
                      {employee.phone}
                    </a>
                  </td>
                  <td>
                    <a className={`${styles.contactLink} ${styles.uniqueValue}`} href={`mailto:${employee.email}`}>
                      {employee.email}
                    </a>
                  </td>
                  <td>
                    <time dateTime={employee.joiningDate}>{formatJoiningDate(employee.joiningDate)}</time>
                  </td>
                  <td className={styles.salary}>{salary.format(employee.salary)} <span>/ month</span></td>
                </tr>
              )
            })}
            {filteredEmployees.length === 0 && <tr><td colSpan={6}>No matching employee records.</td></tr>}
          </tbody>
        </table>
      </div>
      <p className={styles.recordCount}>Showing {filteredEmployees.length} of {employees.length} employee records</p>
    </section>
  )
}
