import { CommissionForm } from '../CommissionForm';

const NEXT = [
  'We reply within two working days.',
  'A scoping call, at no cost and with no obligation.',
  'A written proposal with a fixed fee.',
];

export function EnquiryBand() {
  return (
    <section className="sv-sec" id="enquiry" aria-labelledby="enquiry-h">
      <div className="wrap">
        <div className="sv-head">
          <div className="ed-kicker">Start here</div>
          <h2 id="enquiry-h">Tell us what you’re deciding</h2>
        </div>
        <p className="sv-intro">A few lines is enough to begin.</p>
        <div className="sv-enquiry">
          <div className="sv-next">
            <h3>What happens next</h3>
            <ol>
              {NEXT.map((n) => <li key={n}>{n}</li>)}
            </ol>
            <p className="sv-note">Prefer email? <a href="mailto:labs@techadyant.com">labs@techadyant.com</a></p>
          </div>
          <CommissionForm source="services" />
        </div>
      </div>
    </section>
  );
}
