import { useEffect, useRef, useState } from 'react'
import { Droplet, Snowflake, House, Zap, Sparkles, WashingMachine, Bug, Phone, Search, Check, Plus, Menu, X, ZoomIn, MessageCircle, Mail, ArrowUp, PhoneCall, Handshake, Target, Rocket, Scissors, MousePointerClick, KeyRound, SlidersHorizontal, PenLine, ClipboardCheck, Clock, Wallet } from 'lucide-react'
import { me, hero, rotating, pages as allPages, facts, highlights, results, trades, steps, stepDetails, services, faqs, reviews, posts, audit, about, expertise, strategy, choice, behind, showBlog } from './data'
import BrandIcon from './BrandIcon'
import photo from './assets/anik.jpg'
import cutout from './assets/anik-cutout.webp'

const icons = { Plumbing: Droplet, HVAC: Snowflake, Roofing: House, Electrical: Zap, Cleaning: Sparkles, 'Appliance Repair': WashingMachine, 'Pest Control': Bug }
// Client Reviews only shows once there is a real review to show
const pages = allPages.filter(([id]) => (id !== 'reviews' || reviews.length) && (id !== 'blog' || showBlog))
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches

/* ---------- small helpers ---------- */

function usePage() {
  const read = () => {
    const h = location.hash.slice(1)
    if (h === 'results') return 'case-studies' // old address
    return h === 'how-i-run' || pages.some(([id]) => id === h) || (showBlog && posts.some(p => p.id === h)) ? h : 'home'
  }
  const [page, setPage] = useState(read)
  useEffect(() => {
    const go = () => { setPage(read()); scrollTo(0, 0) }
    addEventListener('hashchange', go)
    return () => removeEventListener('hashchange', go)
  }, [])
  useEffect(() => {
    const name = page === 'how-i-run' ? 'How I run Google Ads' : pages.find(([id]) => id === page)?.[1] || posts.find(p => p.id === page).title
    document.title = page === 'home' ? `${me.name} | Google Ads for local service businesses` : `${name} | ${me.name}`
  }, [page])
  return page
}

// Types one phrase, holds it, deletes it, then types the next
function Typed({ words }) {
  const [text, setText] = useState(words[0])
  useEffect(() => {
    if (calm()) return
    let w = 0, n = words[0].length, back = true, t
    const tick = () => {
      if (back) {
        n--
        if (n === 0) { back = false; w = (w + 1) % words.length }
      } else n++
      setText(words[w].slice(0, n))
      const full = !back && n === words[w].length
      if (full) back = true
      t = setTimeout(tick, full ? 2100 : back ? 32 : 68)
    }
    t = setTimeout(tick, 2100)
    return () => clearTimeout(t)
  }, [words])
  return (
    <span className="typed">
      <span className="sr">{words.join(' ')}</span>
      <span aria-hidden="true">{text}<i className="caret" /></span>
    </span>
  )
}

// Counts up from zero the first time it is seen
function Count({ value }) {
  const ref = useRef(null)
  const [, pre, num, post] = value.match(/^(\D*)([\d.]+)(.*)$/)
  const places = (num.split('.')[1] || '').length
  const [n, setN] = useState(num)
  useEffect(() => {
    if (calm()) return
    let raf
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      const t0 = performance.now()
      const run = t => {
        const p = Math.min((t - t0) / 1100, 1)
        setN((num * (1 - (1 - p) ** 3)).toFixed(places))
        if (p < 1) raf = requestAnimationFrame(run)
      }
      raf = requestAnimationFrame(run)
    }, { threshold: 0.6 })
    io.observe(ref.current)
    return () => { io.disconnect(); cancelAnimationFrame(raf) }
  }, [num, places])
  return <span ref={ref}>{pre}{n}{post}</span>
}

const Reply = () => <p className="reply"><Clock size={19} aria-hidden="true" />{me.reply}</p>

const Call = ({ children = 'Book a free call', className = '' }) => (
  <a className={`btn ${className}`} href="#contact"><Phone size={18} aria-hidden="true" />{children}</a>
)

/* ---------- header and footer ---------- */

function Header({ page }) {
  const [open, setOpen] = useState(false)
  const shut = () => setOpen(false)
  const link = id => <a href={`#${id}`} aria-current={page === id || (id === 'blog' && page.startsWith('blog-')) || (id === 'google-ads' && page === 'how-i-run') ? 'page' : undefined} onClick={shut}>{pages.find(p => p[0] === id)[1]}</a>
  useEffect(() => {
    const esc = e => e.key === 'Escape' && setOpen(false)
    addEventListener('keydown', esc)
    return () => removeEventListener('keydown', esc)
  }, [])
  return (
    <header className="top">
      <div className="wrap bar">
        <a className="logo" href="#home" aria-label="Anik Mahmood, home"><b>Anik</b> Mahmood</a>
        <nav id="menu" className={open ? 'open' : ''} aria-label="Main">
          {link('home')}{link('about')}
          {link('google-ads')}
          {link('case-studies')}{reviews.length > 0 && link('reviews')}{showBlog && link('blog')}{link('contact')}
        </nav>
        <a className="btn small" href="#contact" aria-label="Book a free call" onClick={shut}><Phone size={16} aria-hidden="true" /><span className="long">Book a free call</span><span className="short">Free call</span></a>
        <button className="burger" aria-expanded={open} aria-controls="menu" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  )
}

