// The Pulumi platforms comparison: plywood against Pulumi Cloud, and against
// Spacelift where it runs Pulumi. It has the shape of
// arenas.mjs (the Terraform one) and is drawn by the same Arenas.astro: every
// cell is a mark ("good", "warn", "bad"), a few words, and the source it
// rests on. Vendor pages were read on READ_ON; recheck them before changing a
// cell.
//
// A plywood cell states only what plywood's published docs describe. The
// plunge arena states only what plunge's published docs describe, and the
// behold arena only what behold's published docs describe.
//
// Logos: Pulumi's is the one public/brand/vendors already carries, and
// Spacelift's comes from its media page as in arenas.mjs. plywood's and
// plunge's are their own sites' pixel logos.

export const READ_ON = '2026-11-19';

export const LABEL = 'plywood, Pulumi Cloud and Spacelift compared';

export const GRADIENT = true;

export const VENDORS = [
	{ id: 'pw', name: 'plywood', logo: { dark: '/brand/vendors/plywood.png', light: '/brand/vendors/plywood.png' }, named: true, link: true, color: '#c98a3c', what: 'CI pipelines, no hosted service', href: 'https://intentius.io/plywood/' },
	{ id: 'pc', name: 'Pulumi Cloud', logo: { dark: '/brand/vendors/pulumi-on-dark.svg', light: '/brand/vendors/pulumi-on-light.svg' }, icon: true, color: '#a35dc9', what: 'hosted', href: 'https://www.pulumi.com/docs/deployments/concepts/' },
	{ id: 'sl', name: 'Spacelift', logo: { dark: '/brand/vendors/spacelift-on-dark.svg', light: '/brand/vendors/spacelift-on-light.svg' }, color: '#4f7cff', what: 'hosted', href: 'https://docs.spacelift.io/vendors/pulumi' },
];

export const TRADEMARKS = 'Pulumi and the Pulumi logo are trademarks of Pulumi Corporation, and plywood and plunge have no tie to it. Spacelift and the Spacelift logo are trademarks of Spacelift, Inc. Logos are used to identify each product and are shown unaltered.';

const PW = 'https://intentius.io/plywood';
const PL = 'https://intentius.io/plunge';
const PWE = 'https://github.com/INTENTIUS/plywood/blob/main/EVIDENCE.md';
// The stage pipeline guide: each environment of promotion as a stage of chant's pipeline.
const SPG = `${PW}/guides/run-a-stage-pipeline/`;
const B = 'https://intentius.io/behold';
const P = 'https://www.pulumi.com/docs';
// Pulumi Delivery and Pulumi Agents pages, read 2026-11-19. Delivery is in public
// preview; approval and decision gates, the agent step and agent triggers are Pro and Enterprise.
const D = `${P}/delivery/concepts`;
const DG = `${D}/stages-and-gates/`;
const AT = `${P}/ai/agents/triggers/`;
const PP = 'https://www.pulumi.com/pricing/';
const S = 'https://docs.spacelift.io';
const SP = 'https://spacelift.io/pricing';

// The plans each vendor sells, cheapest first. plywood has one.
export const PLANS = {
	pw: ['Included'],
	pc: ['Free', 'Essentials', 'Pro', 'Enterprise'],
	sl: ['Free', 'Starter', 'Business', 'Enterprise'],
};

export const GATED_BLURB = "Tick what you need. These are plywood's features.";

