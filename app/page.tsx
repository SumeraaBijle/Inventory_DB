import Link from 'next/link'
import { ArrowRight, BarChart3, Boxes, CalendarDays, Check, ChevronDown, Database, FileText, History, Leaf, LockKeyhole, Package, ShieldCheck, ShoppingBasket, Truck, Users, Warehouse } from 'lucide-react'
import styles from './landing.module.css'
import InvenzoLogo from '@/components/invenzo-logo'
import PlasmaBackdrop from '@/components/plasma-backdrop'
import LandingReveal from '@/components/landing-reveal'
import LandingScene from '@/components/landing-scenes'
import ParticleText from '@/components/ParticleText'

const features = [
  {
    icon: Boxes,
    title: 'Inventory at a glance',
    description: 'Find products, review stock levels, and keep prices in one clear workspace.',
  },
  {
    icon: CalendarDays,
    title: 'Stay ahead of expiry',
    description: 'Surface products that need attention before they become waste.',
  },
  {
    icon: Truck,
    title: 'Keep contacts close',
    description: 'See supplier details and the products connected to each supplier.',
  },
]

const workspaceAreas = [
  { icon: Package, title: 'Products & inventory', description: 'Keep product details, pricing, categories, and stock levels together.' },
  { icon: ShoppingBasket, title: 'Sales & payments', description: 'Review invoices, transaction details, and payment status in one place.' },
  { icon: Truck, title: 'Suppliers & purchases', description: 'Keep supplier contacts close and follow received stock.' },
  { icon: Users, title: 'Customers & employees', description: 'Organize customer and employee information for everyday work.' },
  { icon: History, title: 'Stock activity', description: 'See when products are added, received, adjusted, or archived.' },
  { icon: FileText, title: 'Reports & warehouses', description: 'Review transaction records, export inventory, and organize locations.' },
]

const workflowSteps = [
  { number: '01', icon: Warehouse, title: 'Create your workspace', description: 'Set up a clear home for your store operations.' },
  { number: '02', icon: Package, title: 'Add products and suppliers', description: 'Bring product details, pricing, and supplier contacts together.' },
  { number: '03', icon: ShoppingBasket, title: 'Manage purchases, sales, and inventory', description: 'Keep transactions and stock changes organized as work happens.' },
  { number: '04', icon: FileText, title: 'Monitor stock and analyze reports', description: 'Review reorder needs, expiry dates, and saved records.' },
]

const insightCards = [
  {
    icon: Package,
    title: 'Best-selling products',
    description: 'Product-level rankings need sales line items; this preview does not invent a leaderboard.',
    visual: 'productVisual',
  },
  {
    icon: History,
    title: 'Stock movement trends',
    description: 'Review receipts and adjustments in your stock activity history.',
    visual: 'movementVisual',
  },
  {
    icon: Warehouse,
    title: 'Inventory valuation',
    description: 'See inventory value calculated from on-hand quantities and recorded unit costs.',
    visual: 'valuationVisual',
  },
  {
    icon: FileText,
    title: 'Purchase and sales reports',
    description: 'Review transaction records and export inventory details as a CSV.',
    visual: 'reportsVisual',
  },
]

const securityPoints = [
  {
    icon: LockKeyhole,
    title: 'Demo sign-in',
    description: 'The current sign-in flow is for preview use; authentication is not connected.',
  },
  {
    icon: Database,
    title: 'Browser-saved records',
    description: 'This demo keeps inventory and business records in the current browser.',
  },
  {
    icon: History,
    title: 'Visible stock activity',
    description: 'Receipts and adjustments can be reviewed in the stock activity view.',
  },
  {
    icon: ShieldCheck,
    title: 'Access permissions',
    description: 'Role-based access is not configured in this demo.',
  },
]

