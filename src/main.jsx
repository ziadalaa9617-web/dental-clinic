import React, { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Link, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import { ArrowDownRight, ArrowRight, ArrowUpRight, CalendarDays, Check, Clock3, HeartHandshake, MapPin, Menu, MessageCircle, Phone, ScanLine, ShieldCheck, Smile, Sparkles, Star, X } from 'lucide-react'
import './style.css'

const photo = (id, width) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${width}`
const pages = [['Home', '/'], ['Services', '/services'], ['About', '/about'], ['Contact', '/contact']]
const services = [
  [ShieldCheck, 'General dentistry', 'Checkups, cleanings, and gentle preventive care for every stage of life.'],
  [Sparkles, 'Cosmetic dentistry', 'Explore professional whitening, bonding, and veneers tailored to your smile.'],
  [ScanLine, 'Restorative dentistry', 'Restore comfort and function with fillings, crowns, and treatment planning.'],
  [Smile, 'Clear aligners', 'Explore a discreet approach to straightening your teeth with removable aligners.'],
  [HeartHandshake, 'Family dentistry', 'Unhurried visits that help children and adults feel at ease in the dental chair.'],
  [CalendarDays, 'Urgent dental visits', 'Get help assessing tooth pain, a broken tooth, or a lost filling.'],
]
const reviews = [
  ['I usually put off going to the dentist. The team explained what they were doing at every step, and I never felt rushed.', 'Maya R.', 'Routine checkup'],
  ['I wanted my smile to still feel like mine. They listened and talked me through what we could do before I made a decision.', 'Daniel K.', 'Cosmetic consultation'],
  ['My daughter was nervous walking in and wanted to show everyone her new toothbrush when we left.', 'Sophie L.', 'Family visit'],
]
const whatsapp = (import.meta.env.VITE_WHATSAPP_NUMBER || '').replace(/\D/g, '')

function Brand() {
  return <Link className="brand" to="/" aria-label="Willow Dental Studio home">
    <span className="brand-mark"><Smile size={23} strokeWidth={1.7} /></span>
    <span>willow<span className="brand-caption">DENTAL STUDIO</span></span>
  </Link>
}

function Header() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => { setOpen(false); window.scrollTo(0, 0) }, [pathname])
  return <header className="site-header">
    <div className="wrap header-inner">
      <Brand />
      <nav id="navigation" className={open ? 'nav open' : 'nav'} aria-label="Main navigation">
        {pages.map(([label, path]) => <NavLink key={path} end={path === '/'} onClick={() => setOpen(false)} to={path}>{label}</NavLink>)}
      </nav>
      <Link className="button primary header-cta" to="/contact#booking" onClick={() => setOpen(false)}><CalendarDays size={16} /> Book a visit</Link>
      <button className="menu-toggle" aria-expanded={open} aria-controls="navigation" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
    </div>
  </header>
}

function Intro({ label, title, children }) {
  return <div className="intro"><p className="eyebrow"><span />{label}</p><h1>{title}</h1><p>{children}</p></div>
}

function ServiceGrid({ all = false }) {
  return <div className="card-grid grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
    {services.slice(0, all ? 6 : 3).map(([Icon, title, description]) => <article className="service-card" key={title}>
      <span className="service-icon"><Icon size={25} strokeWidth={1.65} /></span>
      <h3>{title}</h3><p>{description}</p>
      <Link to={all ? `/contact?service=${encodeURIComponent(title)}#booking` : '/services'} aria-label={all ? `Book ${title.toLowerCase()}` : `Learn about ${title.toLowerCase()}`} className="round-link"><ArrowUpRight size={18} /></Link>
    </article>)}
  </div>
}

function Testimonials() {
  return <section className="section testimonials"><div className="wrap">
    <p className="eyebrow"><span />The patient experience</p><h2>A little more reason to smile.</h2>
    <p className="muted">Illustrative testimonials for this demo clinic.</p>
    <div className="card-grid grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {reviews.map(([quote, name, visit]) => <figure className="review" key={name}>
        <div className="stars" aria-label="5 out of 5 stars">{Array.from({ length: 5 }, (_, i) => <Star key={i} size={15} fill="currentColor" />)}</div>
        <blockquote>“{quote}”</blockquote><figcaption><strong>{name}</strong><span>{visit}</span></figcaption>
      </figure>)}
    </div>
  </div></section>
}