// The gating arena, as in arenas.mjs: `plan` indexes PLANS, `plan: null` is
// nothing equivalent, `tier: 'unpublished'` an offer no page puts on a plan.
export const GATED = [
	{ id: 'pr', label: 'Previews and updates from pull requests',
		pw: { plan: 0, note: 'GitHub, GitLab or Forgejo', src: `${PW}/getting-started/` },
		pc: { plan: 0, src: `${P}/deployments/concepts/triggers/` },
		sl: { plan: 0, note: 'feature preview', src: `${S}/vendors/pulumi` } },
	{ id: 'approval', label: 'An approval before an update',
		pw: { plan: 0, note: 'bound to one preview digest', src: `${PW}/concepts/waves-and-approvals/` },
		pc: { plan: 2, note: 'Delivery approval gate: named users or teams, a count; public preview', src: DG },
		sl: { plan: 1, src: SP } },
	{ id: 'policy', label: 'Policy as code on every preview',
		pw: { plan: 0, note: 'Rego, and your CrossGuard packs', src: `${PW}/guides/use-policy-packs/` },
		pc: { plan: 2, note: 'mandatory enforcement; Essentials is advisory', src: PP },
		sl: { plan: 1, src: SP } },
	{ id: 'drift', label: 'Drift detection', def: 'Drift: a change made outside your code.',
		pw: { plan: 0, note: 'one issue per stack', src: `${PW}/guides/turn-on-drift-checks/` },
		pc: { plan: 2, src: `${P}/deployments/concepts/drift/` },
		// Spacelift's pricing page, read 2026-10-30, lists drift detection only on
		// Business; its docs still say Starter+. The pricing page is what a buyer sees.
		sl: { plan: 2, note: 'private workers only', src: 'https://spacelift.io/pricing' } },
	{ id: 'ephemeral', label: 'A stack per pull request, deleted after a set time', def: 'Stack: one deployment of a Pulumi program, such as dev or prod.',
		pw: { plan: 0, note: 'deleted when the pull request closes or after a set time', src: `${PW}/guides/review-stacks/` },
		pc: { plan: 2, src: `${P}/deployments/concepts/ttl/` },
		sl: { plan: 2, note: 'private workers only', src: `${S}/concepts/stack/scheduling` } },
	{ id: 'audit', label: 'Audit trail',
		pw: { plan: 0, note: 'rows in your repository, kept as long as you like', src: `${PW}/guides/read-the-audit-trail/` },
		pc: { plan: 2, src: `${P}/administration/concepts/audit-logs/` },
		sl: { plan: 3, note: '30 days', src: `${S}/integrations/audit-trail` } },
	{ id: 'sso', label: 'SSO',
		pw: { plan: 0, note: "your forge's", src: `${PW}/#limits` },
		pc: { plan: 2, src: `${P}/administration/guides/saml/` },
		sl: { plan: 3, src: SP } },
	{ id: 'private', label: 'Runs on runners you control',
		// Spacelift's pricing page, read 2026-10-30, puts private workers on Business
		// and has no Starter+ plan; its worker-pools docs still say Starter+.
		pw: { plan: 0, note: 'your CI', src: `${PW}/#limits` },
		pc: { plan: 3, src: `${P}/administration/concepts/customer-managed-runners/` },
		sl: { plan: 2, src: SP } },
	{ id: 'selfhost', label: 'Nothing hosted by the vendor',
		// Self-hosting is listed under Enterprise as available on request; the page
		// no longer lists an Enterprise+ plan.
		pw: { plan: 0, note: 'nothing to host', src: `${PW}/concepts/how-it-works/` },
		pc: { plan: 3, src: `${P}/administration/self-hosting/` },
		sl: { plan: 3, note: 'on request', src: SP } },
	{ id: 'ai', label: 'AI on failed updates and drift',
		pw: { plan: 0, note: 'an agent opens a pull request on drift, a failed update or an alert; your model key', src: `${PW}/guides/agent-from-alerts-and-schedules/` },
		pc: { plan: 2, note: 'an agent can start on a failed operation', src: AT },
		sl: { plan: 0, note: 'summaries only', src: `${S}/concepts/run/summarization` } },
	{ id: 'waves', label: 'Updates dependent stacks in order, with an approval between waves', def: 'Wave: a group of stacks updated together, after the ones they depend on.',
		pw: { plan: 0, note: 'order from StackReference reads; each wave behind its gate', src: `${PW}/guides/stack-references/` },
		pc: { plan: 2, note: 'Delivery stages in order, each with its own gate; public preview', src: DG },
		sl: { plan: null, note: 'no gate between waves', src: `${S}/concepts/stack/stack-dependencies` } },
	{ id: 'grouped', label: 'One pull request comment for every stack a change touches',
		pw: { plan: 0, note: 'identical changes grouped, one approval for the set', src: `${PW}/concepts/why-previews-are-grouped/` },
		pc: { plan: null, src: `${P}/deployments/concepts/settings/` },
		sl: { plan: null, src: `${S}/concepts/policy/notification-policy` } },
	{ id: 'comment', label: 'Update from a pull request comment',
		pw: { plan: 0, note: '/plywood up before merge', src: `${PW}/guides/update-before-merge/` },
		pc: { plan: null, src: `${P}/deployments/concepts/triggers/` },
		sl: { plan: 1, src: `${S}/concepts/run/pull-request-comments` } },
	{ id: 'stale', label: 'Update only the preview that was approved',
		pw: { plan: 0, note: 'if the preview changed after approval, nothing is updated', src: `${PW}/guides/fix-a-refused-wave/` },
		pc: { plan: null, note: 'Delivery approvers see a preview that the docs say can be incomplete', src: DG },
		sl: { plan: 0, src: `${S}/concepts/run` } },
	{ id: 'notify', label: 'Slack, Teams and webhook notifications',
		pw: { plan: 0, note: 'signed webhook, Slack or Teams', src: `${PW}/guides/notify-a-chat-channel/` },
		pc: { plan: 1, src: `${P}/deployments/concepts/webhooks/` },
		sl: { plan: 1, src: SP } },
	{ id: 'oidc', label: 'Short-lived cloud credentials (OIDC)',
		pw: { plan: 0, note: 'a preview identity and an up identity, never the same', src: `${PW}/guides/scope-state-access/` },
		pc: { plan: 0, src: PP },
		sl: { plan: 1, src: SP } },
	{ id: 'review', label: 'A model reviews each pull request',
		pw: { plan: 0, note: 'your model key; approves nothing', src: `${PW}/guides/agent-review-a-pull-request/` },
		pc: { plan: 1, note: 'GitHub.com only', src: `${P}/ai/concepts/neo/code-reviews/` },
		sl: { plan: null, src: `${S}/concepts/run/summarization` } },
	{ id: 'estate', label: 'One view across every stack',
		pw: { plan: 0, note: 'one page for all stacks, flagging overdue drift checks', src: `${PW}/reference/cli/` },
		pc: { plan: 1, src: `${P}/discovery-governance/guides/search-resources/` },
		sl: { plan: 1, src: SP } },
	{ id: 'chat', label: 'Approve from Slack or Teams',
		pw: { plan: 0, note: 'a relay you run; plywood notify relay records it', src: `${PW}/guides/notify-a-chat-channel/` },
		pc: { plan: null, note: 'notifications only', src: `${P}/deployments/concepts/webhooks/` },
		sl: { plan: 1, note: 'Slack only', src: `${S}/integrations/chatops/slack` } },
	{ id: 'override', label: 'Policy overrides by named people',
		pw: { plan: 0, note: 'only people listed in .chant/overriders; each override recorded', src: `${PW}/guides/override-a-denial/` },
		pc: { plan: null, note: 'policy levels only', src: `${P}/discovery-governance/concepts/policy-as-code/policies/` },
		sl: { plan: null, note: 'denies are final', src: `${S}/concepts/policy/approval-policy` } },
	{ id: 'otel', label: 'Traces and metrics to your collector',
		pw: { plan: 0, note: 'OpenTelemetry over OTLP; your collector', src: `${PW}/guides/send-traces-and-metrics/` },
		pc: { plan: 0, note: 'CLI traces only', src: `${P}/iac/operations/debugging/performance-tracing/` },
		sl: { plan: 1, src: `${S}/integrations/observability/datadog` } },
	{ id: 'dora', label: 'DORA delivery metrics',
		pw: { plan: 0, note: 'on the estate page', src: `${PW}/reference/cli/` },
		pc: { plan: null, note: 'export and compute them yourself', src: 'https://www.pulumi.com/blog/import-your-pulumi-cloud-data-with-tap-pulumi-cloud/' },
		sl: { plan: null, tier: 'unpublished', src: `${S}/product/dashboard` } },
	{ id: 'actions', label: "Day-2 actions behind a second person's approval",
		pw: { plan: 0, note: 'a second person approves the one-resource preview', src: `${PW}/guides/run-a-day-2-action/` },
		pc: { plan: null, note: 'Delivery approval gates apply to release stages (Pro)', src: DG },
		sl: { plan: 1, note: 'Tasks; an approval policy can require two approvals', src: SP } },
	{ id: 'import', label: 'Import from another platform',
		pw: { plan: 0, note: 'Pulumi Deployments, pulumi/actions, Spacelift, env zero', src: `${PW}/guides/from-pulumi-actions/` },
		pc: { plan: null, src: `${P}/iac/comparisons/spacelift/` },
		sl: { plan: null, note: 'HCP Terraform only', src: `${S}/product/migrating-to-spacelift` } },
	{ id: 'mcp', label: 'An MCP server for your coding agent',
		pw: { plan: 0, note: 'read-only: stacks, runs and reports', src: `${PW}/guides/agent-read-over-mcp/` },
		pc: { plan: 1, note: 'stack tools', src: `${P}/ai/guides/set-up-mcp-server/` },
		sl: { plan: 0, src: `${S}/concepts/intelligence` } },
];

