import { useState, useEffect, useRef } from 'react'
import { Icons } from './Icons'

export function useScrollReveal(triggerKey) {
  useEffect(() => {
    const revealVisible = () => {
      const vh = window.innerHeight || 800
      document.querySelectorAll('.an:not(.in)').forEach((el) => {
        const rect = el.getBoundingClientRect()
        if (rect.top <= vh + 120) {
          el.classList.add('in')
        }
      })
    }

    revealVisible()

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in')
            obs.unobserve(e.target)
          }
        })
      },
      { threshold: 0.01, rootMargin: '100px 0px 100px 0px' }
    )

    document.querySelectorAll('.an:not(.in)').forEach((el) => obs.observe(el))

    const fallback = setTimeout(() => {
      document.querySelectorAll('.an:not(.in)').forEach((el) => {
        const rect = el.getBoundingClientRect()
        if (rect.top <= (window.innerHeight || 800) + 200) {
          el.classList.add('in')
        }
      })
    }, 350)

    window.addEventListener('scroll', revealVisible, { passive: true })
    return () => {
      clearTimeout(fallback)
      window.removeEventListener('scroll', revealVisible)
      obs.disconnect()
    }
  }, [triggerKey])
}

export function Nav({ page, setPage }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobOpen, setMobOpen] = useState(false)
  const [trayTop, setTrayTop] = useState(70)
  const navRef = useRef(null)

  useEffect(() => {
    const updateLayout = () => {
      setScrolled(window.scrollY > 40)
      if (navRef.current) {
        setTrayTop(Math.max(0, Math.round(navRef.current.getBoundingClientRect().bottom)))
      }
    }
    updateLayout()
    window.addEventListener('scroll', updateLayout, { passive: true })
    window.addEventListener('resize', updateLayout)
    return () => {
      window.removeEventListener('scroll', updateLayout)
      window.removeEventListener('resize', updateLayout)
    }
  }, [mobOpen])

  useEffect(() => {
    if (!mobOpen) return
    const onKey = (e) => {
      if (e.key === 'Escape') setMobOpen(false)
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [mobOpen])

  const nav = (p) => {
    setPage(p)
    setMobOpen(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const navItems = [
    { label: 'Home', p: 'home' },
    { label: 'Features', p: 'features' },
    { label: 'Solutions', p: 'solutions' },
    { label: 'Pricing', p: 'pricing' },
    { label: 'Blog', p: 'blog' },
    { label: 'Free Tools', p: 'freetools' },
    { label: 'About', p: 'about' },
    { label: 'Contact', p: 'contact' },
  ]

  return (
    <header>
      {/* Topbar */}
      <div className="bg-slate-900 px-4 sm:px-6 py-2 flex items-center justify-between flex-wrap gap-x-4 gap-y-1">
        <div className="flex items-center gap-4 sm:gap-5 flex-wrap">
          <a href="tel:+971000000000" className="inline-flex items-center gap-1.5 text-xs sm:text-[0.8rem] text-slate-300 hover:text-white no-underline">
            <Icons.Phone size={14} /> +971 XX XXX XXXX
          </a>
          <a href="mailto:hello@uaepros.com" className="inline-flex items-center gap-1.5 text-xs sm:text-[0.8rem] text-slate-300 hover:text-white no-underline">
            <Icons.Mail size={14} /> hello@uaepros.com
          </a>
        </div>
        <span className="inline-flex items-center gap-1.5 text-xs text-slate-300">
          <Icons.Globe size={14} /> EN
        </span>
      </div>

      {/* Main Nav */}
      <nav
        ref={navRef}
        aria-label="Primary navigation"
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 900,
          height: 70,
          background: 'rgba(255,255,255,.97)',
          backdropFilter: 'blur(20px)',
          borderBottom: scrolled ? '1px solid #e2e8f0' : '1px solid #f1f5f9',
          boxShadow: scrolled ? '0 2px 8px rgba(15,23,42,.08)' : 'none',
          transition: 'all .22s',
        }}
      >
        <div className="max-w-[1180px] mx-auto px-4 sm:px-6 h-full flex items-center justify-between gap-2">
          {/* Brand */}
          <button
            type="button"
            onClick={() => nav('home')}
            className="flex items-center gap-2.5 bg-transparent border-0 p-0 cursor-pointer shrink-0"
            style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 900, color: '#0d1b2a' }}
          >
            <img src="/favicon.svg" alt="UAEPros logo" width="34" height="34" className="w-8 h-8 sm:w-[34px] sm:h-[34px] rounded-[9px]" />
            <span className="text-lg sm:text-xl tracking-tight">UAEPROS</span>
          </button>

          {/* Links - desktop */}
          <div className="hidden lg:flex items-center gap-0.5 ml-6">
            {navItems.map(({ label, p }) => (
              <button
                key={p}
                type="button"
                onClick={() => nav(p)}
                aria-current={page === p ? 'page' : undefined}
                style={{
                  padding: '8px 12px',
                  fontSize: '.86rem',
                  fontWeight: page === p ? 600 : 500,
                  color: page === p ? '#2563eb' : '#334155',
                  background: page === p ? '#eff6ff' : 'transparent',
                  borderRadius: 8,
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'all .2s',
                  whiteSpace: 'nowrap',
                }}
              >
                {label}
              </button>
            ))}
          </div>

          {/* CTAs */}
          <div className="ml-auto flex items-center gap-2">
            <a
              href="https://user.uaepros.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex btn-s no-underline"
              style={{ padding: '8px 18px', fontSize: '.82rem' }}
            >
              Log In
            </a>
            <button
              type="button"
              className="btn-p text-xs sm:text-[0.82rem] px-3.5 py-2 sm:px-5 sm:py-2.5"
              onClick={() => nav('demo')}
            >
              Book a Demo
            </button>
            <button
              type="button"
              aria-label={mobOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobOpen}
              className="flex lg:hidden items-center justify-center w-9 h-9 rounded-lg border border-slate-200 bg-white text-slate-900 cursor-pointer p-0"
              onClick={() => setMobOpen(!mobOpen)}
            >
              {mobOpen ? (
                <Icons.X size={18} />
              ) : (
                <span className="flex flex-col gap-1">
                  <span style={{ width: 18, height: 2, background: '#0d1b2a', borderRadius: 2, display: 'block' }} />
                  <span style={{ width: 18, height: 2, background: '#0d1b2a', borderRadius: 2, display: 'block' }} />
                  <span style={{ width: 18, height: 2, background: '#0d1b2a', borderRadius: 2, display: 'block' }} />
                </span>
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile & Tablet tray */}
      {mobOpen && (
        <div
          className="lg:hidden"
          style={{ position: 'fixed', top: trayTop, left: 0, right: 0, bottom: 0, background: '#fff', zIndex: 899, padding: '12px 20px 32px', overflowY: 'auto', borderTop: '1px solid #e2e8f0' }}
        >
          {navItems.map(({ label, p }) => (
            <button
              key={p}
              type="button"
              onClick={() => nav(p)}
              className="w-full text-left bg-transparent border-0 border-b border-slate-200 cursor-pointer"
              style={{
                padding: '14px 4px',
                fontWeight: 600,
                fontSize: '.96rem',
                color: page === p ? '#2563eb' : '#0f172a',
              }}
            >
              {label}
            </button>
          ))}
          <div className="flex flex-col sm:flex-row gap-3 mt-5">
            <a
              href="https://user.uaepros.com"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-s w-full sm:flex-1 no-underline"
            >
              Log In
            </a>
            <button type="button" className="btn-p w-full sm:flex-1" onClick={() => nav('demo')}>
              Book a Demo
            </button>
          </div>
        </div>
      )}
    </header>
  )
}

