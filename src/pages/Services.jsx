import { Link } from "react-router-dom";
import { services, money } from "../data/services";
export default function Services() {
  return (
    <section>
      <h1>Services</h1>
      <div className="grid">
        {services.map((s) => (
          <article className="card" key={s.id}>
            <Link to={s.id}>
              <img src={s.image} alt={s.name} loading="lazy" />
            </Link>
            <div className="pad">
              <h3>{s.name}</h3>
              <p>{s.short}</p>
              <b>From {money(s.price)}</b>
              <div className="row">
                <Link className="btn ghost" to={`/services/${s.id}`}>
                  View details
                </Link>
                <Link className="btn" to={`/booking?service=${s.id}`}>
                  Book now
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
