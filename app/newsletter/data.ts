export interface IssueMeta {
  slug: string;
  no: string;
  month: string;
  date: string;
  published: string;
  title: string;
  standfirst: string;
  readingTime: string;
  card: string;
  cover: string;
  ogImage: string;
  pdf: string;
  pdfReady: boolean;
  status: 'live' | 'forthcoming';
}

export const issues: IssueMeta[] = [{
  slug: 'sanket-yearbook-2026',
  no: 'Yearbook 2026',
  month: 'Annual 2026',
  date: '17 December 2026',
  published: '2026-12-17',
  title: 'Dependencies, Movement and Capture',
  standfirst: 'The first Sanket Yearbook asks how far India\'s 2026 investment, procurement and research became capability under Indian control. The answer: further at the ends of each value chain than in the middle. Five findings, the Board from June to November, and the record updated to 17 December. Free to read and share.',
  readingTime: 'Annual edition, 158 pp',
  card: 'https://library.techadyant.com/covers/sanket_yearbook_2026.webp',
  cover: 'https://library.techadyant.com/covers/sanket_yearbook_2026.webp',
  ogImage: 'https://library.techadyant.com/covers/sanket_yearbook_2026.webp',
  pdf: 'https://library.techadyant.com/free%20reports/sanket-yearbook-2026.pdf',
  pdfReady: true,
  status: 'live'
}, {
  slug: 'sanket-november-2026',
  no: 'Issue 07',
  month: 'November 2026',
  date: '26 November 2026',
  published: '2026-11-26',
  title: 'The Missing Middle',
  standfirst: 'India has the ore at the bottom and the orders at the top. In between - the separation plant, the magnet line, the cell factory - almost nothing runs yet. November’s money finally reached that middle; the output has not. The Index holds at 36, and Sanket goes live on YouTube.',
  readingTime: '13-min read',
  card: 'https://library.techadyant.com/covers/sanket_nov_2026.webp',
  cover: 'https://library.techadyant.com/covers/sanket_nov_2026.webp',
  ogImage: 'https://library.techadyant.com/covers/sanket_nov_2026.webp',
  pdf: 'https://library.techadyant.com/free%20reports/sanket-nov-26.pdf',
  pdfReady: true,
  status: 'live'
}, {
  slug: 'sanket-october-2026',
  no: 'Issue 06',
  month: 'October 2026',
  date: '25 October 2026',
  published: '2026-10-25',
  title: 'The First Line',
  standfirst: 'September found the conversion gap. October asks where the first owned output actually runs. A test range opened to industry, a magnet line with an address in Kakinada, a fab with signed customers - none is yet a running line, but each can now be tracked to one. The Sanket Index moves to 36.',
  readingTime: '12-min read',
  card: 'https://library.techadyant.com/covers/sanket_oct_2026.webp',
  cover: 'https://library.techadyant.com/covers/sanket_oct_2026.webp',
  ogImage: 'https://library.techadyant.com/covers/sanket_oct_2026.webp',
  pdf: 'https://library.techadyant.com/free%20reports/sanket-oct-26.pdf',
  pdfReady: true,
  status: 'live'
}, {
  slug: 'sanket-september-2026',
  no: 'Issue 05',
  month: 'September 2026',
  date: '27 September 2026',
  published: '2026-09-27',
  title: 'The Conversion Problem',
  standfirst: 'Five reports this month — aerospace, cloud, technology transfer, lunar and cooling — keep finding one gap: the inputs are strong, but the mechanism that converts them into owned output is not. Just ~1.1% of public R&D projects become products.',
  readingTime: '11-min read',
  card: 'https://library.techadyant.com/covers/sanket-sep-26.webp',
  cover: 'https://library.techadyant.com/covers/sanket-sep-26.webp',
  ogImage: 'https://library.techadyant.com/covers/sanket-sep-26.webp',
  pdf: 'https://library.techadyant.com/free%20reports/sanket-sep-26.pdf',
  pdfReady: true,
  status: 'live'
}, {
  slug: 'sanket-august-2026',
  no: 'Issue 04',
  month: 'August 2026',
  date: '17 August 2026',
  published: '2026-08-17',
  title: 'Pricing the Gap',
  standfirst: 'Three service roadmaps, one composite index, 312 import surfaces - August was the month India put a number on what it does not make. July priced the opportunity; August priced the gap. The question now is whether the numbers build anything.',
  readingTime: '10-min read',
  card: 'https://library.techadyant.com/covers/sanket_aug_26.webp',
  cover: 'https://library.techadyant.com/covers/sanket_aug_26.webp',
  ogImage: 'https://library.techadyant.com/covers/sanket_aug_26.webp',
  pdf: 'https://library.techadyant.com/free%20reports/sanket-aug-26-v2.pdf',
  pdfReady: true,
  status: 'live'
}, {
  slug: 'sanket-july-2026',
  no: 'Issue 03',
  month: 'July 2026',
  date: '19 July 2026',
  published: '2026-07-19',
  title: 'The Opportunity Economy',
  standfirst: 'Eight reports this month, one map: the layers India can build and own — sized, ranked and mostly upstream of the platform. June named the problem; July prices the opportunity.',
  readingTime: '9-min read',
  card: 'https://library.techadyant.com/covers/sanket-july-26.webp',
  cover: '/newsletter/july-at-a-glance.png',
  ogImage: '/newsletter/july-at-a-glance.png',
  pdf: 'https://library.techadyant.com/free%20reports/sanket-july-26.pdf',
  pdfReady: true,
  status: 'live'
}, {
  slug: 'sanket-june-2026',
  no: 'Issue 02',
  month: 'June 2026',
  date: '30 June 2026',
  published: '2026-06-30',
  title: 'Assembly Is Not Sovereignty',
  standfirst: 'Nine reports this month, one structural finding: India assembles — but the value lives upstream, in the layers it does not own. From the parts inside its drones to the software it runs on.',
  readingTime: '9-min read',
  card: 'https://library.techadyant.com/covers/sanket-june-2026.webp',
  cover: '/newsletter/june-at-a-glance.png',
  ogImage: '/newsletter/june-at-a-glance.png',
  pdf: 'https://library.techadyant.com/free%20reports/sanket-june-26.pdf',
  pdfReady: true,
  status: 'live'
}, {
  slug: 'sanket-may-2026',
  no: 'Issue 01',
  month: 'May 2026',
  date: '31 May 2026',
  published: '2026-05-31',
  title: 'India Buys Into the Middle of the Stack',
  standfirst: 'A $3.3bn substrate plant, a $150bn target, and a PLI that finally bites. May was the month India stopped chasing the fab — and started claiming the one layer it can actually own.',
  readingTime: '7-min read',
  card: 'https://library.techadyant.com/covers/sanket-may-2026.webp',
  cover: '/newsletter/strategic-intelligence.svg',
  ogImage: '/newsletter/global_stack.png',
  pdf: 'https://library.techadyant.com/free%20reports/sanket-may-26.pdf',
  pdfReady: true,
  status: 'live'
}];

export const getIssue = (slug: string) => issues.find((i) => i.slug === slug);
