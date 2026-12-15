import { useState, useEffect } from 'react'
import { Icons } from '../components/Icons'
import { PageHero, CTABox, useScrollReveal } from '../components/Shared'

export function FeaturesPage({ setPage }) {
  useScrollReveal('features')
  const [activeTab, setActiveTab] = useState('All')

  const categories = ['All', 'Workflows', 'Client Portal', 'Alerts & Docs', 'Security']

  const features = [
    {
      cat: 'Workflows',
      icon: <Icons.Tasks />,
      title: 'UAE Government Task Templates',
      desc: 'Pre-built workflows for MOHRE, ICA, GDRFA, DED, ADGM, DIFC and Free Zones. Assign owners, due dates and required document checklists in seconds.',
      points: ['New employment visa & Emirates ID pipelines', 'Trade licence & establishment card renewals', 'Status change and quota applications'],
    },
    {
      cat: 'Alerts & Docs',
      icon: <Icons.Bell />,
      title: 'Automated 90/60/30/7-Day Expiry Alerts',
      desc: 'Never miss a visa, Emirates ID, passport, medical or trade licence renewal. Notifications trigger automatically via email and WhatsApp.',
      points: ['Configurable escalation rules per team', 'Daily digest of upcoming expiries', 'Zero manual spreadsheet date formulas'],
    },
    {
      cat: 'Client Portal',
      icon: <Icons.Eye />,
      title: 'Branded Client Portal',
      desc: 'Give each client company an isolated login to track live application progress, download approved documents and upload missing paperwork.',
      points: ['Isolated company-level data permissions', 'Eliminates repetitive WhatsApp status checks', 'Custom agency branding on client view'],
    },
    {
      cat: 'Alerts & Docs',
      icon: <Icons.Doc />,
      title: 'Centralised Document Vault',
      desc: 'Store passports, visas, labour cards, Emirates IDs, MOA and trade licences in structured company and employee folders.',
      points: ['Instant search by employee, company or doc type', 'Version history for renewed licences', 'One-click audit export packs'],
    },
    {
      cat: 'Workflows',
      icon: <Icons.Upload />,
      title: '5-Minute Excel Migration',
      desc: 'Import your existing companies, employees and document expiry dates directly from Excel spreadsheets without manual re-entry.',
      points: ['Guided column mapping and validation', 'Duplicate detection before import', 'Bulk update support for growing teams'],
    },
    {
      cat: 'Client Portal',
      icon: <Icons.Chart />,
      title: 'Operations & SLA Reporting',
      desc: 'Track active tasks, overdue items, team workload and upcoming renewals across every entity from one executive dashboard.',
      points: ['Filter by entity, jurisdiction or assignee', 'Monthly client compliance summaries', 'Exportable CSV and PDF reports'],
    },
    {
      cat: 'Security',
      icon: <Icons.Lock />,
      title: 'Role-Based Access Control',
      desc: 'Control exactly what PRO officers, operations managers, finance teams and external clients can view or edit.',
      points: ['Granular permissions per company and module', 'Full activity audit trail for every change', 'Encrypted storage at rest and in transit'],
    },
    {
      cat: 'Workflows',
      icon: <Icons.Layers />,
      title: 'Multi-Entity & Free Zone Structure',
      desc: 'Manage mainland LLCs, free zone entities and holding group subsidiaries side by side without switching accounts.',
      points: ['Jurisdiction-specific renewal rules', 'Consolidated group compliance score', 'Dedicated establishment card tracking'],
    },
  ]

  const filtered = activeTab === 'All' ? features : features.filter((f) => f.cat === activeTab)

  return (
    <div>
      <PageHero
        onHome={() => setPage('home')}
        breadcrumb="Features"
        chip="Platform Features"
        h1="Every tool your UAE PRO team needs <span style='color:#2563eb'>in one place.</span>"
        lead="Purpose-built for UAE government compliance workflows, automated document expiry tracking and client-facing visibility."
      />

      <section style={{ padding: '64px 0 80px' }}>
        <div style={{ maxWidth: 1180, margin: '0 auto', padding: '0 24px' }}>
          {/* Category Filter */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'center', marginBottom: 40 }}>
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveTab(cat)}
                style={{
                  padding: '9px 20px',
                  borderRadius: 100,
                  fontSize: '.85rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  border: activeTab === cat ? '1px solid #2563eb' : '1px solid #e2e8f0',
                  background: activeTab === cat ? '#2563eb' : '#fff',
                  color: activeTab === cat ? '#fff' : '#334155',
                  transition: 'all .2s',
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Feature Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filtered.map((f) => (
              <div
                key={f.title}
                className="pan-in"
                style={{
                  background: '#fff',
                  border: '1px solid #e2e8f0',
                  borderRadius: 20,
                  padding: '28px 26px',
                  boxShadow: '0 2px 10px rgba(15,23,42,.04)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
                  <div style={{ width: 46, height: 46, borderRadius: 12, background: '#eff6ff', color: '#2563eb', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {f.icon}
                  </div>
                  <span style={{ fontSize: '.72rem', fontWeight: 700, padding: '4px 10px', borderRadius: 100, background: '#f8fafc', color: '#475569', border: '1px solid #e2e8f0' }}>
                    {f.cat}
                  </span>
                </div>
                <h3 style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 800, fontSize: '1.18rem', color: '#0d1b2a', marginBottom: 8 }}>{f.title}</h3>
                <p style={{ fontSize: '.9rem', color: '#334155', lineHeight: 1.7, marginBottom: 16 }}>{f.desc}</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
                  {f.points.map((pt) => (
                    <div key={pt} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '.83rem', color: '#334155' }}>
                      <span style={{ color: '#16a34a', display: 'flex', flexShrink: 0 }}><Icons.Check size={14} /></span>
                      <span>{pt}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: '0 0 72px' }}>
        <div style={{ maxWidth: 1180, margin: '0 auto', padding: '0 24px' }}>
          <CTABox
            h="See every feature live with <span style='color:#93c5fd'>your own workflows.</span>"
            sub="Start a 30-day free trial or book a 30-minute walkthrough tailored to your UAE entities."
            btn1="Start Free Trial"
            btn2="Book a Demo"
            onClick1={() => { setPage('pricing'); window.scrollTo({ top: 0 }) }}
            onClick2={() => { setPage('demo'); window.scrollTo({ top: 0 }) }}
          />
        </div>
      </section>
    </div>
  )
}

export function SolutionsPage({ setPage, initialTab = 'pro' }) {
  useScrollReveal('solutions')
  const [selected, setSelected] = useState(initialTab)

  useEffect(() => {
    setSelected(initialTab)
  }, [initialTab])

  const data = {
    pro: {
      title: 'For PRO Service Firms & Agencies',
      subtitle: 'Manage dozens of client companies, hundreds of employees and every government renewal from one workspace.',
      benefits: [
        ['Isolated Client Workspaces', 'Keep every client company, employee record and document strictly separated with zero cross-client visibility.'],
        ['Branded Client Portal', 'Give clients 24/7 self-service access to check task status and download renewed visas or trade licences.'],
        ['Multi-Officer Task Assignment', 'Assign MOHRE, ICA and GDRFA runs to specific PRO officers and track completion SLAs in real time.'],
        ['Renewal Revenue Protection', 'Get 90, 60, 30 and 7-day alerts so you proactively initiate client renewals before deadlines hit.'],
      ],
    },
    inhouse: {
      title: 'For In-House HR & Compliance Teams',
      subtitle: 'Consolidate mainland, free zone and offshore entities into one audit-ready compliance command centre.',
      benefits: [
        ['Multi-Entity Group View', 'Track licences, establishment cards and employee visas across all subsidiaries in one unified dashboard.'],
        ['HR & Finance Alignment', 'Share upcoming renewal forecasts and government fee schedules with leadership and finance teams.'],
        ['Audit-Ready Evidence', 'Pull complete employee and entity compliance packs in seconds during internal or regulatory audits.'],
        ['Zero Missed Fines', 'Eliminate late-renewal penalties across Emirates IDs, labour cards and trade licences.'],
      ],
    },
  }

  const current = data[selected]

  return (
    <div>
      <PageHero
        onHome={() => setPage('home')}
        breadcrumb="Solutions"
        chip="Solutions"
        h1="Built for both <span style='color:#2563eb'>PRO Firms & In-House Teams.</span>"
        lead="Whether you serve 50 external clients or manage 10 group entities internally, UAEPros adapts to your exact compliance structure."
      />

      <section style={{ padding: '64px 0 80px' }}>
        <div style={{ maxWidth: 1180, margin: '0 auto', padding: '0 24px' }}>
          {/* Switcher */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: 12, marginBottom: 40, flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={() => setSelected('pro')}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                padding: '12px 24px',
                borderRadius: 100,
                fontWeight: 700,
                fontSize: '.9rem',
                cursor: 'pointer',
                border: selected === 'pro' ? '1.5px solid #2563eb' : '1.5px solid #cbd5e1',
                background: selected === 'pro' ? '#2563eb' : '#fff',
                color: selected === 'pro' ? '#fff' : '#0d1b2a',
              }}
            >
              <Icons.Building size={18} /> PRO Service Firms
            </button>
            <button
              type="button"
              onClick={() => setSelected('inhouse')}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                padding: '12px 24px',
                borderRadius: 100,
                fontWeight: 700,
                fontSize: '.9rem',
                cursor: 'pointer',
                border: selected === 'inhouse' ? '1.5px solid #2563eb' : '1.5px solid #cbd5e1',
                background: selected === 'inhouse' ? '#2563eb' : '#fff',
                color: selected === 'inhouse' ? '#fff' : '#0d1b2a',
              }}
            >
              <Icons.Users size={18} /> In-House Compliance Teams
            </button>
          </div>

          <div className="pan-in" key={selected} style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 24, padding: 'clamp(24px,4vw,44px)' }}>
            <div style={{ maxWidth: 680, marginBottom: 32 }}>
              <h2 style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 800, fontSize: 'clamp(1.5rem,2.6vw,2rem)', color: '#0d1b2a', marginBottom: 10 }}>{current.title}</h2>
              <p style={{ fontSize: '.95rem', color: '#334155', lineHeight: 1.75 }}>{current.subtitle}</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {current.benefits.map(([title, desc]) => (
                <div key={title} style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 24 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                    <div style={{ width: 28, height: 28, borderRadius: 8, background: '#eff6ff', color: '#2563eb', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <Icons.Check size={15} />
                    </div>
                    <h3 style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 700, fontSize: '1.02rem', color: '#0d1b2a' }}>{title}</h3>
                  </div>
                  <p style={{ fontSize: '.88rem', color: '#334155', lineHeight: 1.7 }}>{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section style={{ padding: '0 0 72px' }}>
        <div style={{ maxWidth: 1180, margin: '0 auto', padding: '0 24px' }}>
          <CTABox
            h="Ready to streamline your <span style='color:#93c5fd'>UAE compliance?</span>"
            sub="Set up your workspace in under 10 minutes with a 30-day free trial."
            btn1="Start Free Trial"
            btn2="Talk to Sales"
            onClick1={() => { setPage('pricing'); window.scrollTo({ top: 0 }) }}
            onClick2={() => { setPage('contact'); window.scrollTo({ top: 0 }) }}
          />
        </div>
      </section>
    </div>
  )
}

export function BlogPage({ setPage }) {
  useScrollReveal('blog')
  const [cat, setCat] = useState('All')
  const [activePost, setActivePost] = useState(null)

  useEffect(() => {
    if (!activePost) return
    const onKey = (e) => {
      if (e.key === 'Escape') setActivePost(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [activePost])

  const posts = [
    {
      id: 1,
      category: 'Visas & MOHRE',
      date: 'December 2026',
      readTime: '5 min read',
      title: 'How to Track UAE Employment Visa & Emirates ID Expiries Without Spreadsheets',
      excerpt: 'Why manual Excel colour-coding breaks down once you pass 50 employees, and how automated 90/60/30/7-day alerts prevent costly overstay fines.',
      body: [
        'Most UAE PRO teams start with a shared Excel sheet to track passport, visa and Emirates ID expiry dates. While this works for a single small company, it quickly becomes fragile once you manage multiple entities or clients.',
        'A missed formula or an unmonitored tab can lead to late-renewal penalties across MOHRE, ICA and GDRFA. Automated alert schedules at 90, 60, 30 and 7 days before expiry give PRO officers enough lead time to collect medical fitness results, insurance updates and passport copies.',
        'With UAEPros, every employee document lives in one searchable vault with automated WhatsApp and email reminders assigned directly to the responsible team member.',
      ],
    },
    {
      id: 2,
      category: 'Agency Operations',
      date: 'November 2026',
      readTime: '4 min read',
      title: 'Stopping Endless WhatsApp Status Requests With a Branded Client Portal',
      excerpt: 'PRO agencies spend hours every week replying to "Any update on my visa?" messages. Here is how structured client visibility saves hours.',
      body: [
        'For PRO service firms, client communication often consumes as much time as the government submissions themselves. When clients have no visibility into application stages, they message on WhatsApp multiple times a day.',
        'A branded client portal solves this by showing live task stages such as Pending Docs, Typing, Submitted to MOHRE, and Approved, while keeping internal notes private to your agency.',
        'Clients can also upload missing passport scans or sign-off letters directly into the portal, keeping every file attached to the exact task.',
      ],
    },
    {
      id: 3,
      category: 'Trade Licences',
      date: 'October 2026',
      readTime: '6 min read',
      title: 'Mainland vs Free Zone Renewal Checklist for Multi-Entity Groups',
      excerpt: 'Key differences between DED, JAFZA, DAFZA, ADGM and DIFC annual renewal requirements and how to prepare audit-ready document packs.',
      body: [
        'Managing compliance for a UAE holding group means juggling different renewal calendars across mainland DED licences and free zone authorities such as JAFZA, DAFZA, ADGM and DIFC.',
        'Each jurisdiction has its own supporting requirements, including Ejari or lease renewals, establishment card updates, UBO declarations and audit filings.',
        'Grouping all entity licences and establishment cards in a single compliance calendar ensures finance and HR teams can plan budgets and renewals well ahead of deadlines.',
      ],
    },
  ]

  const categories = ['All', 'Visas & MOHRE', 'Agency Operations', 'Trade Licences']
  const filtered = cat === 'All' ? posts : posts.filter((p) => p.category === cat)

  return (
    <div>
      <PageHero
        onHome={() => setPage('home')}
        breadcrumb="Blog"
        chip="UAEPros Blog"
        h1="Guides for UAE PROs & <span style='color:#2563eb'>Compliance Teams.</span>"
        lead="Practical playbooks on MOHRE, ICA, GDRFA, DED and multi-entity compliance operations."
      />

      <section style={{ padding: '64px 0 80px' }}>
        <div style={{ maxWidth: 1180, margin: '0 auto', padding: '0 24px' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 36 }}>
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCat(c)}
                style={{
                  padding: '8px 18px',
                  borderRadius: 100,
                  fontSize: '.84rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  border: cat === c ? '1px solid #2563eb' : '1px solid #e2e8f0',
                  background: cat === c ? '#2563eb' : '#fff',
                  color: cat === c ? '#fff' : '#334155',
                }}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {filtered.map((post) => (
              <article
                key={post.id}
                style={{
                  background: '#fff',
                  border: '1px solid #e2e8f0',
                  borderRadius: 20,
                  padding: 26,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14, fontSize: '.76rem', color: '#64748b' }}>
                    <span style={{ padding: '3px 10px', borderRadius: 100, background: '#eff6ff', color: '#1d4ed8', fontWeight: 700 }}>{post.category}</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h3 style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 800, fontSize: '1.12rem', color: '#0d1b2a', lineHeight: 1.4, marginBottom: 10 }}>{post.title}</h3>
                  <p style={{ fontSize: '.88rem', color: '#334155', lineHeight: 1.7, marginBottom: 20 }}>{post.excerpt}</p>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #f1f5f9', paddingTop: 14 }}>
                  <span style={{ fontSize: '.78rem', color: '#64748b' }}>{post.date}</span>
                  <button
                    type="button"
                    onClick={() => setActivePost(post)}
                    style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: '.84rem', fontWeight: 700, color: '#2563eb', background: 'none', border: 'none', cursor: 'pointer' }}
                  >
                    Read Article <Icons.Arrow size={14} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Article Modal */}
      {activePost && (
        <div
          onClick={() => setActivePost(null)}
          style={{ position: 'fixed', inset: 0, background: 'rgba(15,23,42,.55)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="p-5 sm:p-8"
            style={{ background: '#fff', borderRadius: 20, maxWidth: 680, width: '100%', maxHeight: '85vh', overflowY: 'auto', position: 'relative' }}
          >
            <button
              type="button"
              onClick={() => setActivePost(null)}
              aria-label="Close article"
              style={{ position: 'absolute', top: 16, right: 16, width: 34, height: 34, borderRadius: '50%', border: '1px solid #e2e8f0', background: '#f8fafc', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#334155' }}
            >
              <Icons.X size={16} />
            </button>
            <span style={{ fontSize: '.75rem', fontWeight: 700, padding: '4px 12px', borderRadius: 100, background: '#eff6ff', color: '#1d4ed8' }}>
              {activePost.category}
            </span>
            <h2 className="pr-10" style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 800, fontSize: 'clamp(1.2rem, 3vw, 1.5rem)', color: '#0d1b2a', margin: '14px 0 8px', lineHeight: 1.3 }}>
              {activePost.title}
            </h2>
            <p style={{ fontSize: '.8rem', color: '#64748b', marginBottom: 20 }}>{activePost.date} &middot; {activePost.readTime}</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {activePost.body.map((para, idx) => (
                <p key={idx} style={{ fontSize: '.93rem', color: '#334155', lineHeight: 1.8 }}>{para}</p>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export function FreeToolsPage({ setPage }) {
  useScrollReveal('freetools')
  const [docType, setDocType] = useState('Employment Visa')
  const [expiryDate, setExpiryDate] = useState(() => {
    const d = new Date()
    d.setDate(d.getDate() + 75)
    return d.toISOString().split('T')[0]
  })

  const [checks, setChecks] = useState({
    visas: true,
    emiratesId: true,
    licences: false,
    estCard: false,
    alerts: false,
    portal: false,
  })

  const calcAlerts = () => {
    if (!expiryDate) return []
    const exp = new Date(expiryDate + 'T00:00:00')
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    const daysLeft = Math.ceil((exp - today) / (1000 * 60 * 60 * 24))

    const offsets = [90, 60, 30, 7]
    return {
      daysLeft,
      schedule: offsets.map((days) => {
        const dt = new Date(exp)
        dt.setDate(dt.getDate() - days)
        return {
          label: `${days} days before expiry`,
          date: dt.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
          passed: dt < today,
        }
      }),
    }
  }

  const alertData = calcAlerts()
  const completedCount = Object.values(checks).filter(Boolean).length
  const readinessScore = Math.round((completedCount / 6) * 100)

  const checklistItems = [
    { key: 'visas', label: 'All employee residence visas & labour cards tracked with expiry dates' },
    { key: 'emiratesId', label: 'Emirates ID renewal dates recorded separately from visa dates' },
    { key: 'licences', label: 'Mainland & Free Zone trade licences tracked with Ejari/lease dates' },
    { key: 'estCard', label: 'Establishment cards & MOHRE immigration cards monitored' },
    { key: 'alerts', label: 'Automated 90/60/30/7-day alerts configured for team owners' },
    { key: 'portal', label: 'Centralised document folder structure ready for audits' },
  ]

  return (
    <div>
      <PageHero
        onHome={() => setPage('home')}
        breadcrumb="Free Tools"
        chip="Free UAE PRO Tools"
        h1="Practical tools for <span style='color:#2563eb'>UAE PRO operations.</span>"
        lead="Calculate document renewal alert schedules and benchmark your team's compliance readiness in seconds."
      />

      <section style={{ padding: '64px 0 80px' }}>
        <div style={{ maxWidth: 1180, margin: '0 auto', padding: '0 24px' }}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Tool 1: Expiry Alert Calculator */}
            <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 24, padding: 30, boxShadow: '0 4px 16px rgba(15,23,42,.05)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
                <div style={{ width: 42, height: 42, borderRadius: 11, background: '#eff6ff', color: '#2563eb', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Icons.Calendar size={20} />
                </div>
                <div>
                  <h2 style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 800, fontSize: '1.2rem', color: '#0d1b2a' }}>Renewal Alert Schedule Calculator</h2>
                  <p style={{ fontSize: '.8rem', color: '#64748b' }}>Plan 90, 60, 30 and 7-day reminders</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
                <div>
                  <label style={{ display: 'block', fontSize: '.8rem', fontWeight: 600, color: '#0d1b2a', marginBottom: 6 }}>Document Type</label>
                  <select
                    value={docType}
                    onChange={(e) => setDocType(e.target.value)}
                    style={{ width: '100%', padding: '10px 12px', border: '1.5px solid #cbd5e1', borderRadius: 9, fontSize: '.86rem', color: '#0f172a', background: '#fff' }}
                  >
                    <option>Employment Visa</option>
                    <option>Emirates ID</option>
                    <option>Trade Licence</option>
                    <option>Establishment Card</option>
                    <option>Labour Card</option>
                  </select>
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '.8rem', fontWeight: 600, color: '#0d1b2a', marginBottom: 6 }}>Expiry Date</label>
                  <input
                    type="date"
                    value={expiryDate}
                    onChange={(e) => setExpiryDate(e.target.value)}
                    style={{ width: '100%', padding: '10px 12px', border: '1.5px solid #cbd5e1', borderRadius: 9, fontSize: '.86rem', color: '#0f172a', background: '#fff' }}
                  />
                </div>
              </div>

              {alertData.schedule && (
                <>
                  <div style={{ padding: '12px 14px', borderRadius: 10, background: alertData.daysLeft <= 30 ? '#fef2f2' : '#eff6ff', border: `1px solid ${alertData.daysLeft <= 30 ? '#fecaca' : '#dbeafe'}`, marginBottom: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '.85rem', fontWeight: 600, color: '#0d1b2a' }}>{docType} Status</span>
                    <span style={{ fontSize: '.85rem', fontWeight: 800, color: alertData.daysLeft <= 30 ? '#dc2626' : '#2563eb' }}>
                      {alertData.daysLeft < 0 ? `Expired ${Math.abs(alertData.daysLeft)} days ago` : `${alertData.daysLeft} days remaining`}
                    </span>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    {alertData.schedule.map((item) => (
                      <div key={item.label} className="flex flex-wrap justify-between items-center gap-2 px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl">
                        <span style={{ fontSize: '.84rem', color: '#334155', fontWeight: 500 }}>{item.label}</span>
                        <span style={{ fontSize: '.84rem', fontWeight: 700, color: item.passed ? '#64748b' : '#0d1b2a' }}>
                          {item.date} {item.passed ? '(Passed)' : ''}
                        </span>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Tool 2: Compliance Readiness Checklist */}
            <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 24, padding: 30, boxShadow: '0 4px 16px rgba(15,23,42,.05)' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={{ width: 42, height: 42, borderRadius: 11, background: '#eff6ff', color: '#2563eb', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Icons.Shield size={20} />
                  </div>
                  <div>
                    <h2 style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 800, fontSize: '1.2rem', color: '#0d1b2a' }}>Compliance Readiness Score</h2>
                    <p style={{ fontSize: '.8rem', color: '#64748b' }}>Check your current PRO process</p>
                  </div>
                </div>
                <div style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 900, fontSize: '1.6rem', color: readinessScore >= 80 ? '#16a34a' : '#2563eb' }}>
                  {readinessScore}%
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 20 }}>
                {checklistItems.map((item) => {
                  const checked = checks[item.key]
                  return (
                    <button
                      key={item.key}
                      type="button"
                      aria-pressed={checked}
                      onClick={() => setChecks((prev) => ({ ...prev, [item.key]: !prev[item.key] }))}
                      className="w-full text-left flex items-center gap-3 px-3.5 py-2.5 rounded-xl cursor-pointer"
                      style={{
                        border: `1px solid ${checked ? '#bfdbfe' : '#e2e8f0'}`,
                        background: checked ? '#eff6ff' : '#fff',
                      }}
                    >
                      <div
                        style={{
                          width: 20,
                          height: 20,
                          borderRadius: 6,
                          background: checked ? '#2563eb' : '#fff',
                          border: checked ? 'none' : '1.5px solid #cbd5e1',
                          color: '#fff',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                        }}
                      >
                        {checked && <Icons.Check size={13} />}
                      </div>
                      <span style={{ fontSize: '.85rem', color: '#0f172a' }}>{item.label}</span>
                    </button>
                  )
                })}
              </div>

              <button type="button" className="btn-p" style={{ width: '100%' }} onClick={() => { setPage('pricing'); window.scrollTo({ top: 0 }) }}>
                Automate All 6 Items With UAEPros
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

