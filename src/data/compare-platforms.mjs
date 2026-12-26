// The combined comparison on /compare/terraform-platforms/: Intentius against
// HCP Terraform and Pulumi Cloud, with Spacelift as the column for a tool
// that runs both engines. It is assembled from the two engines' own
// data and adds no claim of its own:
//
// - LEAD, the shared story, repeats cells from arenas.mjs (Terraform) and
//   compare-pulumi-platforms.mjs (Pulumi) side by side, and works out the
//   tier each vendor needs for all of terragucci's and plywood's features;
// - TERRAFORM and PULUMI are those two files as they are, less their behold
//   arenas;
// - CONTROL and BEHOLD are both behold arenas as one, since behold reads
//   both engines, split in two: CONTROL holds the rows that match what the
//   vendors' consoles show, and BEHOLD the rest. Rows the two files both ask
//   are merged; a row only one engine's file asks leaves the other engine's
//   vendor uncompared (a dash).
//
// Each data file says where its cells come from and when they were read.

import * as tf from './arenas.mjs';
import * as pu from './compare-pulumi-platforms.mjs';

const T = 'https://intentius.io/terragucci';
const PW = 'https://intentius.io/plywood';
const B = 'https://intentius.io/behold';
const PL = 'https://intentius.io/plunge';

const cell = (data, arena, q, v) => {
	const row = data.ARENAS.find((a) => a.id === arena).rows.find((r) => r.q === q);
	if (!row) throw new Error(`compare-platforms.mjs: no row "${q}" in ${arena}`);
	return row[v];
};
const row = (data, arena, q) => data.ARENAS.find((a) => a.id === arena).rows.find((r) => r.q === q);
const named = (name, c) => [name, ...c];
const srcs = (...cells) => cells.flatMap((c) => (Array.isArray(c[2]) ? c[2] : [c[2]]));

// The tier a vendor needs for every feature in a gating arena, and how many
// of them it has no equivalent for at any tier.
const need = (data, v, whose) => {
	let max = -1, none = 0;
	for (const f of data.GATED) {
		const c = f[v];
		if (c.plan !== null) max = Math.max(max, c.plan);
		else if (c.tier !== 'unpublished') none++;
	}
	return none ? `${data.PLANS[v][max]} still lacks ${none} of ${whose} ${data.GATED.length}` : data.PLANS[v][max];
};

const INTENTIUS = { id: 'in', name: 'Intentius', logo: { dark: '/brand/vendors/intentius-on-dark.svg', light: '/brand/vendors/intentius-on-light.svg' }, named: true, link: true, color: '#c9a96e', what: 'terragucci, choudoufu, plywood, plunge, behold, chant', href: '/tools/' };
const HCP = tf.VENDORS.find((v) => v.id === 'hcp');
const PC = pu.VENDORS.find((v) => v.id === 'pc');
const SL = { ...tf.VENDORS.find((v) => v.id === 'sl'), what: 'hosted, both engines' };
const VENDORS = [INTENTIUS, HCP, PC, SL];

export const TRADEMARKS = `${tf.TRADEMARKS} ${pu.TRADEMARKS.replace(' Spacelift and the Spacelift logo are trademarks of Spacelift, Inc.', '').replace(' Logos are used to identify each product and are shown unaltered.', '')}`;

// The first two comparisons on the page (LEAD and CONTROL) link each of our
// tools, and each engine's name, to where the page goes into it: the top of
// "Terraform in detail" or "Pulumi in detail" (Starlight's slugs for those
// headings), or an arena in it (Arenas.astro's `ar-${PREFIX}${id}`; the
// Terraform arenas have no prefix, the Pulumi ones `pulumi-`). A row's own
// `links` point a word at a closer arena for that row. TERRAFORM, PULUMI
// and BEHOLD carry no LINKS.
const TF_TOP = '#terraform-in-detail';
const PU_TOP = '#pulumi-in-detail';
const LINKS = {
	terragucci: TF_TOP,
	choudoufu: '#ar-choudoufu',
	plywood: PU_TOP,
	plunge: '#ar-pulumi-plunge',
	Terraform: TF_TOP,
	Pulumi: PU_TOP,
};
const LOCKS = { choudoufu: '#ar-concurrency', plunge: '#ar-pulumi-concurrency', Terraform: '#ar-concurrency', Pulumi: '#ar-pulumi-concurrency' };
const TIERS = { terragucci: '#ar-gating', plywood: '#ar-pulumi-gating', Terraform: '#ar-gating', Pulumi: '#ar-pulumi-gating' };

