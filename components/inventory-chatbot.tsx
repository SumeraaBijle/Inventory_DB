'use client'

import { useEffect, useRef, useState } from 'react'
import { MessageCircle, Send, Sparkles, X } from 'lucide-react'
import type { Employee, Product, Supplier } from '@/lib/inventory-data'
import styles from './inventory-chatbot.module.css'

type Message = {
  id: number
  role: 'assistant' | 'user'
  text: string
}

type InventoryChatbotProps = {
  products: Product[]
  suppliers: Supplier[]
  employees: Employee[]
}

const money = (value: number) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2,
  }).format(value)

function answerQuestion(question: string, products: Product[], suppliers: Supplier[], employees: Employee[]) {
  const query = question.trim().toLowerCase()
  const lowStock = products.filter((product) => product.stock <= product.threshold)

  const productMatch = products.find(
    (product) => query.includes(product.name.toLowerCase()) || query.includes(product.sku.toLowerCase()),
  )

  if (productMatch) {
    const stockStatus =
      productMatch.stock <= productMatch.threshold ? 'below its reorder point' : 'above its reorder point'
    const expiry = productMatch.expiry
      ? ` Expiry date: ${new Date(`${productMatch.expiry}T12:00:00`).toLocaleDateString('en-IN')}.`
      : ''

    return `${productMatch.name} has ${productMatch.stock} ${productMatch.unit} in stock and is ${stockStatus}. Price: ${money(productMatch.price)}. Supplier: ${productMatch.supplier}.${expiry}`
  }

  if (/low[\s-]*stock|reorder|restock/.test(query)) {
    if (lowStock.length === 0) return 'There are no products below their reorder thresholds.'
    const items = lowStock
      .slice(0, 6)
      .map((product) => `${product.name} (${product.stock} ${product.unit}, reorder at ${product.threshold})`)
      .join('\n')
    const more = lowStock.length > 6 ? `\n…and ${lowStock.length - 6} more.` : ''
    return `${lowStock.length} products need a reorder:\n${items}${more}`
  }

  if (/expir|expiry|expire/.test(query)) {
    const today = new Date()
    const atRisk = products.filter((product) => {
      if (!product.expiry) return false
      const days = Math.round((new Date(`${product.expiry}T12:00:00`).getTime() - today.getTime()) / 86400000)
      return days <= 3
    })
    if (atRisk.length === 0) return 'No products are expired or expiring within the next 3 days.'
    return `Expired or expiring within 3 days:\n${atRisk
      .slice(0, 6)
      .map((product) => `${product.name} — ${product.expiry}`)
      .join('\n')}`
  }

  const supplierMatch = suppliers.find((supplier) => query.includes(supplier.name.toLowerCase()))
  if (supplierMatch) {
    const suppliedProducts = products.filter((product) => product.supplier === supplierMatch.name)
    return `${supplierMatch.name} has ${suppliedProducts.length} linked products. Contact ${supplierMatch.contact} at ${supplierMatch.phone} or ${supplierMatch.email}.`
  }

  if (/supplier|vendor/.test(query)) {
    return `There are ${suppliers.length} suppliers in your directory. Ask about a supplier by name, or open Suppliers to see all contacts.`
  }

  if (/employee|staff|payroll|salary/.test(query)) {
    const monthlyPayroll = employees.reduce((total, employee) => total + employee.salary, 0)
    return `There are ${employees.length} employee records. The listed monthly payroll total is ${money(monthlyPayroll)}. Open Employees to view contact and joining details.`
  }

  if (/inventory|products|stock|value|worth/.test(query)) {
    const inventoryValue = products.reduce((total, product) => total + product.stock * (product.cost ?? product.price), 0)
    return `Your inventory has ${products.length} products across ${new Set(products.map((product) => product.category)).size} categories. Listed stock value: ${money(inventoryValue)}. ${lowStock.length} products are below their reorder point.`
  }

  return 'I can help with stock levels, reorder items, expiry dates, suppliers, employees, or a specific product name or SKU.'
}

const suggestions = ['Low stock', 'Expiry risk', 'Supplier summary', 'Inventory value']

export default function InventoryChatbot({ products, suppliers, employees }: InventoryChatbotProps) {
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 0,
      role: 'assistant',
      text: 'Hi! Ask me about your inventory, low-stock items, expiry dates, suppliers, or employees.',
    },
  ])
  const endOfMessages = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (open) endOfMessages.current?.scrollIntoView({ block: 'end' })
  }, [messages, open])

  function sendMessage(question: string) {
    const text = question.trim()
    if (!text) return

    const response = answerQuestion(text, products, suppliers, employees)
    const nextId = Date.now()
    setMessages((current) => [
      ...current,
      { id: nextId, role: 'user', text },
      { id: nextId + 1, role: 'assistant', text: response },
    ])
    setInput('')
  }

  return (
    <div className={styles.chatbot}>
      {open && (
        <section className={styles.panel} role="dialog" aria-labelledby="inventory-assistant-title">
          <header className={styles.header}>
            <span className={styles.headerIcon} aria-hidden="true">
              <Sparkles size={17} />
            </span>
            <span className={styles.headerText}>
              <b id="inventory-assistant-title">Invenzo assistant</b>
              <small>Answers from your saved inventory</small>
            </span>
            <button className={styles.closeButton} onClick={() => setOpen(false)} aria-label="Close assistant">
              <X size={18} />
            </button>
          </header>

          <div className={styles.messages} role="log" aria-live="polite" aria-relevant="additions text">
            {messages.map((message) => (
              <p key={message.id} className={`${styles.message} ${styles[message.role]}`}>
                {message.text}
              </p>
            ))}
            <div ref={endOfMessages} />
          </div>

          {messages.length === 1 && (
            <div className={styles.suggestions} aria-label="Suggested questions">
              {suggestions.map((suggestion) => (
                <button key={suggestion} onClick={() => sendMessage(suggestion)}>
                  {suggestion}
                </button>
              ))}
            </div>
          )}

          <form
            className={styles.form}
            onSubmit={(event) => {
              event.preventDefault()
              sendMessage(input)
            }}
          >
            <label className={styles.visuallyHidden} htmlFor="inventory-assistant-input">
              Ask about your inventory
            </label>
            <input
              id="inventory-assistant-input"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Ask a question…"
            />
            <button type="submit" disabled={!input.trim()} aria-label="Send message">
              <Send size={16} />
            </button>
          </form>
        </section>
      )}

      <button
        className={styles.launcher}
        onClick={() => setOpen((value) => !value)}
        aria-label={open ? 'Close inventory assistant' : 'Open inventory assistant'}
        aria-expanded={open}
      >
        {open ? <X size={20} /> : <MessageCircle size={20} />}
        {!open && <span>Ask Invenzo</span>}
      </button>
    </div>
  )
}
