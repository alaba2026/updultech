import Image from 'next/image'
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Code2,
  Compass,
  Lightbulb,
  Megaphone,
  Monitor,
  Palette,
  ShieldCheck,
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

const principles = [
  {
    icon: Lightbulb,
    title: 'Creative by nature',
    text: 'We look for fresh, practical ideas that make your brand easier to remember.',
  },
  {
    icon: ShieldCheck,
    title: 'Built on trust',
    text: 'Clear communication, dependable delivery, and care in every detail.',
  },
  {
    icon: Compass,
    title: 'Focused on your growth',
    text: 'Solutions shaped around your goals today, with room to grow tomorrow.',
  },
]

export function UpdultechSite() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="UpdulTech home">
          <span className="brand-mark" aria-hidden="true"><span /></span>
          <span className="brand-name">updul<span>tech</span><small>INCORPORATIONS</small></span>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#services">What we do</a>
          <a href="#about">Why UpdulTech</a>
          <a href="#approach">Our approach</a>
        </nav>
        <a className="header-cta" href="mailto:hello@updultech.com">Let&apos;s talk <ArrowUpRight size={16} /></a>
      </header>

      <section className="hero" id="home">
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-content">
          <div className="eyebrow hero-eyebrow"><span className="status-dot" /> DIGITAL, CREATIVE &amp; BUILT FOR GROWTH</div>
          <h1>Make your next<br />move <span>matter.</span></h1>
          <p className="hero-copy">We bring technology and creativity together to help ambitious businesses move forward.</p>
          <div className="hero-actions">
            <a className="button button-lime" href="mailto:hello@updultech.com">Start a conversation <ArrowUpRight size={17} /></a>
            <a className="text-link" href="#services">Explore what we do <ArrowDown size={15} /></a>
          </div>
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

      <section className="intro section-wrap" id="about">
        <div className="section-kicker"><span>01</span><span className="kicker-line" /> A BETTER WAY FORWARD</div>
        <div className="intro-grid">
          <h2>Good ideas deserve<br />great <em>execution.</em></h2>
          <div className="intro-copy">
            <p>Growing a business in a digital world can feel like a lot to figure out. Your brand, your website, your marketing, your data — it all needs to work together.</p>
            <p>UpdulTech brings those pieces under one roof, so you can focus on what you do best while we help you build what comes next.</p>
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
          <div className="services-heading"><div><h2>Many skills.<br /><em>One direction.</em></h2></div><p>Connected services that help you show up, work smarter, and grow with confidence.</p></div>
          <div className="service-list">
            {services.map(({ number, icon: Icon, title, description, tags }) => (
              <article className="service-row" key={number}>
                <span className="service-number">{number}</span>
                <span className="service-icon"><Icon size={21} strokeWidth={1.6} /></span>
                <div className="service-main"><h3>{title}</h3><p>{description}</p></div>
                <div className="service-tags">{tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                <ArrowUpRight className="service-arrow" size={19} />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="approach-section section-wrap" id="approach">
        <div className="section-kicker"><span>03</span><span className="kicker-line" /> WHAT MAKES US DIFFERENT</div>
        <div className="approach-heading"><h2>Technology with<br /><em>a human touch.</em></h2><p>We believe great digital work starts with listening — and ends with a solution that makes a real difference to your day-to-day.</p></div>
        <div className="principle-grid">
          {principles.map(({ icon: Icon, title, text }, index) => (
            <article className="principle-card" key={title}>
              <div className="principle-top"><span>0{index + 1}</span><Icon size={21} strokeWidth={1.6} /></div>
              <h3>{title}</h3><p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="contact-section">
        <div className="contact-decoration" aria-hidden="true"><span /><span /><span /></div>
        <div className="contact-inner">
          <div className="section-kicker"><span>04</span><span className="kicker-line" /> YOUR NEXT CHAPTER STARTS HERE</div>
          <div className="contact-grid"><h2>Let&apos;s build<br />something <em>good.</em></h2><div className="contact-copy"><p>Have a project in mind, or just want to explore what&apos;s possible? We&apos;d love to hear from you.</p><a className="button button-dark" href="mailto:hello@updultech.com">Tell us what you&apos;re thinking <ArrowUpRight size={17} /></a></div></div>
          <div className="contact-email"><span>DROP US A NOTE</span><a href="mailto:hello@updultech.com">hello@updultech.com</a></div>
        </div>
      </section>

      <footer className="site-footer">
        <a className="brand footer-brand" href="#home" aria-label="UpdulTech home"><span className="brand-mark" aria-hidden="true"><span /></span><span className="brand-name">updul<span>tech</span><small>INCORPORATIONS</small></span></a>
        <p>Technology. Creativity. Growth.</p>
        <span className="copyright">© {new Date().getFullYear()} UpdulTech Incorporations</span>
      </footer>
    </main>
  )
}