const OWNS = { Terraform: '#ar-ownership', Pulumi: '#ar-pulumi-ownership' };

const OWNED = 'Ownership recorded on the resource itself';
const IAM = 'Your cloud IAM decides who may change each resource';
// An engine arena's ownership row, for a column headed by the CI product:
// our cell names the engine that writes the tags.
const owned = (data, engine, v) => {
	const r = row(data, engine, OWNED);
	const [mark, text, src] = r[v];
	return { ...r, [v]: [mark, `with ${engine}, ${text}`, src] };
};

const GRAPH = 'Terraform and Pulumi on three clouds, in one graph';
const RUNS = 'Runs without calling the vendor';
const STATE = 'State stays in your own backend';

export const LEAD = {
	PREFIX: 'lead-',
	GRADIENT: true,
	LABEL: 'Intentius compared with HCP Terraform, Pulumi Cloud and Spacelift',
	READ_ON: `${tf.READ_ON} for Terraform, ${pu.READ_ON} for Pulumi`,
	TRY: tf.TRY,
	LINKS,
	VENDORS,
	ARENAS: [
		{
			id: 'story', title: "What's free here, against each vendor's top tier",
			rows: [
				{ q: OWNED, links: OWNS, def: 'Each taggable resource names its owner in tags on the resource.',
					in: { parts: [named('Terraform', owned(tf, 'choudoufu', 'tg').tg), named('Pulumi', owned(pu, 'plunge', 'pw').pw)] },
					hcp: cell(tf, 'choudoufu', OWNED, 'hcp'),
					pc: cell(pu, 'plunge', OWNED, 'pc'),
					sl: cell(tf, 'choudoufu', OWNED, 'sl') },
				{ q: IAM, links: OWNS, def: "ABAC: access granted or denied by attributes, most often tags. Your cloud's policy engine enforces it.",
					in: { parts: [named('Terraform', cell(tf, 'ownership', IAM, 'tg')), named('Pulumi', cell(pu, 'ownership', IAM, 'pw'))] },
					hcp: cell(tf, 'ownership', IAM, 'hcp'),
					pc: cell(pu, 'ownership', IAM, 'pc'),
					sl: { parts: [named('Terraform', cell(tf, 'ownership', IAM, 'sl')), named('Pulumi', cell(pu, 'ownership', IAM, 'sl'))] } },
				{ q: 'Resource-level concurrency', def: 'Two changes to one stack or root, on different resources, apply at the same time.',
					in: { parts: [
						['Terraform', 'good', 'with choudoufu, both apply at once', 'https://intentius.io/choudoufu/'],
						['Pulumi', 'good', 'with plunge, both apply at once', `${PL}/`],
					] },
					hcp: cell(tf, 'choudoufu', 'Two applies to one root, on different resources, run side by side', 'hcp'),
					pc: cell(pu, 'plunge', 'Two updates to one stack, on different resources, run side by side', 'pc'),
					sl: cell(tf, 'choudoufu', 'Two applies to one root, on different resources, run side by side', 'sl') },
				{ q: 'No stack lock', links: LOCKS, def: 'A change locks only the resources it touches, never the whole stack or root.',
					in: { parts: [
						['Terraform', 'good', 'with choudoufu, each resource locks alone', 'https://intentius.io/choudoufu/'],
						['Pulumi', 'good', 'with plunge, each resource locks alone', `${PL}/`],
					] },
					hcp: ['bad', 'locks the whole workspace', cell(tf, 'concurrency', 'One apply locks less than a whole root', 'hcp')[2]],
					pc: ['bad', 'locks the whole stack', cell(pu, 'concurrency', 'One update locks less than a whole stack', 'pc')[2]],
					sl: ['bad', 'locks the whole stack', cell(tf, 'concurrency', 'One apply locks less than a whole root', 'sl')[2]] },
				{ q: "Every terragucci and plywood feature on one tier", links: TIERS,
					in: ['good', `all ${tf.GATED.length} of terragucci's and all ${pu.GATED.length} of plywood's, free`, [`${T}/`, `${PW}/`]],
					hcp: ['bad', need(tf, 'hcp', "terragucci's"), 'https://www.hashicorp.com/en/pricing?product_intent=terraform'],
					pc: ['bad', need(pu, 'pc', "plywood's"), 'https://www.pulumi.com/pricing/'],
					sl: { parts: [
						['Terraform', 'bad', need(tf, 'sl', "terragucci's"), 'https://spacelift.io/pricing'],
						['Pulumi', 'bad', need(pu, 'sl', "plywood's"), 'https://spacelift.io/pricing'],
					] } },
				{ q: 'No license or usage fees',
					in: cell(tf, 'basics', 'No license or usage fees', 'tg'),
					hcp: cell(tf, 'basics', 'No license or usage fees', 'hcp'),
					pc: cell(pu, 'basics', 'No license or usage fees', 'pc'),
					sl: cell(tf, 'basics', 'No license or usage fees', 'sl') },
				{ q: 'Runs on runners you control',
					in: ['good', 'your CI runners', [`${T}/reference/threat-model/`, `${PW}/#limits`]],
					hcp: cell(tf, 'basics', 'Runs on runners you control', 'hcp'),
					pc: cell(pu, 'basics', 'Runs on runners you control', 'pc'),
					sl: cell(tf, 'basics', 'Runs on runners you control', 'sl') },
				{ q: STATE, def: 'State: the record of what Terraform or Pulumi created.',
					in: { parts: [named('Terraform', cell(tf, 'data', STATE, 'tg')), named('Pulumi', cell(pu, 'data', STATE, 'pw'))] },
					hcp: cell(tf, 'data', STATE, 'hcp'),
					pc: cell(pu, 'data', STATE, 'pc'),
					sl: { parts: [named('Terraform', cell(tf, 'data', STATE, 'sl')), named('Pulumi', cell(pu, 'data', STATE, 'sl'))] } },
				{ q: GRAPH,
					in: ['good', `behold: ${cell(tf, 'behold', GRAPH, 'tg')[1]}`, `${B}/using/three-cloud/`],
					hcp: cell(tf, 'behold', GRAPH, 'hcp'),
					pc: cell(pu, 'behold', GRAPH, 'pc'),
					sl: cell(tf, 'behold', GRAPH, 'sl') },
				{ q: RUNS,
					in: { parts: [named('Terraform', cell(tf, 'data', RUNS, 'tg')), named('Pulumi', cell(pu, 'data', RUNS, 'pw'))] },
					hcp: cell(tf, 'data', RUNS, 'hcp'),
					pc: cell(pu, 'data', RUNS, 'pc'),
					sl: cell(tf, 'data', RUNS, 'sl') },
			],
		},
	],
};

