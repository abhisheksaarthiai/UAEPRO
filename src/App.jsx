import { useState, useEffect, lazy, Suspense } from 'react'
import { Icons } from './components/Icons'
import { useScrollReveal, Nav, PageHero, CTABox, Footer } from './components/Shared'

const FeaturesPage = lazy(() => import('./pages/ExtraPages').then((m) => ({ default: m.FeaturesPage })))
const SolutionsPage = lazy(() => import('./pages/ExtraPages').then((m) => ({ default: m.SolutionsPage })))
const BlogPage = lazy(() => import('./pages/ExtraPages').then((m) => ({ default: m.BlogPage })))
const FreeToolsPage = lazy(() => import('./pages/ExtraPages').then((m) => ({ default: m.FreeToolsPage })))

const PAGE_META = {
  home: {
    title: 'UAEPros | UAE PRO Compliance & Workflow Management Platform',
    desc: 'UAEPros is the UAE PRO compliance and workflow management platform. Manage visas, Emirates IDs, trade licences and MOHRE, ICA, GDRFA, DED workflows in one dashboard.',
  },
  features: {
    title: 'Features | UAEPros UAE PRO Software',
    desc: 'Explore UAEPros features: MOHRE/ICA/GDRFA task templates, automated 90/60/30/7-day expiry alerts, branded client portal, document vault and Excel migration.',
  },
  solutions: {
    title: 'Solutions | PRO Service Firms & In-House Compliance Teams | UAEPros',
    desc: 'Built for UAE PRO service firms managing multiple client companies and in-house HR compliance teams managing multi-entity operations.',
  },
  pricing: {
    title: 'Pricing | AED 299/month | 30-Day Free Trial | UAEPros',
    desc: 'Simple, transparent pricing starting at AED 299/month with a 30-day free trial and no credit card required.',
  },
  blog: {
    title: 'Blog & UAE PRO Compliance Guides | UAEPros',
    desc: 'Practical playbooks on UAE visa tracking, Emirates ID renewals, trade licences and PRO agency operations.',
  },
  freetools: {
    title: 'Free UAE PRO Tools & Expiry Calculator | UAEPros',
    desc: 'Calculate 90/60/30/7-day document renewal alert schedules and check your UAE PRO compliance readiness score for free.',
  },
  about: {
    title: 'About Us | Built in the UAE for the UAE | UAEPros',
    desc: 'Learn why we built UAEPros as the dedicated operating system for UAE PRO compliance professionals.',
  },
  contact: {
    title: 'Contact Us | UAEPros',
    desc: 'Talk to a UAE PRO compliance specialist in Dubai. Phone, email and direct enquiry form.',
  },
  demo: {
    title: 'Book a 30-Min Live Demo | UAEPros',
    desc: 'Schedule a 30-minute live walkthrough of UAEPros tailored to your UAE entities and PRO workflows.',
  },
  privacy: {
    title: 'Privacy Policy | UAEPros',
    desc: 'How UAEPros protects, encrypts and manages your company and employee compliance data.',
  },
  terms: {
    title: 'Terms of Service | UAEPros',
    desc: 'Terms of Service for using the UAEPros compliance and workflow management platform.',
  },
}

