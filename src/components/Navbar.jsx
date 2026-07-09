import { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { HiOutlineMenu, HiOutlineX } from 'react-icons/hi'
import { FiPhoneCall } from 'react-icons/fi'
import './Navbar.css'

const links = [
  // { to: '/', label: 'मुख्यपृष्ठ' },
  { to: '/', label: 'Home' },
  { to: '/courses', label: 'कोर्सेस' },
  { to: '/test-series', label: 'टेस्ट सिरीज' },
  { to: '/demo-lectures', label: 'डेमो लेक्चर्स' },
  { to: '/notes', label: 'नोट्स' },
  { to: '/about', label: 'आमच्याबद्दल' },
  { to: '/feedback', label: 'Feedback' },
  { to: '/contact', label: 'संपर्क' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [])

  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <div className="container nav__inner">
        <NavLink to="/" className="nav__brand" onClick={() => setOpen(false)}>
          <span className="nav__brand-mark">MR</span>
          <span className="nav__brand-text">
            <strong>MPSC रणभूमी</strong>
            <small>ACADEMY</small>
          </span>
        </NavLink>

        <nav className="nav__links nav__links--desktop">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.to === '/'} className={({ isActive }) => `nav__link ${isActive ? 'is-active' : ''}`}>
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="nav__actions">
          <a href="tel:+918308523913" className="nav__call">
            <FiPhoneCall /> <span>8308523913</span>
          </a>
          <NavLink to="/contact" className="btn btn--gold btn--sm">
            प्रवेश घ्या
          </NavLink>
          <button className="nav__toggle" onClick={() => setOpen((v) => !v)} aria-label="मेनू उघडा">
            {open ? <HiOutlineX size={24} /> : <HiOutlineMenu size={24} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="nav__mobile">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.to === '/'} className={({ isActive }) => `nav__mobile-link ${isActive ? 'is-active' : ''}`} onClick={() => setOpen(false)}>
              {l.label}
            </NavLink>
          ))}
        </div>
      )}
    </header>
  )
}
