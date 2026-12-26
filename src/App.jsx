import { useEffect, useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { motion, MotionConfig } from "framer-motion";
import { ArrowUp } from "lucide-react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Experience from "./pages/Experience";
import Services from "./pages/Services";
import ServiceDetails from "./pages/ServiceDetails";
import Portfolio from "./pages/Portfolio";
import Testimonials from "./pages/Testimonials";
import Booking from "./pages/Booking";
import Contact from "./pages/Contact";
import Payment from "./pages/Payment";
import Policy from "./pages/Policy";
import NotFound from "./pages/NotFound";
export default function App() {
  const { pathname } = useLocation();
  const [top, setTop] = useState(false);
  useEffect(() => {
    scrollTo(0, 0);
    const n = pathname.split("/")[1];
    document.title = `${n ? n[0].toUpperCase() + n.slice(1) : "Home"} | Graphic design portfolio`;
  }, [pathname]);
  useEffect(() => {
    const f = () => setTop(scrollY > 400);
    addEventListener("scroll", f);
    return () => removeEventListener("scroll", f);
  }, []);
  return (
    <MotionConfig reducedMotion="user">
      <Navbar />
      <motion.main
        key={pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <Routes>
          {[
            ["/", <Home />],
            ["/about", <About />],
            ["/experience", <Experience />],
            ["/services", <Services />],
            ["/services/:id", <ServiceDetails />],
            ["/portfolio", <Portfolio />],
            ["/testimonials", <Testimonials />],
            ["/booking", <Booking />],
            ["/contact", <Contact />],
            ["/payment", <Payment />],
            ...["privacy", "terms", "refunds", "revisions"].map((id) => [
              "/" + id,
              <Policy id={id} />,
            ]),
            ["*", <NotFound />],
          ].map(([p, el]) => (
            <Route key={p} path={p} element={el} />
          ))}
        </Routes>
      </motion.main>
      <Footer />
      {top && (
        <button
          className="btn up"
          aria-label="Back to top"
          onClick={() => scrollTo({ top: 0, behavior: "smooth" })}
        >
          <ArrowUp />
        </button>
      )}
    </MotionConfig>
  );
}