function Footer() {
  const social = [['linkedin', 'LinkedIn'], ['facebook', 'Facebook'], ['instagram', 'Instagram']]
  return (
    <footer>
      <div className="wrap foot">
        <div className="brand">
          <a className="logo" href="#home"><b>Anik</b> Mahmood</a>
          <p>Google Ads for plumbers, roofers, cleaners and other local service businesses that want more phone calls.</p>
          <Call />
        </div>
        <nav aria-label="Footer">
          <h2>Navigate</h2>
          {pages.filter(([id]) => id !== 'google-ads').map(([id, n]) => <a key={id} href={`#${id}`}>{n}</a>)}
        </nav>
        <nav aria-label="Services">
          <h2>Services</h2>
          <a href="#google-ads">Google Ads</a>
          <a href="#how-i-run">How I run Google Ads</a>
        </nav>
        <div>
          <h2>Connect</h2>
          <div className="social">{social.map(([id, n]) => <a key={id} href={me[id]} target="_blank" rel="noreferrer" aria-label={n} title={n}><BrandIcon name={id} /></a>)}</div>
          <h2>Contact</h2>
          <a className="reach" href={me.whatsapp} target="_blank" rel="noreferrer"><BrandIcon name="whatsapp" size={24} /><span><small>WhatsApp</small>{me.phoneShown}</span></a>
          <a className="reach" href={`mailto:${me.email}`}><Mail size={24} aria-hidden="true" /><span><small>Email</small>{me.email}</span></a>
        </div>
      </div>
      <p className="wrap copy"><span>Copyright © 2026 {me.name}. All rights reserved.</span></p>
    </footer>
  )
}

function ToTop() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const on = () => setShow(scrollY > 700)
    on()
    addEventListener('scroll', on, { passive: true })
    return () => removeEventListener('scroll', on)
  }, [])
  return show && <button className="totop" onClick={() => scrollTo({ top: 0, behavior: calm() ? 'auto' : 'smooth' })} aria-label="Back to top"><ArrowUp /></button>
}

/* ---------- home sections ---------- */

function Hero() {
  return (
    <section className="hero">
      <img className="face" src={photo} alt="Anik Mahmood in a black suit and tie" width="1100" height="1100" />
      <div className="wrap">
        <div className="say">
          <h1>Your local business needs more <Typed words={rotating} /></h1>
          <p className="hook">{hero.hook}</p>
          <p className="lead">{hero.text}</p>
          <ul className="ticks">{hero.points.map(t => <li key={t}><Check size={15} strokeWidth={4} aria-hidden="true" />{t}</li>)}</ul>
          <div className="row">
            <Call />
            <a className="btn line" href="#case-studies">See case studies</a>
          </div>
          <div className="crowd">
            <ul aria-label="Trades I work with">{Object.keys(trades).map(t => { const I = icons[t]; return <li key={t} title={t}><I size={20} aria-hidden="true" /><span className="sr">{t}</span></li> })}</ul>
            <p><b>{facts[1][0]} projects</b> completed<small>Google Ads for home service trades</small></p>
          </div>
        </div>
        <div className="cards">
          <dl className="facts">{facts.map(([n, t]) => <div key={t}><dt>{t}</dt><dd>{n}</dd></div>)}</dl>
          <div className="who"><b>{me.name}</b><span>{me.role}</span><a href="#about">More about me</a></div>
        </div>
      </div>
    </section>
  )
}

// Circles that spread out like a ringing phone
const Rings = () => (
  <svg className="rings" viewBox="0 0 800 800" aria-hidden="true">{[90, 160, 230, 300, 370].map(r => <circle key={r} cx="400" cy="400" r={r} />)}</svg>
)

function Trades() {
  const list = Object.keys(trades)
  return (
    <div className="tapes" aria-label={`Trades I work with: ${list.join(', ')}`} role="img">
      <div className="tape"><div className="slide">{[0, 1, 2, 3].map(k => <span key={k}>{list.map(t => { const I = icons[t]; return <b key={t}><I size={24} />{t}</b> })}</span>)}</div></div>
      <div className="tape under"><div className="slide">{[0, 1, 2, 3].map(k => <span key={k}>{list.map(t => <em key={t}><Search size={18} />{trades[t].q}</em>)}</span>)}</div></div>
    </div>
  )
}

function Numbers() {
  return (
    <section className="numbers">
      <div className="wrap">
        <dl>{highlights.map(([n, t, sub]) => <div key={t}><dt><b>{t}</b>{sub}</dt><dd><Count value={n} /></dd></div>)}</dl>
      </div>
    </section>
  )
}