export function PageHero({ breadcrumb, chip, h1, lead, actions, onHome }) {
  return (
    <section className="py-10 sm:py-14 relative overflow-hidden border-b border-slate-200" style={{ background: 'linear-gradient(155deg,#f0f7ff 0%,#fff 60%,#f8fafc 100%)' }}>
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(circle,rgba(37,99,235,.1) 1px,transparent 1px)', backgroundSize: '22px 22px', opacity: .5, pointerEvents: 'none' }} />
      <div className="max-w-[1180px] mx-auto px-4 sm:px-6 relative">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs sm:text-[0.78rem] text-slate-500 mb-3.5 flex-wrap">
          {onHome ? (
            <>
              <button type="button" onClick={onHome} className="bg-transparent border-0 p-0 cursor-pointer text-slate-700 font-medium hover:text-blue-600">
                Home
              </button>
              <span style={{ color: '#2563eb' }}>/</span>
              <span>{breadcrumb}</span>
            </>
          ) : (
            breadcrumb
          )}
        </nav>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '5px 14px', borderRadius: 100, fontSize: '.72rem', fontWeight: 700, letterSpacing: '.08em', textTransform: 'uppercase', background: '#eff6ff', color: '#1d4ed8', marginBottom: 12 }}>
          {chip}
        </div>
        <h1 className="an an-up in" style={{ fontFamily: 'Manrope, sans-serif', fontSize: 'clamp(1.9rem, 4.5vw, 3.4rem)', fontWeight: 900, lineHeight: 1.08, letterSpacing: '-.03em', color: '#0d1b2a', marginBottom: 14 }} dangerouslySetInnerHTML={{ __html: h1 }} />
        {lead && <p className="an an-up in" style={{ fontSize: 'clamp(.95rem,1.5vw,1.08rem)', color: '#334155', lineHeight: 1.75, maxWidth: 620, marginBottom: actions ? 20 : 0 }}>{lead}</p>}
        {actions}
      </div>
    </section>
  )
}

