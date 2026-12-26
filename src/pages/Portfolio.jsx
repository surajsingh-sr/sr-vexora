import { useState, useEffect } from "react";
import { projects } from "../data/projects";
export default function Portfolio() {
  const [cat, setCat] = useState("All"),
    [view, setView] = useState(null);
  useEffect(() => {
    const f = (e) => e.key === "Escape" && setView(null);
    addEventListener("keydown", f);
    return () => removeEventListener("keydown", f);
  }, []);
  return (
    <section>
      <h1>My work</h1>
      <div className="row">
        {["All", ...new Set(projects.map((p) => p.category))].map((c) => (
          <button
            key={c}
            className={c === cat ? "btn" : "btn ghost"}
            onClick={() => setCat(c)}
          >
            {c}
          </button>
        ))}
      </div>
      <div className="grid">
        {projects
          .filter((p) => cat === "All" || p.category === cat)
          .map((p) => (
            <button
              className="card work"
              key={p.title}
              onClick={() => setView(p)}
            >
              <img src={p.image} alt={p.title} loading="lazy" />
              <div className="pad">
                <h3>{p.title}</h3>
                <p>
                  {p.category}. {p.desc}
                </p>
              </div>
            </button>
          ))}
      </div>
      {view && (
        <div
          className="lightbox"
          role="dialog"
          aria-label={view.title}
          onClick={() => setView(null)}
        >
          <img src={view.image} alt={view.title} />
          <button className="btn" autoFocus>
            Close
          </button>
        </div>
      )}
    </section>
  );
}
