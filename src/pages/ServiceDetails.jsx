import { Link, useParams } from "react-router-dom";
import { services, money } from "../data/services";
import NotFound from "./NotFound";
export default function ServiceDetails() {
  const s = services.find((x) => x.id === useParams().id);
  if (!s) return <NotFound />;
  return (
    <section className="narrow">
      <h1>{s.name}</h1>
      <img src={s.image} alt={s.name} />
      <p>
        {s.short} We agree on a brief, I present a first direction, and we
        refine it together.
      </p>
      <h3>Benefits</h3>
      <li><b>Original design:</b> Made for your brand and your needs.</li>
  <li><b>Consistent brand look:</b> Matching colours, fonts and style.</li>
  <li><b>Ready-to-use files:</b> The right formats for print and digital.</li>
  <li><b>Revisions included:</b> Two rounds of changes based on your feedback.</li>
  <li><b>Clear communication:</b> Updates at every step of your project.</li>
      <h3>Deliverables</h3>
      <ul>
        {s.deliverables.map((d) => (
          <li key={d}>{d}</li>
        ))}
      </ul>
      <p>
        <b>From {money(s.price)} </b>/- <br />
         Delivery: {s.days}. <br />
         Includes 2 rounds of
        revisions.
      </p>
      <Link className="btn" to={`/booking?service=${s.id}`}>
        Book this service
      </Link>
    </section>
  );
}
