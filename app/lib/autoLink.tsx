/** Links the first mention of each Atlas organisation in a signal or report body.
 *  Make one linker per page; it remembers what it has already linked. */
import React from 'react';
import { ALIASES, MENTION_RE, type Mention } from './atlasNames';
import { inlineLinks } from './inlineLinks';

const href = (m: Mention) => `/research/players/${m.slug}/`;
/** Never link inside these, and only link inside running text. */
const SKIP = new Set(['a', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'svg', 'figure', 'figcaption', 'summary', 'button', 'th', 'script', 'style']);
const PROSE = new Set(['p', 'li', 'td']);
const MD_LINK = /(\[[^\]]+\]\([^)\s]+\))/;

export function createLinker() {
  const seen = new Set<string>();
  const claim = (alias: string): Mention | null => {
    const m = ALIASES.get(alias.replace(/&amp;/g, '&'));
    if (!m || seen.has(m.id)) return null;
    seen.add(m.id);
    return m;
  };

  function plain(text: string): React.ReactNode {
    const out: React.ReactNode[] = [];
    let last = 0;
    for (const hit of text.matchAll(MENTION_RE)) {
      const m = claim(hit[1]);
      if (!m) continue;
      out.push(text.slice(last, hit.index), <a key={m.id} className="atlas-mention" href={href(m)} data-track="related_click" data-block="atlas-mention">{hit[1]}</a>);
      last = hit.index! + hit[1].length;
    }
    if (!out.length) return text;
    out.push(text.slice(last));
    return <>{out}</>;
  }

  /** A CMS text field, which may already carry [label](href) links. */
  function text(value?: string): React.ReactNode {
    if (!value) return value ?? null;
    const parts = value.split(MD_LINK);
    return <>{parts.map((part, i) => <React.Fragment key={i}>{i % 2 ? inlineLinks(part) : plain(part)}</React.Fragment>)}</>;
  }

  /** A report body shipped as an HTML string. */
  function html(source: string): string {
    let skip = 0;
    let prose = 0;
    return source.split(/(<[^>]*>)/).map((token) => {
      const tag = /^<(\/)?([a-zA-Z0-9]+)/.exec(token);
      if (tag) {
        const name = tag[2].toLowerCase();
        const step = tag[1] ? -1 : token.endsWith('/>') ? 0 : 1;
        if (SKIP.has(name)) skip = Math.max(0, skip + step);
        if (PROSE.has(name)) prose = Math.max(0, prose + step);
        return token;
      }
      if (token.startsWith('<') || skip || !prose) return token;
      return token.replace(MENTION_RE, (match) => {
        const m = claim(match);
        return m ? `<a class="atlas-mention" href="${href(m)}" data-track="related_click" data-block="atlas-mention">${match}</a>` : match;
      });
    }).join('');
  }

  /** A report body written as JSX. */
  function tree(node: React.ReactNode, inProse = false): React.ReactNode {
    if (typeof node === 'string') return inProse ? plain(node) : node;
    if (Array.isArray(node)) return node.map((child) => tree(child, inProse));
    if (!React.isValidElement(node)) return node;
    const el = node as React.ReactElement<{ children?: React.ReactNode; dangerouslySetInnerHTML?: { __html: string } }>;
    const name = typeof el.type === 'string' ? el.type : '';
    if (SKIP.has(name)) return el;
    const raw = el.props.dangerouslySetInnerHTML;
    if (raw) return React.cloneElement(el, { dangerouslySetInnerHTML: { __html: html(raw.__html) } });
    if (el.props.children === undefined) return el;
    const children = tree(el.props.children, inProse || PROSE.has(name));
    return Array.isArray(children)
      ? React.cloneElement(el, undefined, ...children)
      : React.cloneElement(el, undefined, children);
  }

  return { text, tree };
}
