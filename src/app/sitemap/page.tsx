import { meta } from '@/lib/meta';
import { Header } from '@/components/Chrome';
import { Crumbs } from '@/components/Bits';
import { BookingBand, TitleBlock } from '@/components/Sections';
import { pageGroups } from '@/content/pages';

export const metadata = meta('/sitemap/', 'Sitemap | Maison Claire Service Villa, Wayanad',
  'Every page on the Maison Claire website in one list: the villa, booking, group and holiday stays, places to visit and routes to Wayanad.');

export default function Page() {
  return (
    <>
      <Header />
      <main id="main">
        <TitleBlock crumbs={<Crumbs items={[['/sitemap/', 'Sitemap']]} />} title={<>Every page, <em>in one place</em></>}
          intro={<p>Looking for something? Here is the whole website, from the villa and booking to travel guides for Wayanad.</p>} />
        <section className="wrap smap" aria-label="All pages">
          {pageGroups.map((g) => (
            <div key={g.title}>
              <h2 className="d4">{g.title}</h2>
              <p className="small">{g.note}</p>
              <ul className="x">{g.links.map(([h, t]) => <li key={h}><a href={h}>{t}</a></li>)}</ul>
            </div>
          ))}
        </section>
        <BookingBand title="See if your dates are free" />
      </main>
    </>
  );
}
