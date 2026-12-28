import { nav, site } from '@/content/site';
import { BookButton, waLink } from './Book';
import { Icon } from './Icons';

const menuLinks = [
  { href: '/', label: 'Home' },
  { href: '/the-villa/', label: 'The Villa' },
  { href: '/bedrooms/', label: 'Bedrooms' },
  { href: '/private-pool/', label: 'The Pool' },
  { href: '/gallery/', label: 'Gallery' },
  { href: '/location/', label: 'Location' },
  { href: '/things-to-do-near-meppadi/', label: 'Things to do' },
  { href: '/faq/', label: 'FAQ' },
  { href: '/rates-booking/', label: 'Rates & booking' },
];

export function Header({ current, over = false }: { current?: string; over?: boolean }) {
  return (
    <header className={over ? 'hdr hdr--over' : 'hdr'}>
      <a className="skip" href="#main">Skip to content</a>
      <div className="wrap hdr__in">
        <a href="/" className="hdr__logo" aria-label="Maison Claire Service Villa, home">
          {over ? (
            <>
              <img className="logo--photo" src="/brand/logo-cream.svg" alt="Maison Claire Service Villa" width={662} height={150} />
              <img className="logo--paper" src="/brand/logo-dark.svg" alt="" aria-hidden="true" width={662} height={150} loading="lazy" />
            </>
          ) : (
            <img src="/brand/logo-dark.svg" alt="Maison Claire Service Villa" width={662} height={150} />
          )}
        </a>
        <nav className="hdr__nav" aria-label="Main">
          {nav.map((n) => (
            <a key={n.href} href={n.href} aria-current={current === n.href ? 'page' : undefined}>{n.label}</a>
          ))}
          <BookButton className={over ? 'btn btn--light btn--sm hdr__book' : 'btn btn--dark btn--sm hdr__book'} />
        </nav>
        <details className="menu">
          <summary><span className="m-open">Menu</span><span className="m-close">Close</span></summary>
          <div className="menu__panel">
            <nav aria-label="Site">
              <ul className="menu__list">
                {menuLinks.map((n, i) => (
                  <li key={n.href}>
                    <a href={n.href} aria-current={current === n.href ? 'page' : undefined}>
                      <span>{n.label}</span><span className="cap" aria-hidden="true">{String(i).padStart(2, '0')}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="menu__foot">
              <BookButton className="btn btn--light">Check dates and book</BookButton>
              <p className="cap" style={{ textAlign: 'center', color: '#a99e86' }}>Meppadi · Wayanad · Kerala</p>
            </div>
          </div>
        </details>
      </div>
    </header>
  );
}

const footerCols: { title: string; links: [string, string][] }[] = [
  { title: 'The villa', links: [['/the-villa/', 'The villa'], ['/bedrooms/', 'Bedrooms'], ['/private-pool/', 'Private pool'], ['/kitchen-dining/', 'Kitchen & dining'], ['/living-spaces/', 'Living spaces'], ['/gallery/', 'Gallery']] },
  { title: 'Stay with us', links: [['/rates-booking/', 'Rates & booking'], ['/family-holiday-villa-wayanad/', 'Family holidays'], ['/group-stay-villa-wayanad/', 'Group stays'], ['/weekend-villa-wayanad/', 'Weekend getaways'], ['/christmas-new-year-villa-wayanad/', 'Christmas & New Year'], ['/summer-vacation-villa-wayanad/', 'Summer holidays'], ['/villa-for-rent-in-wayanad/', 'Villa for rent'], ['/villa-for-12-guests-wayanad/', 'Villa for 12 guests'], ['/reviews/', 'Guest reviews'], ['/house-rules/', 'House rules']] },
  { title: 'Wayanad', links: [['/location/', 'Location'], ['/meppadi/', 'Staying in Meppadi'], ['/things-to-do-near-meppadi/', 'Things to do'], ['/chembra-peak-trek/', 'Chembra Peak trek'], ['/900-kandi-glass-bridge/', '900 Kandi glass bridge'], ['/wayanad-3-day-itinerary/', '3-day itinerary'], ['/wayanad-travel-update/', 'Travel update']] },
  { title: 'Plan your trip', links: [['/how-to-reach-wayanad/', 'How to reach Wayanad'], ['/bangalore-to-wayanad/', 'From Bangalore'], ['/calicut-to-wayanad/', 'From Kozhikode'], ['/best-time-to-visit-wayanad/', 'Best time to visit'], ['/where-to-stay-in-wayanad/', 'Where to stay'], ['/villa-vs-resort-wayanad/', 'Villa or resort?']] },
  { title: 'Help', links: [['/faq/', 'FAQ'], ['/contact/', 'Contact'], ['/privacy/', 'Privacy'], ['/terms/', 'Booking terms'], ['/sitemap/', 'Sitemap']] },
];

export function Footer() {
  return (
    <footer className="ftr">
      <div className="wrap">
        <img className="ftr__logo" src="/brand/logo-cream.svg" alt="Maison Claire Service Villa" width={662} height={150} loading="lazy" />
        <div className="ftr__cols">
          {footerCols.map((c) => (
            <div key={c.title}>
              <h2 className="cap">{c.title}</h2>
              <ul className="x">{c.links.map(([h, l]) => <li key={h}><a href={h}>{l}</a></li>)}</ul>
            </div>
          ))}
          <div>
            <h2 className="cap">Find us</h2>
            <ul className="x">
              {site.phone && <li><a href={`tel:${site.phone}`}>{site.phoneDisplay}</a></li>}
              {site.mapUrl && <li><a href={site.mapUrl} rel="noopener" target="_blank">Google Maps<span className="sr-only"> (opens in a new tab)</span> ↗</a></li>}
              <li><a href={site.instagram} rel="noopener" target="_blank">Instagram<span className="sr-only"> (opens in a new tab)</span> ↗</a></li>
            </ul>
          </div>
        </div>
        <div className="ftr__base">
          <span>{site.name} · Operated by {site.operator} · {site.fullAddress ? `${site.fullAddress}, ` : ''}{site.locality}, {site.district}, {site.state} {site.postalCode}{site.phone ? ` · ${site.phoneDisplay}` : ''}{site.email ? <> · <a href={`mailto:${site.email}`}>{site.email}</a></> : null}</span>
          <span>Bookings through <a href={site.bookingEngine.url} rel="noopener" target="_blank">{site.bookingEngine.name}</a> · <a href="/privacy/">Privacy</a> · <a href="/terms/">Booking terms</a> · © {new Date().getFullYear()}</span>
        </div>
      </div>
    </footer>
  );
}

export function StickyBar() {
  return (
    <div className="bar" role="complementary" aria-label="Book your stay">
      <p className="bar__t"><b>★ {site.ratings.google.score.toFixed(1)} on Google</b><span>Whole villa, {site.maxGuests} guests</span></p>
      {waLink ? <a className="bar__wa" href={waLink} target="_blank" rel="noopener" aria-label="WhatsApp us" data-track="whatsapp"><Icon name="wa" size={24} /></a>
        : site.phone ? <a className="bar__wa" href={`tel:${site.phone}`} aria-label={`Call ${site.phoneDisplay}`} data-track="call"><Icon name="phone" size={22} /></a> : null}
      <BookButton className="btn btn--dark">Check dates</BookButton>
    </div>
  );
}
