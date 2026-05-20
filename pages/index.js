import Head from 'next/head'
import { useState, useEffect, useRef, useCallback } from 'react'

const WA = (msg) => `https://wa.me/917899704979?text=${encodeURIComponent(msg)}`

/* ── CURSOR ─────────────────────────────────────── */
function Cursor() {
  const dot  = useRef(null)
  const ring = useRef(null)
  useEffect(() => {
    let rx = 0, ry = 0
    const move = e => {
      if (dot.current)  { dot.current.style.left  = e.clientX + 'px'; dot.current.style.top  = e.clientY + 'px' }
      rx = e.clientX; ry = e.clientY
    }
    let raf
    const lerp = () => {
      if (ring.current) {
        const cx = parseFloat(ring.current.style.left || 0)
        const cy = parseFloat(ring.current.style.top  || 0)
        ring.current.style.left = (cx + (rx - cx) * 0.15) + 'px'
        ring.current.style.top  = (cy + (ry - cy) * 0.15) + 'px'
      }
      raf = requestAnimationFrame(lerp)
    }
    raf = requestAnimationFrame(lerp)
    const grow   = () => { dot.current?.classList.add('grow');   ring.current?.classList.add('grow') }
    const shrink = () => { dot.current?.classList.remove('grow'); ring.current?.classList.remove('grow') }
    window.addEventListener('mousemove', move)
    document.querySelectorAll('a,button,[role=button]').forEach(el => {
      el.addEventListener('mouseenter', grow)
      el.addEventListener('mouseleave', shrink)
    })
    return () => { window.removeEventListener('mousemove', move); cancelAnimationFrame(raf) }
  }, [])
  return <>
    <div className="cursor"      ref={dot}  />
    <div className="cursor-ring" ref={ring} />
  </>
}

/* ── SCROLL REVEAL ──────────────────────────────── */
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal,.reveal-l,.reveal-s')
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target) } })
    }, { threshold: 0.1 })
    els.forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])
}

/* ── COUNTER ANIMATION ──────────────────────────── */
function CountUp({ to, suffix = '', duration = 1800 }) {
  const [val, setVal] = useState(0)
  const ref = useRef(null)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        io.disconnect()
        const start = performance.now()
        const tick = (now) => {
          const p = Math.min((now - start) / duration, 1)
          setVal(Math.floor(p * to))
          if (p < 1) requestAnimationFrame(tick)
          else setVal(to)
        }
        requestAnimationFrame(tick)
      }
    }, { threshold: 0.5 })
    if (ref.current) io.observe(ref.current)
    return () => io.disconnect()
  }, [to, duration])
  return <span ref={ref}>{val}{suffix}</span>
}

/* ── NAV ─────────────────────────────────────────── */
function Nav({ solid }) {
  return (
    <nav className={`nav${solid ? ' solid' : ''}`}>
      <div className="nav-logo">Cliff <em>&amp;</em> Coral</div>

      <ul className="nav-links">
        {/* Stays dropdown */}
        <li className="nav-dropdown">
          <a href="#stays">Stay</a>
          <div className="nav-dropdown-menu">
            <a href="#stays">Hostels</a>
            <a href="#stays">Boutique Stay</a>
            <a href="#rooms">Room Types</a>
          </div>
        </li>
        {/* Destinations dropdown */}
        <li className="nav-dropdown">
          <a href="#discover">Destinations</a>
          <div className="nav-dropdown-menu">
            <a href="#discover">Varkala</a>
            <a href="#expansion">North India ↗</a>
            <a href="#expansion">Sri Lanka ↗</a>
          </div>
        </li>
        <li><a href="#experience">Experiences</a></li>
        <li><a href="#photos">Gallery</a></li>
        <li><a href="#offers">Offers</a></li>
        <li><a href="#footer">About Us</a></li>
      </ul>

      <a href={WA("Hi! I'd like to book at Cliff & Coral.")} target="_blank" rel="noopener noreferrer" className="nav-book">
        <span className="wa-pulse" />
        Book Now
      </a>
    </nav>
  )
}

