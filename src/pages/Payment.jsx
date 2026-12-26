import { useEffect, useState } from "react";
import QRCode from "qrcode";
import { site } from "../data/site";
export default function Payment() {
  const [qr, set] = useState("");
  const ready = !site.upiId.startsWith("yourname");
  const upi = `upi://pay?pa=${encodeURIComponent(site.upiId)}&pn=${encodeURIComponent(site.upiName)}&cu=INR`;
  useEffect(() => {
    if (ready) QRCode.toDataURL(upi, { width: 320, margin: 2 }).then(set);
  }, []);
  return (
    <section className="narrow">
      <h1>Payment</h1>
      <p>
        Prices are in USD. UPI payments are made in rupees, so confirm the INR
        amount with me first.
      </p>
      <h2>UPI Payment </h2>
      {qr ? (
        <>
          <img className="qr" src={qr} alt="UPI QR code" />
          <p>{site.upiId}</p>
          <div className="row">
            <a className="btn" href={qr} download="upi-qr.png">
              Download QR code
            </a>
            <a className="btn ghost" href={upi}>
              Open UPI app
            </a>
          </div>
        </>
      ) : (
        <p>UPI is not set up yet.</p>
      )}
      <h2>Credit card</h2>
      {site.cardPaymentLink ? (
        <>
          <p>
            You’ll pay on the gateway’s secure page, which shows whether payment
            succeeded.
          </p>
          <a
            className="btn"
            href={site.cardPaymentLink}
            target="_blank"
            rel="noreferrer"
          >
            Pay by card
          </a>
        </>
      ) : (
        <p>Card payment is not set up yet. Please contact me.</p>
      )}
    </section>
  );
}
