import type { Metadata } from "next";
import { EntityDossierView, robotsForTier } from "../react-dossier";
import { renderJsonLdScripts } from "../react-dossier/jsonLd";
import { loadCompanyDossier } from "../lib/companyDossier";
import { getThinRecordBySlug } from "../lib/thinRegistry";
import Link from "next/link";
import { sentenceMeta, withBrand } from "./lib/seoText";
import "../react-dossier/dossier.css";

const SITE = "https://labs.techadyant.com";
// Query-led descriptions based on existing dossier content; keep canonical and tier rules.
const SEARCH_SNIPPETS: Record<string, { title: string; description: string }> = {
  "matangi-usv": {
    // Dec 2026: fell from ~6 to ~8–10 for "matangi ship" behind fresher 2026
    // coverage of the armed Navy order; the dossier was updated on 9 Dec 2026.
    title: "Matangi Ship: Specs, Armed Variant & Navy Order (2026)",
    description: "Matangi is Sagar Defence's ~13 m autonomous boat: up to 50 knots, 2,000 kg payload and a 1,500 km crewless run. It now leads a 12-boat armed Navy order.",
  },
  "ada": {
    title: "ADA: Aeronautical Development Agency, Tejas & AMCA",
    description: "Explore Aeronautical Development Agency (ADA): its role in Tejas and AMCA aircraft design, HAL production links and India’s aerospace ecosystem.",
  },
  "gtre": {
    title: "GTRE: Full Form, DRDO Role & Kaveri Aero-Engine Programme",
    description: "Gas Turbine Research Establishment (GTRE): explore DRDO’s aero-engine laboratory, the Kaveri programme, capabilities and India’s engine dependencies.",
  },
  // Nov 2026 Search Console: page-1/2 impressions with zero clicks. Facts are
  // taken from each dossier's own "what it is" text.
  "mahindra-aero": {
    title: "Mahindra Aerospace: Aerostructures & Airbus H130 Fuselage",
    description: "Mahindra Aerospace is the Mahindra Group's aerospace arm (founded 2010). Its Bengaluru aerostructures plant builds the Airbus H130 helicopter fuselage. Profile and supply-chain role.",
  },
  "nal": {
    title: "National Aerospace Laboratories (NAL): CSIR Lab, SARAS & HANSA-3",
    description: "NAL is CSIR's Bengaluru aerospace laboratory (founded 1959): SARAS and HANSA-3 aircraft, wind-tunnel and structural testing for HAL, ADA and ISRO, and Tejas composites.",
  },
  "hex20": {
    title: "HEX20: Kerala Small-Satellite Maker Behind the Nila Satellite",
    description: "HEX20 builds CubeSat and small-satellite platforms from Thiruvananthapuram and Adelaide. It launched Nila, Kerala's first privately built satellite, in March 2025. Profile.",
  },
  "cemilac": {
    title: "CEMILAC: Full Form, DRDO Role & Military Certification",
    description: "CEMILAC is the Centre for Military Airworthiness and Certification. Explore its DRDO role in certifying military aircraft, UAVs and aero-engines.",
  },
};

// SEO: turn a vertical slug (e.g. "military-aerospace") into a searchable,
// human-readable category so entity titles read as real results, not auto-slugs.
const VERTICAL_LABELS: Record<string, string> = {
  "military-aerospace": "India Military Aerospace Ecosystem",
  "drones-uas": "India Drone & UAS Ecosystem",
  "counter-uas": "India Counter-UAS Ecosystem",
  space: "India Space Ecosystem",
  semiconductors: "India Semiconductor Ecosystem",
  defence: "India Defence Ecosystem",
};
function prettyVertical(vertical: string): string {
  return (
    VERTICAL_LABELS[vertical] ||
    "India " +
      vertical
        .replace(/-/g, " ")
        .replace(/\b\w/g, (m) => m.toUpperCase()) +
      " Ecosystem"
  );
}

function buildBreadcrumb(vertical: string, name: string, hubPath: string) {
  const hubLabel =
    hubPath.split("/").filter(Boolean).slice(-1)[0]?.replace(/-/g, " ") ||
    vertical;
  return (
    <div className="ed-breadcrumb">
      <Link href="/">Home</Link>
      <span className="sep">/</span>
      <Link href="/research/">The Atlas</Link>
      <span className="sep">/</span>
      <Link href={hubPath}>{hubLabel}</Link>
      <span className="sep">/</span>
      <span className="ed-breadcrumb-current">{name}</span>
    </div>
  );
}

// Company dossiers rank 7–13 for the company's own name (e.g. "cochin shipyard",
// "bharat electronics", "brahmos aerospace"), below the official site. The old
// "<Name> — India Defence Ecosystem" title said nothing a searcher could not get
// from the company itself; this one promises the independent angle the page
// actually carries (orders, programmes, dependencies), and keeps the brand when
// it fits.
const ORG_ENTITY_TYPES = ["company", "manufacturer", "organisation", "organization", "lab", "agency"];
function dossierTitle(name: string, entityType: string, vertical: string): string {
  if (ORG_ENTITY_TYPES.includes(String(entityType || "").toLowerCase())) {
    for (const t of [`${name}: Orders, Programmes & Supply Chain`, `${name}: India Supply-Chain Profile`]) {
      if (t.length <= 60) return withBrand(t);
    }
    return name;
  }
  const t = `${name} — ${prettyVertical(vertical)}`;
  return t.length <= 60 ? withBrand(t) : withBrand(name);
}

