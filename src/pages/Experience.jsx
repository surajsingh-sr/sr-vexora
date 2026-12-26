import { useEffect } from "react";
import { animate, motion, useMotionValue, useTransform } from "framer-motion";
export default function Experience() {
  const n = useMotionValue(0),
    years = useTransform(n, (v) => Math.round(v));
  useEffect(() => animate(n, 4, { duration: 1.5 }).stop, [n]);
  return (
    <section>
      <h2>
        <motion.span className="big">{years}</motion.span> years of experience
      </h2>
      <div className="grid">
        {[
          ["Graphic design", "Identity, layout and visual systems."],
          ["Freelancing", "Managing briefs, timelines and delivery."],
          ["Creative projects", "Logos, campaigns and print pieces."],
          ["Client collaboration", "Regular check-ins and clear revisions."],
          ["Problem solving", "Design choices tied to your goal."],
        ].map(([t, d]) => (
          <article className="card pad" key={t}>
            <h3>{t}</h3>
            <p>{d}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
