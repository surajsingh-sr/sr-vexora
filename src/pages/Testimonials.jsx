import { useEffect, useState } from "react";
import Form from "../components/Form";
export default function Testimonials() {
  const [list, set] = useState([]);
  useEffect(() => {
    fetch("/api/feedback")
      .then((r) => (r.ok ? r.json() : []))
      .then(set)
      .catch(() => {});
  }, []);
  return (
    <section>
      <h1>Client feedback</h1>
      {list.length ? (
        <div className="slider">
          {list.map((f, i) => (
            <article className="card pad" key={i}>
              <span className="avatar">{f.name[0]}</span>
              <h3>{f.name}</h3>
              <p aria-label={`${f.rating} of 5 stars`} className="stars">
                {"★".repeat(Math.min(5, Number(f.rating) || 0))}
              </p>
              <p>{f.message}</p>
            </article>
          ))}
        </div>
      ) : (
        <p>No reviews published yet. Worked with me? Be the first.</p>
      )}
      <h2>Share your experience</h2>
      <Form
        url="/api/feedback"
        button="Send feedback"
        success="Thank you! Your feedback will appear once approved."
        fields={[
          ["name", "Name"],
          ["email", "Email", "email"],
          ["rating", "Star rating", "select", ["5", "4", "3", "2", "1"]],
          ["message", "Feedback", "textarea"],
        ]}
      />
    </section>
  );
}
