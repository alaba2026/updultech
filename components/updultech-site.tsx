import Image from 'next/image'
import { MobileNavigation } from '@/components/mobile-navigation'
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Code2,
  Megaphone,
  Monitor,
  Palette,
  Sparkles,
} from 'lucide-react'

const services = [
  {
    number: '01',
    icon: Code2,
    title: 'Web & digital solutions',
    description:
      'Thoughtful websites and web applications that help your business show up, stand out, and work better.',
    tags: ['Business websites', 'E-commerce', 'Web applications'],
  },
  {
    number: '02',
    icon: Palette,
    title: 'Brand & creative',
    description:
      'A distinctive visual identity, made consistent across every touchpoint your customers see.',
    tags: ['Brand identity', 'Graphic design', 'UI/UX'],
  },
  {
    number: '03',
    icon: Megaphone,
    title: 'Social & digital marketing',
    description:
      'Build a meaningful presence, connect with your audience, and make every campaign count.',
    tags: ['Social media', 'Content strategy', 'Campaigns'],
  },
  {
    number: '04',
    icon: BarChart3,
    title: 'Data & analytics',
    description:
      'Turn raw information into clear insights that make your next decision a smarter one.',
    tags: ['Data analysis', 'Dashboards', 'Research reporting'],
  },
  {
    number: '05',
    icon: Monitor,
    title: 'IT & technology',
    description:
      'Practical technical support and advice to keep your technology useful and reliable.',
    tags: ['IT consultancy', 'Technical support', 'Automation'],
  },
]

const projectSteps = [
  { number: '01', title: 'Tell us what you need', text: 'Share your idea, challenge, or goal. You do not need a finished brief to get started.' },
  { number: '02', title: 'Find the right solution', text: 'We talk through your needs and agree on a clear scope before work begins.' },
  { number: '03', title: 'Make it happen', text: 'We work together to deliver your solution and plan the next steps.' },
]

const clientTypes = [
  'Small businesses & startups',
  'Schools & institutions',
  'NGOs & community organisations',
  'Individuals & creative professionals',
]

const faqs = [
  { question: 'I am not sure which service I need. Can you help?', answer: 'Absolutely. Tell us what you are trying to achieve and we can talk through the options together.' },
  { question: 'Can I combine more than one service?', answer: 'Yes. The services are designed to work together, and we can shape a scope around your priorities.' },
  { question: 'How do we get started?', answer: 'Send us a short email about your idea or challenge. We will follow up to understand what you need and discuss a suitable next step.' },
  { question: 'Do you work with organisations as well as businesses?', answer: 'Yes. UpdulTech is set up to support businesses, startups, schools, NGOs, institutions, groups, and individuals.' },
]