// The order here is deliberate: ownership by tag and the organisation's ABAC
// lead the comparison, and concurrency and locks follow as consequences.
// LEAD opens on those two rows, then the lock rows. Each engine's section
// opens on "Who owns what", ahead of the tier picker, with the engine arena's
// ownership row moved to the top of it; "Two changes at once" and the engine
// arena (choudoufu or plunge) keep their places lower down.
const lead = (data, engine, v) => data.ARENAS.filter((a) => a.id !== 'behold').map((a) => {
	if (a.id === 'ownership') return { ...a, first: true, rows: [owned(data, engine, v), ...a.rows] };
	if (a.id === engine) return { ...a, rows: a.rows.filter((r) => r.q !== OWNED) };
	return a;
});

export const TERRAFORM = { ...tf, LEVEL: 3, TRY: undefined, TRADEMARKS: undefined, ARENAS: lead(tf, 'choudoufu', 'tg') };

export const PULUMI = { ...pu, PREFIX: 'pulumi-', LEVEL: 3, TRY: undefined, TRADEMARKS: undefined, ARENAS: lead(pu, 'plunge', 'pw') };

// behold's arena once, over both engines, split in two: CONTROL second on
// the page and BEHOLD after the Pulumi section. Three questions are asked by both
// files and are merged into one row each, judged in every column: the graph
// across engines, drift on the graph, and unmanaged resources. Every other
// row keeps the cells its file has, and the engine it doesn't cover shows
// the "not compared" dash.
const tfB = tf.ARENAS.find((a) => a.id === 'behold');
const puB = pu.ARENAS.find((a) => a.id === 'behold');
const tfGraph = row(tf, 'behold', GRAPH), puGraph = row(pu, 'behold', GRAPH);
const tfDrift = row(tf, 'behold', 'Drift, shown on the graph'), puDrift = row(pu, 'behold', "Drift, shown on the graph from each engine's own read");
const tfFind = row(tf, 'behold', 'Finding cloud resources nothing manages'), puFind = row(pu, 'behold', 'Finds cloud resources no code manages');
const merged = new Set([tfGraph, puGraph, tfDrift, puDrift, tfFind, puFind]);
if (merged.has(undefined)) throw new Error('compare-platforms.mjs: a merged behold row is missing');

