import { useSearchParams } from "react-router-dom";
import Form from "../components/Form";
import { services } from "../data/services";
export default function Booking() {
  const id = useSearchParams()[0].get("service");
  return (
    <section className="narrow">
      <h1>Book a service</h1>
      <Form
        key={id}
        url="/api/booking"
        button="Send booking"
        initial={{ service: services.find((s) => s.id === id)?.name }}
        success="Your service booking has been successfully submitted! I will contact you within 24 hours."
        fields={[
          ["name", "Full name"],
          ["email", "Email", "email"],
          ["phone", "Phone", "tel"],
          ["whatsapp", "WhatsApp number", "tel"],
          ["service", "Service", "select", services.map((s) => s.name)],
          ["description", "Project description", "textarea"],
          ["requirements", "Additional requirements", "textarea", null, true],
        ]}
      />
    </section>
  );
}