export function UpdultechSite() {
  return (
    <main>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="UpdulTech home">
          <span className="brand-mark" aria-hidden="true"><span /></span>
          <span className="brand-name">updul<span>tech</span><small>INCORPORATIONS</small></span>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#services">Services</a>
          <a href="#process">How we work</a>
          <a href="#clients">Who we help</a>
          <a href="#faqs">FAQs</a>
        </nav>
        <div className="header-actions">
          <a className="header-cta" href="mailto:hello@updultech.com?subject=Project%20enquiry">Let&apos;s talk <ArrowUpRight size={16} /></a>
          <MobileNavigation />
        </div>
      </header>

      <section className="hero" id="home">
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-content">
          <div className="eyebrow hero-eyebrow"><span className="status-dot" /> DIGITAL, CREATIVE &amp; BUILT FOR GROWTH</div>
          <h1>Digital ideas,<br />made <span>useful.</span></h1>
          <p className="hero-copy">Web, design, marketing, and IT solutions that help your organisation move forward.</p>
          <div className="hero-actions">
            <a className="button button-lime" href="mailto:hello@updultech.com?subject=Project%20enquiry">Tell us what you need <ArrowUpRight size={17} /></a>
            <a className="text-link" href="#services">Find a service <ArrowDown size={15} /></a>
          </div>
          <p className="hero-trust-line">One partner for the next step in your growth.</p>
        </div>
        <div className="hero-media">
          <Image
            src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1400&q=85"
            alt="A small creative team sharing ideas around a laptop"
            fill
            priority
            sizes="(max-width: 640px) 86vw, 35vw"
            className="hero-photo"
          />
          <div className="hero-image-wash" aria-hidden="true" />
          <span className="hero-photo-label"><span /> PEOPLE FIRST. POSSIBILITY ALWAYS.</span>
          <span className="hero-photo-note">GOOD WORK<br />STARTS TOGETHER.</span>
        </div>
        <div className="hero-bottom"><span>INDEPENDENT THINKING. CONNECTED SOLUTIONS.</span><span>SCROLL TO EXPLORE <ArrowDown size={13} /></span></div>
      </section>

      <section className="intro section-wrap" id="main-content" tabIndex={-1}>
        <div className="section-kicker"><span>01</span><span className="kicker-line" /> A BETTER WAY FORWARD</div>
        <div className="intro-grid">
          <h2>Good ideas deserve<br />great <em>execution.</em></h2>
          <div className="intro-copy">
            <p>Growing in a digital world can mean juggling your website, brand, marketing, data, and technology all at once.</p>
            <p>UpdulTech brings those services together and shapes the work around what your business or organisation needs next.</p>
            <a className="inline-link" href="#services">Meet your digital partner <ArrowRight size={16} /></a>
          </div>
        </div>
        <div className="intro-photo">
          <Image
            src="https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1500&q=85"
            alt="A bright creative workspace set up for focused digital work"
            fill
            sizes="(max-width: 640px) 86vw, 78vw"
            className="intro-photo-image"
          />
          <div className="intro-photo-shade" aria-hidden="true" />
          <div className="intro-photo-caption"><span>IDEAS IN MOTION</span><span>FROM FIRST SKETCH TO WHAT&apos;S NEXT <ArrowUpRight size={15} /></span></div>
        </div>
        <div className="intro-note"><Sparkles size={17} /><span>TECHNOLOGY. CREATIVITY. GROWTH.</span><span className="note-rule" /><span>ONE PARTNER, MANY POSSIBILITIES.</span></div>
      </section>

      <section className="services-section" id="services">
        <div className="section-wrap">
          <div className="section-kicker"><span>02</span><span className="kicker-line" /> WHAT WE BRING TO THE TABLE</div>
          <div className="services-heading"><div><h2>What would you<br /><em>like to improve?</em></h2></div><p>Start with the area you need help with. We can also bring services together around one goal.</p></div>
          <div className="service-card-grid">
            {services.map(({ number, icon: Icon, title, description, tags }) => (
              <article className="service-card" key={number}>
                <div className="service-card-top"><span>{number}</span><span className="service-icon"><Icon size={21} strokeWidth={1.6} /></span></div>
                <h3>{title}</h3>
                <p>{description}</p>
                <div className="service-tags">{tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                <a className="service-card-link" href={`mailto:hello@updultech.com?subject=${encodeURIComponent(`Enquiry about ${title}`)}`} aria-label={`Ask about ${title}`}>Ask about this service <ArrowUpRight size={15} /></a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="approach-section section-wrap" id="process">
        <div className="section-kicker"><span>03</span><span className="kicker-line" /> A CLEAR WAY TO GET STARTED</div>
        <div className="approach-heading"><h2>From first idea<br /><em>to next step.</em></h2><p>No jargon or complicated process. We start by understanding your goal, then agree on the right work together.</p></div>
        <div className="process-grid">
          {projectSteps.map(({ number, title, text }) => (
            <article className="process-card" key={number}>
              <span className="process-number">{number}</span>
              <h3>{title}</h3><p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="client-section" id="clients">
        <div className="section-wrap client-layout">
          <div><div className="section-kicker"><span>04</span><span className="kicker-line" /> WHO WE WORK WITH</div><h2>Built around<br /><em>your context.</em></h2><p className="client-intro">Different organisations have different needs. We adapt the solution to your goals, people, and stage of growth.</p></div>
          <ul className="client-list">{clientTypes.map((client, index) => <li key={client}><span>0{index + 1}</span>{client}<ArrowUpRight size={16} /></li>)}</ul>
        </div>
      </section>

      <section className="faq-section section-wrap" id="faqs">
        <div className="section-kicker"><span>05</span><span className="kicker-line" /> GOOD TO KNOW</div>
        <div className="faq-layout"><div><h2>A few things<br /><em>you might ask.</em></h2><p>Still have a question? <a href="mailto:hello@updultech.com">Send us a note <ArrowUpRight size={14} /></a></p></div>
          <div className="faq-list">{faqs.map(({ question, answer }) => <details className="faq-item" key={question}><summary>{question}<span aria-hidden="true">+</span></summary><p>{answer}</p></details>)}</div>
        </div>
      </section>

      <section className="contact-section">
        <div className="contact-decoration" aria-hidden="true"><span /><span /><span /></div>
        <div className="contact-inner">
          <div className="section-kicker"><span>06</span><span className="kicker-line" /> READY WHEN YOU ARE</div>
          <div className="contact-grid"><h2>Not sure<br />where to <em>start?</em></h2><div className="contact-copy"><p>Tell us what you are trying to achieve. We&apos;ll help you work out the right next step, with no finished brief needed.</p><a className="button button-dark" href="mailto:hello@updultech.com?subject=Let%27s%20talk%20about%20my%20project">Talk through your idea <ArrowUpRight size={17} /></a></div></div>
          <div className="contact-email"><span>EMAIL THE TEAM</span><a href="mailto:hello@updultech.com">hello@updultech.com</a><span className="contact-response-note">A good first step is a few lines about your goal.</span></div>
        </div>
      </section>

      <footer className="site-footer">
        <a className="brand footer-brand" href="#home" aria-label="UpdulTech home"><span className="brand-mark" aria-hidden="true"><span /></span><span className="brand-name">updul<span>tech</span><small>INCORPORATIONS</small></span></a>
        <nav className="footer-nav" aria-label="Footer navigation"><a href="#services">Services</a><a href="#process">How we work</a><a href="#faqs">FAQs</a><a href="mailto:hello@updultech.com">Contact</a></nav>
        <span className="copyright">© {new Date().getFullYear()} UpdulTech Incorporations</span>
      </footer>
    </main>
  )
}
