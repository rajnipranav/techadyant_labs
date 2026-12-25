import Link from 'next/link';
import { BarList, VizPanel } from '../viz/Viz';
import { currentChart } from '../../lib/chartOfWeek';
import { fmtDate } from './format';

export function ChartOfWeek() {
  const c = currentChart();
  return (
    <section className="hm-sec" aria-label="Chart of the week">
      <div className="wrap">
        <div className="hm-chart">
          <VizPanel kicker={`Chart of the week · ${fmtDate(c.asOf)}`} title={c.finding}>
            <p className="hm-meta hm-chart-unit">{c.unit}</p>
            <BarList label={c.finding} rows={c.rows} color="var(--brass)" />
            <p className="viz-note">
              Source: {c.source}. <Link href={c.href}>Read the signal →</Link>
            </p>
          </VizPanel>
        </div>
      </div>
    </section>
  );
}
