import { site } from '@/content/site';
import { meta } from '@/lib/meta';
import { Header } from '@/components/Chrome';
import { Crumbs, Faq, NextChapter, type QA } from '@/components/Bits';
import { BookingBand, TitleBlock } from '@/components/Sections';

export const metadata = meta('/faq/', 'Wayanad Villa FAQ | Maison Claire Service Villa, Meppadi',
  'Answers about Maison Claire, Meppadi, Wayanad: guests, bedrooms, the private pool, kitchen, check-out, booking and getting here.');

const T = (q: string, text: string, a?: React.ReactNode): QA => ({ q, text, a: a || <p>{text}</p> });

const groups: { title: string; items: QA[] }[] = [
  { title: 'The villa', items: [
    T('Do we get the whole villa?', 'Yes. Maison Claire is rented as a whole house to one group at a time. The pool, garden, kitchen and all four bedrooms are yours.'),
    T('How many bedrooms and bathrooms are there?', `${site.bedrooms} bedrooms, each with a king bed and its own attached bathroom with a walk-in shower. Two are on the ground floor and two upstairs, and two face Chembra Peak.`),
    T('How many guests can stay?', `Up to ${site.maxGuests}. The four king bedrooms sleep ${site.sleeps}, and each room takes one extra guest.`),
    T('Are the bedrooms air-conditioned?', site.ac ? 'Yes, all four bedrooms are air-conditioned.' : 'Please ask us before you book.'),
    T('Is there a kitchen?', 'Yes, a full kitchen with fridge, hob and chimney, microwave and a washing machine, plus a dining table for eight.'),
    T('Is the pool private?', 'Yes. The infinity-edge pool is only for your group, and it has underwater lights for evening swims.'),
    ...(site.wifi ? [T('Is there Wi-Fi?', 'Yes, there is Wi-Fi in the villa.')] : []),
    ...(site.parking ? [T('Is there parking?', site.parking + '.')] : []),
  ] },
  { title: 'Booking and stay', items: [
    T('How do I book?', 'Pick your dates in the booking window on this website to see availability and the price for the whole villa, then send a booking request. We confirm it with you. You can also WhatsApp or call +91 80060 01367.', <p>Pick your dates in the <a href="/rates-booking/">booking window</a> to see availability and the price for the whole villa, then send a booking request. We confirm it with you. You can also WhatsApp or call <a href="tel:+918006001367">+91 80060 01367</a>.</p>),
    T('What time is check-in and check-out?', `Check-out is by ${site.checkOut}.${site.checkIn ? ` Check-in is from ${site.checkIn}.` : ' We confirm the check-in time with your booking.'} Check-in is self check-in with a door keypad.`),
    T('What ID do we need?', 'Every guest needs a photo ID: passport, Aadhaar, driving licence or another government ID. The main guest must be 18 or older.'),
    T('Can we bring a pet?', (site.pets && 'No. ' + site.pets) ||'Please ask us before booking if you would like to bring a pet.'),
    T('How do we pay?', 'After we confirm your dates in writing, you pay a 50% advance by UPI, bank transfer or a secure payment link, and the balance at check-in. Payments go only to an account in the name of Padikkara Chandraprabha Praveen, the owner, and we send a receipt for each one. InnRow, our booking form, never takes payments.', <p>After we confirm your dates in writing, you pay a 50% advance by UPI, bank transfer or a secure payment link, and the balance at check-in. Payments go only to an account in the name of Padikkara Chandraprabha Praveen, the owner, and we send a receipt for each one. InnRow, our booking form, never takes payments. <a href="/terms/#payment">How payment works</a>.</p>),
    T('What is the cancellation policy?', 'On regular dates, cancel at least 3 days before check-in for a full refund; later cancellations are not refunded. Christmas, New Year and other special dates are non-refundable, and we tell you if your dates are special dates when we confirm your request.', <p>On regular dates, cancel at least 3 days before check-in for a full refund; later cancellations are not refunded. Christmas, New Year and other special dates are non-refundable, and we tell you if your dates are special dates when we confirm your request. <a href="/terms/">Booking terms</a>.</p>),
    T('Who runs Maison Claire?', `Maison Claire Service Villa is owned and run by ${site.operator}. Bookings on this website go through our booking system, InnRow.`),
  ] },
  { title: 'Getting here and around', items: [
    T('Where is Maison Claire?', `In the hills around ${site.locality}, in south Wayanad, Kerala. Meppadi is about 12 km from Kalpetta.`, <p>In the hills around {site.locality}, in south Wayanad, Kerala. Meppadi is about 12 km from Kalpetta. <a href="/location/">Location and directions</a>.</p>),
    T('How far is Meppadi from Kalpetta?', 'About 12 km by road.'),
    T('What is the nearest airport and railway station?', 'Calicut International Airport is about 87 km from Meppadi, and Kozhikode railway station about 78 km.'),
    T('How do we get here from Bangalore?', 'By road via Mysuru and the Bandipur forest, roughly 280 to 310 km. The forest road is closed to traffic from 9 PM to 6 AM, so plan to cross it in daylight.', <p>By road via Mysuru and the Bandipur forest, roughly 280 to 310 km. The forest road is closed to traffic from 9 PM to 6 AM, so plan to cross it in daylight. <a href="/bangalore-to-wayanad/">Full route guide</a>.</p>),
    T('What is there to do nearby?', 'The 900 Kandi glass bridge is 9 km away, Kanthanpara Falls 10 km, Chembra Peak 12 km and Soochipara Falls 15 km.', <p>The 900 Kandi glass bridge is 9 km away, Kanthanpara Falls 10 km, Chembra Peak 12 km and Soochipara Falls 15 km. <a href="/things-to-do-near-meppadi/">Things to do near Meppadi</a>.</p>),
    T('Is Meppadi safe to visit now?', 'Tourism across Wayanad is open. The 2024 landslide hit Mundakkai and Chooralmala, villages in the hills of Meppadi panchayat. On heavy-rain alerts the district can close tourist spots for a day, so check before you set out.', <p>Tourism across Wayanad is open. The 2024 landslide hit Mundakkai and Chooralmala, villages in the hills of Meppadi panchayat. On heavy-rain alerts the district can close tourist spots for a day. <a href="/wayanad-travel-update/">Latest travel update</a>.</p>),
  ] },
];

export default function Page() {
  const all = groups.flatMap((g) => g.items);
  return (
    <>
      <Header current="/faq/" />
      <main id="main">
        <TitleBlock crumbs={<Crumbs items={[['/faq/', 'FAQ']]} />} title={<>Wayanad villa FAQ: <em>straight answers</em></>}
          intro={<p>The things people ask before booking Maison Claire. Can't find yours? {site.phone ? <>Call <a href={`tel:${site.phone}`}>{site.phoneDisplay}</a> or see <a href="/contact/">contact</a>.</> : <a href="/contact/">Contact us</a>}</p>} />
        <section className="wrap" style={{ paddingBottom: 'var(--space)' }}>
          {groups.map((g) => (
            <div key={g.title} className="g12" style={{ marginBottom: 56 }}>
              <h2 className="c-1-4 cap cap--pool stick" style={{ paddingTop: 22 }}>{g.title}</h2>
              <div className="c-6-7"><Faq items={g.items} schema={false} /></div>
            </div>
          ))}
        </section>
        <BookingBand />
        <NextChapter href="/house-rules/" title="House rules" img="living-teal-light" />
      </main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: all.map((q) => ({ '@type': 'Question', name: q.q, acceptedAnswer: { '@type': 'Answer', text: q.text } })) }) }} />
    </>
  );
}
