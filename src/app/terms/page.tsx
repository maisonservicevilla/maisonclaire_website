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
            <h2>Prices and payment</h2>
            <p>The price shown in the booking window is for the whole villa for the dates and number of guests you choose. When we confirm your request, we tell you the total, any advance and how to pay us directly. Those terms form part of your booking.</p>
            <p>{site.name} is not registered for GST, so no GST is charged on direct bookings.</p>
            <h2 id="payment">How payment works</h2>
            <p>Booking requests on this website go through {site.bookingEngine.name}, our booking form. {site.bookingEngine.name} does not take any payment. When we confirm your dates, we send you a written confirmation by email or WhatsApp with your dates, number of guests, the total for the whole villa and the advance due.</p>
            <ul>
              <li><b>Advance:</b> {site.advance} of the total, to hold your dates.</li>
              <li><b>Balance:</b> the remaining {site.advance}, paid at check-in.</li>
              <li><b>How you can pay:</b> UPI, bank transfer (NEFT or IMPS) or a secure online payment link. The balance can also be paid in cash at check-in.</li>
              <li><b>Who you pay:</b> only an account in the name of <b>{site.payee}</b>, the owner of the villa. Your UPI or bank app shows this name before you pay. Please check it.</li>
              <li><b>Receipt:</b> we send a receipt for every payment, advance and balance.</li>
            </ul>
            <p><b>Stay safe:</b> we only contact you from {site.phoneDisplay} or {site.email}. We will never ask you to pay a different name, a third-party account, a wallet or a gift card, or to pay in a hurry to hold a discount. If anyone does, do not pay, and call us on {site.phoneDisplay}.</p>
            <p>If you prefer to book with platform protection, you can also book Maison Claire on <a href={site.listings.Airbnb} target="_blank" rel="noopener">Airbnb</a> or <a href={site.listings['Booking.com']} target="_blank" rel="noopener">Booking.com</a>.</p>
            <h2>Cancellation</h2>
            <ul>
              <li><b>Regular dates:</b> cancel at least 3 days before check-in for a full refund. Cancellations made less than 3 days before check-in are not refunded.</li>
              <li><b>Special dates</b> (Christmas, New Year and other peak dates): bookings are non-refundable. We tell you if your dates are special dates when we confirm your request, before you pay anything.</li>
            </ul>
            <p>To cancel or change dates, WhatsApp or email us. Refunds go back the way you paid.</p>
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
