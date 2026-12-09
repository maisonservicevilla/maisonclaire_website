import { site } from '@/content/site';
import { meta } from '@/lib/meta';
import { Header } from '@/components/Chrome';
import { Crumbs } from '@/components/Bits';
import { TitleBlock } from '@/components/Sections';

export const metadata = meta('/terms/', 'Booking Terms | Maison Claire Service Villa', 'Booking terms for direct stays at Maison Claire Service Villa, Meppadi, Wayanad.', { noindex: true });

export default function Page() {
  return (
    <>
      <Header />
      <main id="main">
        <TitleBlock crumbs={<Crumbs items={[['/terms/', 'Booking terms']]} />} title="Booking terms" intro={<p>Last updated 9 December 2026.</p>} />
        <section className="wrap" style={{ paddingBottom: 'var(--space)' }}>
          <div className="prose">
            <h2>Who you book with</h2>
            <p>Your booking is a contract between you and {site.name}, owned and run by {site.operator}. Bookings on this website are made through our booking system, <a href={site.bookingEngine.url} target="_blank" rel="noopener">{site.bookingEngine.name}</a>, which handles the booking request and any online payment for us. See our <a href="/privacy/">privacy policy</a> for how your details are used.</p>
            <h2>How booking works</h2>
            <p>Choose your dates and group size to see availability and the total price, then send a request. A booking is confirmed only when we confirm it with you.</p>
            <h2>Prices and payment</h2>
            <p>The price shown in the booking window is for the whole villa for the dates and number of guests you choose. Payment and deposit terms are shown before you confirm, and they form part of your booking.</p>
            <h2>Cancellation</h2>
            <p>The cancellation policy for your dates is shown in the booking form before you confirm. If you need to cancel or change dates, WhatsApp or email us as soon as you can.</p>
            <h2>Guests</h2>
            <p>The villa sleeps up to {site.maxGuests} guests (two per bedroom plus one extra in each room) unless we agree otherwise in writing. Every guest must show a valid photo ID, and the main guest must be 18 or older.</p>
            <h2>Check-out</h2>
            <p>Check-out is by {site.checkOut}.{site.checkIn ? ` Check-in is from ${site.checkIn}.` : ''}</p>
            <h2>House rules</h2>
            <p>Our <a href="/house-rules/">house rules</a> apply to every stay.</p>
            <h2>Bookings made on other websites</h2>
            <p>If you booked through Airbnb, Booking.com, MakeMyTrip or another platform, that platform's terms and cancellation policy apply to your booking.</p>
            <h2>Contact</h2>
            <p>{site.name}, {site.fullAddress ? `${site.fullAddress}, ` : ''}{site.locality}, {site.district}, {site.state} {site.postalCode}. {site.phoneDisplay}{site.email ? <> · <a href={`mailto:${site.email}`}>{site.email}</a></> : null}</p>
          </div>
        </section>
      </main>
    </>
  );
}