/* ── HERO ─────────────────────────────────────────── */
function Hero() {
  return (
    <section className="hero">
      <div className="hero-bg" />
      <div className="hero-overlay" />
      <div className="hero-content">
        <div className="hero-left">
          <div className="hero-eyebrow h-fade h-d1">Varkala, Kerala — Est. 2019</div>
          <h1 className="hero-h1 h-fade h-d2">
            Where the cliff<br /><em>meets the soul.</em>
          </h1>
          <p className="hero-sub h-fade h-d3">
            Three properties. One community. The kind of stay you tell every
            story about for the rest of the trip.
          </p>
          <div className="hero-btns h-fade h-d4">
            <a href="#stays" className="btn-fill">Explore Our Stays</a>
            <a href={WA("Hi! I'd like to book at Cliff & Coral. Can you check availability?")} target="_blank" rel="noopener noreferrer" className="btn-ghost-hero">Book Directly</a>
          </div>
        </div>
        <div className="hero-right h-fade h-d5">
          <div className="hero-badge">
            <div className="hero-badge-n">9.2</div>
            <div className="hero-badge-l">Booking.com</div>
          </div>
          <div className="hero-badge">
            <div className="hero-badge-n">3</div>
            <div className="hero-badge-l">Properties</div>
          </div>
          <div className="hero-scroll">Scroll</div>
        </div>
      </div>
    </section>
  )
}

/* ── BOOKING BAR ──────────────────────────────────── */
function BookingBar() {
  const [dest, setDest]     = useState('')
  const [type, setType]     = useState('')
  const [dates, setDates]   = useState('')
  const [guests, setGuests] = useState('')

  const handleSearch = () => {
    const msg = `Hi! I'd like to book at Cliff & Coral.${dest ? ` Destination: ${dest}.` : ''}${type ? ` Stay type: ${type}.` : ''}${dates ? ` Dates: ${dates}.` : ''}${guests ? ` Guests: ${guests}.` : ''}`
    window.open(WA(msg), '_blank', 'noopener')
  }

  return (
    <div className="booking-bar">
      <div className="bb-inner">
        <div className="bb-field">
          <div className="bb-label">Destination</div>
          <select value={dest} onChange={e => setDest(e.target.value)}>
            <option value="">Choose destination</option>
            <option value="Varkala – North Cliff">Varkala – North Cliff</option>
            <option value="Varkala – Odayam">Varkala – Odayam</option>
            <option value="Varkala – Native">Varkala – Native Boutique</option>
          </select>
        </div>
        <div className="bb-field">
          <div className="bb-label">Stay Type</div>
          <select value={type} onChange={e => setType(e.target.value)}>
            <option value="">All stay types</option>
            <option value="Hostel Dorm">Hostel Dorm</option>
            <option value="Hostel Private">Hostel Private Room</option>
            <option value="Boutique Room">Boutique Room</option>
          </select>
        </div>
        <div className="bb-field">
          <div className="bb-label">Check-in → Check-out</div>
          <input
            type="text"
            placeholder="e.g. 12 Jun – 15 Jun"
            value={dates}
            onChange={e => setDates(e.target.value)}
          />
        </div>
        <div className="bb-field">
          <div className="bb-label">Guests</div>
          <select value={guests} onChange={e => setGuests(e.target.value)}>
            <option value="">Number of guests</option>
            {[1,2,3,4,5,6].map(n => <option key={n} value={n}>{n} guest{n > 1 ? 's' : ''}</option>)}
          </select>
        </div>
        <button className="bb-search" onClick={handleSearch}>Search</button>
      </div>
    </div>
  )
}

