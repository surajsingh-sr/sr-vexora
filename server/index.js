import express from "express";
import nodemailer from "nodemailer";
import { readFile, writeFile } from "node:fs/promises";
const app = express();
// app.use(express.json({ limit: "20kb" }));
app.use(express.urlencoded({ extended: true }));
const { SMTP_USER, SMTP_PASS, OWNER_EMAIL } = process.env;
const mail = nodemailer.createTransport({
  service: "gmail",
  auth: { user: SMTP_USER, pass: SMTP_PASS },
});
const FILE = new URL("./feedback.json", import.meta.url);
const load = () =>
  readFile(FILE, "utf8")
    .then(JSON.parse)
    .catch((e) => {
      if (e.code === "ENOENT") return [];
      throw e;
    });
const text = (b) =>
  Object.entries(b)
    .map(([k, v]) => `${k}: ${v}`)
    .join("\n");
const valid = (b) => /^\S+@\S+\.\S+$/.test(b.email || "") && b.name;
const route = (fn) => async (req, res) => {
  try {
    if (!valid(req.body))
      return res
        .status(400)
        .json({ error: "Name and a valid email are required." });
    await fn(req.body);
    res.json({ ok: true });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Could not send. Please try again." });
  }
};
const toOwner = (subject, b) =>
  mail.sendMail({
    from: SMTP_USER,
    to: OWNER_EMAIL,
    replyTo: b.email,
    subject,
    text: text(b),
  });


app.post(
  "/api/booking",
  route(async (b) => {
    // Check booking data
    console.log("Booking received:", b);

    // Send booking details to owner
    await toOwner(`New booking: ${b.service || "Service booking"}`, b);

    // Send confirmation email to customer
    await mail
      .sendMail({
        from: SMTP_USER,
        to: b.email,
        subject: "Booking received",
        text: "Your service booking has been successfully submitted! Thank you for choosing my services. I will contact you within 24 hours to discuss your project. Thank you!",
      })
      .catch(console.error);
  }),
);

app.post(
  "/api/contact",
  route((b) => toOwner(`Enquiry: ${b.subject}`, b)),
);
app.post(
  "/api/feedback",
  route(async (b) => {
    const all = await load();
    all.push({ ...b, approved: true });
    await writeFile(FILE, JSON.stringify(all, null, 2));
    await toOwner("New feedback to approve", b).catch(console.error);
  }),
);
app.get("/api/feedback", async (_, res) => {
  try {
    res.json(
      (await load())
        .filter((f) => f.approved)
        .map(({ name, rating, message }) => ({ name, rating, message })),
    );
  } catch {
    res.status(500).json([]);
  }
});
app.listen(5000, () => console.log("API on http://localhost:5000"));
