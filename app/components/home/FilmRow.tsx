import Link from 'next/link';
import { VIDEOS, YOUTUBE_CHANNEL } from '../../lib/videos';

/** Three newest films as quiet cards: a custom frame grab when one is set (`homeThumb`),
 *  otherwise the video's YouTube thumbnail so every card has an image. */
export function FilmRow() {
  const films = VIDEOS.filter((v) => v.id !== 'fimU1mYpfu4')
    .sort((a, b) => b.uploadDate.localeCompare(a.uploadDate))
    .slice(0, 3);
  return (
    <section className="hm-sec" aria-labelledby="films-h">
      <div className="wrap">
        <div className="section-head-ed">
          <div>
            <div className="ed-kicker">Films</div>
            <h2 id="films-h">The research, on screen</h2>
          </div>
        </div>
        <ul className="hm-films">
          {films.map((v) => {
            const source = v.placements.find((p) => p.type === 'report' && p.related)?.related;
            return (
              <li key={v.id}>
                <img src={v.homeThumb || `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`} alt="" width={640} height={360} loading="lazy" decoding="async" />
                <Link href={`/videos/${v.slug}/`} className="hm-film-title">{v.title}</Link>
                <span className="hm-meta">Film · {v.durationLabel}</span>
                {source && <Link href={source.href} className="hm-film-src">{source.label.replace(/^Read: /, 'Report: ')}</Link>}
              </li>
            );
          })}
        </ul>
        <p className="hm-films-foot">
          <Link href="/videos/">All {VIDEOS.length} films →</Link>
          <a href={YOUTUBE_CHANNEL} target="_blank" rel="noopener noreferrer">Subscribe on YouTube →</a>
        </p>
      </div>
    </section>
  );
}