export function CTABox({ h, sub, btn1, btn2, onClick1, onClick2 }) {
  return (
    <div
      className="an an-scale rounded-2xl sm:rounded-3xl text-center relative overflow-hidden"
      style={{
        background: 'linear-gradient(135deg,#0a1628 0%,#0f1e35 50%,#162a4a 100%)',
        padding: 'clamp(32px,6vw,64px) clamp(20px,5vw,56px)',
        border: '1px solid rgba(37,99,235,.2)',
      }}
    >
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 25% 50%,rgba(37,99,235,.22),transparent 60%),radial-gradient(ellipse at 75% 50%,rgba(14,165,233,.12),transparent 60%)', pointerEvents: 'none' }} />
      <h2 style={{ fontFamily: 'Manrope', fontSize: 'clamp(1.6rem,3.2vw,2.7rem)', fontWeight: 900, color: '#fff', marginBottom: 14, position: 'relative' }} dangerouslySetInnerHTML={{ __html: h }} />
      {sub && <p style={{ fontSize: '.98rem', color: 'rgba(255,255,255,.78)', maxWidth: 520, margin: '0 auto 28px', lineHeight: 1.75, position: 'relative' }}>{sub}</p>}
      <div className="flex flex-col sm:flex-row gap-3 justify-center items-center relative">
        <button type="button" onClick={onClick1} className="w-full sm:w-auto inline-flex items-center justify-center gap-2 font-bold rounded-full cursor-pointer text-base px-8 py-3.5 bg-white text-slate-900 border-0 transition-all hover:opacity-95">
          {btn1}
        </button>
        {btn2 && (
          <button type="button" onClick={onClick2} className="w-full sm:w-auto inline-flex items-center justify-center gap-2 font-bold rounded-full cursor-pointer text-base px-8 py-3.5 text-white transition-all" style={{ border: '1.5px solid rgba(255,255,255,.38)', background: 'rgba(255,255,255,.08)' }}>
            {btn2}
          </button>
        )}
      </div>
    </div>
  )
}

