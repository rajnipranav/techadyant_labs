import { ENGAGEMENTS } from './engagements';

export function EngagementTable() {
  return (
    <section className="sv-sec" aria-labelledby="shapes-h">
      <div className="wrap">
        <div className="sv-head">
          <div className="ed-kicker">Engagement types</div>
          <h2 id="shapes-h">Pick the shape that fits the decision</h2>
        </div>
        <table className="sv-table">
          <thead>
            <tr><th scope="col">Engagement</th><th scope="col">Timeline</th><th scope="col">Format</th><th scope="col">What it answers</th></tr>
          </thead>
          <tbody>
            {ENGAGEMENTS.map((e) => (
              <tr key={e.id}>
                <th scope="row">{e.k}</th>
                <td className="sv-time">{e.time}</td>
                <td className="sv-fmt">{e.fmt}</td>
                <td className="sv-what">{e.v}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="sv-note">
          Fees are fixed per project and quoted after a short scoping call — no open-ended retainers unless you want one.
        </p>
      </div>
    </section>
  );
}