function Callout() {
  return <section className="wrap callout"><div><p className="eyebrow"><span />New patients welcome</p><h2>Let’s take care of your smile.</h2></div><Link className="button light" to="/contact#booking">Request a visit <ArrowRight size={18} /></Link></section>
}

function Home() {
  return <>
    <section className="wrap hero grid lg:grid-cols-2">
      <div className="hero-copy">
        <h1>A better kind<br className="desktop-break" /> of <em>dental visit.</em></h1>
        <p className="eyebrow hero-location"><MapPin size={15} aria-hidden="true" />Brooklyn Heights, New York</p>
        <p>Thoughtful dentistry in a space where you can feel at ease. From your first checkup to your next confident smile, we’re here for you.</p>
        <div className="actions"><Link className="button primary" to="/contact#booking">Book an appointment <ArrowRight size={18} /></Link><Link className="button secondary" to="/services">Explore services <ArrowDownRight size={17} /></Link></div>
        <div className="hero-note"><Check size={15} /> Now welcoming new patients</div>
      </div>
      <div className="hero-image">
        <img src={photo(3845810, 1400)} alt="Dental professional caring for a patient in a bright treatment room" fetchPriority="high" />
        <div className="image-caption"><span className="service-icon"><HeartHandshake size={20} /></span><span><strong>Care at your pace</strong><small>Time to ask questions and feel at ease</small></span></div>
      </div>
    </section>
    <div className="wrap feature-strip">
      <span><ShieldCheck /> Prevention-first care</span><span><ScanLine /> Digital imaging</span><span><HeartHandshake /> A gentle approach</span>
    </div>
    <section className="wrap section home-services"><div className="section-heading"><div><p className="eyebrow"><span />What we do</p><h2>Care for every smile.</h2></div><Link className="text-link" to="/services">View all services <ArrowUpRight size={17} /></Link></div><ServiceGrid /></section>
    <Testimonials /><Callout />
  </>
}

function Services() {
  return <><section className="wrap section page-section"><Intro label="Our services" title="Care for every smile.">From everyday checkups to longer-term treatment, we’ll explain your options and help you choose what feels right.</Intro><ServiceGrid all /></section><Callout /></>
}

function About() {
  return <><section className="wrap section about-grid grid gap-8 lg:grid-cols-2 lg:items-center">
    <div><Intro label="About Willow" title="Dentistry with room to breathe.">Willow is built around a simple idea: a dental visit should feel manageable. We make time for questions, explain what to expect, and check in with you along the way.</Intro><p className="muted">At your first visit, we’ll talk about your dental history and priorities before planning any treatment together. If you’re anxious about the chair, tell us how we can help.</p></div>
    <img className="about-image" src={photo(3845745, 1200)} alt="Dental care in a modern treatment room" />
  </section><Testimonials /><Callout /></>
}