export function Footer({ setPage }) {
  const go = (p) => {
    setPage(p)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer style={{ background: '#0f172a', color: '#cbd5e1', borderTop: '1px solid rgba(255,255,255,.08)' }}>
      <div className="max-w-[1180px] mx-auto px-4 sm:px-6 py-10 sm:py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 lg:flex lg:justify-between lg:items-start lg:gap-10">
          {/* Brand Column */}
          <div className="lg:max-w-[270px]">
            <button type="button" onClick={() => go('home')} className="h-8 flex items-center gap-2.5 bg-transparent border-0 p-0 cursor-pointer mb-4" style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 900, fontSize: '1.15rem', color: '#fff' }}>
              <img src="/favicon.svg" alt="UAEPros logo" width="32" height="32" className="w-8 h-8 rounded-[8px]" />
              UAEPROS
            </button>
            <p className="text-sm text-slate-300 leading-relaxed mb-4">
              The UAE PRO compliance and workflow management platform built for PRO service firms and in-house compliance teams.
            </p>
            <div className="flex flex-col gap-2 text-xs sm:text-[0.82rem] text-slate-300">
              <span className="flex items-center gap-2"><Icons.MapPin size={15} /> Dubai, United Arab Emirates</span>
              <a href="tel:+971000000000" className="flex items-center gap-2 text-slate-300 hover:text-white no-underline"><Icons.Phone size={15} /> +971 XX XXX XXXX</a>
              <a href="mailto:hello@uaepros.com" className="flex items-center gap-2 text-slate-300 hover:text-white no-underline"><Icons.Mail size={15} /> hello@uaepros.com</a>
            </div>
          </div>

          {/* Platform */}
          <div>
            <div className="h-8 flex items-center font-bold text-sm text-white mb-4" style={{ fontFamily: 'Manrope, sans-serif' }}>Platform</div>
            <div className="flex flex-col items-start gap-2.5">
              {[
                { label: 'Home', p: 'home' },
                { label: 'Features', p: 'features' },
                { label: 'Solutions', p: 'solutions' },
                { label: 'Pricing', p: 'pricing' },
                { label: 'Book a Demo', p: 'demo' },
              ].map((item) => (
                <button key={item.p} type="button" onClick={() => go(item.p)} className="bg-transparent border-0 p-0 text-sm text-slate-300 hover:text-white cursor-pointer text-left">
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Resources */}
          <div>
            <div className="h-8 flex items-center font-bold text-sm text-white mb-4" style={{ fontFamily: 'Manrope, sans-serif' }}>Resources</div>
            <div className="flex flex-col items-start gap-2.5">
              {[
                { label: 'Blog & Guides', p: 'blog' },
                { label: 'Free PRO Tools', p: 'freetools' },
                { label: 'About UAEPros', p: 'about' },
                { label: 'Contact Support', p: 'contact' },
              ].map((item) => (
                <button key={item.p} type="button" onClick={() => go(item.p)} className="bg-transparent border-0 p-0 text-sm text-slate-300 hover:text-white cursor-pointer text-left">
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* UAE Entities & Legal */}
          <div className="lg:max-w-[240px]">
            <div className="h-8 flex items-center font-bold text-sm text-white mb-4" style={{ fontFamily: 'Manrope, sans-serif' }}>Supported Entities</div>
            <p className="text-xs sm:text-[0.83rem] text-slate-300 leading-relaxed mb-4">
              MOHRE, ICA, GDRFA, DED, ADGM, DIFC, CBUAE, JAFZA, DAFZA, SAIF Zone and Dubai South.
            </p>
            <div className="flex flex-col items-start gap-2">
              <button type="button" onClick={() => go('privacy')} className="bg-transparent border-0 p-0 text-xs sm:text-[0.83rem] text-slate-300 hover:text-white cursor-pointer">Privacy Policy</button>
              <button type="button" onClick={() => go('terms')} className="bg-transparent border-0 p-0 text-xs sm:text-[0.83rem] text-slate-300 hover:text-white cursor-pointer">Terms of Service</button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom copyright bar */}
      <div style={{ borderTop: '1px solid rgba(255,255,255,.09)' }} className="py-5">
        <div className="max-w-[1180px] mx-auto px-4 sm:px-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-center sm:text-left">
          <span className="text-xs text-slate-400">© 2026 UAEPros. All rights reserved.</span>
          <div className="flex gap-5">
            {[
              { label: 'Privacy Policy', p: 'privacy' },
              { label: 'Terms of Service', p: 'terms' },
              { label: 'Contact', p: 'contact' },
            ].map((item) => (
              <button key={item.p} type="button" onClick={() => go(item.p)} className="bg-transparent border-0 p-0 text-xs text-slate-400 hover:text-white cursor-pointer">
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