function HomePage({ setPage, onSelectSolution }) {
  useScrollReveal('home')
  const [openFaq, setOpenFaq] = useState(0)

  const faqs = [
    ['What UAE government entities does UAEPros support?', 'UAEPros supports all major UAE government entity workflows including MOHRE, ICA, GDRFA, DED, CBUAE, ADGM, DIFC and all free zone authorities including JAFZA, DAFZA, SAIF Zone and Dubai South.'],
    ['How does visa and document expiry tracking work?', 'Once you enter document expiry dates, UAEPros automatically calculates and sends alerts at 90, 60, 30 and 7 days before expiry via email and WhatsApp to the assigned team member.'],
    ['Can my clients see the status of their tasks?', 'Yes. UAEPros includes a branded client portal for PRO service firms. Each client gets access to their own view, with isolated data showing only their tasks and documents.'],
    ['Is my data secure?', 'All data is encrypted at rest and in transit. UAEPros uses role-based access control, so each team member only sees what they need to.'],
    ['Can I import my existing data from Excel?', 'Yes. UAEPros provides an Excel import tool that lets you migrate your existing employee records, company data and document expiry dates in minutes.'],
    ['What happens after the 30-day free trial?', 'At the end of your trial, you can choose a paid plan. Your data is never deleted. You can export everything and cancel with no penalty.'],
  ]

  const entities = [
    ['MOHRE', 'Labour cards, work permits, visa changes'],
    ['ICA', 'Emirates IDs, residency visas, status changes'],
    ['GDRFA', 'Entry permits, visa renewals (Dubai)'],
    ['DED', 'Trade licences, business registrations'],
    ['ADGM', 'Financial services entity compliance'],
    ['DIFC', 'DIFC entity compliance and registration'],
    ['Free Zones', 'JAFZA, DAFZA, SAIF Zone, Meydan, Dubai South'],
    ['CBUAE', 'Central Bank regulatory submissions'],
  ]

  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden py-10 sm:py-14 lg:py-20" style={{ background: 'linear-gradient(160deg,#f0f7ff 0%,#fff 50%,#f8faff 100%)' }}>
        <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
          <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(circle,rgba(37,99,235,.12) 1.5px,transparent 1.5px)', backgroundSize: '28px 28px', maskImage: 'linear-gradient(to bottom right,transparent 15%,rgba(0,0,0,.4) 45%,rgba(0,0,0,.18) 80%,transparent)' }} />
          <div className="orb-pulse" style={{ position: 'absolute', top: -140, right: -100, width: 600, height: 600, borderRadius: '50%', background: 'radial-gradient(circle,rgba(37,99,235,.13) 0%,transparent 70%)' }} />
        </div>
        <div className="max-w-[1180px] mx-auto px-4 sm:px-6 relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-center">
            <div className="an an-up">
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 7, padding: '5px 14px 5px 8px', background: '#fff', border: '1px solid #e2e8f0', borderRadius: 100, fontSize: '.77rem', fontWeight: 600, color: '#334155', marginBottom: 18, boxShadow: '0 1px 2px rgba(15,23,42,.06)' }}>
                <span className="gpulse" style={{ width: 8, height: 8, borderRadius: '50%', background: '#16a34a', flexShrink: 0 }} />
                Built for UAE PRO operations &bull; Now live
              </div>
              <h1 style={{ fontFamily: 'Manrope, sans-serif', fontSize: 'clamp(2rem,4.5vw,3.55rem)', fontWeight: 900, lineHeight: 1.08, letterSpacing: '-.03em', color: '#0d1b2a', marginBottom: 18 }}>
                UAE compliance,<br />without the<br /><span style={{ color: '#2563eb' }}>spreadsheet chaos.</span>
              </h1>
              <p style={{ fontSize: 'clamp(.96rem,1.4vw,1.05rem)', color: '#334155', lineHeight: 1.75, maxWidth: 490, marginBottom: 24 }}>
                UAEPros is the UAE PRO task management platform built for PRO service firms managing multiple clients and in-house compliance teams managing multiple entities.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 mb-5">
                <button type="button" className="btn-p w-full sm:w-auto px-8 py-3.5 text-base" onClick={() => { setPage('pricing'); window.scrollTo({ top: 0 }) }}>
                  Start Free Trial
                </button>
                <button type="button" className="btn-s w-full sm:w-auto px-8 py-3.5 text-base" onClick={() => { setPage('demo'); window.scrollTo({ top: 0 }) }}>
                  Book a 30-min Demo
                </button>
              </div>
              <p className="text-xs text-slate-600">30-day free trial &middot; no credit card required</p>
            </div>

            {/* Dashboard visual */}
            <div className="an an-right relative">
              <div className="float-card" style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 20, boxShadow: '0 20px 60px rgba(15,23,42,.12)' }}>
                <div style={{ background: '#0f172a', padding: '12px 18px', borderRadius: '20px 20px 0 0', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 7, color: '#fff', fontFamily: 'Manrope', fontWeight: 700, fontSize: '.82rem' }}>
                    <div style={{ width: 20, height: 20, borderRadius: 5, background: '#2563eb', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '.7rem', fontWeight: 900, color: '#fff' }}>U</div>
                    UAEPros
                  </div>
                  <div style={{ display: 'flex', gap: 5 }}>
                    {['#ef4444', '#f59e0b', '#22c55e'].map((c) => (
                      <div key={c} style={{ width: 8, height: 8, borderRadius: '50%', background: c }} />
                    ))}
                  </div>
                </div>
                <div style={{ padding: 14 }}>
                  <div style={{ fontSize: '.7rem', fontWeight: 600, color: '#64748b', marginBottom: 11 }}>My PRO Agency Dashboard</div>
                  <div className="grid grid-cols-2 gap-2.5 mb-3">
                    {[
                      { label: 'Active Tasks', val: '47', delta: '3 due today', c: '#2563eb' },
                      { label: 'Expiring Soon', val: '12', delta: 'Within 30 days', c: '#d97706' },
                      { label: 'Companies', val: '15', delta: '+1 this month', c: '#0d1b2a' },
                      { label: 'Employees', val: '234', delta: '+8 this month', c: '#0d1b2a' },
                    ].map((s) => (
                      <div key={s.label} style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 9, padding: '10px 12px' }}>
                        <div style={{ fontSize: '.62rem', color: '#64748b', marginBottom: 3 }}>{s.label}</div>
                        <div style={{ fontFamily: 'Manrope', fontSize: '1.3rem', fontWeight: 800, color: s.c }}>{s.val}</div>
                        <div style={{ fontSize: '.62rem', color: s.c === '#d97706' ? s.c : '#16a34a', marginTop: 2 }}>{s.delta}</div>
                      </div>
                    ))}
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 12 }}>
                    {[
                      { label: 'MOHRE - New Visa Application', status: 'In Progress', sc: '#fef9c3', st: '#854d0e' },
                      { label: 'ICA - Emirates ID Renewal', status: 'In Progress', sc: '#fef9c3', st: '#854d0e' },
                      { label: 'DED - Trade Licence Renewal', status: 'Pending Docs', sc: '#f0fdf4', st: '#16a34a' },
                    ].map((t) => (
                      <div key={t.label} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, padding: '8px 11px', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 8, fontSize: '.72rem' }}>
                        <span className="truncate text-slate-900 font-medium">{t.label}</span>
                        <span style={{ padding: '2px 8px', borderRadius: 4, fontSize: '.62rem', fontWeight: 700, background: t.sc, color: t.st, whiteSpace: 'nowrap', flexShrink: 0 }}>{t.status}</span>
                      </div>
                    ))}
                  </div>
                  <div style={{ background: '#eff6ff', border: '1px solid #dbeafe', borderRadius: 8, padding: '9px 11px', display: 'flex', alignItems: 'center', gap: 8, fontSize: '.72rem', color: '#1d4ed8', fontWeight: 600 }}>
                    <Icons.Bell size={16} /> <span>3 Emirates IDs expiring within 14 days. Review now.</span>
                  </div>
                </div>
              </div>
              {/* Floating badge */}
              <div className="hidden sm:block absolute -top-3.5 right-2 lg:-right-3 bg-white border border-slate-200 rounded-2xl px-3.5 py-2.5" style={{ boxShadow: '0 8px 24px rgba(15,23,42,.10)' }}>
                <div style={{ fontFamily: 'Manrope', fontSize: '1.35rem', fontWeight: 900, color: '#2563eb' }}>30-Day</div>
                <div style={{ fontSize: '.68rem', color: '#64748b' }}>Free Trial. No Card.</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STAT ROW */}
      <section className="py-6 sm:pb-12">
        <div className="max-w-[1180px] mx-auto px-4 sm:px-6">
          <div className="an an-up grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-slate-200 rounded-2xl overflow-hidden bg-white">
            {[
              { num: '10+', label: 'UAE Government Entities Supported' },
              { num: '500+', label: 'Documents Tracked and Renewed' },
              { num: '30', label: 'Day Free Trial. No Credit Card.' },
              { num: 'Zero', label: 'Missed Renewals Reported by Users' },
            ].map((s, i) => (
              <div
                key={i}
                className={`p-6 sm:p-7 text-center border-slate-200 ${i < 2 ? 'border-b lg:border-b-0' : i === 2 ? 'border-b sm:border-b-0' : ''} ${i < 3 ? 'lg:border-r' : ''} ${i % 2 === 0 ? 'sm:border-r' : ''}`}
              >
                <div style={{ fontFamily: 'Manrope', fontSize: '2.2rem', fontWeight: 900, color: '#2563eb', lineHeight: 1, marginBottom: 6 }}>{s.num}</div>
                <div style={{ fontSize: '.84rem', color: '#334155', lineHeight: 1.4 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHO IT'S FOR */}
      <section className="py-14 sm:py-20 bg-slate-50">
        <div className="max-w-[1180px] mx-auto px-4 sm:px-6">
          <div className="an an-up text-center mb-10 sm:mb-12">
            <h2 style={{ fontFamily: 'Manrope', fontSize: 'clamp(1.65rem,3.2vw,2.5rem)', fontWeight: 800, lineHeight: 1.15, letterSpacing: '-.018em', color: '#0d1b2a', marginBottom: 12 }}>
              Who are you managing <span style={{ color: '#2563eb' }}>compliance for?</span>
            </h2>
            <p style={{ fontSize: 'clamp(.95rem,1.5vw,1.08rem)', color: '#334155', lineHeight: 1.75, maxWidth: 580, margin: '0 auto' }}>
              UAEPros is built around two core workflows. Choose your use case to see how the platform works for you.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {[
              {
                icon: <Icons.Users />,
                title: 'For In-House Compliance Teams',
                tab: 'inhouse',
                desc: "You manage visas, licences and renewals across your group's legal entities on mainland, free zone and offshore. Consolidate every entity in one dashboard, with audit-ready evidence for HR, finance and leadership.",
                feats: ['Multi-entity consolidated view', 'Automated expiry alerts', 'Audit-ready document management', 'HR and finance reporting'],
              },
              {
                icon: <Icons.Building />,
                title: 'For PRO Service Firms',
                tab: 'pro',
                desc: 'You manage compliance for multiple client companies including MOHRE, ICA, GDRFA and DED. Track every client, every employee and every renewal, with a branded client portal that stops the WhatsApp status requests.',
                feats: ['Branded client portal per company', 'Isolated data per client', 'Real-time task tracking', 'Multi-client reporting'],
              },
            ].map((w) => (
              <button
                key={w.title}
                type="button"
                className="an an-up text-left w-full hover:border-blue-300 hover:shadow-lg"
                onClick={() => onSelectSolution(w.tab)}
                style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 24, padding: '32px 26px', cursor: 'pointer', transition: 'all .22s', position: 'relative', overflow: 'hidden' }}
              >
                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 4, background: 'linear-gradient(90deg,#60a5fa,#2563eb)' }} />
                <div style={{ width: 52, height: 52, borderRadius: 14, background: '#eff6ff', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 18, color: '#2563eb' }}>{w.icon}</div>
                <h3 style={{ fontFamily: 'Manrope', fontWeight: 800, fontSize: '1.25rem', color: '#0d1b2a', marginBottom: 10 }}>{w.title}</h3>
                <p style={{ fontSize: '.9rem', color: '#334155', lineHeight: 1.75, marginBottom: 16 }}>{w.desc}</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {w.feats.map((f) => (
                    <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 9, fontSize: '.83rem', color: '#334155' }}>
                      <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#2563eb', flexShrink: 0 }} />
                      {f}
                    </div>
                  ))}
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ENTITIES */}
      <section className="py-14 sm:py-20">
        <div className="max-w-[1180px] mx-auto px-4 sm:px-6">
          <div className="an an-up text-center mb-10 sm:mb-12">
            <h2 style={{ fontFamily: 'Manrope', fontSize: 'clamp(1.65rem,3.2vw,2.5rem)', fontWeight: 800, color: '#0d1b2a', marginBottom: 12 }}>
              Every UAE government entity, <span style={{ color: '#2563eb' }}>pre-configured.</span>
            </h2>
            <p style={{ fontSize: 'clamp(.95rem,1.5vw,1.08rem)', color: '#334155', lineHeight: 1.75, maxWidth: 580, margin: '0 auto' }}>
              Task types for all major UAE government bodies. No setup needed. Start tracking on day one.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {entities.map(([name, desc], i) => (
              <div key={name} className={`an an-up d${i + 1}`} style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 16, padding: '22px 18px', textAlign: 'center', transition: 'all .22s' }}>
                <div style={{ fontFamily: 'Manrope', fontSize: '1.1rem', fontWeight: 800, color: '#2563eb', marginBottom: 6 }}>{name}</div>
                <p style={{ fontSize: '.82rem', color: '#334155', lineHeight: 1.5 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-6 sm:py-10">
        <div className="max-w-[1180px] mx-auto px-4 sm:px-6">
          <CTABox
            h="Stop chasing renewals.<br/><span style='color:#93c5fd'>Start running your PRO business.</span>"
            sub="Join UAE PRO firms and compliance teams using UAEPros to manage every company, every document and every deadline without the chaos."
            btn1="Start 30-Day Free Trial"
            btn2="Book a 30-min Demo"
            onClick1={() => { setPage('pricing'); window.scrollTo({ top: 0 }) }}
            onClick2={() => { setPage('demo'); window.scrollTo({ top: 0 }) }}
          />
        </div>
      </section>

      {/* FAQ */}
      <section className="py-14 sm:py-20 bg-slate-50">
        <div className="max-w-[820px] mx-auto px-4 sm:px-6">
          <div className="an an-up text-center mb-9">
            <h2 style={{ fontFamily: 'Manrope', fontSize: 'clamp(1.65rem,3.2vw,2.5rem)', fontWeight: 800, color: '#0d1b2a', marginBottom: 12 }}>Frequently Asked Questions</h2>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {faqs.map(([q, a], i) => (
              <div key={i} className={`faq-item${openFaq === i ? ' op' : ''}`} style={{ background: '#fff', border: `1.5px solid ${openFaq === i ? 'rgba(37,99,235,.4)' : '#e2e8f0'}`, borderRadius: 11, overflow: 'hidden' }}>
                <button
                  type="button"
                  aria-expanded={openFaq === i}
                  onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
                  className="w-full text-left bg-transparent border-0 flex justify-between items-center px-5 py-4 cursor-pointer font-semibold text-sm sm:text-[0.93rem] text-[#0d1b2a] gap-3"
                >
                  <span>{q}</span>
                  <span style={{ color: '#2563eb', transition: 'transform .22s', transform: openFaq === i ? 'rotate(180deg)' : 'none', flexShrink: 0, display: 'flex' }}>
                    <Icons.ChevronDown size={18} />
                  </span>
                </button>
                <div className="faq-body">
                  <p style={{ padding: '0 20px 16px', fontSize: '.88rem', color: '#334155', lineHeight: 1.75 }}>{a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

function PricingPage({ setPage }) {
  useScrollReveal('pricing')
  const plans = [
    {
      name: 'Starter',
      desc: 'For small PRO firms or in-house teams just getting started.',
      price: 'AED 299',
      per: '/month',
      feats: ['Up to 5 companies', 'Up to 50 employees', 'Task management', 'Document storage', 'Expiry alerts', 'Email support'],
      cta: 'Start Free Trial',
      featured: false,
    },
    {
      name: 'Professional',
      desc: 'For growing PRO firms managing multiple clients and teams.',
      price: 'AED 799',
      per: '/month',
      badge: 'Most Popular',
      feats: ['Up to 25 companies', 'Up to 300 employees', 'Everything in Starter', 'Branded client portal', 'WhatsApp alerts', 'Advanced reports', 'Priority support', 'Excel import/export'],
      cta: 'Start Free Trial',
      featured: true,
    },
    {
      name: 'Enterprise',
      desc: 'For large holding groups and agencies with complex needs.',
      price: 'Custom',
      per: '',
      feats: ['Unlimited companies', 'Unlimited employees', 'Everything in Professional', 'Custom integrations', 'Dedicated account manager', 'SLA guarantee', 'Custom reporting'],
      cta: 'Contact Sales',
      featured: false,
    },
  ]

  return (
    <div>
      <PageHero
        onHome={() => setPage('home')}
        breadcrumb="Pricing"
        chip="Pricing"
        h1="Pricing that scales with<br/><span style='color:#2563eb'>your operation.</span>"
        lead="Start free. Pay as you grow. No contracts, no hidden fees. Cancel anytime."
      />
      <section className="py-12 sm:py-16 lg:py-20">
        <div className="max-w-[1180px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch max-w-lg mx-auto lg:max-w-none">
            {plans.map((p) => (
              <div
                key={p.name}
                className={`an an-up flex flex-col relative rounded-3xl ${p.featured ? 'mt-3 lg:mt-0' : ''}`}
                style={{
                  background: p.featured ? 'linear-gradient(145deg,#2563eb,#1e40af)' : '#fff',
                  border: p.featured ? 'none' : '1px solid #e2e8f0',
                  padding: '34px 26px',
                  boxShadow: p.featured ? '0 12px 40px rgba(37,99,235,.38)' : 'none',
                }}
              >
                {p.badge && (
                  <div style={{ position: 'absolute', top: -12, left: '50%', transform: 'translateX(-50%)', background: '#fff', color: '#2563eb', padding: '4px 14px', borderRadius: 100, fontSize: '.72rem', fontWeight: 700, boxShadow: '0 2px 8px rgba(15,23,42,.12)', whiteSpace: 'nowrap' }}>
                    {p.badge}
                  </div>
                )}
                <div style={{ fontFamily: 'Manrope', fontWeight: 700, fontSize: '1.08rem', color: p.featured ? '#fff' : '#0d1b2a', marginBottom: 6 }}>{p.name}</div>
                <div style={{ fontSize: '.85rem', color: p.featured ? 'rgba(255,255,255,.85)' : '#334155', marginBottom: 20, lineHeight: 1.6 }}>{p.desc}</div>
                <div style={{ marginBottom: 6 }}>
                  <span style={{ fontFamily: 'Manrope', fontSize: '2.5rem', fontWeight: 900, color: p.featured ? '#fff' : '#0d1b2a', lineHeight: 1 }}>{p.price}</span>
                  <span style={{ fontSize: '.84rem', color: p.featured ? 'rgba(255,255,255,.8)' : '#64748b' }}>{p.per}</span>
                </div>
                <div style={{ fontSize: '.78rem', color: p.featured ? 'rgba(255,255,255,.78)' : '#64748b', marginBottom: 20 }}>
                  {p.price !== 'Custom' ? '30-day free trial included' : 'Tailored to your entity count'}
                </div>
                <div style={{ borderTop: `1px solid ${p.featured ? 'rgba(255,255,255,.2)' : '#e2e8f0'}`, paddingTop: 20, marginBottom: 24, display: 'flex', flexDirection: 'column', gap: 9, flexGrow: 1 }}>
                  {p.feats.map((f) => (
                    <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 9, fontSize: '.86rem', color: p.featured ? 'rgba(255,255,255,.94)' : '#334155' }}>
                      <div style={{ width: 18, height: 18, borderRadius: '50%', background: p.featured ? 'rgba(255,255,255,.2)' : '#dcfce7', display: 'flex', alignItems: 'center', justifyContent: 'center', color: p.featured ? '#fff' : '#16a34a', flexShrink: 0 }}>
                        <Icons.Check size={12} />
                      </div>
                      {f}
                    </div>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => { setPage(p.name === 'Enterprise' ? 'contact' : 'demo'); window.scrollTo({ top: 0 }) }}
                  style={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 7,
                    fontWeight: 700,
                    borderRadius: 100,
                    cursor: 'pointer',
                    fontSize: '.9rem',
                    padding: '13px 26px',
                    background: p.featured ? '#fff' : 'linear-gradient(135deg,#3b82f6,#2563eb,#1d4ed8)',
                    color: p.featured ? '#2563eb' : '#fff',
                    border: 'none',
                    boxShadow: p.featured ? 'none' : '0 4px 16px rgba(37,99,235,.4)',
                  }}
                >
                  {p.cta}
                </button>
              </div>
            ))}
          </div>
          <p className="text-center text-sm text-slate-500 mt-6">All plans include a 30-day free trial. No credit card required to start.</p>
        </div>
      </section>
      <section className="pb-14">
        <div className="max-w-[1180px] mx-auto px-4 sm:px-6">
          <CTABox
            h="Start your 30-day free trial <span style='color:#93c5fd'>today.</span>"
            sub="No credit card. No contract. Set up in under 10 minutes."
            btn1="Start Free Trial"
            btn2="Talk to Sales"
            onClick1={() => { setPage('demo'); window.scrollTo({ top: 0 }) }}
            onClick2={() => { setPage('contact'); window.scrollTo({ top: 0 }) }}
          />
        </div>
      </section>
    </div>
  )
}

function AboutPage({ setPage }) {
  useScrollReveal('about')
  return (
    <div>
      <PageHero
        onHome={() => setPage('home')}
        breadcrumb="About Us"
        chip="About UAEPros"
        h1="Built in the UAE,<br/><span style='color:#2563eb'>for the UAE.</span>"
        lead="We built UAEPros because UAE PRO operations are unlike anything else. Generic project management tools don't handle them properly."
      />
      <section className="py-12 sm:py-16 lg:py-20">
        <div className="max-w-[1180px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-start">
            <div className="an an-left">
              <h2 style={{ fontFamily: 'Manrope', fontWeight: 800, fontSize: 'clamp(1.45rem,2.5vw,1.8rem)', color: '#0d1b2a', marginBottom: 16 }}>We built the tool we wished existed.</h2>
              <p style={{ fontSize: '.95rem', color: '#334155', lineHeight: 1.8, marginBottom: 16 }}>
                UAEPros was built to solve a real problem experienced by UAE PRO professionals and in-house compliance teams every day: managing complex government compliance workflows across multiple companies with no purpose-built tool to do it.
              </p>
              <p style={{ fontSize: '.95rem', color: '#334155', lineHeight: 1.8, marginBottom: 24 }}>
                The government entities, the document types, the multi-entity structures are specific to the UAE, and no generic project management tool handles them properly. So we built one that does.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                {[
                  'Eliminate the spreadsheet chaos from UAE PRO compliance operations.',
                  'Give PRO professionals complete visibility into every company, employee and document.',
                  'Build a platform that understands UAE government workflows natively.',
                  'Help PRO firms deliver a better client experience through transparency and technology.',
                ].map((m) => (
                  <div key={m} style={{ display: 'flex', gap: 11, alignItems: 'flex-start', padding: '11px 0', borderBottom: '1px solid #e2e8f0' }}>
                    <div style={{ width: 7, height: 7, borderRadius: '50%', background: '#2563eb', marginTop: 7, flexShrink: 0 }} />
                    <p style={{ fontSize: '.89rem', color: '#334155', lineHeight: 1.65 }}>{m}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="an an-right">
              <div className="bg-slate-900 rounded-3xl p-6 sm:p-9 mb-4">
                <div style={{ fontSize: '.72rem', fontWeight: 700, letterSpacing: '.1em', textTransform: 'uppercase', color: '#60a5fa', marginBottom: 12 }}>Our Vision</div>
                <h3 style={{ fontFamily: 'Manrope', fontWeight: 800, fontSize: '1.25rem', color: '#fff', lineHeight: 1.45, marginBottom: 14 }}>
                  To become the operating system for UAE PRO compliance, the platform every PRO professional opens first every morning.
                </h3>
                <p style={{ fontSize: '.88rem', color: 'rgba(255,255,255,.76)', lineHeight: 1.75 }}>
                  We're building toward a UAE where no business misses a visa renewal, no PRO firm loses a client due to poor visibility and every compliance professional has the tools they need to do excellent work.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { icon: <Icons.Flag />, title: 'UAE-First', desc: 'Every workflow built around UAE government entities.' },
                  { icon: <Icons.Bolt />, title: 'Fast to Launch', desc: 'Set up in under 10 minutes. No implementation needed.' },
                  { icon: <Icons.Lock />, title: 'Secure', desc: 'Encrypted data with role-based access control.' },
                  { icon: <Icons.Phone />, title: 'Real Support', desc: 'Real support from people who understand UAE PRO.' },
                ].map((c) => (
                  <div key={c.title} style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
                    <div style={{ width: 38, height: 38, borderRadius: 10, background: '#eff6ff', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 10, color: '#2563eb' }}>{c.icon}</div>
                    <div style={{ fontFamily: 'Manrope', fontWeight: 700, fontSize: '.9rem', color: '#0d1b2a', marginBottom: 4 }}>{c.title}</div>
                    <p style={{ fontSize: '.8rem', color: '#334155', lineHeight: 1.5 }}>{c.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="pb-14">
        <div className="max-w-[1180px] mx-auto px-4 sm:px-6">
          <CTABox
            h="Start running your PRO business<br/><span style='color:#93c5fd'>the smarter way.</span>"
            sub="Join UAE PRO firms and compliance teams using UAEPros. 30-day free trial, no credit card required."
            btn1="Start Free Trial"
            btn2="Talk to Us"
            onClick1={() => { setPage('pricing'); window.scrollTo({ top: 0 }) }}
            onClick2={() => { setPage('contact'); window.scrollTo({ top: 0 }) }}
          />
        </div>
      </section>
    </div>
  )
}

function ContactPage({ setPage, mode = 'contact' }) {
  useScrollReveal(mode)
  const [submitted, setSubmitted] = useState(false)
  const isDemo = mode === 'demo'

  useEffect(() => {
    setSubmitted(false)
  }, [mode])

  return (
    <div>
      <PageHero
        onHome={() => setPage('home')}
        breadcrumb={isDemo ? 'Book a Demo' : 'Contact'}
        chip={isDemo ? 'Live Walkthrough' : 'Contact UAEPros'}
        h1={isDemo ? "Book a 30-min <span style='color:#2563eb'>live demo.</span>" : "Talk to a person who<br/><span style='color:#2563eb'>understands UAE PRO.</span>"}
        lead={
          isDemo
            ? 'See how UAEPros handles MOHRE, ICA, GDRFA, DED and multi-entity compliance with real UAE scenarios.'
            : 'Questions before you sign up? Want to see the platform? Our team knows UAE compliance and is ready to help.'
        }
      />
      <section className="py-12 sm:py-16 lg:py-20">
        <div className="max-w-[1180px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <div className="an an-left lg:col-span-5">
              <h2 style={{ fontFamily: 'Manrope', fontWeight: 700, fontSize: '1.4rem', color: '#0d1b2a', marginBottom: 6 }}>Reach Out Directly</h2>
              <p style={{ fontSize: '.88rem', color: '#334155', marginBottom: 18, lineHeight: 1.65 }}>
                We respond to every enquiry. For urgent matters, WhatsApp or call us directly.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
                {[
                  { icon: <Icons.Phone size={18} />, title: 'Phone', val: '+971 XX XXX XXXX', href: 'tel:+971000000000' },
                  { icon: <Icons.Mail size={18} />, title: 'Email', val: 'hello@uaepros.com', href: 'mailto:hello@uaepros.com' },
                  { icon: <Icons.MapPin size={18} />, title: 'Location', val: 'Dubai, United Arab Emirates' },
                ].map((c) => (
                  <div key={c.title} style={{ display: 'flex', gap: 13, alignItems: 'flex-start', padding: '14px 16px', background: '#fff', border: '1px solid #e2e8f0', borderRadius: 10 }}>
                    <div style={{ width: 36, height: 36, borderRadius: 9, background: '#eff6ff', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, color: '#2563eb' }}>{c.icon}</div>
                    <div>
                      <div style={{ fontSize: '.84rem', fontWeight: 600, color: '#0d1b2a', marginBottom: 2 }}>{c.title}</div>
                      {c.href ? <a href={c.href} style={{ fontSize: '.82rem', color: '#2563eb', textDecoration: 'none' }}>{c.val}</a> : <p style={{ fontSize: '.82rem', color: '#334155' }}>{c.val}</p>}
                    </div>
                  </div>
                ))}
              </div>
              {!isDemo && (
                <div style={{ background: '#eff6ff', border: '1px solid #dbeafe', borderRadius: 16, padding: 20, marginTop: 16 }}>
                  <div style={{ fontFamily: 'Manrope', fontWeight: 700, fontSize: '1rem', color: '#0d1b2a', marginBottom: 6 }}>Book a 30-min Demo</div>
                  <p style={{ fontSize: '.84rem', color: '#334155', marginBottom: 12 }}>See UAEPros with real UAE PRO scenarios.</p>
                  <button type="button" onClick={() => { setPage('demo'); window.scrollTo({ top: 0 }) }} className="btn-p" style={{ padding: '9px 20px', fontSize: '.82rem' }}>Book a Demo</button>
                </div>
              )}
            </div>

            <div className="an an-right lg:col-span-7">
              <div className="bg-white border border-slate-200 rounded-3xl p-5 sm:p-8" style={{ boxShadow: '0 8px 24px rgba(15,23,42,.08)' }}>
                {!submitted ? (
                  <>
                    <h2 style={{ fontFamily: 'Manrope', fontWeight: 800, fontSize: '1.3rem', marginBottom: 5, color: '#0d1b2a' }}>
                      {isDemo ? 'Schedule Your Demo' : 'Send Us a Message'}
                    </h2>
                    <p style={{ fontSize: '.86rem', color: '#334155', marginBottom: 22, lineHeight: 1.65 }}>
                      {isDemo
                        ? 'Share your team size and entities so we can tailor the 30-minute walkthrough.'
                        : "Fill in the form and we'll respond within 1 business day."}
                    </p>
                    <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true) }}>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-3.5">
                        <div>
                          <label htmlFor="contact-name" style={{ display: 'block', fontSize: '.8rem', fontWeight: 600, color: '#0d1b2a', marginBottom: 5 }}>Full Name *</label>
                          <input id="contact-name" required style={{ width: '100%', padding: '10px 13px', border: '1.5px solid #cbd5e1', borderRadius: 9, fontSize: '.86rem', color: '#0f172a', background: '#fff' }} placeholder="Your name" />
                        </div>
                        <div>
                          <label htmlFor="contact-company" style={{ display: 'block', fontSize: '.8rem', fontWeight: 600, color: '#0d1b2a', marginBottom: 5 }}>Company *</label>
                          <input id="contact-company" required style={{ width: '100%', padding: '10px 13px', border: '1.5px solid #cbd5e1', borderRadius: 9, fontSize: '.86rem', color: '#0f172a', background: '#fff' }} placeholder="Your company" />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-3.5">
                        <div>
                          <label htmlFor="contact-email" style={{ display: 'block', fontSize: '.8rem', fontWeight: 600, color: '#0d1b2a', marginBottom: 5 }}>Email *</label>
                          <input id="contact-email" required type="email" style={{ width: '100%', padding: '10px 13px', border: '1.5px solid #cbd5e1', borderRadius: 9, fontSize: '.86rem', color: '#0f172a', background: '#fff' }} placeholder="name@company.com" />
                        </div>
                        <div>
                          <label htmlFor="contact-phone" style={{ display: 'block', fontSize: '.8rem', fontWeight: 600, color: '#0d1b2a', marginBottom: 5 }}>Phone</label>
                          <input id="contact-phone" style={{ width: '100%', padding: '10px 13px', border: '1.5px solid #cbd5e1', borderRadius: 9, fontSize: '.86rem', color: '#0f172a', background: '#fff' }} placeholder="+971 XX XXX XXXX" />
                        </div>
                      </div>
                      <div style={{ marginBottom: 16 }}>
                        <label htmlFor="contact-message" style={{ display: 'block', fontSize: '.8rem', fontWeight: 600, color: '#0d1b2a', marginBottom: 5 }}>
                          {isDemo ? 'What workflows would you like to see?' : 'How can we help?'}
                        </label>
                        <textarea id="contact-message" style={{ width: '100%', padding: '10px 13px', border: '1.5px solid #cbd5e1', borderRadius: 9, fontSize: '.86rem', color: '#0f172a', background: '#fff', resize: 'vertical' }} rows={4} placeholder="Tell us about your operation..." />
                      </div>
                      <button type="submit" className="btn-p" style={{ width: '100%', justifyContent: 'center', padding: '13px 26px' }}>
                        {isDemo ? 'Request Demo Slot' : 'Send Message'}
                      </button>
                    </form>
                  </>
                ) : (
                  <div style={{ textAlign: 'center', padding: '36px 20px' }}>
                    <div style={{ color: '#16a34a', display: 'flex', justifyContent: 'center', marginBottom: 14 }}>
                      <Icons.CheckCircle size={48} />
                    </div>
                    <h2 style={{ fontFamily: 'Manrope', fontWeight: 800, fontSize: '1.3rem', marginBottom: 9, color: '#0d1b2a' }}>
                      {isDemo ? 'Demo request received!' : 'Message received!'}
                    </h2>
                    <p style={{ fontSize: '.9rem', color: '#334155', lineHeight: 1.75, marginBottom: 20 }}>
                      Our team will respond within 1 business day. For faster response, WhatsApp us on +971 XX XXX XXXX.
                    </p>
                    <button type="button" className="btn-s" onClick={() => setSubmitted(false)}>
                      {isDemo ? 'Submit Another Request' : 'Send Another Message'}
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

function SimplePage({ setPage, title, breadcrumb, children }) {
  useScrollReveal(title)
  return (
    <div>
      <PageHero onHome={() => setPage('home')} breadcrumb={breadcrumb} chip={title} h1={title} />
      <section className="py-12 sm:py-16">
        <div className="max-w-[820px] mx-auto px-4 sm:px-6 an an-up">
          {children}
        </div>
      </section>
    </div>
  )
}

function getInitialPage() {
  const hash = window.location.hash.replace('#', '')
  return PAGE_META[hash] ? hash : 'home'
}

export default function App() {
  const [page, setPageState] = useState(getInitialPage)
  const [solutionTab, setSolutionTab] = useState('pro')

  const setPage = (nextPage) => {
    const valid = PAGE_META[nextPage] ? nextPage : 'home'
    setPageState(valid)
    const nextHash = valid === 'home' ? '' : `#${valid}`
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash || window.location.pathname)
    }
  }

  const openSolution = (tab) => {
    setSolutionTab(tab)
    setPage('solutions')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  useEffect(() => {
    const onHashChange = () => setPageState(getInitialPage())
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  useEffect(() => {
    const meta = PAGE_META[page] || PAGE_META.home
    document.title = meta.title
    const descEl = document.querySelector('meta[name="description"]')
    if (descEl) descEl.setAttribute('content', meta.desc)
  }, [page])

  const legalStyle = {
    h2: { fontFamily: 'Manrope', fontSize: '1.3rem', fontWeight: 700, color: '#0d1b2a', margin: '28px 0 10px' },
    p: { fontSize: '.92rem', color: '#334155', lineHeight: 1.8, marginBottom: 12 },
  }

  const renderPage = () => {
    switch (page) {
      case 'home':
        return <HomePage setPage={setPage} onSelectSolution={openSolution} />
      case 'features':
        return <FeaturesPage setPage={setPage} />
      case 'solutions':
        return <SolutionsPage setPage={setPage} initialTab={solutionTab} />
      case 'pricing':
        return <PricingPage setPage={setPage} />
      case 'blog':
        return <BlogPage setPage={setPage} />
      case 'freetools':
        return <FreeToolsPage setPage={setPage} />
      case 'about':
        return <AboutPage setPage={setPage} />
      case 'contact':
        return <ContactPage setPage={setPage} mode="contact" />
      case 'demo':
        return <ContactPage setPage={setPage} mode="demo" />
      case 'privacy':
        return (
          <SimplePage setPage={setPage} title="Privacy Policy" breadcrumb="Privacy Policy">
            <div>
              <p style={legalStyle.p}><em>Last updated: December 2026</em></p>
              <h2 style={legalStyle.h2}>1. Introduction</h2>
              <p style={legalStyle.p}>UAEPros is committed to protecting your personal information and your right to privacy. This Privacy Policy explains how we collect, use, disclose and safeguard your information when you use our platform and website.</p>
              <h2 style={legalStyle.h2}>2. Information We Collect</h2>
              <p style={legalStyle.p}>We collect information that you provide directly to us when you register for an account, use our platform, or contact us. This includes business contact information, company details, employee data, document expiry dates and usage data.</p>
              <h2 style={legalStyle.h2}>3. Data Storage and Security</h2>
              <p style={legalStyle.p}>All data stored on the UAEPros platform is encrypted at rest and in transit using industry-standard encryption protocols. We maintain role-based access controls and secure cloud infrastructure with automated backups and disaster recovery.</p>
              <h2 style={legalStyle.h2}>4. Your Rights</h2>
              <p style={legalStyle.p}>You have the right to access, correct or delete your personal information. To exercise these rights, contact us at hello@uaepros.com.</p>
            </div>
          </SimplePage>
        )
      case 'terms':
        return (
          <SimplePage setPage={setPage} title="Terms of Service" breadcrumb="Terms of Service">
            <div>
              <p style={legalStyle.p}><em>Last updated: December 2026</em></p>
              <h2 style={legalStyle.h2}>1. Acceptance of Terms</h2>
              <p style={legalStyle.p}>By accessing or using the UAEPros platform, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services.</p>
              <h2 style={legalStyle.h2}>2. Description of Service</h2>
              <p style={legalStyle.p}>UAEPros provides a cloud-based PRO compliance and workflow management platform for UAE businesses, PRO service firms and in-house compliance teams.</p>
              <h2 style={legalStyle.h2}>3. Subscription and Payment</h2>
              <p style={legalStyle.p}>UAEPros offers a 30-day free trial with no credit card required. After the trial period, continued use requires a paid subscription. All fees are in AED unless otherwise stated.</p>
              <h2 style={legalStyle.h2}>4. Data and Privacy</h2>
              <p style={legalStyle.p}>You retain ownership of all data you enter into the UAEPros platform. We handle your data in accordance with our Privacy Policy.</p>
              <h2 style={legalStyle.h2}>5. Contact</h2>
              <p style={legalStyle.p}>For questions about these Terms, contact us at hello@uaepros.com.</p>
            </div>
          </SimplePage>
        )
      default:
        return <HomePage setPage={setPage} onSelectSolution={openSolution} />
    }
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Nav page={page} setPage={setPage} />
      <main style={{ flex: 1 }}>
        <Suspense fallback={<div className="py-20 text-center text-sm text-slate-500">Loading...</div>}>
          {renderPage()}
        </Suspense>
      </main>
      <Footer setPage={setPage} />
    </div>
  )
}
