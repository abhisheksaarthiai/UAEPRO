import { useState, useEffect, useRef } from 'react'

// ── SVG Icons ──
const Icons = {
  Check: () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>,
  X: () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>,
  Arrow: () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>,
  Bell: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>,
  Doc: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>,
  Tasks: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 12l2 2 4-4"/><path d="M9 7h6"/><path d="M9 17h4"/></svg>,
  Building: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M8 7h2v2H8zm6 0h2v2h-2zM8 12h2v2H8zm6 0h2v2h-2zM8 17h8v4H8z"/></svg>,
  Users: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
  Chart: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/><line x1="2" y1="20" x2="22" y2="20"/></svg>,
  Lock: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>,
  Flag: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/></svg>,
  Bolt: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>,
  Phone: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.37 2 2 0 0 1 3.59 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.56A16 16 0 0 0 16 16l1.56-1.56a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>,
  Mail: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>,
  Eye: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>,
}

// ── Scroll Reveal Hook ──
function useScrollReveal() {
  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('in') })
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' })
    document.querySelectorAll('.an:not(.in)').forEach(el => obs.observe(el))
    return () => obs.disconnect()
  })
}

// ── Nav Component ──
function Nav({ page, setPage }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobOpen, setMobOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const nav = (p) => { setPage(p); setMobOpen(false); window.scrollTo({ top: 0, behavior: 'smooth' }) }

  return (
    <>
      {/* Topbar */}
      <div style={{ background: '#0f172a', padding: '9px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', gap: 20 }}>
          <a href="tel:+971000000000" style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '.8rem', color: 'rgba(255,255,255,.65)', textDecoration: 'none' }}>
            <Icons.Phone /> +971 XX XXX XXXX
          </a>
          <a href="mailto:hello@uaepros.com" style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '.8rem', color: 'rgba(255,255,255,.65)', textDecoration: 'none' }}>
            <Icons.Mail /> hello@uaepros.com
          </a>
        </div>
        <span style={{ fontSize: '.78rem', color: 'rgba(255,255,255,.5)', cursor: 'pointer' }}>🌐 EN</span>
      </div>

      {/* Main Nav */}
      <nav style={{
        position: 'sticky', top: 0, zIndex: 900, height: 70,
        background: 'rgba(255,255,255,.97)', backdropFilter: 'blur(20px)',
        borderBottom: scrolled ? '1px solid #e2e8f0' : '1px solid transparent',
        boxShadow: scrolled ? '0 2px 8px rgba(15,23,42,.08)' : 'none',
        transition: 'all .22s'
      }}>
        <div style={{ maxWidth: 1180, margin: '0 auto', padding: '0 24px', height: '100%', display: 'flex', alignItems: 'center' }}>
          {/* Brand */}
          <div onClick={() => nav('home')} style={{ display: 'flex', alignItems: 'center', gap: 10, fontFamily: 'Manrope, sans-serif', fontWeight: 900, fontSize: '1.25rem', color: '#0d1b2a', cursor: 'pointer' }}>
            <div style={{ width: 34, height: 34, borderRadius: 9, background: 'linear-gradient(135deg,#3b82f6,#1d4ed8)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 900 }}>U</div>
            UAEPROS
          </div>

          {/* Links - desktop */}
          <div className="hidden md:flex" style={{ marginLeft: 32, gap: 2, alignItems: 'center' }}>
            {[
              { label: 'Home', p: 'home' },
              { label: 'Features', p: 'features' },
              { label: 'Solutions', p: 'solutions' },
              { label: 'Pricing', p: 'pricing' },
              { label: 'Blog', p: 'blog' },
              { label: 'Free Tools', p: 'freetools' },
              { label: 'About', p: 'about' },
              { label: 'Contact', p: 'contact' },
            ].map(({ label, p }) => (
              <span key={p} onClick={() => nav(p)} style={{
                padding: '8px 13px', fontSize: '.86rem', fontWeight: 500,
                color: page === p ? '#2563eb' : '#334155',
                background: page === p ? '#eff6ff' : 'transparent',
                borderRadius: 8, cursor: 'pointer', transition: 'all .2s',
              }}>{label}</span>
            ))}
          </div>

          {/* CTAs */}
          <div style={{ marginLeft: 'auto', display: 'flex', gap: 8, alignItems: 'center' }}>
            <span className="hidden md:block btn-s" style={{ padding: '8px 18px', fontSize: '.82rem' }} onClick={() => window.open('https://user.uaepros.com', '_blank')}>Log In</span>
            <span className="btn-p" style={{ padding: '9px 20px', fontSize: '.82rem' }} onClick={() => nav('demo')}>Book a Demo</span>
            <span style={{ display: 'flex', flexDirection: 'column', gap: 4, cursor: 'pointer', padding: 5 }} className="md:hidden" onClick={() => setMobOpen(!mobOpen)}>
              <span style={{ width: 20, height: 2, background: '#0d1b2a', borderRadius: 2 }}></span>
              <span style={{ width: 20, height: 2, background: '#0d1b2a', borderRadius: 2 }}></span>
              <span style={{ width: 20, height: 2, background: '#0d1b2a', borderRadius: 2 }}></span>
            </span>
          </div>
        </div>
      </nav>

      {/* Mobile tray */}
      {mobOpen && (
        <div style={{ position: 'fixed', top: 70, left: 0, right: 0, bottom: 0, background: '#fff', zIndex: 899, padding: '16px 20px 32px', overflowY: 'auto', borderTop: '1px solid #e2e8f0' }}>
          {['home','features','solutions','pricing','blog','freetools','about','contact','demo'].map(p => (
            <div key={p} onClick={() => nav(p)} style={{ padding: '13px 0', borderBottom: '1px solid #e2e8f0', fontWeight: 600, fontSize: '.93rem', color: '#0f172a', cursor: 'pointer', textTransform: 'capitalize' }}>{p === 'freetools' ? 'Free Tools' : p === 'demo' ? 'Book a Demo' : p.charAt(0).toUpperCase() + p.slice(1)}</div>
          ))}
        </div>
      )}
    </>
  )
}