function Booking({ service }) {
  const [status, setStatus] = useState('')
  const today = new Date()
  const minDate = [today.getFullYear(), today.getMonth() + 1, today.getDate()].map(part => String(part).padStart(2, '0')).join('-')

  function submit(event) {
    event.preventDefault()
    const form = event.currentTarget
    setStatus('Demo request recorded for this visit. No information was sent to a clinic.')
    form.reset()
  }

  return <form className="booking" id="booking" tabIndex={-1} aria-labelledby="booking-title" aria-describedby="booking-demo" onSubmit={submit}>
    <h2 id="booking-title">Request an appointment</h2>
    <div className="booking-demo" id="booking-demo"><strong>Portfolio Demo</strong><p>This form is for demonstration only. Your details stay on this page.</p></div>
    <p className="muted">Choose your preferred day and tell us how to reach you.</p>
    <div className="form-grid grid gap-4 sm:grid-cols-2">
      <label>Full name<input name="name" autoComplete="name" required onChange={() => setStatus('')} /></label>
      <label>Email address<input name="email" type="email" autoComplete="email" required onChange={() => setStatus('')} /></label>
      <label>Phone number<input name="phone" type="tel" autoComplete="tel" required onChange={() => setStatus('')} /></label>
      <label>Preferred date<input name="date" type="date" min={minDate} required onChange={() => setStatus('')} /></label>
      <label className="sm:col-span-2">Service<select name="service" required defaultValue={service} onChange={() => setStatus('')}><option value="" disabled>Select a service</option>{services.map(([, title]) => <option key={title}>{title}</option>)}</select></label>
    </div>
    <button className="button primary" type="submit">Request appointment <ArrowRight size={18} /></button>
    {status && <p className="success" role="status">{status}</p>}
  </form>
}

function Contact() {
  const { hash, search, key } = useLocation()
  const requestedService = new URLSearchParams(search).get('service')
  const service = services.some(([, title]) => title === requestedService) ? requestedService : ''
  useEffect(() => {
    if (hash !== '#booking') return
    const frame = requestAnimationFrame(() => {
      const booking = document.getElementById('booking')
      booking?.focus({ preventScroll: true })
      booking?.scrollIntoView({ block: 'start' })
    })
    return () => cancelAnimationFrame(frame)
  }, [hash, key])

  return <section className="wrap section page-section">
    <Intro label="Visit Willow" title="Let’s find a time.">Planning your first visit or coming back for a checkup? Start with an appointment request.</Intro>
    <div className="contact-grid grid gap-6 lg:grid-cols-[1fr_1.55fr]">
      <aside className="contact-info"><h2>Visit the studio</h2>
        <div><MapPin /><p><strong>Brooklyn Heights</strong><br />Brooklyn, NY · Demo location</p></div>
        <div><Clock3 /><p><strong>Sample office hours</strong><br />Mon–Fri, 9 am–6 pm</p></div>
        <div><Phone /><p><strong>Phone</strong><br />(718) 555-0142 · Demo number</p></div>
        {whatsapp && <a className="button primary" href={`https://wa.me/${whatsapp}?text=${encodeURIComponent('Hi Willow Dental Studio, I’d like to ask about booking a visit.')}`} target="_blank" rel="noopener noreferrer"><MessageCircle size={18} /> Chat on WhatsApp</a>}
      </aside><Booking key={search} service={service} />
    </div>
    <iframe title="Google Maps showing Brooklyn Heights, New York" className="map" src="https://maps.google.com/maps?q=Brooklyn%20Heights%2C%20Brooklyn%2C%20NY&z=14&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
  </section>
}

function Footer() {
  return <footer><div className="wrap footer-inner"><Brand /><nav aria-label="Footer navigation">{pages.map(([label, path]) => <Link to={path} key={path}>{label}</Link>)}</nav><small>© {new Date().getFullYear()} Willow Dental Studio · Demo clinic</small></div></footer>
}

function App() {
  const { pathname } = useLocation()
  useEffect(() => {
    const page = pages.find(([, path]) => pathname === path)
    document.title = page && pathname !== '/' ? `${page[0]} · Willow Dental Studio` : 'Willow Dental Studio · Brooklyn Heights'
  }, [pathname])
  return <><a className="skip-link" href="#main">Skip to content</a><Header /><main id="main"><Routes>
    <Route path="/" element={<Home />} /><Route path="/services" element={<Services />} /><Route path="/about" element={<About />} /><Route path="/contact" element={<Contact />} />
    <Route path="*" element={<section className="wrap section"><Intro label="Page unavailable" title="We couldn’t find that page.">Head back to the homepage to explore Willow Dental Studio.</Intro><Link className="button primary" to="/">Go home <ArrowRight size={18} /></Link></section>} />
  </Routes></main><Footer /></>
}

createRoot(document.getElementById('root')).render(<BrowserRouter><App /></BrowserRouter>)
