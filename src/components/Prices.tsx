import { site } from '@/content/site';

const inr = (n: number) => '₹' + n.toLocaleString('en-IN');

/** Whole-villa price by group size, with the cost per person. Shows nothing until the owner confirms prices in site.ts. */
export function PriceTable({ heading = 'What the villa costs' }: { heading?: string }) {
  const p = site.prices;
  if (!p || !p.rows.length) return null;
  return (
    <section className="section--tight wrap" aria-labelledby="prices">
      <div className="g12">
        <div className="c-1-4 stack"><p className="cap cap--pool">Prices</p><h2 id="prices" className="d2">{heading}</h2></div>
        <div className="c-6-7 prose">
          <table>
            <thead><tr><th scope="col">Guests</th><th scope="col">Whole villa, one night</th><th scope="col">Per person</th></tr></thead>
            <tbody>{p.rows.map((r) => <tr key={r.guests}><th scope="row">{r.guests}</th><td>{inr(r.total)}</td><td>{inr(Math.round(r.total / r.guests))}</td></tr>)}</tbody>
          </table>
          <p className="small">{p.applies}. As of {p.asOf}. Weekends, holidays and other dates are priced differently: the booking window shows the exact total.{p.note ? ` ${p.note}` : ''}</p>
        </div>
      </div>
    </section>
  );
}