// ── Page Hero ──
function PageHero({ breadcrumb, chip, h1, lead, actions }) {
  return (
    <section style={{ padding: '60px 0 48px', background: 'linear-gradient(155deg,#f0f7ff 0%,#fff 60%,#f8fafc 100%)', borderBottom: '1px solid #e2e8f0', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(circle,rgba(37,99,235,.1) 1px,transparent 1px)', backgroundSize: '22px 22px', opacity: .5 }}></div>
      <div style={{ maxWidth: 1180, margin: '0 auto', padding: '0 24px', position: 'relative' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: '.77rem', color: '#64748b', marginBottom: 14, flexWrap: 'wrap' }}>
          {breadcrumb}
        </div>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '5px 14px', borderRadius: 100, fontSize: '.72rem', fontWeight: 700, letterSpacing: '.08em', textTransform: 'uppercase', background: '#eff6ff', color: '#1d4ed8', marginBottom: 12 }}>{chip}</div>
        <h1 className="an an-up" style={{ fontFamily: 'Manrope, sans-serif', fontSize: 'clamp(2.2rem, 5vw, 3.8rem)', fontWeight: 900, lineHeight: 1.08, letterSpacing: '-.03em', color: '#0d1b2a', marginBottom: 14 }} dangerouslySetInnerHTML={{ __html: h1 }} />
        {lead && <p className="an an-up" style={{ fontSize: 'clamp(.97rem,1.5vw,1.08rem)', color: '#334155', lineHeight: 1.78, maxWidth: 580, marginBottom: 20 }}>{lead}</p>}
        {actions}
      </div>
    </section>
  )
}