function Demo() {
  const [trade, setTrade] = useState('Plumbing')
  const [step, setStep] = useState(2)
  const box = useRef(null)
  const seen = useRef(false)
  const t = trades[trade]
  const timers = useRef([])

  const play = () => {
    timers.current.forEach(clearTimeout)
    if (calm()) return setStep(2)
    setStep(0)
    timers.current = [setTimeout(() => setStep(1), 1100), setTimeout(() => setStep(2), 2700)]
  }
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !seen.current) { seen.current = true; play() }
    }, { threshold: 0.5 })
    io.observe(box.current)
    return () => { io.disconnect(); timers.current.forEach(clearTimeout) }
  }, [])
  const pick = v => { setTrade(v); seen.current = true; play() }

  const story = ['They search', 'A homeowner has a problem and types it into Google.', 'They see you', 'Your ad is there with a clear answer and a call button.', 'You get the call', 'They tap once and your phone rings. The call is tracked.']

  return (
    <section className="demo">
      <div className="wrap split" ref={box}>
        <div>
          <h2>See how a search turns into a job</h2>
          <p className="lead">Pick your trade and watch what your next customer sees.</p>
          <div className="picks trade" role="group" aria-label="Trade">
            {Object.keys(trades).map(k => { const K = icons[k]; return <button key={k} aria-pressed={trade === k} onClick={() => pick(k)}><K size={17} aria-hidden="true" />{k}</button> })}
          </div>
          <ol className="story">
            {[0, 1, 2].map(i => { const I = [Search, Target, PhoneCall][i]; return <li key={i} className={step >= i ? 'on' : ''}><i><I size={22} aria-hidden="true" /></i><div><b>{story[i * 2]}</b><span>{story[i * 2 + 1]}</span></div></li> })}
          </ol>
        </div>
        <figure className="booth">
          <Rings />
          <div className="phone">
            <div className="screen" key={trade}>
                  <div className="searchbar"><Search size={17} /><span>{t.q}</span></div>
                  <div className={`ad ${step >= 1 ? 'in' : ''}`}>
                    <small>Sponsored</small>
                    <strong>{t.ad}</strong>
                    <p>{t.d}</p>
                    <span className="fake"><Phone size={16} />Call now</span>
                  </div>
                  <div className="ghost"><i /><i /><i /></div>
                  <div className="ghost"><i /><i /><i /></div>
                  <div className="ghost"><i /><i /><i /></div>
              <div className={`ring ${step >= 2 ? 'in' : ''}`}>
                <span><Phone size={20} /></span>
                <div><b>Incoming call</b><small>{t.need}</small></div>
              </div>
            </div>
          </div>
          <figcaption>Example ad, not a real business.</figcaption>
        </figure>
      </div>
    </section>
  )
}

function Included() {
  const s = services['google-ads']
  return (
    <section className="incl">
      <div className="wrap">
        <div className="head"><div><h2>Google Ads, built around phone calls</h2><p className="lead">Reach people who are searching for your service right now.</p></div><a className="btn dark" href="#how-i-run">How I run Google Ads</a></div>
        <div className="tiles">
          <article>
            <div className="art words" aria-hidden="true">
              <span className="yes"><Check size={16} strokeWidth={4} />emergency plumber near me</span>
              <span><X size={16} strokeWidth={3} /><s>plumber salary</s></span>
              <span className="yes"><Check size={16} strokeWidth={4} />water heater repair cost</span>
              <span><X size={16} strokeWidth={3} /><s>how to fix a tap myself</s></span>
            </div>
            <h3>Only the right searches</h3>
            <p>I block the ones that cost money and never turn into a job.</p>
          </article>
          <article>
            <div className="art calls" aria-hidden="true">
              {['Leaking pipe', 'Blocked drain', 'Quote request'].map((x, i) => <span key={x}><i>{i < 2 ? <Phone size={16} /> : <MessageCircle size={16} />}</i>{x}<small>Google Ads</small></span>)}
            </div>
            <h3>Every call and form tracked</h3>
            <p>You see which ad brought each lead, and what it cost you.</p>
          </article>
          <article>
            <div className="art bars" aria-hidden="true">
              {[['Taps', 22], ['Drains', 40], ['Heaters', 64], ['Emergency', 94]].map(([x, h]) => <span key={x}><i style={{ height: `${h}%` }} />{x}</span>)}
            </div>
            <h3>Budget goes where jobs come from</h3>
            <p>More for the services that bring calls, less for the rest.</p>
          </article>
        </div>
        <ul className="list">{s.gets.map(g => <li key={g}><Check size={14} strokeWidth={4} aria-hidden="true" />{g}</li>)}</ul>
        <p className="note">The pictures above are examples, not client data.</p>
      </div>
    </section>
  )
}

