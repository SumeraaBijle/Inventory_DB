import Link from 'next/link'
import { Boxes, Package, ShieldCheck, Truck } from 'lucide-react'
import InvenzoLogo from './invenzo-logo'

export default function AuthVisual() {
  return (
    <aside className="auth-visual" aria-label="Invenzo workspace preview">
      <Link className="auth-brand" href="/" aria-label="Invenzo home">
        <span className="auth-brand-mark"><InvenzoLogo /></span>
        <span><b>Invenzo</b><small>MARKET OPERATIONS</small></span>
      </Link>
      <div className="auth-visual-copy">
        <span className="auth-eyebrow">A CLEARER WAY TO WORK</span>
        <h2>Every detail,<br /><em>in its place.</em></h2>
        <p>Bring your products, suppliers, and stock activity into one calm workspace.</p>
      </div>
      <div className="auth-preview">
        <div className="auth-preview-heading">
          <span className="auth-preview-mark"><Boxes size={17} /></span>
          <span><b>Workspace overview</b><small>Everything in one clear view</small></span>
          <i aria-hidden="true" />
        </div>
        <div className="auth-preview-row">
          <span className="auth-preview-icon"><Package size={16} /></span>
          <span><b>Product records</b><small>Keep stock easy to find</small></span>
        </div>
        <div className="auth-preview-row">
          <span className="auth-preview-icon"><Truck size={16} /></span>
          <span><b>Supplier directory</b><small>Keep important contacts close</small></span>
        </div>
        <div className="auth-preview-note"><ShieldCheck size={15} /> Clear information for everyday decisions</div>
      </div>
    </aside>
  )
}