// ── Mini Footer ──
function MiniFooter({ setPage }) {
  return (
    <footer style={{ background: '#0f172a' }}>
      <div style={{ padding: '20px 0', borderTop: '1px solid rgba(255,255,255,.07)' }}>
        <div style={{ maxWidth: 1180, margin: '0 auto', padding: '0 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <span style={{ fontSize: '.78rem', color: 'rgba(255,255,255,.25)' }}>© 2024 UAEPros. All rights reserved.</span>
          <div style={{ display: 'flex', gap: 16 }}>
            {['privacy','terms','contact'].map(p => (
              <span key={p} onClick={() => { setPage(p); window.scrollTo({ top: 0 }) }} style={{ fontSize: '.78rem', color: 'rgba(255,255,255,.25)', cursor: 'pointer', textTransform: 'capitalize' }}>{p.charAt(0).toUpperCase() + p.slice(1)}</span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

// ── CTA Box ──
function CTABox({ h, sub, btn1, btn2, onClick1, onClick2 }) {
  return (
    <div className="an an-scale" style={{
      background: 'linear-gradient(135deg,#0a1628 0%,#0f1e35 50%,#162a4a 100%)',
      borderRadius: 24, padding: 'clamp(40px,6vw,64px) clamp(24px,5vw,56px)',
      textAlign: 'center', position: 'relative', overflow: 'hidden',
      border: '1px solid rgba(37,99,235,.2)'
    }}>
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 25% 50%,rgba(37,99,235,.22),transparent 60%),radial-gradient(ellipse at 75% 50%,rgba(14,165,233,.12),transparent 60%)', pointerEvents: 'none' }}></div>
      <h2 style={{ fontFamily: 'Manrope', fontSize: 'clamp(1.8rem,3.2vw,2.8rem)', fontWeight: 900, color: '#fff', marginBottom: 14, position: 'relative' }} dangerouslySetInnerHTML={{ __html: h }} />
      {sub && <p style={{ fontSize: '1rem', color: 'rgba(255,255,255,.6)', maxWidth: 520, margin: '0 auto 28px', lineHeight: 1.75, position: 'relative' }}>{sub}</p>}
      <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap', position: 'relative' }}>
        <button onClick={onClick1} style={{ display: 'inline-flex', alignItems: 'center', gap: 7, fontWeight: 700, borderRadius: 100, cursor: 'pointer', fontSize: '1rem', padding: '15px 36px', background: '#fff', color: '#0d1b2a', border: 'none', transition: 'all .2s' }}>{btn1}</button>
        {btn2 && <button onClick={onClick2} style={{ display: 'inline-flex', alignItems: 'center', gap: 7, fontWeight: 700, borderRadius: 100, cursor: 'pointer', fontSize: '1rem', padding: '15px 36px', border: '1.5px solid rgba(255,255,255,.35)', color: '#fff', background: 'rgba(255,255,255,.07)', transition: 'all .2s' }}>{btn2}</button>}
      </div>
    </div>
  )
}

// ── HOME PAGE ──
function HomePage({ setPage }) {
  useScrollReveal()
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
      <section style={{ position: 'relative', overflow: 'hidden', padding: '80px 0 72px', background: 'linear-gradient(160deg,#f0f7ff 0%,#fff 50%,#f8faff 100%)' }}>
        <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
          <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(circle,rgba(37,99,235,.12) 1.5px,transparent 1.5px)', backgroundSize: '28px 28px', maskImage: 'linear-gradient(to bottom right,transparent 15%,rgba(0,0,0,.4) 45%,rgba(0,0,0,.18) 80%,transparent)' }}></div>
          <div className="orb-pulse" style={{ position: 'absolute', top: -140, right: -100, width: 600, height: 600, borderRadius: '50%', background: 'radial-gradient(circle,rgba(37,99,235,.13) 0%,transparent 70%)' }}></div>
        </div>
        <div style={{ maxWidth: 1180, margin: '0 auto', padding: '0 24px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 52, alignItems: 'center' }} className="grid-cols-1 md:grid-cols-2">
            <div className="an an-up">
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 7, padding: '5px 14px 5px 8px', background: '#fff', border: '1px solid #e2e8f0', borderRadius: 100, fontSize: '.77rem', fontWeight: 600, color: '#334155', marginBottom: 20, boxShadow: '0 1px 2px rgba(15,23,42,.06)' }}>
                <span className="gpulse" style={{ width: 8, height: 8, borderRadius: '50%', background: '#16a34a', flexShrink: 0 }}></span>
                Built for UAE PRO operations &bull; Now live
              </div>
              <h1 style={{ fontFamily: 'Manrope, sans-serif', fontSize: 'clamp(2.2rem,4.5vw,3.6rem)', fontWeight: 900, lineHeight: 1.08, letterSpacing: '-.03em', color: '#0d1b2a', marginBottom: 20 }}>
                UAE compliance,<br />without the<br /><span style={{ color: '#2563eb' }}>spreadsheet chaos.</span>
              </h1>
              <p style={{ fontSize: '1.05rem', color: '#334155', lineHeight: 1.78, maxWidth: 490, marginBottom: 28 }}>
                UAEPros is the UAE PRO task management platform built for PRO service firms managing multiple clients and in-house compliance teams managing multiple entities.
              </p>
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 28 }}>
                <button className="btn-p" style={{ padding: '15px 36px', fontSize: '1rem' }} onClick={() => { setPage('pricing'); window.scrollTo({ top: 0 }) }}>Start Free Trial</button>
                <button className="btn-s" style={{ padding: '15px 36px', fontSize: '1rem' }} onClick={() => { setPage('demo'); window.scrollTo({ top: 0 }) }}>Book a 30-min Demo</button>
              </div>
              <p style={{ fontSize: '.78rem', color: '#94a3b8' }}>30-day free trial &middot; no credit card required</p>
            </div>

            {/* Dashboard visual */}
            <div className="an an-right" style={{ position: 'relative' }}>
              <div className="float-card" style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 20, boxShadow: '0 20px 60px rgba(15,23,42,.12)' }}>
                <div style={{ background: '#0f172a', padding: '12px 18px', borderRadius: '20px 20px 0 0', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 7, color: '#fff', fontFamily: 'Manrope', fontWeight: 700, fontSize: '.82rem' }}>
                    <div style={{ width: 20, height: 20, borderRadius: 5, background: '#2563eb', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '.7rem', fontWeight: 900, color: '#fff' }}>U</div>
                    UAEPros
                  </div>
                  <div style={{ display: 'flex', gap: 5 }}>
                    {['#ef4444','#f59e0b','#22c55e'].map(c => <div key={c} style={{ width: 8, height: 8, borderRadius: '50%', background: c }}></div>)}
                  </div>
                </div>
                <div style={{ padding: 14 }}>
                  <div style={{ fontSize: '.7rem', fontWeight: 600, color: '#64748b', marginBottom: 11 }}>My PRO Agency Dashboard</div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 9, marginBottom: 12 }}>
                    {[
                      { label: 'Active Tasks', val: '47', delta: '3 due today', c: '#2563eb' },
                      { label: 'Expiring Soon', val: '12', delta: 'Within 30 days', c: '#d97706' },
                      { label: 'Companies', val: '15', delta: '+1 this month', c: '#0d1b2a' },
                      { label: 'Employees', val: '234', delta: '+8 this month', c: '#0d1b2a' },
                    ].map(s => (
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
                    ].map(t => (
                      <div key={t.label} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 11px', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 8, fontSize: '.72rem' }}>
                        <span style={{ color: '#0f172a', fontWeight: 500 }}>{t.label}</span>
                        <span style={{ padding: '2px 8px', borderRadius: 4, fontSize: '.62rem', fontWeight: 700, background: t.sc, color: t.st }}>{t.status}</span>
                      </div>
                    ))}
                  </div>
                  <div style={{ background: '#eff6ff', border: '1px solid #dbeafe', borderRadius: 8, padding: '9px 11px', display: 'flex', alignItems: 'center', gap: 8, fontSize: '.72rem', color: '#1d4ed8', fontWeight: 600 }}>
                    <Icons.Bell /> 3 Emirates IDs expiring within 14 days. Review now.
                  </div>
                </div>
              </div>
              {/* Floating badge */}
              <div style={{ position: 'absolute', top: -14, right: -14, background: '#fff', border: '1px solid #e2e8f0', borderRadius: 16, padding: '10px 14px', boxShadow: '0 8px 24px rgba(15,23,42,.10)' }}>
                <div style={{ fontFamily: 'Manrope', fontSize: '1.4rem', fontWeight: 900, color: '#2563eb' }}>30-Day</div>
                <div style={{ fontSize: '.68rem', color: '#64748b' }}>Free Trial. No Card.</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STAT ROW */}
      <section style={{ padding: '0 0 40px' }}>
        <div style={{ maxWidth: 1180, margin: '0 auto', padding: '0 24px' }}>
          <div className="an an-up" style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', border: '1px solid #e2e8f0', borderRadius: 16, overflow: 'hidden', background: '#fff' }}>
            {[
              { num: '10+', label: 'UAE Government Entities Supported' },
              { num: '500+', label: 'Documents Tracked and Renewed' },
              { num: '30', label: 'Day Free Trial. No Credit Card.' },
              { num: 'Zero', label: 'Missed Renewals Reported by Users' },
            ].map((s, i) => (
              <div key={i} style={{ padding: '28px 20px', borderRight: i < 3 ? '1px solid #e2e8f0' : 'none', textAlign: 'center' }}>
                <div style={{ fontFamily: 'Manrope', fontSize: '2.3rem', fontWeight: 900, color: '#2563eb', lineHeight: 1, marginBottom: 5 }}>{s.num}</div>
                <div style={{ fontSize: '.82rem', color: '#334155', lineHeight: 1.4 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHO IT'S FOR */}
      <section style={{ padding: '80px 0', background: '#f8fafc' }}>
        <div style={{ maxWidth: 1180, margin: '0 auto', padding: '0 24px' }}>
          <div className="an an-up" style={{ textAlign: 'center', marginBottom: 48 }}>
            <h2 style={{ fontFamily: 'Manrope', fontSize: 'clamp(1.75rem,3.2vw,2.5rem)', fontWeight: 800, lineHeight: 1.15, letterSpacing: '-.018em', color: '#0d1b2a', marginBottom: 12 }}>
              Who are you managing <span style={{ color: '#2563eb' }}>compliance for?</span>
            </h2>
            <p style={{ fontSize: 'clamp(.97rem,1.5vw,1.08rem)', color: '#334155', lineHeight: 1.78, maxWidth: 580, margin: '0 auto' }}>UAEPros is built around two core workflows. Choose your use case to see how the platform works for you.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
            {[
              {
                icon: <Icons.Users />, title: 'For In-House Compliance Teams', page: 'solutions',
                desc: 'You manage visas, licences and renewals across your group\'s legal entities on mainland, free zone and offshore. Consolidate every entity in one dashboard, with audit-ready evidence for HR, finance and leadership.',
                feats: ['Multi-entity consolidated view', 'Automated expiry alerts', 'Audit-ready document management', 'HR and finance reporting'],
              },
              {
                icon: <Icons.Building />, title: 'For PRO Service Firms', page: 'solutions',
                desc: 'You manage compliance for multiple client companies including MOHRE, ICA, GDRFA and DED. Track every client, every employee and every renewal, with a branded client portal that stops the WhatsApp status requests.',
                feats: ['Branded client portal per company', 'Isolated data per client', 'Real-time task tracking', 'Multi-client reporting'],
              },
            ].map(w => (
              <div key={w.title} className="an an-up" onClick={() => { setPage(w.page); window.scrollTo({ top: 0 }) }} style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 24, padding: '36px 32px', cursor: 'pointer', transition: 'all .22s', position: 'relative', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 4, background: 'linear-gradient(90deg,#60a5fa,#2563eb)' }}></div>
                <div style={{ width: 52, height: 52, borderRadius: 14, background: '#eff6ff', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 18, color: '#2563eb' }}>{w.icon}</div>
                <h3 style={{ fontFamily: 'Manrope', fontWeight: 800, fontSize: '1.3rem', color: '#0d1b2a', marginBottom: 10 }}>{w.title}</h3>
                <p style={{ fontSize: '.9rem', color: '#334155', lineHeight: 1.75, marginBottom: 16 }}>{w.desc}</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {w.feats.map(f => <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 9, fontSize: '.83rem', color: '#334155' }}><div style={{ width: 6, height: 6, borderRadius: '50%', background: '#2563eb', flexShrink: 0 }}></div>{f}</div>)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ENTITIES */}
      <section style={{ padding: '80px 0' }}>
        <div style={{ maxWidth: 1180, margin: '0 auto', padding: '0 24px' }}>
          <div className="an an-up" style={{ textAlign: 'center', marginBottom: 48 }}>
            <h2 style={{ fontFamily: 'Manrope', fontSize: 'clamp(1.75rem,3.2vw,2.5rem)', fontWeight: 800, color: '#0d1b2a', marginBottom: 12 }}>Every UAE government entity, <span style={{ color: '#2563eb' }}>pre-configured.</span></h2>
            <p style={{ fontSize: 'clamp(.97rem,1.5vw,1.08rem)', color: '#334155', lineHeight: 1.78, maxWidth: 580, margin: '0 auto' }}>Task types for all major UAE government bodies. No setup needed. Start tracking on day one.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16 }}>
            {entities.map(([name, desc], i) => (
              <div key={name} className={`an an-up d${i + 1}`} style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 16, padding: '20px', textAlign: 'center', transition: 'all .22s' }}>
                <div style={{ fontFamily: 'Manrope', fontSize: '1.1rem', fontWeight: 800, color: '#2563eb', marginBottom: 6 }}>{name}</div>
                <p style={{ fontSize: '.82rem', color: '#334155' }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '48px 0' }}>
        <div style={{ maxWidth: 1180, margin: '0 auto', padding: '0 24px' }}>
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
      <section style={{ padding: '80px 0', background: '#f8fafc' }}>
        <div style={{ maxWidth: 820, margin: '0 auto', padding: '0 24px' }}>
          <div className="an an-up" style={{ textAlign: 'center', marginBottom: 40 }}>
            <h2 style={{ fontFamily: 'Manrope', fontSize: 'clamp(1.75rem,3.2vw,2.5rem)', fontWeight: 800, color: '#0d1b2a', marginBottom: 12 }}>Frequently Asked Questions</h2>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {faqs.map(([q, a], i) => (
              <div key={i} className={`faq-item${openFaq === i ? ' op' : ''}`} style={{ background: '#fff', border: `1.5px solid ${openFaq === i ? 'rgba(37,99,235,.4)' : '#e2e8f0'}`, borderRadius: 11, overflow: 'hidden' }}>
                <div onClick={() => setOpenFaq(openFaq === i ? -1 : i)} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 20px', cursor: 'pointer', fontWeight: 600, fontSize: '.93rem', color: '#0d1b2a', gap: 12, userSelect: 'none' }}>
                  <span>{q}</span>
                  <span style={{ color: '#2563eb', fontSize: '.75rem', transition: 'transform .22s', transform: openFaq === i ? 'rotate(180deg)' : 'none', flexShrink: 0 }}>&#9660;</span>
                </div>
                <div className="faq-body">
                  <p style={{ padding: '0 20px 16px', fontSize: '.87rem', color: '#334155', lineHeight: 1.75 }}>{a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

// ── PRICING PAGE ──
function PricingPage({ setPage }) {
  useScrollReveal()
  const plans = [
    {
      name: 'Starter', desc: 'For small PRO firms or in-house teams just getting started.', price: 'AED 299', per: '/month',
      feats: ['Up to 5 companies', 'Up to 50 employees', 'Task management', 'Document storage', 'Expiry alerts', 'Email support'],
      cta: 'Start Free Trial', featured: false,
    },
    {
      name: 'Professional', desc: 'For growing PRO firms managing multiple clients and teams.', price: 'AED 799', per: '/month', badge: 'Most Popular',
      feats: ['Up to 25 companies', 'Up to 300 employees', 'Everything in Starter', 'Branded client portal', 'WhatsApp alerts', 'Advanced reports', 'Priority support', 'Excel import/export'],
      cta: 'Start Free Trial', featured: true,
    },
    {
      name: 'Enterprise', desc: 'For large holding groups and agencies with complex needs.', price: 'Custom', per: '',
      feats: ['Unlimited companies', 'Unlimited employees', 'Everything in Professional', 'Custom integrations', 'Dedicated account manager', 'SLA guarantee', 'Custom reporting'],
      cta: 'Contact Sales', featured: false,
    },
  ]
  return (
    <div>
      <PageHero breadcrumb={<><span>Home</span><span style={{ color: '#2563eb' }}>/</span><span>Pricing</span></>} chip="Pricing" h1="Pricing that scales with<br/><span style='color:#2563eb'>your operation.</span>" lead="Start free. Pay as you grow. No contracts, no hidden fees. Cancel anytime." />
      <section style={{ padding: '80px 0' }}>
        <div style={{ maxWidth: 1180, margin: '0 auto', padding: '0 24px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 20 }}>
            {plans.map(p => (
              <div key={p.name} className="an an-up" style={{
                background: p.featured ? 'linear-gradient(145deg,#2563eb,#1e40af)' : '#fff',
                border: p.featured ? 'none' : '1px solid #e2e8f0',
                borderRadius: 24, padding: '32px 28px', position: 'relative',
                boxShadow: p.featured ? '0 12px 40px rgba(37,99,235,.38)' : 'none',
                transition: 'all .22s'
              }}>
                {p.badge && <div style={{ position: 'absolute', top: -12, left: '50%', transform: 'translateX(-50%)', background: p.featured ? '#fff' : '#2563eb', color: p.featured ? '#2563eb' : '#fff', padding: '3px 14px', borderRadius: 100, fontSize: '.72rem', fontWeight: 700 }}>{p.badge}</div>}
                <div style={{ fontFamily: 'Manrope', fontWeight: 700, fontSize: '1.05rem', color: p.featured ? '#fff' : '#0d1b2a', marginBottom: 6 }}>{p.name}</div>
                <div style={{ fontSize: '.83rem', color: p.featured ? 'rgba(255,255,255,.75)' : '#334155', marginBottom: 20, lineHeight: 1.6 }}>{p.desc}</div>
                <div style={{ marginBottom: 6 }}>
                  <span style={{ fontFamily: 'Manrope', fontSize: '2.6rem', fontWeight: 900, color: p.featured ? '#fff' : '#0d1b2a', lineHeight: 1 }}>{p.price}</span>
                  <span style={{ fontSize: '.82rem', color: p.featured ? 'rgba(255,255,255,.65)' : '#64748b' }}>{p.per}</span>
                </div>
                {p.price !== 'Custom' && <div style={{ fontSize: '.78rem', color: p.featured ? 'rgba(255,255,255,.55)' : '#64748b', marginBottom: 20 }}>30-day free trial included</div>}
                <div style={{ borderTop: `1px solid ${p.featured ? 'rgba(255,255,255,.2)' : '#e2e8f0'}`, paddingTop: 20, marginBottom: 20, display: 'flex', flexDirection: 'column', gap: 9 }}>
                  {p.feats.map(f => (
                    <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 9, fontSize: '.85rem', color: p.featured ? 'rgba(255,255,255,.85)' : '#334155' }}>
                      <div style={{ width: 18, height: 18, borderRadius: '50%', background: p.featured ? 'rgba(255,255,255,.2)' : '#dcfce7', display: 'flex', alignItems: 'center', justifyContent: 'center', color: p.featured ? '#fff' : '#16a34a', flexShrink: 0, fontSize: '.6rem' }}>
                        <Icons.Check />
                      </div>
                      {f}
                    </div>
                  ))}
                </div>
                <button onClick={() => { setPage(p.name === 'Enterprise' ? 'contact' : 'demo'); window.scrollTo({ top: 0 }) }} style={{
                  width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7,
                  fontWeight: 700, borderRadius: 100, cursor: 'pointer', fontSize: '.9rem', padding: '12px 26px',
                  background: p.featured ? '#fff' : 'linear-gradient(135deg,#3b82f6,#2563eb,#1d4ed8)',
                  color: p.featured ? '#2563eb' : '#fff', border: 'none',
                  boxShadow: p.featured ? 'none' : '0 4px 16px rgba(37,99,235,.4)',
                }}>{p.cta}</button>
              </div>
            ))}
          </div>
          <p style={{ textAlign: 'center', fontSize: '.82rem', color: '#64748b', marginTop: 20 }}>All plans include a 30-day free trial. No credit card required to start.</p>
        </div>
      </section>
      <section style={{ padding: '48px 0' }}><div style={{ maxWidth: 1180, margin: '0 auto', padding: '0 24px' }}><CTABox h="Start your 30-day free trial <span style='color:#93c5fd'>today.</span>" sub="No credit card. No contract. Set up in under 10 minutes." btn1="Start Free Trial" btn2="Talk to Sales" onClick1={() => { setPage('demo'); window.scrollTo({ top: 0 }) }} onClick2={() => { setPage('contact'); window.scrollTo({ top: 0 }) }} /></div></section>
      <MiniFooter setPage={setPage} />
    </div>
  )
}

// ── ABOUT PAGE ──
function AboutPage({ setPage }) {
  useScrollReveal()
  return (
    <div>
      <PageHero breadcrumb={<><span>Home</span><span style={{ color: '#2563eb' }}>/</span><span>About Us</span></>} chip="About UAEPros" h1="Built in the UAE,<br/><span style='color:#2563eb'>for the UAE.</span>" lead="We built UAEPros because UAE PRO operations are unlike anything else. Generic project management tools don't handle them properly." />
      <section style={{ padding: '80px 0' }}>
        <div style={{ maxWidth: 1180, margin: '0 auto', padding: '0 24px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48, alignItems: 'start' }}>
            <div className="an an-left">
              <h2 style={{ fontFamily: 'Manrope', fontWeight: 800, fontSize: '1.8rem', color: '#0d1b2a', marginBottom: 16 }}>We built the tool we wished existed.</h2>
              <p style={{ fontSize: '.95rem', color: '#334155', lineHeight: 1.8, marginBottom: 16 }}>UAEPros was built to solve a real problem experienced by UAE PRO professionals and in-house compliance teams every day: managing complex government compliance workflows across multiple companies with no purpose-built tool to do it.</p>
              <p style={{ fontSize: '.95rem', color: '#334155', lineHeight: 1.8, marginBottom: 24 }}>The government entities, the document types, the multi-entity structures are specific to the UAE, and no generic project management tool handles them properly. So we built one that does.</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
                {[
                  'Eliminate the spreadsheet chaos from UAE PRO compliance operations.',
                  'Give PRO professionals complete visibility into every company, employee and document.',
                  'Build a platform that understands UAE government workflows natively.',
                  'Help PRO firms deliver a better client experience through transparency and technology.',
                ].map(m => (
                  <div key={m} style={{ display: 'flex', gap: 11, alignItems: 'flex-start', padding: '10px 0', borderBottom: '1px solid #e2e8f0' }}>
                    <div style={{ width: 7, height: 7, borderRadius: '50%', background: '#2563eb', marginTop: 7, flexShrink: 0 }}></div>
                    <p style={{ fontSize: '.88rem', color: '#334155' }}>{m}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="an an-right">
              <div style={{ background: '#0f172a', borderRadius: 24, padding: '36px 40px', marginBottom: 16 }}>
                <div style={{ fontSize: '.72rem', fontWeight: 700, letterSpacing: '.1em', textTransform: 'uppercase', color: 'rgba(37,99,235,.8)', marginBottom: 12 }}>Our Vision</div>
                <h3 style={{ fontFamily: 'Manrope', fontWeight: 800, fontSize: '1.3rem', color: '#fff', lineHeight: 1.45, marginBottom: 14 }}>To become the operating system for UAE PRO compliance — the platform every PRO professional opens first every morning.</h3>
                <p style={{ fontSize: '.88rem', color: 'rgba(255,255,255,.55)', lineHeight: 1.75 }}>We're building toward a UAE where no business misses a visa renewal, no PRO firm loses a client due to poor visibility and every compliance professional has the tools they need to do excellent work.</p>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                {[
                  { icon: <Icons.Flag />, title: 'UAE-First', desc: 'Every workflow built around UAE government entities.' },
                  { icon: <Icons.Bolt />, title: 'Fast to Launch', desc: 'Set up in under 10 minutes. No implementation needed.' },
                  { icon: <Icons.Lock />, title: 'Secure', desc: 'Encrypted data with role-based access control.' },
                  { icon: <Icons.Phone />, title: 'Real Support', desc: 'Real support from people who understand UAE PRO.' },
                ].map(c => (
                  <div key={c.title} style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 16, transition: 'all .22s' }}>
                    <div style={{ width: 38, height: 38, borderRadius: 10, background: '#eff6ff', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 10, color: '#2563eb' }}>{c.icon}</div>
                    <div style={{ fontFamily: 'Manrope', fontWeight: 700, fontSize: '.88rem', color: '#0d1b2a', marginBottom: 4 }}>{c.title}</div>
                    <p style={{ fontSize: '.78rem', color: '#334155' }}>{c.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      <section style={{ padding: '48px 0' }}><div style={{ maxWidth: 1180, margin: '0 auto', padding: '0 24px' }}><CTABox h="Start running your PRO business<br/><span style='color:#93c5fd'>the smarter way.</span>" sub="Join UAE PRO firms and compliance teams using UAEPros. 30-day free trial, no credit card required." btn1="Start Free Trial" btn2="Talk to Us" onClick1={() => { setPage('pricing'); window.scrollTo({ top: 0 }) }} onClick2={() => { setPage('contact'); window.scrollTo({ top: 0 }) }} /></div></section>
      <MiniFooter setPage={setPage} />
    </div>
  )
}

// ── CONTACT PAGE ──
function ContactPage({ setPage }) {
  useScrollReveal()
  const [submitted, setSubmitted] = useState(false)
  return (
    <div>
      <PageHero breadcrumb={<><span>Home</span><span style={{ color: '#2563eb' }}>/</span><span>Contact</span></>} chip="Contact UAEPros" h1="Talk to a person who<br/><span style='color:#2563eb'>understands UAE PRO.</span>" lead="Questions before you sign up? Want to see the platform? Our team knows UAE compliance and is ready to help." />
      <section style={{ padding: '80px 0' }}>
        <div style={{ maxWidth: 1180, margin: '0 auto', padding: '0 24px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.6fr', gap: 48, alignItems: 'start' }}>
            <div className="an an-left">
              <h3 style={{ fontFamily: 'Manrope', fontWeight: 700, fontSize: '1.4rem', color: '#0d1b2a', marginBottom: 6 }}>Reach Out Directly</h3>
              <p style={{ fontSize: '.87rem', color: '#334155', marginBottom: 16, lineHeight: 1.65 }}>We respond to every enquiry. For urgent matters, WhatsApp or call us directly.</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
                {[
                  { icon: <Icons.Phone />, title: 'Phone', val: '+971 XX XXX XXXX', href: 'tel:+971000000000' },
                  { icon: <Icons.Mail />, title: 'Email', val: 'hello@uaepros.com', href: 'mailto:hello@uaepros.com' },
                  { icon: <Icons.Flag />, title: 'Location', val: 'Dubai, United Arab Emirates' },
                ].map(c => (
                  <div key={c.title} style={{ display: 'flex', gap: 13, alignItems: 'flex-start', padding: '14px 16px', background: '#fff', border: '1px solid #e2e8f0', borderRadius: 10 }}>
                    <div style={{ width: 36, height: 36, borderRadius: 9, background: '#eff6ff', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, color: '#2563eb' }}>{c.icon}</div>
                    <div>
                      <div style={{ fontSize: '.84rem', fontWeight: 600, color: '#0d1b2a', marginBottom: 2 }}>{c.title}</div>
                      {c.href ? <a href={c.href} style={{ fontSize: '.8rem', color: '#2563eb' }}>{c.val}</a> : <p style={{ fontSize: '.8rem', color: '#334155' }}>{c.val}</p>}
                    </div>
                  </div>
                ))}
              </div>
              <div onClick={() => { setPage('demo'); window.scrollTo({ top: 0 }) }} style={{ background: '#eff6ff', border: '1px solid #dbeafe', borderRadius: 16, padding: '20px', marginTop: 16, cursor: 'pointer' }}>
                <div style={{ fontFamily: 'Manrope', fontWeight: 700, fontSize: '1rem', color: '#0d1b2a', marginBottom: 6 }}>Book a 30-min Demo</div>
                <p style={{ fontSize: '.83rem', color: '#334155', marginBottom: 12 }}>See UAEPros with real UAE PRO scenarios.</p>
                <button className="btn-p" style={{ padding: '9px 20px', fontSize: '.82rem' }}>Book a Demo</button>
              </div>
            </div>
            <div className="an an-right">
              <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 24, padding: 32, boxShadow: '0 8px 24px rgba(15,23,42,.10)' }}>
                {!submitted ? (
                  <>
                    <h3 style={{ fontFamily: 'Manrope', fontWeight: 800, fontSize: '1.3rem', marginBottom: 5, color: '#0d1b2a' }}>Send Us a Message</h3>
                    <p style={{ fontSize: '.85rem', color: '#334155', marginBottom: 24, lineHeight: 1.65 }}>Fill in the form and we'll respond within 1 business day.</p>
                    <form onSubmit={e => { e.preventDefault(); setSubmitted(true) }}>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 14 }}>
                        <div><label style={{ display: 'block', fontSize: '.8rem', fontWeight: 600, color: '#0d1b2a', marginBottom: 5 }}>Full Name *</label><input required style={{ width: '100%', padding: '10px 13px', border: '1.5px solid #cbd5e1', borderRadius: 9, fontSize: '.86rem', color: '#0f172a', background: '#fff', outline: 'none' }} placeholder="Your name" /></div>
                        <div><label style={{ display: 'block', fontSize: '.8rem', fontWeight: 600, color: '#0d1b2a', marginBottom: 5 }}>Company *</label><input required style={{ width: '100%', padding: '10px 13px', border: '1.5px solid #cbd5e1', borderRadius: 9, fontSize: '.86rem', color: '#0f172a', background: '#fff', outline: 'none' }} placeholder="Your company" /></div>
                      </div>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 14 }}>
                        <div><label style={{ display: 'block', fontSize: '.8rem', fontWeight: 600, color: '#0d1b2a', marginBottom: 5 }}>Email *</label><input required type="email" style={{ width: '100%', padding: '10px 13px', border: '1.5px solid #cbd5e1', borderRadius: 9, fontSize: '.86rem', color: '#0f172a', background: '#fff', outline: 'none' }} placeholder="name@company.com" /></div>
                        <div><label style={{ display: 'block', fontSize: '.8rem', fontWeight: 600, color: '#0d1b2a', marginBottom: 5 }}>Phone</label><input style={{ width: '100%', padding: '10px 13px', border: '1.5px solid #cbd5e1', borderRadius: 9, fontSize: '.86rem', color: '#0f172a', background: '#fff', outline: 'none' }} placeholder="+971 XX XXX XXXX" /></div>
                      </div>
                      <div style={{ marginBottom: 14 }}><label style={{ display: 'block', fontSize: '.8rem', fontWeight: 600, color: '#0d1b2a', marginBottom: 5 }}>How can we help?</label><textarea style={{ width: '100%', padding: '10px 13px', border: '1.5px solid #cbd5e1', borderRadius: 9, fontSize: '.86rem', color: '#0f172a', background: '#fff', outline: 'none', resize: 'vertical' }} rows={4} placeholder="Tell us about your operation..." /></div>
                      <button type="submit" className="btn-p" style={{ width: '100%', justifyContent: 'center', padding: '13px 26px' }}>Send Message</button>
                    </form>
                  </>
                ) : (
                  <div style={{ textAlign: 'center', padding: '36px 20px' }}>
                    <div style={{ fontSize: '3rem', marginBottom: 12 }}>✅</div>
                    <h3 style={{ fontFamily: 'Manrope', fontWeight: 800, fontSize: '1.3rem', marginBottom: 9, color: '#0d1b2a' }}>Message received!</h3>
                    <p style={{ fontSize: '.9rem', color: '#334155', lineHeight: 1.75 }}>Our team will respond within 1 business day. For faster response, WhatsApp us on +971 XX XXX XXXX.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
      <MiniFooter setPage={setPage} />
    </div>
  )
}

// ── SIMPLE PAGES ──
function SimplePage({ setPage, title, breadcrumb, children }) {
  useScrollReveal()
  return (
    <div>
      <PageHero breadcrumb={breadcrumb} chip={title} h1={title} />
      <section style={{ padding: '80px 0' }}><div style={{ maxWidth: 820, margin: '0 auto', padding: '0 24px' }} className="an an-up">{children}</div></section>
      <MiniFooter setPage={setPage} />
    </div>
  )
}

// ── MAIN APP ──
export default function App() {
  const [page, setPage] = useState('home')

  const legalStyle = {
    h2: { fontFamily: 'Manrope', fontSize: '1.3rem', fontWeight: 700, color: '#0d1b2a', margin: '28px 0 10px' },
    p: { fontSize: '.9rem', color: '#334155', lineHeight: 1.8, marginBottom: 12 },
  }

  const renderPage = () => {
    switch (page) {
      case 'home': return <HomePage setPage={setPage} />
      case 'pricing': return <PricingPage setPage={setPage} />
      case 'about': return <AboutPage setPage={setPage} />
      case 'contact': return <ContactPage setPage={setPage} />
      case 'demo': return <ContactPage setPage={setPage} />
      case 'features':
      case 'solutions':
      case 'blog':
      case 'freetools':
      case 'casestudy':
        return (
          <SimplePage setPage={setPage} title={page.charAt(0).toUpperCase() + page.slice(1)} breadcrumb={<><span>Home</span><span style={{ color: '#2563eb' }}>/</span><span>{page.charAt(0).toUpperCase() + page.slice(1)}</span></>}>
            <div style={{ background: '#eff6ff', border: '1px solid #dbeafe', borderRadius: 16, padding: 32, textAlign: 'center' }}>
              <h3 style={{ fontFamily: 'Manrope', fontWeight: 800, fontSize: '1.4rem', color: '#0d1b2a', marginBottom: 12 }}>This page is fully built in the HTML version</h3>
              <p style={{ fontSize: '.9rem', color: '#334155', marginBottom: 20, lineHeight: 1.75 }}>The complete {page} page with all content, tabs, filters and interactions is in the single-file HTML artifact. This React codebase provides the core structure, routing and components. Extend each page by importing the content from the HTML version into dedicated page components.</p>
              <button className="btn-p" onClick={() => { setPage('home'); window.scrollTo({ top: 0 }) }}>Back to Home</button>
            </div>
          </SimplePage>
        )
      case 'privacy':
        return (
          <SimplePage setPage={setPage} title="Privacy Policy" breadcrumb={<><span>Home</span><span style={{ color: '#2563eb' }}>/</span><span>Privacy Policy</span></>}>
            <div>
              <p style={legalStyle.p}><em>Last updated: December 2024</em></p>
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
          <SimplePage setPage={setPage} title="Terms of Service" breadcrumb={<><span>Home</span><span style={{ color: '#2563eb' }}>/</span><span>Terms of Service</span></>}>
            <div>
              <p style={legalStyle.p}><em>Last updated: December 2024</em></p>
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
      default: return <HomePage setPage={setPage} />
    }
  }

  return (
    <div>
      <Nav page={page} setPage={setPage} />
      {renderPage()}
    </div>
  )
}