/* ── WHY BOOK DIRECT ──────────────────────────────── */
function WhyDirect() {
  const perks = [
    { icon: '💸', title: 'Better Prices', sub: 'No OTA markup' },
    { icon: '🕐', title: 'Late Check-out', sub: 'Flexible on request' },
    { icon: '✓', title: 'Easy Cancellation', sub: 'No-fee changes' },
    { icon: '📅', title: 'Change of Dates', sub: 'Pay the difference' },
  ]
  return (
    <div className="why-direct">
      <div className="why-inner">
        <div className="why-title reveal">
          Why book <em>directly with us?</em>
        </div>
        <div className="why-perks">
          {perks.map((p, i) => (
            <div key={i} className={`why-perk reveal d${i + 1}`}>
              <div className="perk-icon">{p.icon}</div>
              <div className="perk-text">
                <strong>{p.title}</strong>
                <span>{p.sub}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ── MARQUEE ──────────────────────────────────────── */
function Marquee() {
  const items = ['North Cliff Hostel', 'Odayam Beach', 'Native Boutique Stay', 'Varkala Cliff', 'Surf & Yoga', 'Sea-View Terraces', 'Direct Booking Savings', 'North India — Coming 2026', 'Sri Lanka — Coming 2027']
  const doubled = [...items, ...items]
  return (
    <div className="marquee-wrap">
      <div className="marquee-track">
        {doubled.map((item, i) => (
          <span key={i} className="marquee-item">
            {item} <span className="m-sep">◆</span>
          </span>
        ))}
      </div>
    </div>
  )
}

/* ── STAYS ─────────────────────────────────────────── */
const STAYS = [
  {
    id: 'north-cliff', tag: 'Hostel · Social', tall: true,
    name: 'North Cliff Hostel',
    desc: "100m from Varkala's cliff strip. Rooftop sea views, social dorms, and the best sundowners in Kerala.",
    img: '/images/terrace.jpg', bgPos: 'center 30%',
    ams: ['Rooftop Terrace', 'Sea Views', 'Dorms & Privates', 'Free WiFi'],
    wa: "Hi! I'd like to explore North Cliff Hostel.",
    wa2: "Hi! I'd like to book at North Cliff Hostel. Can you share availability?",
  },
  {
    id: 'odayam', tag: 'Hostel · Quiet',
    name: 'Odayam Hostel',
    desc: '100m from Odayam Beach. Paddy field views, on-site café, away from the crowds.',
    img: '/images/property-odayam.webp', bgPos: 'center',
    ams: ['Beach Access', 'Garden Café', 'Paddy Views'],
    wa: "Hi! I'd like to explore Odayam Beach Hostel.",
    wa2: "Hi! I'd like to book at Odayam Beach Hostel. Can you share availability?",
  },
  {
    id: 'native', tag: 'Boutique · Private',
    name: 'Native Boutique Stay',
    desc: '8 private rooms, 50m from North Cliff. Sea-view terrace, slow mornings, thoughtfully minimal.',
    img: '/images/boutique-room.jpg', bgPos: 'center 20%',
    ams: ['Private Rooms', 'Sea Terrace', 'En-suite Bath', 'AC'],
    wa: "Hi! I'd like to explore Native Boutique Stay.",
    wa2: "Hi! I'd like to book at Native Boutique Stay. Can you share availability?",
  },
]

function StayCard({ stay }) {
  return (
    <div className={`stay-card${stay.tall ? ' tall' : ''} reveal-s`}>
      <div className="stay-img" style={{ backgroundImage: `url(${stay.img})`, backgroundPosition: stay.bgPos }} />
      <div className="stay-overlay">
        <div className="stay-pill">{stay.tag}</div>
        <h3 className="stay-name">{stay.name}</h3>
        <p className="stay-desc">{stay.desc}</p>
        <div className="stay-ams">
          {stay.ams.map(a => <span key={a} className="stay-am">{a}</span>)}
        </div>
        <div className="stay-btns">
          <a href={WA(stay.wa)} target="_blank" rel="noopener noreferrer" className="stay-btn outline">Explore</a>
          <a href={WA(stay.wa2)} target="_blank" rel="noopener noreferrer" className="stay-btn primary">Book Now →</a>
        </div>
      </div>
    </div>
  )
}

function Stays() {
  return (
    <section className="stays" id="stays">
      <div className="stays-head">
        <div className="eyebrow">Where to Stay</div>
        <h2 className="sec-h2 reveal">Two stays, <em>one experience.</em></h2>
        <p className="reveal d1">A community hostel and a quiet boutique stay — choose what fits your journey.</p>
      </div>
      <div className="stays-grid">
        {STAYS.map(s => <StayCard key={s.id} stay={s} />)}
      </div>
    </section>
  )
}

/* ── GALLERY ACCORDION ────────────────────────────── */
function GalleryAccordion() {
  const items = [
    { img: '/images/reception.jpg',      label: 'The Reception' },
    { img: '/images/signage.jpg',        label: 'Cliff & Coral' },
    { img: '/images/bunkbed.webp',       label: 'Dorm Rooms' },
    { img: '/images/native-exterior.webp', label: 'Native Stay' },
    { img: '/images/garden.jpg',         label: 'The Garden' },
  ]
  return (
    <div className="gallery-strip">
      {items.map((item, i) => (
        <div key={i} className="gal-item">
          <div style={{ backgroundImage: `url(${item.img})` }} />
          <span className="gal-label">{item.label}</span>
        </div>
      ))}
    </div>
  )
}

/* ── STATS BAR ────────────────────────────────────── */
function StatsBar() {
  return (
    <div className="stats-bar">
      <div className="stats-inner">
        {[
          { n: 9.2, suf: '', label: 'Booking.com Score', dec: true },
          { n: 3,   suf: '',  label: 'Properties in Varkala' },
          { n: 5,   suf: '+', label: 'Years of Hospitality' },
          { n: 4.8, suf: '★', label: 'Google Review Average', dec: true },
        ].map((s, i) => (
          <div key={i} className="stat-item">
            <div className="stat-big">
              <CountUp to={s.dec ? s.n * 10 : s.n} duration={1600} suffix="" />
              {s.dec ? null : s.suf}
            </div>
            <div className="stat-sub">{s.label}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ── EXPERIENCE ───────────────────────────────────── */
function Experience() {
  const items = [
    { n: '01', title: 'Community', text: "Shared terraces, open spaces, and the kind of connections that turn strangers into friends by day two." },
    { n: '02', title: 'Location', text: "Steps from Varkala's iconic red cliff, Odayam's quiet beach, and the best local food you won't find on Google." },
    { n: '03', title: 'Hospitality', text: "Hosts who remember your name, fix your scooter, and know the restaurant the tourists never discover." },
    { n: '04', title: 'Experiences', text: "Surf lessons, kayaking, cliff walks, yoga, ayurveda. We make the introduction — you write the story." },
  ]
  return (
    <section className="experience-sec" id="experience">
      <div className="exp-head">
        <div className="eyebrow">What We Offer</div>
        <h2 className="sec-h2 reveal">More than a bed.<br /><em>An experience.</em></h2>
        <p className="reveal d1">Every stay is built around what makes a trip worth remembering.</p>
      </div>
      <div className="exp-grid">
        {items.map((item, i) => (
          <div key={item.n} className={`exp-item reveal d${i + 1}`}>
            <div className="exp-n">{item.n}</div>
            <div className="exp-bar" />
            <div className="exp-title">{item.title}</div>
            <p className="exp-text">{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

/* ── DISCOVER VARKALA ─────────────────────────────── */
function DiscoverVarkala() {
  const things = ['Sunset walks on the red cliff', 'Odayam Beach — uncrowded, unspoiled', 'Papanasam — the sacred beach below', 'Surf lessons with Point Break Surf Club', 'Ayurvedic treatments 5 minutes away', 'The best Kerala thali you will ever eat']
  return (
    <section className="discover" id="discover">
      <div className="eyebrow">Discover Varkala</div>
      <h2 className="sec-h2 reveal">The destination<br /><em>is part of the stay.</em></h2>
      <div className="discover-inner">
        <div className="disc-mosaic reveal-s">
          <div className="disc-cell big"><div style={{ backgroundImage: "url('/images/sunset.jpg')" }} /></div>
          <div className="disc-cell"><div style={{ backgroundImage: "url('/images/reception.jpg')" }} /></div>
          <div className="disc-cell"><div style={{ backgroundImage: "url('/images/garden.jpg')" }} /></div>
        </div>
        <div className="discover-text">
          <p className="reveal">Varkala is unlike any other beach in India. The red laterite cliffs, the palm-fringed coastline, the blend of backpackers and pilgrims, the food — it earns its reputation every time.</p>
          <p className="reveal d1">We've been here since 2019. We know this place like a local. Every guest who stays with us leaves knowing it a little better too.</p>
          <div className="disc-list">
            {things.map((t, i) => (
              <div key={i} className={`disc-li reveal d${Math.min(i, 4)}`}>
                <span className="disc-dot" />
                {t}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ── ROOMS SCROLLER ───────────────────────────────── */
function RoomsScroller() {
  const rooms = [
    { type: 'Shared Dorm', name: 'Social Dorm Bed', img: '/images/bunkbed.webp', pos: 'center', tags: ['AC', 'Locker', 'Reading Light', 'WiFi'] },
    { type: 'Boutique', name: 'Private Room', img: '/images/boutique-room.jpg', pos: 'center 20%', tags: ['En-suite', 'AC', 'Sea Terrace'] },
    { type: 'Hostel', name: 'Garden Room', img: '/images/property-odayam.webp', pos: 'center', tags: ['Balcony', 'Fan', 'WiFi'] },
    { type: 'Boutique', name: 'Boutique Suite', img: '/images/native-exterior.webp', pos: 'center', tags: ['Private Terrace', 'AC', 'Bath'] },
    { type: 'Common', name: 'Rooftop Terrace', img: '/images/terrace.jpg', pos: 'center 30%', tags: ['Sea Views', 'Seating', 'Sunset'] },
    { type: 'Common', name: 'Garden &amp; Courtyard', img: '/images/garden.jpg', pos: 'center', tags: ['Hammocks', 'Greenery', 'Quiet'] },
  ]
  return (
    <section className="rooms-sec" id="rooms">
      <div className="rooms-head">
        <div className="eyebrow">Rooms &amp; Spaces</div>
        <h2 className="sec-h2 reveal">Every room<br /><em>tells a story.</em></h2>
      </div>
      <div className="rooms-track">
        {rooms.map((r, i) => (
          <div key={i} className="room-card">
            <div className="room-img" style={{ backgroundImage: `url(${r.img})`, backgroundPosition: r.pos }} />
            <div className="room-over">
              <div className="room-type">{r.type}</div>
              <div className="room-name" dangerouslySetInnerHTML={{ __html: r.name }} />
              <div className="room-tags">
                {r.tags.map(t => <span key={t} className="room-tag">{t}</span>)}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

/* ── TESTIMONIALS ─────────────────────────────────── */
const REVIEWS = [
  { text: "John has taken care of everything. The terrace view of the sunset and beach is fantastic — very close to the cliff walk. Met some of the best people I've encountered on any trip.", name: 'Arjun K.', init: 'AK', prop: 'North Cliff Hostel' },
  { text: "Dorm rooms were spacious, clean, and well-maintained. A vibrant environment surrounded by nature — perfect for solo travellers seeking both real relaxation and genuine social connection.", name: 'Swathy J.', init: 'SJ', prop: 'Odayam Hostel' },
  { text: "Native stood out for its warmth and comfort. The caretakers were incredibly friendly and attentive to every detail. First visit to Varkala — absolutely staying here again.", name: 'Ajeendran C.', init: 'AC', prop: 'Native Boutique Stay' },
]

function Testimonials() {
  return (
    <section className="testimonials" id="testimonials">
      <div className="test-head">
        <div className="eyebrow">Testimonials</div>
        <h2 className="sec-h2 reveal">What our guests <em>are saying.</em></h2>
        <p className="reveal d1">Real stays. Real people. Real memories.</p>
      </div>
      <div className="test-grid">
        {REVIEWS.map((r, i) => (
          <div key={i} className={`test-card reveal d${i + 1}`}>
            <div className="test-q">&ldquo;</div>
            <div className="test-stars">{[...Array(5)].map((_, j) => <span key={j} className="test-star">★</span>)}</div>
            <p className="test-text">{r.text}</p>
            <div className="test-author">
              <div className="test-av">{r.init}</div>
              <div>
                <div className="test-name">{r.name}</div>
                <div className="test-prop">{r.prop}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="ota-bar">
        {[
          { n: '9.2', l: 'Booking.com' },
          { n: '★4.8', l: 'Google Reviews' },
          { n: '★★★★', l: 'TripAdvisor' },
          { n: '3.9', l: 'MakeMyTrip' },
        ].map(o => (
          <div key={o.l} className="ota-item">
            <div className="ota-n">{o.n}</div>
            <div className="ota-l">{o.l}</div>
          </div>
        ))}
      </div>
    </section>
  )
}

/* ── FEATURED PHOTOS ──────────────────────────────── */
function FeaturedPhotos() {
  const photos = [
    { img: '/images/sunset.jpg',         pos: 'center 30%', big: true },
    { img: '/images/terrace.jpg',        pos: 'center 25%' },
    { img: '/images/reception.jpg',      pos: 'center top' },
    { img: '/images/boutique-room.jpg',  pos: 'center 20%' },
    { img: '/images/garden.jpg',         pos: 'center' },
  ]
  return (
    <section className="photos-sec" id="photos">
      <div className="eyebrow">Featured Photos</div>
      <h2 className="sec-h2 reveal">Life at <em>Cliff &amp; Coral.</em></h2>
      <div className="photos-grid">
        {photos.map((p, i) => (
          <div key={i} className={`photo-cell${p.big ? ' big' : ''}`}>
            <div style={{ backgroundImage: `url(${p.img})`, backgroundPosition: p.pos }} />
          </div>
        ))}
      </div>
    </section>
  )
}

/* ── WHATSAPP CTA ─────────────────────────────────── */
function WhatsAppCTA() {
  return (
    <div className="wa-cta" id="offers">
      <div className="wa-cta-text reveal-l">
        <h2>Book in 60 seconds.<br /><em>No forms. No fees.</em></h2>
        <p>Message us directly on WhatsApp — availability, rates, and confirmation all in one conversation. Direct bookings save 10–15% vs OTAs.</p>
      </div>
      <a
        href={WA("Hi! I'd like to book at Cliff & Coral. Can you share availability and rates?")}
        target="_blank"
        rel="noopener noreferrer"
        className="wa-main-btn reveal"
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="#1A6B6B">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
        Message on WhatsApp
      </a>
    </div>
  )
}

/* ── FOOTER ───────────────────────────────────────── */
function Footer() {
  const [email, setEmail] = useState('')
  const [done, setDone]   = useState(false)
  return (
    <footer id="footer">
      <div className="footer-top">
        {/* Brand */}
        <div>
          <div className="footer-logo">Cliff <em>&amp;</em> Coral</div>
          <p className="footer-bio">A hospitality brand built on warmth, community, and the conviction that every stay should feel like part of the journey. Varkala is home. The world is next.</p>
        </div>

        {/* Book with us */}
        <div className="footer-col">
          <h5>Book With Us</h5>
          <a href={WA("Hi! I'd like to book at Cliff & Coral.")} target="_blank" rel="noopener noreferrer">Book via WhatsApp</a>
          <p>book@cliffandcoral.com</p>
          <p>+91 99201 23456</p>
        </div>

        {/* Contact */}
        <div className="footer-col">
          <h5>Contact Us</h5>
          <a href="mailto:ceo@cliffandcoral.com">ceo@cliffandcoral.com</a>
          <a href="https://instagram.com/cliffandcoral" target="_blank" rel="noopener noreferrer">Instagram</a>
          <a href="https://linkedin.com/company/cliffandcoral" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href="mailto:hr@cliffandcoral.com">hr@cliffandcoral.com</a>
          <a href="mailto:volunteerwithus@cnc.com">Volunteer with us</a>
        </div>

        {/* Policies */}
        <div className="footer-col">
          <h5>Policies</h5>
          <a href="#">Terms &amp; Conditions</a>
          <a href="#">Privacy Policy</a>
          <a href="#">FAQs</a>
          <a href="#">Cancellation &amp; Refund</a>
        </div>

        {/* Expansion */}
        <div className="footer-col" id="expansion">
          <h5>Coming Soon</h5>
          <p style={{ color: 'rgba(255,255,255,.5)' }}>North Indian Hills — 2026</p>
          <p style={{ color: 'rgba(255,255,255,.5)' }}>Sri Lanka — 2027</p>
          {done ? (
            <p style={{ color: '#a8d5c2', marginTop: 16 }}>On the list ✓</p>
          ) : (
            <form
              onSubmit={e => { e.preventDefault(); if (email) setDone(true) }}
              style={{ display: 'flex', marginTop: 16 }}
            >
              <input
                type="email" value={email} onChange={e => setEmail(e.target.value)}
                placeholder="your@email.com" required
                style={{ flex: 1, padding: '10px 12px', background: 'rgba(255,255,255,.06)', border: '1px solid rgba(255,255,255,.12)', color: '#fff', fontSize: 12, fontFamily: 'var(--sans)', outline: 'none', borderRight: 'none' }}
              />
              <button
                type="submit"
                style={{ background: 'var(--teal)', color: '#fff', padding: '10px 14px', fontSize: 10, letterSpacing: '1.5px', textTransform: 'uppercase', border: 'none', cursor: 'pointer', flexShrink: 0 }}
              >Notify</button>
            </form>
          )}
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Cliff &amp; Coral. All rights reserved.</p>
        <p>Varkala · North India · Sri Lanka</p>
      </div>
    </footer>
  )
}

/* ── PAGE ─────────────────────────────────────────── */
export default function Home() {
  const [solid, setSolid] = useState(false)
  useReveal()
  useEffect(() => {
    const fn = () => setSolid(window.scrollY > 40)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])
  return (
    <>
      <Head>
        <title>Cliff &amp; Coral — Boutique Stays &amp; Hostels in Varkala, Kerala</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta property="og:title" content="Cliff & Coral — Varkala" />
        <meta property="og:description" content="Three distinct stays in Varkala. Book directly on WhatsApp and save." />
        <meta property="og:image" content="/images/sunset.jpg" />
      </Head>

      <div className="grain" />
      <Cursor />
      <Nav solid={solid} />

      <main>
        <Hero />
        <BookingBar />
        <WhyDirect />
        <Stays />
        <Marquee />
        <GalleryAccordion />
        <StatsBar />
        <Experience />
        <DiscoverVarkala />
        <RoomsScroller />
        <Testimonials />
        <FeaturedPhotos />
        <WhatsAppCTA />
      </main>

      <Footer />
    </>
  )
}
