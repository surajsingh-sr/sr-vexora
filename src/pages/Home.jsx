import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import About from "./About";
import Experience from "./Experience";
export default function Home() {
  return (
    <>
      <section className="hero">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1>Design that makes people stop and look.</h1>
          <p>
            I create logos, brand identities and campaign graphics for
            businesses and creators.
          </p>
          <div className="row">
            <Link className="btn" to="/portfolio">
              Explore my work
            </Link>
            <Link className="btn ghost" to="/booking">
              Hire me
            </Link>
          </div>
        </motion.div>
        <motion.div
          className="art"
          aria-hidden="true"
          initial={{ rotate: -12, scale: 0.8 }}
          animate={{ rotate: 0, scale: 1 }}
        >
          <span>SR</span>
        </motion.div>
      </section>
      <About />
      <Experience />
    </>
  );
}