export function companyDossierMetadata(
  slug: string,
  vertical: string
): Metadata | null {
  const entry = loadCompanyDossier(slug, vertical);
  if (entry) {
    const { dossier } = entry;
    const prose = dossier.what_it_is?.prose;
    const keyRole = dossier.at_a_glance?.["Key India role"];
    const snippet = SEARCH_SNIPPETS[slug];
    const description =
      snippet?.description ||
      (prose ? sentenceMeta(prose) : "") ||
      (keyRole ? sentenceMeta(keyRole) : "") ||
      `${dossier.name} — ${dossier.vertical} in India's strategic ecosystem.`;
    const canonical = `${SITE}${entry.path}`;

    return {
      title: snippet?.title || dossierTitle(dossier.name, dossier.entity_type, dossier.vertical),
      description,
      alternates: { canonical },
      robots: robotsForTier(dossier.tier),
      openGraph: {
        title: dossier.name,
        description,
        url: canonical,
        type: "article",
        siteName: "Techadyant Labs",
        images: [
          dossier.header?.image?.src
            ? { url: dossier.header.image.src, alt: dossier.header.image.alt || dossier.name }
            : { url: "/og/default.png", width: 1200, height: 630, alt: dossier.name },
        ],
      },
      twitter: {
        card: "summary_large_image",
        title: dossier.name,
        description,
        images: [dossier.header?.image?.src || "/og/default.png"],
      },
    };
  }

  const thin = getThinRecordBySlug(slug);
  if (thin) {
    return {
      title: `${thin.name} — ${prettyVertical(thin.vertical)}`,
      description: thin.summary,
      alternates: { canonical: `${SITE}${thin.path}` },
      robots: { index: false, follow: true },
    };
  }

  return null;
}

export function renderCompanyDossierPage(slug: string, vertical: string) {
  const entry = loadCompanyDossier(slug, vertical);
  if (entry) {
    return (
      <>
        {renderJsonLdScripts(entry.dossier).map((script, index) => (
          <script
            key={index}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: script }}
          />
        ))}
        <EntityDossierView dossier={entry.dossier} />
      </>
    );
  }

  const thin = getThinRecordBySlug(slug);
  if (!thin) return null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Thing",
            name: thin.name,
            description: thin.summary,
            url: `${SITE}${thin.path}`,
          }),
        }}
      />
      <article className="ed-dossier" data-tier={thin.tier} data-vertical={thin.vertical}>
        <header className="ed-page-head">
          <div className="wrap inner">
            {buildBreadcrumb(thin.vertical, thin.name, thin.parent_hub_path)}
            <div className="ed-kicker" style={{ color: "var(--brass, #C9A84C)" }}>
              {thin.entity_type} · {thin.vertical}
            </div>
            <h1>{thin.name}</h1>
            <p className="lede">{thin.summary}</p>
          </div>
        </header>

        <section className="wrap">
          <div
            style={{
              fontSize: 14,
              color: "var(--text-dim)",
              lineHeight: 1.8,
              marginBottom: 16,
            }}
          >
            <div>
              Status: <span style={{ color: "var(--brass)" }}>Thin record</span>
            </div>
            <div>
              Tier:{" "}
              <span style={{ color: "var(--text-muted)" }}>
                {thin.tier} — not yet assigned a full dossier
              </span>
            </div>
            {thin.website && (
              <div>
                Website:{" "}
                <a
                  href={thin.website}
                  target="_blank"
                  rel="noreferrer"
                  style={{ color: "var(--link, #6cb0ff)" }}
                >
                  {thin.website} ↗
                </a>
              </div>
            )}
          </div>

          {thin.open_questions?.length > 0 && (
            <div>
              <div className="ed-kicker" style={{ marginBottom: 10 }}>
                Open questions
              </div>
              <ul
                style={{
                  listStyle: "none",
                  margin: 0,
                  padding: 0,
                  display: "grid",
                  gap: 8,
                }}
              >
                {thin.open_questions.map((q, i) => (
                  <li
                    key={i}
                    style={{
                      border: "1px solid var(--border, rgba(255,255,255,.12))",
                      borderRadius: 8,
                      padding: "10px 14px",
                      fontSize: 14,
                      color: "var(--text-dim)",
                    }}
                  >
                    {q}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div style={{ marginTop: 18 }}>
            <Link href={thin.parent_hub_path} style={{ color: "var(--text-dim)", fontSize: 13 }}>
              ← Back to the hub
            </Link>
          </div>
        </section>
      </article>
    </>
  );
}

function normaliseDossier(dossier: any): any {
  if (!dossier) return dossier;
  const out = { ...dossier };

  out.header = {
    ...(out.header || {}),
    chips: Array.isArray(out.header?.chips) ? out.header.chips : [],
    operational_domains: Array.isArray(out.header?.operational_domains)
      ? out.header.operational_domains
      : [],
  };

  if (typeof out.intelligence_assessment === "string") {
    out.intelligence_assessment = {
      methodology_path: "/research/methodology/",
      dimensions: [],
      raw: out.intelligence_assessment,
    };
  }

  const graph = out.graph || {};
  out.graph = {
    ...graph,
    maker_other_systems: Array.isArray(graph.maker_other_systems)
      ? graph.maker_other_systems
      : [],
    peer_systems: Array.isArray(graph.peer_systems) ? graph.peer_systems : [],
    related_components: Array.isArray(graph.related_components)
      ? graph.related_components
      : [],
    related_pillars: Array.isArray(graph.related_pillars) ? graph.related_pillars : [],
    referenced_by: Array.isArray(graph.referenced_by) ? graph.referenced_by : [],
  };

  out.sites = Array.isArray(out.sites) ? out.sites : [];

  return out;
}
