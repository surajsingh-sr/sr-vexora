import { Link } from "react-router-dom";
import {
  Instagram,
  Twitter,
  Linkedin,
  MessageCircle,
  MessagesSquare,
} from "lucide-react";
import { site } from "../data/site";
import { services } from "../data/services";
const icons = {
  Instagram,
  X: Twitter,
  LinkedIn: Linkedin,
  Discord: MessagesSquare,
  WhatsApp: MessageCircle,
};
export default function Footer() {
  return (
    <footer>
      <div>
        <h3>{site.name}</h3>
        <p>Graphic design for brands that want to be remembered.</p>
        <div className="row">
          {Object.entries(site.socials).map(([n, u]) => {
            const I = icons[n];
            return (
              <a
                key={n}
                href={u}
                target="_blank"
                rel="noreferrer"
                aria-label={n}
              >
                <I />
              </a>
            );
          })}
        </div>
      </div>
      {/* <div>
        <h4>Services</h4>
        {services.map((s) => (
          <Link key={s.id} to={`/services/${s.id}`}>
            {s.name}
          </Link>
        ))}
      </div> */}
      <div>
        <h4>Explore</h4>
        <Link to="/portfolio">Portfolio</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/payment">Payment</Link>
        <a href={`mailto:${site.email}`}>{site.email}</a>
        <a href={`tel:${site.phone}`}>{site.phone}</a>
      </div>
      <div>
        <h4>Policies</h4>
        <Link to="/privacy">Privacy policy</Link>
        <Link to="/terms">Terms and conditions</Link>
        <Link to="/refunds">Refunds and cancellation</Link>
        <Link to="/revisions">Service and revisions</Link>
      </div>
      <small>
        ©❤️ {new Date().getFullYear()} {site.name}
      </small>
    </footer>
  );
}
