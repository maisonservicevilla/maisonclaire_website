import { site } from '@/content/site';
import { meta } from '@/lib/meta';
import { Header } from '@/components/Chrome';
import { Img } from '@/components/Img';
import { BookingMount } from '@/components/Book';
import { Crumbs, Faq, type QA } from '@/components/Bits';
import { InShort } from '@/components/Sections';
import { PriceTable } from '@/components/Prices';

export const metadata = meta('/rates-booking/', 'Book a 4 Bedroom Villa in Wayanad | Rates & Live Dates',
  'See live dates and the price for the whole of Maison Claire, a 4-bedroom private pool villa in Meppadi, Wayanad. One price for the villa, up to 12 guests.', { image: 'exterior-day' });

const faqs: QA[] = [
  { q: 'Is the price for the whole villa?', a: <p>Yes. You get one total for the whole house, based on your dates and number of guests, up to {site.maxGuests}. The booking window shows the exact total, with any taxes, before you confirm.</p>, text: `Yes. You get one total for the whole house, based on your dates and number of guests, up to ${site.maxGuests}. The booking window shows the exact total, with any taxes, before you confirm.` },
  { q: 'How much does a private pool villa in Wayanad cost per night?', a: <p>At Maison Claire the price is for the whole villa and depends on your dates and group size. Choose both in the booking window above to see the exact total for your stay. For the cost per person, divide it by the number of guests, up to {site.maxGuests}.</p>, text: `At Maison Claire the price is for the whole villa and depends on the dates and group size. The booking window shows the exact total for your stay. For the cost per person, divide it by the number of guests, up to ${site.maxGuests}.` },
  { q: 'Which nights cost less?', a: <p>Prices change by date. Compare a few nights in the booking window to see the difference.</p>, text: 'Prices change by date. Compare a few nights in the booking window to see the difference.' },
  { q: 'Is my booking confirmed straight away?', a: <p>You send a booking request with your dates and group size. We check it and confirm with you, and your stay is booked once we have confirmed.</p>, text: 'You send a booking request with your dates and group size. The villa checks it and confirms with you, and your stay is booked once it is confirmed.' },
  { q: 'Can we book on Airbnb or Booking.com instead?', a: <p>Yes, Maison Claire is listed on {Object.keys(site.listings).slice(0, 3).join(', ')} and more. Booking here goes straight to us.</p>, text: 'Yes, Maison Claire is also listed on Airbnb, Booking.com and MakeMyTrip. Booking on this website goes straight to the villa.' },
  { q: 'What time is check-out?', a: <p>By {site.checkOut}.{site.checkIn ? ` Check-in is from ${site.checkIn}.` : ''}</p>, text: `Check-out is by ${site.checkOut}.` },
];

