const pages = {
  privacy: [
    "Privacy policy",
    "I collect the details you enter in forms (name, email, phone numbers, project information) only to reply to you and deliver services. They are not sold. Email and payment providers process data needed to do their jobs. Contact me to have your data corrected or deleted.",
  ],
  terms: [
    "Terms and conditions",
    "A booking is a request until scope, price and timeline are agreed in writing. You must have the rights to any material you supply. Ownership of final designs passes to you after full payment. I may show the work in my portfolio unless we agree otherwise.",
  ],
  refunds: [
    "Refund and cancellation policy",
    "Cancel before work starts for a full refund. After work starts, you pay for work completed and the rest is refunded. Approved and delivered final files are not refundable. This does not limit rights given to you by law.",
  ],
  revisions: [
    "Service and revision policy",
    "Each project includes 2 rounds of revisions. A new direction or added scope is quoted separately. Delivery times begin once I have your brief and materials.",
  ],
};
export default function Policy({ id }) {
  const [t, b] = pages[id];
  return (
    <section className="narrow">
      <h1>{t}</h1>
      <p>{b}</p>
    </section>
  );
}
