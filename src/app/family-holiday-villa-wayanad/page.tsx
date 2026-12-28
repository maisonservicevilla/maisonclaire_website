import { site } from '@/content/site';
import { meta } from '@/lib/meta';
import { Landing } from '@/components/Landing';

const whoWhere: [string, string, string][] = [
  ['Ground floor', '2 king bedrooms', 'Each with its own bathroom. Easy for grandparents: no stairs.'],
  ['Upstairs', '2 king bedrooms', 'Each with its own bathroom.'],
  ['Chembra Peak view', '2 of the 4 rooms', 'Wake up facing the highest peak in Wayanad.'],
];

export const metadata = meta('/family-holiday-villa-wayanad/', 'Family Villa in Wayanad with Private Pool | Maison Claire',
  'A family holiday villa in Wayanad with a private pool: four king bedrooms with bathrooms, two on the ground floor, and a full kitchen.', { image: 'living-chesterfield' });

export default function Page() {
  return (
    <Landing path="/family-holiday-villa-wayanad/" crumb="Family holidays" heroImg="dining" heroAlt="The dining table for eight inside the villa"
      title={<>A family holiday villa in Wayanad, <em>all under one roof</em></>}
      facts={['4 king bedrooms', '4 bathrooms', 'Private pool', 'Full kitchen']}
      lead={<>Three generations, one house. Grandparents get a quiet room of their own, the children get the pool, and <em>everyone eats at the same table</em> at the end of the day.</>}
      module={
        <section className="section--tight band-mist">
          <div className="wrap g12">
            <div className="c-1-4 stack"><p className="cap cap--pool">Who sleeps where</p><h2 className="d2">Room for <em>every branch</em> of the family</h2></div>
            <div className="c-6-7">
              <ol className="plan">{whoWhere.map(([n, w, d]) => <li key={n}><span className="plan__n">{n}</span><span className="cap cap--muted">{w}</span><span className="plan__d">{d}</span></li>)}</ol>
              <p className="lead" style={{ marginTop: 20 }}>Each room takes one extra guest, so the house sleeps up to {site.maxGuests}.</p>
            </div>
          </div>
        </section>
      }
      points={[
        { h: 'A bedroom and bathroom for each family', t: <p>All four bedrooms have a king bed and an attached bathroom, so two or three families can share without anyone queuing. Two of them are on the ground floor, which helps older relatives who would rather skip the stairs.</p>, img: 'bedroom-mountain-view', alt: 'Bedroom with a king bed and glass doors facing the hills' },
        { h: 'Home cooking, if you want it', t: <p>The full kitchen means you can feed fussy eaters, babies and grandparents on their own timetable. Restaurants are about 200 m away for nights off.</p>, img: 'kitchen', alt: 'Villa kitchen with fridge and hob' },
        { h: 'A pool only your family uses', t: <p>No strangers at the poolside. Keep an adult with the children whenever they swim, and the rest of the family can watch from the lawn.</p>, img: 'exterior-pool', alt: 'The private pool beside the villa' },
      ]}
      plan={{ title: <>Family days out <em>nearby</em></>, body: <><p>Kanthanpara Falls (10 km) is a short walk from the road and easy for most ages. The 900 Kandi glass bridge (9 km) is reached by jeep through the forest, so the trip there is part of the fun.</p><p>Plan bigger trips, like Edakkal Caves (24 km), for the morning, and be back at the villa for the pool by late afternoon. More ideas in <a href="/things-to-do-near-meppadi/">things to do near Meppadi</a>.</p><p>Planning around a holiday? We have 2027 dates and travel tips for <a href="/summer-vacation-villa-wayanad/">summer</a>, <a href="/eid-holiday-villa-wayanad/">Eid</a>, <a href="/onam-holiday-villa-wayanad/">Onam</a> and the <a href="/pooja-holidays-villa-wayanad/">Pooja holidays</a>.</p></> }}
      more={[{ id: 'family-reunion', title: <>A family reunion <em>in the hills</em></>, body: <><p>For a reunion, the hard part is getting everyone into one place. Here the whole family is in one house: up to {site.maxGuests} staying, a table for eight, three lounges and a lawn for the group photo.</p><p>Give the ground-floor bedrooms to the oldest guests, agree who cooks which day, and keep one evening free for the pool. If relatives want to join only for the day, <a href="/contact/">ask us first</a>. Coming in the holidays? See our pages for <a href="/summer-vacation-villa-wayanad/">summer</a>, <a href="/eid-holiday-villa-wayanad/">Eid</a>, <a href="/onam-holiday-villa-wayanad/">Onam</a> and <a href="/pooja-holidays-villa-wayanad/">Pooja</a>.</p></> }]}
      plan2={<p>One booking covers the whole house, which is usually simpler than three or four hotel rooms when grandparents, parents and children travel together. That is the point of a villa rental for families: a family holiday home in Wayanad, and family accommodation with room for everyone, from reunions to long weekends.</p>}
      faqs={[
    { q: 'Is Maison Claire a good villa for family stay in Wayanad?', a: <p>Yes. It is a spacious holiday villa for family gatherings: four king bedrooms with their own bathrooms, two of them on the ground floor, a full kitchen and a private pool.</p>, text: 'Yes. It is a spacious holiday villa for family gatherings: four king bedrooms with their own bathrooms, two of them on the ground floor, a full kitchen and a private pool.' },
        { q: 'Is the pool private to our family?', a: <p>Yes. Only your group uses the pool. The villa is rented whole, so no other guests are in the house or the garden. There is no lifeguard, so keep an adult with children near the water.</p>, text: 'Yes. Only your group uses the pool. The villa is rented whole, so no other guests are in the house or the garden. There is no lifeguard, so keep an adult with children near the water.' },
        { q: 'How many family members can stay?', a: <p>Up to {site.maxGuests}: two in each of the four king bedrooms, plus one extra guest per room.</p>, text: `Up to ${site.maxGuests}: two in each of the four king bedrooms, plus one extra guest per room.` },
        { q: 'Is there a ground-floor bedroom?', a: <p>Yes, two of the four bedrooms are on the ground floor, each with its own bathroom.</p>, text: 'Yes, two of the four bedrooms are on the ground floor, each with its own bathroom.' },
        { q: 'Can we cook for the children?', a: <p>Yes. The kitchen has a fridge, hob, microwave and a washing machine for the inevitable muddy clothes.</p>, text: 'Yes. The kitchen has a fridge, hob, microwave and a washing machine.' },
      ]}
      next={{ href: '/group-stay-villa-wayanad/', title: 'Group stays', img: 'terrace-view' }} />
  );
}
