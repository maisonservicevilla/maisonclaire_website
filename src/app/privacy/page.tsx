import { site } from '@/content/site';
import { meta } from '@/lib/meta';
import { Header } from '@/components/Chrome';
import { Crumbs } from '@/components/Bits';
import { TitleBlock } from '@/components/Sections';

export const metadata = meta('/privacy/', 'Privacy Policy | Maison Claire Service Villa', 'How Maison Claire Service Villa and the services it uses handle your information when you visit this website or book a stay.', { noindex: true });

const eng = site.bookingEngine;

export default function Page() {
  return (
    <>
      <Header />
      <main id="main">
        <TitleBlock crumbs={<Crumbs items={[['/privacy/', 'Privacy']]} />} title="Privacy" intro={<p>Last updated 9 December 2026.</p>} />
        <section className="wrap" style={{ paddingBottom: 'var(--space)' }}>
          <div className="prose">
            <h2>Who we are</h2>
            <p>This website belongs to {site.name}, {site.fullAddress ? `${site.fullAddress}, ` : ''}{site.locality}, {site.district}, {site.state} {site.postalCode}, India. The villa is owned and run by {site.operator}, who decides how guest information is used. Contact: {site.phoneDisplay}{site.email ? <> or <a href={`mailto:${site.email}`}>{site.email}</a></> : null}.</p>

            <h2>Booking: {eng.name}</h2>
            <p>The booking form on this website is provided by <a href={eng.url} target="_blank" rel="noopener">{eng.name}</a>, our booking system. It runs inside the page from {eng.name}&apos;s own servers (app.innrow.com).</p>
            <p>When you check dates or send a booking request, {eng.name} collects the dates, the number of guests, your name, phone number and email, and any message you write. {eng.name} does not take payments or ask for card or bank details. It stores your request for us; we use it to confirm and manage your stay, and to contact you about it.</p>

            <h2>When you message or call us</h2>
            <p>If you WhatsApp, call or email us, we see your number or address and what you send. WhatsApp messages are carried by WhatsApp (Meta), under WhatsApp&apos;s own privacy terms. We use these messages only to answer you and arrange your stay.</p>

            <h2>At the villa</h2>
            <p>Indian law requires us to record a photo ID for every guest. We keep these records only as long as the law requires.</p>

            <h2>Website visits and analytics</h2>
            <p>We use Google Tag Manager and Google Analytics to see which pages are useful and how many visitors contact us or start a booking. They set cookies and receive technical details such as your approximate location, device and browser, and the pages you view. If you arrive from one of our Google ads, Google may also record that the visit came from the ad. We do not sell your information or use it for anything else. You can block these cookies in your browser, or use Google&apos;s <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener">opt-out add-on</a>.</p>

            <h2>Hosting and security</h2>
            <p>The website is hosted by Vercel and delivered through Cloudflare, which keep standard technical logs (such as IP address and browser type) to run and protect the service. Email to {site.email || 'our domain'} is forwarded through Cloudflare to our mailbox.</p>

            <h2>Who else sees your information</h2>
            <p>Only the services named above, and only to do their part. If you book through Airbnb, Booking.com, MakeMyTrip, Expedia or another platform, that platform collects your details under its own privacy policy and shares with us what we need for your stay.</p>

            <h2>Your rights</h2>
            <p>We handle your personal data under India&apos;s Digital Personal Data Protection Act, 2023. You give consent when you send a booking request or message us, and you can withdraw it at any time by writing to us; we then stop using your data and delete it, except what the law requires us to keep, such as guest ID records. You can also ask what information we hold about you, and ask us to correct or delete it.</p>
            <h2>Grievance officer</h2>
            <p>Our grievance officer is {site.operator}. Write to {site.email ? <a href={`mailto:${site.email}`}>{site.email}</a> : 'us'} or call or WhatsApp {site.phoneDisplay}. We acknowledge every request or complaint within {site.grievanceHours} hours. If you are not satisfied with our reply, you can complain to the Data Protection Board of India.</p>
          </div>
        </section>
      </main>
    </>
  );
}