const faqItems = [
  {
    question: 'What is Invenzo?',
    answer: 'Invenzo is an inventory operations workspace for organizing products, stock, expiry dates, suppliers, and transaction records.',
  },
  {
    question: 'Who can use Invenzo?',
    answer: 'It is designed for store owners and teams who want a clearer view of everyday inventory operations. This site is currently a demo preview.',
  },
  {
    question: 'Can I track low-stock products?',
    answer: 'Yes. The inventory view compares on-hand quantities with each product’s reorder threshold and flags items that need attention.',
  },
  {
    question: 'Can I manage suppliers and customers?',
    answer: 'Yes. Supplier and customer directories keep their contact details and related records organized in the workspace.',
  },
  {
    question: 'Can I track product expiry dates?',
    answer: 'Yes. Add expiry dates to products to review items that are expired or coming up soon.',
  },
  {
    question: 'Can I generate inventory reports?',
    answer: 'You can review inventory totals and export inventory details as a CSV. Sales and purchase records are also available in their transaction views.',
  },
]

export default function LandingPage() {
  return (
    <main className={styles.landing} data-landing-page>
      <LandingReveal />
      <PlasmaBackdrop className="plasma-landing-backdrop" />
      <div className={styles.introOverlay} aria-hidden="true">
        <div className={styles.introContent}>
          <span className={styles.introMark}><InvenzoLogo /></span>
          <span className={styles.introCopy}>
            <strong>Invenzo</strong>
            <small>MARKET OPERATIONS</small>
          </span>
          <span className={styles.introProgress}><i /></span>
        </div>
      </div>
      <div className={styles.shell}>
        <header className={styles.nav}>
          <Link className={styles.brand} href="/" aria-label="Invenzo home">
            <span className={styles.brandMark}><InvenzoLogo /></span>
            <span className={styles.brandText}>
              <strong>Invenzo</strong>
              <small>MARKET OPERATIONS</small>
            </span>
          </Link>
          <nav className={styles.navActions} aria-label="Main navigation">
            <a className={styles.featuresLink} href="#features">Features</a>
            <a className={styles.featuresLink} href="#insights">Insights</a>
            <a className={styles.featuresLink} href="#modules">Modules</a>
            <a className={styles.featuresLink} href="#faq">FAQ</a>
            <Link className={styles.signIn} href="/login">Sign in <ArrowRight size={15} /></Link>
            <Link className={styles.signUp} href="/signup">Sign up <ArrowRight size={15} /></Link>
          </nav>
        </header>

        <section className={styles.hero}>
          <div className={styles.heroCopy}>
            <span className={styles.eyebrow}><span />A calmer way to run your store</span>
            <ParticleText
              text="Know what’s on your shelves. Plan what’s next."
              tag="h1"
              className={styles.heroParticleTitle}
              align="left"
              multiline
              lineHeight={1.06}
              insetX={14}
              particleSize={2}
              density={2}
              color="currentColor"
              highlightColor="#f5e6c8"
              highlightMode="motion"
              shape="circle"
              intro="gather"
              scatter={150}
              gatherDuration={1800}
              stagger={520}
              clickBurst
              burstStrength={1}
              pointerRepel={44}
              repelRadius={120}
              idleDrift={0.6}
              trigger="mount"
              fontSize="clamp(2.5rem, 4.4vw, 3.85rem)"
              fontWeight={700}
              fontFamily="inherit"
              glow
            />
            <p>
              Invenzo brings inventory, expiry checks, and supplier details into one thoughtful workspace
              built for your day-to-day operations.
            </p>
            <div className={styles.heroActions}>
              <Link className={styles.primaryAction} href="/signup">Create your workspace <ArrowRight size={16} /></Link>
              <a className={styles.secondaryAction} href="#features">Explore features <ArrowRight size={14} /></a>
            </div>
          </div>

          <div className={styles.scene}>
            <div className={styles.sceneGlow} aria-hidden="true"/>
            <LandingScene kind="hero" className={styles.heroScene3d} />
            <div className={styles.sceneCube} aria-hidden="true">
              <span className={styles.cubeTop}/>
              <span className={styles.cubeFront}><Leaf size={24}/></span>
              <span className={styles.cubeSide}/>
            </div>
            <div className={styles.sceneBadge} aria-hidden="true">
              <span><Boxes size={14}/></span>
              <span><b>Stock, in view</b><small>Everything in its place</small></span>
            </div>
          <aside className={styles.preview} aria-label="Invenzo feature preview">
            <div className={styles.previewTop}>
              <span>YOUR WORKSPACE, SIMPLIFIED</span>
              <span className={styles.storeBadge}><Warehouse size={14} /> Willow Market</span>
            </div>
            <h2>Everything in its place.</h2>
            <p className={styles.previewIntro}>A clear view of the details that keep your store moving.</p>
            <div className={styles.previewGrid}>
              <div className={styles.previewTile}>
                <span className={styles.tileIcon}><Boxes size={16} /></span>
                <span>Product &amp; stock records</span>
              </div>
              <div className={styles.previewTile}>
                <span className={styles.tileIcon}><CalendarDays size={16} /></span>
                <span>Expiry date watch</span>
              </div>
              <div className={styles.previewTile}>
                <span className={styles.tileIcon}><Truck size={16} /></span>
                <span>Supplier directory</span>
              </div>
              <div className={styles.previewTile}>
                <span className={styles.tileIcon}><ShieldCheck size={16} /></span>
                <span>Browser-saved changes</span>
              </div>
            </div>
            <div className={styles.previewNote}>
              <Check size={16} />
              <span><b>Less clutter, more clarity</b><small>Focus on the numbers and tasks that need your attention.</small></span>
            </div>
          </aside>
          </div>
        </section>

        <section className={styles.workspace} id="modules" data-reveal aria-labelledby="workspace-title">
          <div className={styles.workspaceHeading}>
            <span>CONNECTED MODULES</span>
            <h2 id="workspace-title">The details of your store, all in view.</h2>
            <p>Move between the records and daily tasks that keep your operation running.</p>
          </div>
          <div className={styles.workspaceGrid}>
            {workspaceAreas.map(({ icon: Icon, title, description }) => (
              <article className={styles.workspaceCard} key={title}>
                <span className={styles.workspaceIcon}><Icon size={18} /></span>
                <div><h3>{title}</h3><p>{description}</p></div>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.features} id="features" data-reveal aria-labelledby="features-title">
          <div className={styles.featuresHeading}>
            <span>BUILT FOR THE DAILY DETAILS</span>
            <h2 id="features-title">A little more clarity in every day.</h2>
            <p>Simple tools to keep product, expiry, and supplier information close at hand.</p>
          </div>
          <div className={styles.featureGrid}>
            {features.map(({ icon: Icon, title, description }) => (
              <article className={styles.featureCard} key={title}>
                <span className={styles.featureIcon}><Icon size={18} /></span>
                <LandingScene kind={title === 'Inventory at a glance' ? 'inventory' : title === 'Stay ahead of expiry' ? 'expiry' : 'supplier'} className={styles.featureScene3d} />
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.insights} id="insights" data-reveal aria-labelledby="insights-title">
          <div className={styles.insightsHeading}>
            <span>SMART ANALYTICS &amp; INSIGHTS</span>
            <h2 id="insights-title">See the patterns behind your stock.</h2>
            <p>Explore sales activity, product movement, and inventory value from the records you keep.</p>
          </div>
          <div className={styles.insightsLayout}>
            <article className={styles.salesOverview}>
              <div className={styles.insightCardTop}>
                <span className={styles.insightIcon}><BarChart3 size={17} /></span>
                <span className={styles.illustrativeLabel}>Illustrative view · no sample figures</span>
              </div>
              <h3>Monthly sales overview</h3>
              <p>Compare recorded sales activity over time.</p>
              <div className={styles.salesChart} aria-hidden="true">
                <span className={styles.chartGrid} />
                <svg viewBox="0 0 480 150" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="sales-area-fill" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="0%" stopColor="currentColor" stopOpacity=".25" />
                      <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path d="M0 118 C42 106 54 100 90 104 S140 78 182 88 S232 52 274 69 S332 55 360 62 S419 31 480 24 L480 150 L0 150Z" fill="url(#sales-area-fill)" />
                  <path d="M0 118 C42 106 54 100 90 104 S140 78 182 88 S232 52 274 69 S332 55 360 62 S419 31 480 24" fill="none" stroke="currentColor" strokeWidth="3" vectorEffect="non-scaling-stroke" />
                  <circle cx="360" cy="62" r="5" fill="currentColor" />
                  <circle cx="480" cy="24" r="5" fill="currentColor" />
                </svg>
              </div>
              <div className={styles.chartCaption}><span>Sales activity</span><span>From saved transactions</span></div>
            </article>
            <div className={styles.insightGrid}>
              {insightCards.map(({ icon: Icon, title, description, visual }) => (
                <article className={styles.insightCard} key={title}>
                  <div className={styles.insightCardTop}>
                    <span className={styles.insightIcon}><Icon size={16} /></span>
                    <span className={`${styles.miniVisual} ${styles[visual]}`} aria-hidden="true">
                      <i /><i /><i /><i />
                    </span>
                  </div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              ))}
            </div>
          </div>
          <p className={styles.analyticsNote}>Visuals are illustrative; no live or sample statistics are shown on this page.</p>
        </section>

        <section className={styles.workflow} id="how-it-works" data-reveal aria-labelledby="workflow-title">
          <div className={styles.workflowHeading}>
            <span>HOW IT WORKS</span>
            <h2 id="workflow-title">A clear path from setup to insight.</h2>
            <p>Build your workspace step by step, then keep everyday operations moving.</p>
            <LandingScene kind="workflow" className={styles.workflowScene3d} />
          </div>
          <ol className={styles.workflowSteps}>
            {workflowSteps.map(({ icon: Icon, ...step }) => (
              <li className={styles.workflowStep} key={step.number}>
                <div className={styles.stepMeta}>
                  <span className={styles.stepNumber}>{step.number}</span>
                  <Icon size={16} />
                </div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className={styles.security} data-reveal aria-labelledby="security-title">
          <div className={styles.securityHeading}>
            <span>SECURITY &amp; RELIABILITY</span>
            <h2 id="security-title">Clear records. Clear boundaries.</h2>
            <p>See what this preview supports today—and what still needs production setup.</p>
          </div>
          <div className={styles.securityGrid}>
            {securityPoints.map(({ icon: Icon, title, description }) => (
              <article className={styles.securityCard} key={title}>
                <span className={styles.securityIcon}><Icon size={17} /></span>
                <div><h3>{title}</h3><p>{description}</p></div>
              </article>
            ))}
          </div>
          <p className={styles.securityNotice}>Production authentication, server-backed storage, and role-based permissions are not connected in this demo. Avoid entering sensitive business data.</p>
        </section>

        <section className={styles.faq} id="faq" data-reveal aria-labelledby="faq-title">
          <div className={styles.faqHeading}>
            <span>GOOD TO KNOW</span>
            <h2 id="faq-title">Frequently asked questions.</h2>
          </div>
          <div className={styles.faqList}>
            {faqItems.map(({ question, answer }) => (
              <details className={styles.faqItem} key={question}>
                <summary>{question}<ChevronDown size={17} /></summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className={styles.closingCta} data-reveal aria-labelledby="closing-title">
          <div>
            <span>READY WHEN YOU ARE</span>
            <h2 id="closing-title">Make room for a clearer way to work.</h2>
            <p>Step into the Invenzo preview and explore your inventory workspace.</p>
          </div>
          <LandingScene kind="cta" className={styles.ctaScene3d} />
          <div className={styles.closingActions}>
            <Link className={styles.ctaPrimary} href="/signup">Get started <ArrowRight size={15} /></Link>
            <Link className={styles.ctaSecondary} href="/login">Sign in</Link>
          </div>
        </section>

        <footer className={styles.footer}>
          <div className={styles.footerTop}>
            <Link className={styles.footerBrand} href="/" aria-label="Invenzo home">
              <span className={styles.footerMark}><InvenzoLogo /></span>
              <span><strong>Invenzo</strong><small>Good things grow here.</small></span>
            </Link>
            <nav className={styles.footerNav} aria-label="Footer navigation">
              <a href="#features">Features</a>
              <a href="#insights">Insights</a>
              <a href="#modules">Modules</a>
              <a href="#how-it-works">How it works</a>
              <a href="#faq">FAQ</a>
              <Link href="/login">Sign in</Link>
            </nav>
          </div>
          <div className={styles.footerBottom}>
            <span>© {new Date().getFullYear()} Invenzo. Inventory operations, made clearer.</span>
            <Link href="/signup">Get started <ArrowRight size={13} /></Link>
          </div>
        </footer>
      </div>
    </main>
  )
}