export default function Page() {
  return (
    <>
      <Header current="/rates-booking/" />
      <main id="main">
        <section className="wrap" style={{ paddingTop: 'clamp(24px,5vw,56px)', paddingBottom: 'var(--space)' }}>
          <div className="g12 book">
            <div className="c-1-5 book__intro" style={{ display: 'grid', gap: 20 }}>
              <Crumbs items={[['/rates-booking/', 'Rates & booking']]} />
              <h1 className="d1" style={{ fontSize: 'clamp(42px,4.8vw,72px)' }}>Book a <span className="nowrap">4-bedroom</span> villa in Wayanad, <em>see live dates</em></h1>
              <p className="lead">Choose your dates and the number of guests. You will see what is free and the total price for the whole villa before you send a request.</p>
            </div>
            <div className="c-7-6 book__form">
              <h2 className="cap cap--pool" style={{ marginBottom: 12 }}>Live availability</h2>
              <p className="trust-line"><span><b>★ {site.ratings.google.score.toFixed(1)}</b> Google</span><span><b>{site.ratings.airbnb.score}</b> Airbnb</span><span><b>{site.ratings.expedia.score}/10</b> Expedia</span><span>as of {site.ratings.asOf}</span></p>
              <BookingMount mode="inline" title="Booking form with live availability" />
            </div>
            <div className="c-1-5 book__more" style={{ display: 'grid', gap: 28 }}>
              <div className="trust">
                <div><b>Rated {site.ratings.google.score.toFixed(1)} on Google </b><span>{site.ratings.google.count} reviews, plus {site.ratings.airbnb.score} on Airbnb and {site.ratings.expedia.score}/10 on Expedia ({site.ratings.expedia.count} {site.ratings.expedia.note}), as of {site.ratings.asOf}. <a href="/reviews/">Read them</a></span></div>
                {site.phone && <div><b>Questions before you book?</b><span>Call <a href={`tel:${site.phone}`}>{site.phoneDisplay}</a>{site.email ? <> or <a href={`mailto:${site.email}`}>email us</a></> : null}.</span></div>}
                <div><b>Pay at the property</b><span>Nothing is paid online or in advance. We confirm your dates and the total in writing, and you pay at the villa when you check in. InnRow, our booking form, never takes payments. <a href="/terms/#payment">Booking terms</a>.</span></div>
              </div>
              <ol className="ledger steps">
                <li><span className="cap cap--pool">1</span><span style={{ flex: 1 }}>Pick your dates and group size</span></li>
                <li><span className="cap cap--pool">2</span><span style={{ flex: 1 }}>See the price for the whole villa</span></li>
                <li><span className="cap cap--pool">3</span><span style={{ flex: 1 }}>Send your request, and we confirm it with you</span></li>
              </ol>
              <div className="ph ratio-43 book__img"><Img name="exterior-day" alt="The two-storey villa and its lawn in daylight" sizes="(min-width: 900px) 38vw, 1px" /></div>
            </div>
          </div>
        </section>

        <InShort>
          <p>You pay one price for the whole villa, not per room, for up to 12 guests. Your request goes straight to the owner, who confirms it with you.</p>
        </InShort>

        <PriceTable />

        <section className="section--tight wrap" id="how-the-price-works">
          <div className="g12">
            <div className="c-1-4 stack"><p className="cap cap--pool">How the price works</p><h2 className="d2">How our price <em>works</em></h2></div>
            <div className="c-6-7 prose">
              <p>Maison Claire has one price per night for the whole villa. It is not a per-head rate, and you do not pay by the room. Three things change it:</p>
              <ul>
                <li><b>Your dates.</b> Weekends, school holidays and festivals can cost more than ordinary weekdays.</li>
                <li><b>Your group size.</b> Enter the real number, children included, to see the right total.</li>
                <li><b>Your bedrooms.</b> A group of six can ask for the <a href="/the-villa/#three-bedrooms">three-bedroom option</a>.</li>
              </ul>
              <p>To compare with a per-head price you have seen elsewhere, divide the total by the number of people staying. Then check what each one includes: here it is four bedrooms with bathrooms, a kitchen and a pool that no other group uses.</p>
            </div>
          </div>
        </section>

        <section className="band-dark section--tight">
          <div className="wrap g12">
            <div className="c-1-5 stack">
              <p className="cap" style={{ color: 'var(--linen)' }}>What you pay for</p>
              <h2 className="d2">One price for <em>the whole villa</em></h2>
            </div>
            <ul className="c-7-6 ticks">
              <li>All four king bedrooms</li>
              <li>Four attached bathrooms</li>
              <li>Private infinity pool</li>
              <li>Full kitchen and dining for 8</li>
              <li>Three lounges</li>
              <li>Garden and balconies</li>
            </ul>
          </div>
        </section>

        <section className="section wrap">
          <div className="g12">
            <div className="c-1-4"><p className="cap cap--pool" style={{ marginBottom: 16 }}>Before you book</p><h2 className="d2">Straight answers</h2></div>
            <div className="c-6-7"><Faq items={faqs} /><p style={{ marginTop: 24 }}><a className="textlink" href="/house-rules/">House rules</a></p></div>
          </div>
        </section>
      </main>
    </>
  );
}