// The arenas after the gating one. Each row: a question, then a cell per vendor.
export const ARENAS = [
	{
		id: 'basics', title: 'The basics',
		rows: [
			{ q: 'No license or usage fees',
				pw: ['good', 'nothing; Apache-2.0', `${PW}/`],
				pc: ['bad', 'per resource-hour, and per Delivery pipeline on Essentials and Pro', PP],
				sl: ['bad', 'per worker', SP] },
			{ q: 'Runs on runners you control',
				pw: ['good', 'your CI runners', `${PW}/#limits`],
				pc: ['good', 'Enterprise', `${P}/deployments/concepts/`],
				sl: ['good', 'Business', [`${S}/concepts/worker-pools`, SP]] },
		],
	},
	{
		id: 'data', title: 'Where your things live',
		rows: [
			{ q: 'State stays in your own backend', def: 'State: the record of what Pulumi created.',
				pw: ['good', 'your own bucket, or Pulumi Cloud if you keep it', `${PW}/reference/backends/`],
				pc: ['bad', 'hosted, below Enterprise', [`${P}/iac/concepts/state-and-backends/`, `${P}/administration/self-hosting/`]],
				sl: ['good', '', `${S}/vendors/pulumi`] },
			{ q: 'Previews and run logs stay in your forge',
				pw: ['good', 'your forge', `${PW}/concepts/how-it-works/`],
				pc: ['bad', '', `${P}/deployments/concepts/`],
				sl: ['bad', '', `${S}/concepts/run`] },
			{ q: 'Audit trail in your own storage',
				pw: ['good', 'your repository, as rows in its git history', `${PW}/guides/read-the-audit-trail/`],
				pc: ['good', 'export, Enterprise', `${P}/administration/concepts/audit-logs/`],
				sl: ['bad', '30 days', `${S}/integrations/audit-trail`] },
			{ q: 'Runs without calling the vendor',
				pw: ['good', 'none past your CI, cloud and backend', `${PW}/concepts/how-it-works/`],
				pc: ['bad', 'below Enterprise', [`${P}/deployments/concepts/`, `${P}/administration/self-hosting/`]],
				sl: ['bad', 'below Enterprise', [`${S}/concepts/worker-pools`, SP]] },
		],
	},
	{
		id: 'ownership', title: 'Who owns what',
		rows: [
			{ q: 'Your cloud IAM decides who may change each resource',
				pw: ['warn', 'with plunge, AWS IAM and Azure Policy can read the plunge-stack tag; on Google Cloud the project is the fence', [`${PL}/aws/gate/`, `${PL}/azure/gate/`, `${PL}/gcp/gate/`]],
				pc: ['bad', 'its own roles, on stacks', `${P}/administration/concepts/rbac/`],
				sl: ['bad', 'its own spaces', `${S}/concepts/spaces`] },
		],
	},
	{
		id: 'leaving', title: 'Leaving',
		rows: [
			{ q: 'Your state stays put when you leave',
				pw: ['good', 'never moved', `${PW}/reference/backends/`],
				pc: ['bad', 'stack migrate', `${P}/iac/concepts/state-and-backends/`],
				sl: ['good', '', `${S}/vendors/pulumi`] },
			{ q: 'Your pipeline leaves with you',
				pw: ['good', 'plain CI files in your repo', `${PW}/guides/add-to-a-repo/`],
				pc: ['bad', '', `${P}/deployments/concepts/settings/`],
				sl: ['bad', '', `${S}/concepts/stack`] },
			{ q: 'Your policies run anywhere',
				pw: ['good', 'Rego and CrossGuard packs, run anywhere', `${PW}/guides/write-a-policy/`],
				pc: ['good', '', `${P}/discovery-governance/guides/policies-in-ci-cd/`],
				sl: ['bad', 'Spacelift fields', `${S}/concepts/policy`] },
			{ q: 'Cancel at any time',
				pw: ['good', 'nothing to cancel; Apache-2.0', `${PW}/`],
				pc: ['good', 'monthly tiers', PP],
				sl: ['bad', 'annual plans', SP] },
		],
	},
	{
		id: 'attest', title: 'The attestation\'s scope',
		blurb: "A vendor's SOC 2 covers its own service, not your estate.",
		rows: [
			{ q: 'No third party added to your audit scope',
				pw: ['good', 'none', `${PW}/reference/threat-model/`],
				pc: ['bad', '', 'https://www.pulumi.com/security/'],
				sl: ['bad', '', `${S}/product/security`] },
		],
	},
	{
		id: 'ai', title: 'AI that does the work',
		rows: [
			{ q: 'AI writes changes and fixes drift',
				pw: ['good', 'writes the change from /plywood agent, fixes drift, answers alerts and failed updates, reviews pull requests', [`${PW}/guides/agent-fix-drift/`, `${PW}/guides/agent-from-alerts-and-schedules/`, `${PW}/reference/config/`]],
				pc: ['good', 'on Pro and Enterprise, an agent starts on drift or a failed update and can open a pull request', [AT, `${P}/ai/concepts/neo/pull-requests/`]],
				sl: ['bad', 'summaries only', `${S}/concepts/run/summarization`] },
			{ q: 'AI runs in your CI with your model key',
				pw: ['good', 'your CI, your model key, behind your approvals', `${PW}/guides/agent-fix-drift/`],
				pc: ['bad', 'Pulumi Cloud; your key on Enterprise', `${P}/ai/concepts/neo/settings/`],
				sl: ['bad', '', `${S}/concepts/intelligence`] },
			{ q: 'AI on every tier',
				pw: ['good', 'every install, no tier', `${PW}/`],
				pc: ['bad', 'Essentials and up', PP],
				sl: ['good', '', `${S}/concepts/intelligence`] },
		],
	},
	{
		id: 'concurrency', title: 'Two changes at once',
		rows: [
			{ q: 'One update locks less than a whole stack',
				pw: ['warn', 'one resource only with plunge; stock Pulumi locks the stack', `${PW}/concepts/locking-and-staleness/`],
				pc: ['bad', 'whole stack', `${P}/deployments/concepts/settings/skip-intermediate-deployments/`],
				sl: ['bad', 'whole stack', `${S}/concepts/run`] },
			{ q: 'Updates to different stacks run side by side',
				pw: ['good', "side by side, up to your CI's capacity", `${PW}/#limits`],
				pc: ['good', 'Essentials', PP],
				sl: ['good', 'one per worker', `${S}/concepts/worker-pools`] },
		],
	},
	{
		id: 'delivery', title: 'Release pipelines',
		blurb: 'Pulumi Delivery is in public preview on every Pulumi Cloud plan. Its approval and decision gates, agent steps and agent triggers are Pro and Enterprise. A plywood cell states what plywood\'s published docs describe.',
		rows: [
			{ q: 'A gate that scores the risk of a preview',
				pw: ['good', 'above risk.approve_above a change needs an approval of its own digest; the preview note shows the score and its reasons, and a stage can add approval rules over it', [`${SPG}#stage-keys`, `${SPG}#the-preview-note`]],
				pc: ['good', 'on Pro and Enterprise, a decision gate rates each question against a maximumRisk you set; above it the release is rejected', DG] },
			{ q: 'Time to soak between stages',
				pw: ['good', 'a stage\'s soak holds the release until its checks have passed for the set duration after the last update; a failed check restarts the soak or holds the stage', `${SPG}#stage-keys`],
				pc: ['bad', 'Delivery pages describe no soak; stages run when upstream stages succeed and the gate passes', [DG, `${D}/`]] },
			{ q: 'A canary rollout',
				pw: ['good', 'waves.canary is the first wave of each stage; a soak with a check holds the waves after it', [`${SPG}#write-the-pipeline`, `${PW}/concepts/waves-and-approvals/`, PWE]],
				pc: ['warn', 'canary rollouts are code you write in the pipeline program', 'https://www.pulumi.com/blog/introducing-pulumi-delivery/'] },
			{ q: 'Roll back to an earlier release',
				pw: ['good', 'plywood rollback previews the release\'s program and updates behind a gate; a failed soak check requests it when on_verify_fail is rollback', [`${PW}/guides/roll-back-a-stack/`, `${SPG}#stage-keys`]],
				pc: ['good', 'a stage deploys an earlier release it ran before, and pauses; a local run\'s release cannot be rolled back', [DG, `${D}/`]] },
			{ q: 'Roll back, then hold the stage',
				pw: ['good', 'with pause_after_rollback a rollback pauses the stage, and plywood resume opens it again', `${SPG}#stage-keys`],
				pc: ['good', 'a rollback pauses the stage; resume starts the newest waiting release', DG] },
			{ q: 'Redeploy the current release',
				pw: ['bad', 'a promote or a rollback names the release it updates to', `${PW}/guides/promote-a-release/`],
				pc: ['good', 'reruns the current release with the same commits and values', DG] },
			{ q: 'Pause a stage',
				pw: ['good', 'plywood pause holds every promote into the stage and resume lets the newest waiting release in; a hold or a freeze window in plywood.yml does the same', [`${SPG}#hold-pause-and-reject`, `${SPG}#stage-keys`]],
				pc: ['good', 'a paused stage holds its release and queues waiting runs; needs write access to the pipeline stack', DG] },
			{ q: 'A stage with several upstream stages',
				pw: ['good', 'after lists the stages a release updates in before the stage opens for it', `${SPG}#stage-keys`],
				pc: ['good', 'from lists the upstream stages; the stage waits for the same release in each', DG] },
			{ q: 'Reject a release',
				pw: ['good', 'plywood reject or a /plywood reject comment turns down the release a stage waits on; its promote then exits 8 naming who rejected it', `${SPG}#hold-pause-and-reject`],
				pc: ['good', 'on Pro and Enterprise, approvers can reject the release', DG] },
			{ q: 'Gate rules combined with all and any',
				pw: ['good', 'approval rules grouped under all and any, nested three deep, per stage', `${SPG}#stage-keys`],
				pc: ['good', 'on Pro and Enterprise, all and any, nested three levels', DG] },
			{ q: 'An urgent path past the usual gate',
				pw: ['good', 'promote --urgent passes the stage\'s gate on one sealed approval from its urgent role, once the release updated in every stage before it', `${SPG}#hold-pause-and-reject`],
				pc: ['good', 'force-promote moves a release past a gate with a permission check, audit-logged; the release must have succeeded upstream', [DG, 'https://www.pulumi.com/product/delivery/']] },
			{ q: 'Values a stage publishes for other pipelines',
				pw: ['good', 'a stage publishes outputs or secrets as release artifacts that later stages read; with control.release the control repo reads them too', [`${SPG}#stage-keys`, `${PW}/concepts/control-repo/`]],
				pc: ['good', 'Artifact resources, secret if marked; another pipeline reads them through a PipelineSource', [DG, `${D}/sources-and-triggers/`]] },
			{ q: 'Commands before and after a preview or an update',
				pw: ['good', 'your commands before and after each preview and update; a failing one stops the wave or holds it for an approval', `${PW}/guides/run-hooks/`],
				pc: ['warn', 'resource hooks before and after create, update and delete, and error hooks; deployment pre-run commands', [`${P}/iac/concepts/resources/options/hooks/`, `${P}/deployments/concepts/settings/`]] },
			{ q: 'A cost estimate on the preview',
				pw: ['good', 'a command you name prices each preview; the note shows each stack\'s monthly change and the sum', `${PW}/guides/estimate-cost-and-hold-on-it/`],
				pc: ['bad', 'the Delivery docs describe none', [DG, `${D}/stacks-and-jobs/`]] },
			{ q: 'A hold when the cost passes a limit',
				pw: ['good', 'above cost.approve_above a wave waits for an approval of that cost, whatever its gate', `${PW}/guides/estimate-cost-and-hold-on-it/#hold-above-an-amount`],
				pc: ['bad', 'the Delivery docs describe none', [DG, `${D}/stacks-and-jobs/`]] },
			{ q: 'An agent step in a stage',
				pw: ['good', 'a model reads the release the stage takes and answers in a schema you declare; the answer approves and applies nothing', `${SPG}#stage-keys`],
				pc: ['good', 'on Pro and Enterprise, an Agent returns a response matching a responseSchema that later steps read', `${D}/agents/`] },
			{ q: 'Agents started by alerts',
				pw: ['good', 'Alertmanager, PagerDuty, Datadog, Honeycomb, Sentry and signed webhooks, through chant\'s relay; the agent opens a pull request', `${PW}/guides/agent-from-alerts-and-schedules/#answer-a-production-alert`],
				pc: ['good', 'on Pro and Enterprise, PagerDuty, Honeycomb, Sentry, Datadog and generic webhooks, with an Idempotency-Key and batching', AT] },
			{ q: 'Agents started by a failed update or a schedule',
				pw: ['good', 'a failed update records a signed fact for the agent; a cron runs a task you write; each opens a pull request', [`${PW}/guides/agent-from-alerts-and-schedules/#answer-a-failed-update`, `${PW}/guides/agent-from-alerts-and-schedules/#run-a-task-on-a-schedule`]],
				pc: ['good', 'on Pro and Enterprise, a failed operation or drift, hourly to weekly or cron schedules', AT] },
		],
	},
	{
		id: 'plunge', title: 'The engine underneath',
		blurb: 'plunge is free. plywood runs it with engine: plunge.',
		lead: { name: 'plunge', logo: { dark: '/brand/vendors/plunge.png', light: '/brand/vendors/plunge.png' }, named: true, link: true, href: `${PL}/` },
		rows: [
			{ q: 'Two updates to one stack, on different resources, run side by side',
				// Run directly on floci on 2026-11-02 (plywood#55): a second merge's commit carries the first merge's change, so while the
				// first still applies, plunge's per-resource record lets one of the two save the shared resource and the other is re-run.
				pw: ['warn', 'both apply once the first has landed; at the same moment, one is refused and re-run', [`${PL}/`, 'https://github.com/INTENTIUS/plywood/issues/55']],
				pc: ['bad', 'second queues', `${P}/deployments/concepts/settings/skip-intermediate-deployments/`],
				sl: ['bad', 'second waits', `${S}/concepts/run`] },
			{ q: 'Drift read for one resource alone',
				pw: ['good', 'one provider read, no stack refresh', `${PL}/`],
				pc: ['bad', 'whole stack', `${P}/deployments/concepts/drift/`],
				sl: ['bad', 'whole stack', `${S}/concepts/stack/drift-detection`] },
			{ q: 'Ownership recorded on the resource itself',
				pw: ['good', 'plunge-stack and plunge-urn tags on the resource itself', `${PL}/`],
				pc: ['bad', '', `${P}/iac/concepts/state-and-backends/`],
				sl: ['bad', '', `${S}/vendors/pulumi`] },
		],
	},
	{
		id: 'behold', title: 'One graph, every engine',
		blurb: 'behold is free. It reads Pulumi through plunge, and Terraform through choudoufu.',
		lead: { name: 'behold', logo: { dark: '/brand/vendors/behold-on-dark.svg', light: '/brand/vendors/behold-on-light.svg' }, named: true, link: true, href: `${B}/` },
		rows: [
			{ q: 'Terraform and Pulumi on three clouds, in one graph',
				pw: ['good', 'choudoufu and plunge projects drawn together across AWS, Azure and GCP, linked by shared outputs', `${B}/using/three-cloud/`],
				pc: ['good', 'Discovery on Essentials with 1 primary cloud account, Pro with 10', [`${P}/discovery-governance/concepts/discovery/`, PP]],
				sl: ['bad', 'list only', `${S}/concepts/resources`] },
			{ q: 'Drift, shown on the graph from each engine\'s own read',
				pw: ['good', 'plunge drift for Pulumi, choudoufu\'s plan for Terraform, chant\'s live read for chant', `${B}/using/three-cloud/#drift-per-engine`],
				pc: ['bad', 'not on a graph', `${P}/deployments/concepts/drift/`],
				sl: ['bad', 'not on a graph', `${S}/concepts/stack/drift-detection`] },
			{ q: "One approval over every engine's plan",
				pw: ['good', 'one approval covers the Pulumi and Terraform plans together; if any part changes, nothing applies', `${B}/using/three-cloud/#one-change-set-over-four-members`],
				pc: ['warn', 'on Pro and Enterprise, one approval per Delivery stage, over the previews of its Pulumi stacks', DG],
				sl: ['bad', 'per stack', `${S}/concepts/stack/stack-dependencies`] },
			{ q: 'Shows which run deployed each resource',
				pw: ['good', "commit, run, digest, actor and approver, from chant's release ledger", `${B}/using/reading-the-graph/#what-was-deployed-from-where`],
				pc: ['good', '', `${P}/iac/concepts/state-and-backends/`],
				sl: ['good', '', `${S}/concepts/run`] },
			{ q: 'Each pipeline stage\'s release, gate and soak',
				pw: ['good', 'a Stages tab per member: the release, gate, risk, soak, pause, queue and rollback request, for Pulumi, Terraform and SQL alike', `${B}/using/stages/`],
				pc: ['good', 'a stage page and a run page in the console for each Delivery pipeline; public preview', DG] },
			{ q: 'Finds cloud resources no code manages',
				pw: ['good', 'chant search --ambient reports those of a kind you manage', 'https://intentius.io/chant/cli/search/'],
				pc: ['good', 'Essentials', `${P}/discovery-governance/concepts/discovery/`],
				sl: ['bad', 'not for Pulumi', `${S}/vendors/pulumi`] },
		],
	},
];

// The features a buyer asks about first; the rest open with "show all".
export const FEATURED = ['pr', 'approval', 'policy', 'drift', 'ephemeral', 'audit', 'sso', 'private'];

export const TRY = [
	['Boot the plywood tutorial', `${PW}/tutorial/`],
];