const RUN = 'Shows which run deployed each resource';
const puRun = row(pu, 'behold', RUN);
if (!puRun) throw new Error('compare-platforms.mjs: no behold row "' + RUN + '"');
const rest = [
	...puB.rows.filter((r) => !merged.has(r) && r !== puRun).map((r) => ({ q: r.q, in: r.pw, pc: r.pc, sl: r.sl })),
	...tfB.rows.filter((r) => !merged.has(r)).map((r) => ({ q: r.q, in: r.tg, hcp: r.hcp, sl: r.sl })),
];

// The control plane: the behold rows that match what HCP Terraform's and
// Pulumi Cloud's consoles show (the estate graph, drift on it, resources
// nothing manages, and which run deployed each resource). It sits second on
// the page, so its words link down the page like LEAD's. No row here runs or
// approves a plan; those stay in BEHOLD.
export const CONTROL = {
	PREFIX: 'plane-',
	LEVEL: 3,
	GRADIENT: true,
	LABEL: 'behold against the HCP Terraform, Pulumi Cloud and Spacelift consoles',
	READ_ON: `${tf.READ_ON} for Terraform, ${pu.READ_ON} for Pulumi`,
	LINKS,
	VENDORS,
	ARENAS: [
		{
			id: 'behold', title: 'One graph, every engine',
			blurb: 'behold is free. It reads Terraform through choudoufu and Pulumi through plunge.',
			lead: tfB.lead,
			rows: [
				{ q: GRAPH, in: tfGraph.tg, hcp: tfGraph.hcp, pc: puGraph.pc, sl: tfGraph.sl },
				{ q: 'Drift, shown on the graph from each engine\'s own read', def: 'Drift: a change made outside your code.',
					in: ['good', "live, from each engine's own read: plunge drift for Pulumi, choudoufu's plan for Terraform, chant's live read for chant", srcs(tfDrift.tg, puDrift.pw)],
					hcp: tfDrift.hcp, pc: puDrift.pc, sl: tfDrift.sl },
				{ q: 'Finds cloud resources no code manages',
					in: ['good', 'chant search --ambient reports those of a kind you manage', srcs(tfFind.tg, puFind.pw)],
					hcp: tfFind.hcp, pc: puFind.pc,
					sl: { parts: [named('Terraform', tfFind.sl), named('Pulumi', puFind.sl)] } },
				{ q: RUN, in: puRun.pw, pc: puRun.pc, sl: puRun.sl },
			],
		},
	],
};

// The rest of behold, after the Pulumi section: every row not in CONTROL.
export const BEHOLD = {
	PREFIX: 'graph-',
	LEVEL: 3,
	GRADIENT: true,
	LABEL: 'behold, HCP Terraform, Pulumi Cloud and Spacelift compared',
	READ_ON: `${tf.READ_ON} for Terraform, ${pu.READ_ON} for Pulumi`,
	VENDORS,
	TRADEMARKS,
	ARENAS: [
		{
			id: 'behold', title: 'Clusters, sharing and approvals',
			blurb: 'behold is free. Kubernetes, Helm, Argo CD and Flux need chant.',
			lead: tfB.lead,
			rows: rest,
		},
	],
};
