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
                <Link href={`/videos/${v.slug}/`} className="hm-film-thumb" aria-label={`Watch: ${v.title}`}>
                  <img src={v.homeThumb || `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`} alt="" width={640} height={360} loading="lazy" decoding="async" />
                  <span className="hm-play" aria-hidden="true">
                    <svg viewBox="0 0 68 48"><path className="hm-play-bg" d="M66.52 7.74c-.78-2.93-2.49-5.41-5.42-6.19C55.79.13 34 0 34 0S12.21.13 6.9 1.55c-2.93.78-4.63 3.26-5.42 6.19C.06 13.05 0 24 0 24s.06 10.95 1.48 16.26c.78 2.93 2.49 5.41 5.42 6.19C12.21 47.87 34 48 34 48s21.79-.13 27.1-1.55c2.93-.78 4.64-3.26 5.42-6.19C67.94 34.95 68 24 68 24s-.06-10.95-1.48-16.26z" /><path d="M45 24 27 14v20z" fill="#fff" /></svg>
                  </span>
                </Link>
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