function Report({ r, onZoom }) {
  return (
    <article className="report">
      <div className="info">
        <p className="big"><Count value={r.big} /><small>{r.unit}</small></p>
        <h3>{r.title}</h3>
        <p>{r.text}</p>
        <dl>{r.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      </div>
      <button className="shot" onClick={() => onZoom(r)} aria-label={`Enlarge report: ${r.title}`}>
        <img src={r.img} alt={`Google Ads report, ${r.when}: ${r.facts.map(f => f.join(' ')).join(', ')}`} loading="lazy" />
        <span><ZoomIn size={16} aria-hidden="true" />Google Ads, {r.when}</span>
      </button>
    </article>
  )
}

function Zoom({ r, close }) {
  const ref = useRef(null)
  useEffect(() => { if (r) ref.current.showModal(); }, [r])
  if (!r) return null
  return (
    <dialog ref={ref} onClose={close} onClick={e => e.target === ref.current && ref.current.close()} aria-label={r.title}>
      <button className="x" onClick={() => ref.current.close()} aria-label="Close"><X /></button>
      <div className="pan"><img src={r.img} alt={r.title} /></div>
      <p>{r.title}. Google Ads, {r.when}.</p>
    </dialog>
  )
}

function Reports({ list, grid }) {
  const [z, setZ] = useState(null)
  return <><div className={grid ? 'cases' : ''}>{list.map(r => <Report key={r.id} r={r} onZoom={setZ} />)}</div><Zoom r={z} close={() => setZ(null)} /></>
}

function Audit() {
  const ask = `${me.whatsapp}?text=${encodeURIComponent("Hi Anik, I'd like the free Google Ads audit.\n\nMy business:\nMy area:")}`
  return (
    <section className="audit">
      <div className="wrap split">
        <div>
          <h2>{audit.title}</h2>
          <p className="lead">{audit.text}</p>
          <ul className="terms">{audit.terms.map(t => <li key={t}><Check size={15} strokeWidth={4} aria-hidden="true" />{t}</li>)}</ul>
          <a className="btn dark" href={ask} target="_blank" rel="noreferrer"><BrandIcon name="whatsapp" size={20} />Get my free audit</a>
        </div>
        <div className="sheet">
          <h3><Search size={22} aria-hidden="true" />What I check</h3>
          <dl>{audit.checks.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        </div>
      </div>
    </section>
  )
}

const stepIcons = [Handshake, Search, Target, Rocket, Scissors]
function Process() {
  const ref = useRef(null)
  const [lit, setLit] = useState(0)
  useEffect(() => {
    if (calm()) return setLit(steps.length)
    // Lights the steps one by one as the row moves up the screen
    const on = () => {
      const b = ref.current.getBoundingClientRect()
      const done = b.width > 900 ? (innerHeight * 0.95 - b.top) / (innerHeight * 0.55) : (innerHeight * 0.75 - b.top) / b.height
      setLit(Math.max(0, Math.min(steps.length, Math.ceil(done * steps.length))))
    }
    on()
    addEventListener('scroll', on, { passive: true })
    return () => removeEventListener('scroll', on)
  }, [])
  return (
    <section className="process">
      <div className="wrap">
        <div className="head"><div><h2>How we get from ad spend to booked jobs</h2><p className="lead">Five steps, in this order. Tracking always comes before launch.</p></div><Call /></div>
        <ol ref={ref}>
          {steps.map(([h, p], i) => { const I = stepIcons[i]; return <li key={h} className={i < lit ? 'lit' : ''}><div className="flag"><b>{i + 1}</b><I size={26} aria-hidden="true" /></div><h3>{h}</h3><p>{p}</p></li> })}
        </ol>
      </div>
    </section>
  )
}

function Faq() {
  return (
    <section className="faq">
      <div className="wrap split">
        <div className="stick"><h2>Questions owners ask me</h2><p className="lead">Something else on your mind? Ask me on WhatsApp.</p><a className="btn" href={me.whatsapp} target="_blank" rel="noreferrer"><BrandIcon name="whatsapp" size={20} />Ask a question</a></div>
        <div>{faqs.map(([q, a], i) => <details key={q} name="faq" open={i === 0}><summary>{q}<Plus aria-hidden="true" /></summary><p>{a}</p></details>)}</div>
      </div>
    </section>
  )
}

function Close() {
  return (
    <section className="close">
      <Rings />
      <div className="wrap">
        <div>
          <h2>Want your phone to ring more?</h2>
          <p className="lead">Tell me your trade and your area. I'll tell you where I would start.</p>
          <Call className="dark" />
        </div>
        <img src={cutout} alt="" width="1100" height="1034" loading="lazy" />
      </div>
    </section>
  )
}

/* ---------- pages ---------- */

const Home = () => (
  <>
    <Hero /><Numbers /><Trades /><Demo />
    <section className="proof">
      <div className="wrap">
        <div className="head"><h2>Real reports from real accounts</h2><a className="btn line" href="#case-studies">See all case studies</a></div>
        <Reports list={results.filter(r => r.id === 'jan' || r.id === 'oct')} />
      </div>
    </section>
    <Audit /><Process /><Included /><Faq /><Close />
  </>
)

// Search page in the Services header: shows a new trade every few seconds
function SearchStage() {
  const list = Object.keys(trades)
  const [n, setN] = useState(0)
  useEffect(() => {
    if (calm()) return
    const t = setInterval(() => setN(x => (x + 1) % list.length), 4200)
    return () => clearInterval(t)
  }, [list.length])
  const t = trades[list[n]], I = icons[list[n]]
  return (
    <div className="serp" aria-hidden="true">
      <Rings />
      <div className="window">
        <div className="searchbar" key={t.q}><Search size={19} /><span>{t.q}</span></div>
        <div className="yours" key={t.ad}>
          <em>Your business</em>
          <div className="who2"><i><I size={22} /></i><div><small>Sponsored</small><b>Your {list[n].toLowerCase().replace('hvac', 'HVAC')} business</b></div></div>
          <strong>{t.ad}</strong>
          <p>{t.d}</p>
          <span className="fake"><Phone size={16} />Call now</span>
        </div>
        <div className="ghost"><i /><i /><i /></div>
        <div className="ghost"><i /><i /><i /></div>
      </div>
      <div className="toast" key={t.need}><span><PhoneCall size={20} /></span><div><b>Incoming call</b><small>{t.need}</small></div></div>
    </div>
  )
}

// The client picks a problem and sees what happens next
function Cases({ s }) {
  const [on, setOn] = useState(0)
  const card = i => {
    const c = s.cases[i], way = s.options[c.way][0]
    return (
      <div className="case" key={i}>
        <h3>What is usually going on</h3>
        <p className="why">{c.why}</p>
        <h3>What I do</h3>
        <ol>{c.does.map((d, k) => <li key={d}><b>{k + 1}</b>{d}</li>)}</ol>
        <div className="end"><h3>What you get</h3><p>{c.get}</p></div>
        <a className="btn" href={`${me.whatsapp}?text=${encodeURIComponent(`Hi Anik, this is my situation: ${c.q}.\n\nMy business:\nMy area:`)}`} target="_blank" rel="noreferrer"><BrandIcon name="whatsapp" size={20} />Tell me about yours</a>
        <p className="way">The service for this: <b>{way}</b></p>
      </div>
    )
  }
  return (
    <section className="cases2">
      <div className="wrap">
        <div className="head"><div><h2>What is happening with your ads?</h2><p className="lead">Pick the line that sounds like you. You'll see what I would do about it.</p></div></div>
        <div className="picker">
          <ul>{s.cases.map((c, i) => (
            <li key={c.q}>
              <button aria-expanded={on === i} onClick={() => setOn(i)}><span>{c.q}</span></button>
              {on === i && <div className="inline">{card(i)}</div>}
            </li>
          ))}</ul>
          <div className="side" aria-live="polite">{card(on)}</div>
        </div>
      </div>
    </section>
  )
}

function Start({ s }) {
  const n = s.startNote
  return (
    <section className="start">
      <div className="wrap">
        <div className="head"><div><h2>How we start, from zero</h2><p className="lead">Five steps from your first message to live ads. You always know whose turn it is.</p></div><Call className="dark" /></div>
        <ol>
          <li className="cap" aria-hidden="true"><i /><span /><b>You</b><b>Me</b></li>
          {s.start.map(([k, you, my], i) => <li key={k}><i>{i + 1}</i><h3>{k}</h3><p><b className="tag">You</b>{you}</p><p><b className="tag">Me</b>{my}</p></li>)}
        </ol>
        <dl>{[0, 2, 4].map(k => <div key={k}><dt>{n[k]}</dt><dd>{n[k + 1]}</dd></div>)}</dl>
      </div>
    </section>
  )
}

function Service({ id }) {
  const s = services[id]
  return (
    <>
      <section className="shero">
        <div className="wrap split">
          <div>
            <h1>{s.head}</h1>
            <p className="lead">{s.intro}</p>
            <div className="row"><Call /><a className="btn line" href="#how-i-run">How I run Google Ads</a></div>
            <Reply />
            <ul className="chips" aria-label="Trades I work with">{Object.keys(trades).map(t => { const I = icons[t]; return <li key={t}><I size={17} aria-hidden="true" />{t}</li> })}</ul>
          </div>
          <SearchStage />
        </div>
      </section>

      <Cases s={s} />

      <section className="options">
        <div className="wrap">
          <div className="head"><div><h2>Three ways I can help</h2><p className="lead">Every job I take is one of these. Not sure which one? Ask me and I'll tell you.</p></div></div>
          <div className="plans">{s.options.map(([k, who, list, msg], i) => (
            <article key={k} className={i === 1 ? 'main' : ''}>
              <h3>{k}</h3>
              <p>{who}</p>
              <ul>{list.map(x => <li key={x}><Check size={14} strokeWidth={4} aria-hidden="true" />{x}</li>)}</ul>
              <a className={`btn ${i === 1 ? 'dark' : ''}`} href={`${me.whatsapp}?text=${encodeURIComponent(`${msg}\n\nMy business:\nMy area:`)}`} target="_blank" rel="noreferrer"><BrandIcon name="whatsapp" size={20} />{k}</a>
            </article>
          ))}</div>
          <div className="after"><Reply /><p className="note">{s.optionsNote}</p></div>
        </div>
      </section>

      <Start s={s} />

      <section className="pack">
        <div className="wrap">
          <div className="head"><div><h2>What you get</h2><p className="lead">The full list, so you know what you are paying for.</p></div><a className="btn dark" href="#how-i-run">See it step by step</a></div>
          <div className="slip">{s.included.map(([k, list], i) => { const I = [Rocket, PhoneCall, SlidersHorizontal][i]; return (
            <div key={k}><h3><i><I size={23} aria-hidden="true" /></i>{k}</h3><ul>{list.map(x => <li key={x}><Check size={18} strokeWidth={3.5} aria-hidden="true" />{x}</li>)}</ul></div>
          ) })}</div>
        </div>
      </section>

      {s.proof && <section className="proof"><div className="wrap"><div className="head"><h2>What that looks like</h2><a className="btn line" href="#case-studies">See all case studies</a></div><Reports list={results.filter(r => r.id === s.proof)} /></div></section>}

      <section className="fit">
        <div className="wrap">
          <div className="head"><div><h2>Are we a good fit?</h2><p className="lead">Better to find out now than after you have spent money.</p></div></div>
          <div className="sides">{s.fit.map(([k, list], i) => (
            <div key={k} className={i ? 'no' : 'yes'}><h3>{k}</h3><ul>{list.map(x => <li key={x}>{i ? <X size={20} strokeWidth={3} aria-hidden="true" /> : <Check size={20} strokeWidth={3.5} aria-hidden="true" />}{x}</li>)}</ul></div>
          ))}</div>
        </div>
      </section>
      <Faq />
      <Close />
    </>
  )
}

const HowIRun = () => (
  <>
    <section className="phead"><div className="wrap"><h1>How I run Google Ads</h1><p className="lead">Five steps, from our first call to a budget that brings in jobs. Here is what I do in each one, and what you get from it.</p><Call /></div></section>
    <section className="how">
      <div className="wrap">
        <ol>{steps.map(([h, p], i) => (
          <li key={h}>
            <i>{i + 1}</i>
            <div><h2>{h}</h2><p>{p}</p></div>
            <div>
              <ul>{stepDetails[i].does.map(t => <li key={t}><Check aria-hidden="true" />{t}</li>)}</ul>
              <p className="get"><b>You get</b>{stepDetails[i].get}</p>
            </div>
          </li>
        ))}</ol>
        <div className="row"><a className="btn line" href="#case-studies">See case studies</a><a className="btn line" href="#google-ads">What is included in the service</a></div>
      </div>
    </section>
    <Close />
  </>
)

const behindIcons = [Search, MousePointerClick, PhoneCall, Wallet]
function Behind() {
  return (
    <section className="behind">
      <div className="wrap">
        <div className="head"><div><h2>The strategy behind the results</h2><p className="lead">Every number in a report has a decision behind it. These are the four places I work on, from the first search to the cost of each lead.</p></div></div>
        <ol>{behind.map(([stage, h, p, num, seen], i) => { const I = behindIcons[i]; return (
          <li key={stage}>
            <div className="fun"><span><I size={27} aria-hidden="true" /><b>{stage}</b></span></div>
            <h3>{h}</h3>
            <p>{p}</p>
            <dl><dt>{num}</dt><dd>{seen}</dd></dl>
          </li>
        ) })}</ol>
        <div className="first"><i><Target size={26} aria-hidden="true" /></i><p><b>Tracking comes before all of it.</b> If calls and forms are not counted properly, none of these numbers can be trusted.</p><a className="btn dark" href="#how-i-run">See my five steps</a></div>
      </div>
    </section>
  )
}

function Results() {
  const [f, setF] = useState('All')
  const list = f === 'All' ? results : results.filter(r => r.type === f)
  return (
    <>
      <section className="phead"><div className="wrap"><h1>See what the ad money turned into.</h1><p className="lead">Six Google Ads reports, biggest result first. Tap any screenshot and read the numbers yourself. Account details are cropped out to protect the clients.</p></div></section>
      <section className="proof">
        <div className="wrap">
          <h2 className="sr">Reports</h2>
          <div className="picks" role="group" aria-label="Filter results">{['All', 'Phone calls', 'Conversions'].map(x => <button key={x} aria-pressed={f === x} onClick={() => setF(x)}>{x}</button>)}</div>
          <Reports key={f} list={list} grid />
          <p className="note">A conversion is an action the business chose to track, such as a call or a form. Past results do not promise the same outcome for another business.</p>
        </div>
      </section>
      <Behind />
      <Close />
    </>
  )
}

const skillIcons = [Search, SlidersHorizontal, PhoneCall, KeyRound, PenLine, ClipboardCheck]
function Expertise() {
  return (
    <section className="skills">
      <div className="wrap">
        <div className="head"><div><h2>My core expertise</h2><p className="lead">Everything a local business needs to turn Google searches into phone calls.</p></div><a className="btn" href="#google-ads">See my service</a></div>
        <ul>{expertise.map(([k, v], i) => { const I = skillIcons[i]; return <li key={k}><i><I size={28} aria-hidden="true" /></i><h3>{k}</h3><p>{v}</p></li> })}</ul>
      </div>
    </section>
  )
}

function Strategy() {
  return (
    <section className="strategy">
      <div className="wrap">
        <div className="head"><div><h2>What makes my strategy different</h2><p className="lead">Six things I do differently from the setups that waste a local budget.</p></div><a className="btn dark" href="#how-i-run">See my five steps</a></div>
        <table>
          <thead><tr><td /><th scope="col">What often happens</th><th scope="col">How I do it</th></tr></thead>
          <tbody>{strategy.map(([k, a, b]) => <tr key={k}><th scope="row">{k}</th><td><X size={18} strokeWidth={3} aria-hidden="true" /><span>{a}</span></td><td><Check size={18} strokeWidth={4} aria-hidden="true" /><span>{b}</span></td></tr>)}</tbody>
        </table>
      </div>
    </section>
  )
}

// The visitor picks an ad first, then sees the calls behind it
function Choice() {
  const [pick, setPick] = useState(null)
  const seen = pick !== null
  return (
    <section className="choice">
      <div className="wrap split">
        <div>
          <h2>Which ad would you keep?</h2>
          <p className="lead">Both spent the same money. Pick one and see how I would decide.</p>
          <div className="answer" aria-live="polite">{seen && <><b>{pick === 1 ? 'Good pick. I would keep Ad B too.' : 'Ad A looks cheaper. I would keep Ad B.'}</b><p>Ad A has cheaper clicks, but each call costs $100. Ad B's clicks cost more, and each call costs $30. If you only look at clicks, you turn off the ad that brings the work.</p><button onClick={() => setPick(null)}>Try again</button></>}</div>
        </div>
        <div>
          <div className="ads">{choice.map((c, i) => (
            <button key={c.name} onClick={() => setPick(i)} aria-pressed={pick === i} className={seen ? (i === 1 ? 'win' : 'lose') : ''}>
              <strong>{c.name}</strong>
              <span>Spent<b>{c.spent}</b></span><span>Clicks<b>{c.clicks}</b></span><span>Cost per click<b>{c.perClick}</b></span>
              <span className="late">Calls<b>{seen ? c.calls : '?'}</b></span><span className="late">Cost per call<b>{seen ? c.perCall : '?'}</b></span>
              <i>{seen ? (i === 1 ? 'Keep this one' : 'Stop this one') : `Keep ${c.name}`}</i>
            </button>
          ))}</div>
          <p className="note">Example numbers, not client data.</p>
        </div>
      </div>
    </section>
  )
}

const About = () => (
  <>
    <section className="about">
      <div className="wrap split">
        <div className="badge">
          <img src={photo} alt="Anik Mahmood in a black suit and tie" width="1100" height="1100" />
          <div className="plate">
            <div><b>{me.name}</b><strong>{about.job}</strong><span>{about.jobNote}</span></div>
            <div className="mini">{[['linkedin', 'LinkedIn'], ['facebook', 'Facebook'], ['instagram', 'Instagram']].map(([id, n]) => <a key={id} href={me[id]} target="_blank" rel="noreferrer" aria-label={n} title={n}><BrandIcon name={id} size={19} /></a>)}</div>
          </div>
        </div>
        <div>
          <h1>{about.title}</h1>
          <p className="lead">{about.lead}</p>
          {about.text.map(t => <p key={t}>{t}</p>)}
          <div className="row"><Call /><a className="btn line" href={me.linkedin} target="_blank" rel="noreferrer">Connect on LinkedIn</a></div>
        </div>
      </div>
    </section>
    <Expertise /><Strategy /><Choice /><Process /><Close />
  </>
)

function Reviews() {
  const ask = `${me.whatsapp}?text=${encodeURIComponent("Hi Anik, here is my review of working with you:\n\nBusiness and city:\nWhat you helped with:\nHow it went:\n\nYou can show this on your website: yes / no")}`
  return (
    <>
      <section className="phead"><div className="wrap"><h1>{reviews.length ? 'What clients say.' : 'Have we worked together?'}</h1><p className="lead">{reviews.length ? 'Shared with each client\'s permission.' : 'I would like to hear how it went. I only show reviews from real clients, with their permission.'}</p><a className="btn" href={ask} target="_blank" rel="noreferrer"><MessageCircle size={18} aria-hidden="true" />Send me your review</a></div></section>
      {reviews.length > 0 && <section className="quotes"><div className="wrap">{reviews.map(q => (
        <figure key={q.name + q.quote}><blockquote>{q.quote}</blockquote><figcaption><b>{q.name}</b>{q.business}{q.link && <a href={q.link} target="_blank" rel="noreferrer">See the original</a>}</figcaption></figure>
      ))}</div></section>}
      <section className="proof"><div className="wrap"><div className="head"><h2>See the work for yourself</h2><a className="btn line" href="#case-studies">See all case studies</a></div><Reports list={results.slice(0, 2)} /></div></section>
      <Close />
    </>
  )
}

const PostList = ({ list }) => (
  <ul className="posts">{list.map(p => <li key={p.id}><a href={`#${p.id}`}><span>{p.topic}</span><h3>{p.title}</h3><p>{p.intro}</p></a></li>)}</ul>
)

const Blog = () => (
  <>
    <section className="phead"><div className="wrap"><h1>Get more from your ad budget.</h1><p className="lead">Short, practical guides for people who run a local service business.</p></div></section>
    <section className="bloglist"><div className="wrap"><PostList list={posts} /></div></section>
    <Close />
  </>
)

function Post({ p }) {
  return (
    <>
      <article className="post">
        <header><div className="wrap"><a className="back" href="#blog">All posts</a><h1>{p.title}</h1><p className="lead">{p.intro}</p><p className="note">By {me.name}, {p.date}</p></div></header>
        <div className="wrap text">{p.body.map((x, i) => typeof x === 'string' ? <p key={i}>{x}</p> : x[0] === 'h' ? <h2 key={i}>{x[1]}</h2> : <ul key={i}>{x[1].map(t => <li key={t}>{t}</li>)}</ul>)}</div>
      </article>
      <section className="bloglist more-posts"><div className="wrap"><h2>Read next</h2><PostList list={posts.filter(o => o.id !== p.id)} /></div></section>
      <Close />
    </>
  )
}

const blank = { name: '', trade: '', area: '', service: 'New Google Ads setup', msg: '' }
function Contact() {
  const [v, setV] = useState(() => ({ ...blank, ...(window.claude?.hot?.data?.form || {}) }))
  const [copied, setCopied] = useState(false)
  useEffect(() => { window.claude?.hot?.snapshot?.(() => ({ form: v })) }, [v])
  const set = k => e => setV({ ...v, [k]: e.target.value })
  const ready = v.name.trim() && v.trade.trim()
  const text = `Hi Anik, I'm ${v.name.trim()}.\nBusiness: ${v.trade.trim()}${v.area.trim() ? `\nArea: ${v.area.trim()}` : ''}\nInterested in: ${v.service}${v.msg.trim() ? `\n\n${v.msg.trim()}` : ''}`
  const copy = async () => { try { await navigator.clipboard.writeText(me.email); setCopied(true); setTimeout(() => setCopied(false), 2000) } catch { /* address stays visible */ } }
  return (
    <section className="contact">
      <div className="wrap split">
        <div>
          <h1>Let's talk about your next customer.</h1>
          <p className="lead">Fill in the form and it opens in WhatsApp, ready to send. Or reach me directly.</p>
          <Reply />
          <ul className="ways">
            <li><b>WhatsApp</b><a href={me.whatsapp} target="_blank" rel="noreferrer">{me.phoneShown}</a></li>
            <li><b>Email</b><span><a href={`mailto:${me.email}`}>{me.email}</a><button onClick={copy}>{copied ? 'Copied' : 'Copy'}</button></span></li>
            <li><b>LinkedIn</b><a href={me.linkedin} target="_blank" rel="noreferrer">anik-mahmood04</a></li>
            <li><b>Facebook</b><a href={me.facebook} target="_blank" rel="noreferrer">anikmahmood21</a></li>
            <li><b>Instagram</b><a href={me.instagram} target="_blank" rel="noreferrer">gwanik04</a></li>
          </ul>
        </div>
        <form onSubmit={e => e.preventDefault()}>
          <label htmlFor="c-name">Your name<input id="c-name" autoComplete="name" value={v.name} onChange={set('name')} /></label>
          <label htmlFor="c-trade">What does your business do?<input id="c-trade" placeholder="Plumbing, roofing, cleaning" value={v.trade} onChange={set('trade')} /></label>
          <label htmlFor="c-area">City or area you serve (optional)<input id="c-area" value={v.area} onChange={set('area')} /></label>
          <label htmlFor="c-service">What do you need?<select id="c-service" value={v.service} onChange={set('service')}><option>New Google Ads setup</option><option>Free Google Ads audit</option><option>Fix my current account</option><option>Call tracking</option><option>Not sure yet</option></select></label>
          <label htmlFor="c-msg">Anything else? (optional)<textarea id="c-msg" rows="4" value={v.msg} onChange={set('msg')} /></label>
          {ready
            ? <a className="btn" href={`${me.whatsapp}?text=${encodeURIComponent(text)}`} target="_blank" rel="noreferrer"><MessageCircle size={18} aria-hidden="true" />Open in WhatsApp</a>
            : <button className="btn" type="button" disabled>Open in WhatsApp</button>}
          <p className="note">{ready ? 'You press send in WhatsApp. Nothing is stored on this site.' : 'Add your name and business to continue.'}</p>
        </form>
      </div>
    </section>
  )
}

export default function App() {
  const page = usePage()
  const views = { home: <Home />, 'google-ads': <Service id="google-ads" />, 'case-studies': <Results />, 'how-i-run': <HowIRun />, reviews: <Reviews />, blog: <Blog />, about: <About />, contact: <Contact /> }
  return (
    <>
      <Header page={page} />
      <main key={page}>{views[page] || <Post p={posts.find(p => p.id === page)} />}</main>
      <Footer />
      <aside aria-label="Quick contact">{page !== 'contact' && <a className="wa" href={me.whatsapp} target="_blank" rel="noreferrer" aria-label="Chat with Anik on WhatsApp"><BrandIcon name="whatsapp" size={32} /></a>}</aside>
      <ToTop />
    </>
  )
}
