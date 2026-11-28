'use client'

import { useState } from 'react'
import { Menu, X } from 'lucide-react'

const links = [
  ['Services', '#services'],
  ['How we work', '#process'],
  ['Who we help', '#clients'],
  ['FAQs', '#faqs'],
]

export function MobileNavigation() {
  const [open, setOpen] = useState(false)

  return (
    <div className="mobile-navigation">
      <button
        className="mobile-menu-toggle"
        type="button"
        aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={open}
        aria-controls="mobile-site-navigation"
        onClick={() => setOpen((current) => !current)}
      >
        {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
      </button>
      {open && (
        <nav className="mobile-menu-panel" id="mobile-site-navigation" aria-label="Mobile navigation">
          {links.map(([label, href]) => (
            <a href={href} key={href} onClick={() => setOpen(false)}>{label}</a>
          ))}
        </nav>
      )}
    </div>
  )
}
