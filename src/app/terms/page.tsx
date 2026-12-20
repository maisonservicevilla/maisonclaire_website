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
            <p>Your booking is a contract between you and {site.name}, owned and run by {site.operator}. Bookings on this website are made through our booking system, <a href={site.bookingEngine.url} target="_blank" rel="noopener">{site.bookingEngine.name}</a>, which receives your booking request for us. InnRow does not take any payment. See our <a href="/privacy/">privacy policy</a> for how your details are used.</p>
            <h2>How booking works</h2>
            <p>Choose your dates and group size to see availability and the total price, then send a request. Nothing is charged when you send it. A booking is confirmed only when we confirm it with you.</p>
            <h2>Prices</h2>
            <p>The price shown in the booking window is for the whole villa for the dates and number of guests you choose. {site.name} is not registered for GST, so no GST is charged on direct bookings.</p>
            <h2 id="payment">Payment: pay at the property</h2>
            <p>You pay nothing online and nothing in advance. Booking requests on this website go through {site.bookingEngine.name}, our booking form, which does not take any payment. When we confirm your dates, we send you a written confirmation by email or WhatsApp with your dates, number of guests and the total for the whole villa. You pay that total at the villa when you check in.</p>
            <p><b>Stay safe:</b> we never ask for any payment before you arrive. We only contact you from {site.phoneDisplay} or {site.email}. If anyone asks you to pay an advance, a deposit or a booking fee for Maison Claire, do not pay, and call us on {site.phoneDisplay}.</p>
            <h2>Cancellation</h2>
            <p>As nothing is paid before you arrive, there is no charge to cancel. If your plans change, please WhatsApp or email us at least 3 days before check-in so we can offer the dates to other guests.</p>
            <h2>Guests</h2>
            <p>The villa sleeps up to {site.maxGuests} guests (two per bedroom plus one extra in each room) unless we agree otherwise in writing. Every guest must show a valid photo ID, and the main guest must be 18 or older.</p>
            <h2>Check-out</h2>
            <p>Check-out is by {site.checkOut}.{site.checkIn ? ` Check-in is from ${site.checkIn}.` : ''}</p>
            <h2>House rules</h2>
            <p>Our <a href="/house-rules/">house rules</a> apply to every stay.</p>
            <h2>Bookings made on other websites</h2>
            <p>If you booked through Airbnb, Booking.com, MakeMyTrip or another platform, that platform's terms and cancellation policy apply to your booking.</p>
            <h2>Grievance officer</h2>
            <p>If you have a complaint about a booking or about how we handle your information, contact our grievance officer, {site.operator}, at {site.email ? <a href={`mailto:${site.email}`}>{site.email}</a> : null} or {site.phoneDisplay}. We acknowledge every complaint within {site.grievanceHours} hours and aim to resolve it within one month, as the Consumer Protection (E-Commerce) Rules, 2020 require.</p>
            <h2>Governing law</h2>
            <p>These terms are governed by the laws of India. Any dispute is subject to the courts at {site.jurisdiction}.</p>
            <h2>Contact</h2>
            <p>{site.name}, {site.fullAddress ? `${site.fullAddress}, ` : ''}{site.locality}, {site.district}, {site.state} {site.postalCode}. {site.phoneDisplay}{site.email ? <> · <a href={`mailto:${site.email}`}>{site.email}</a></> : null}</p>
          </div>
        </section>
      </main>
    </>
  );
}
