export type PromptTag =
  | "Product Strategy"
  | "User Research"
  | "Growth"
  | "Ops"
  | "Marketing"
  | "Design"
  | "Analytics";

export type PromptTone = "Analytical" | "Friendly" | "Direct" | "Visionary";

export type PromptStage = "Discover" | "Define" | "Build" | "Launch" | "Scale";

export interface PromptTemplate {
  id: string;
  title: string;
  description: string;
  prompt: string;
  tags: PromptTag[];
  tone: PromptTone;
  stage: PromptStage;
  estimatedDuration: string;
  outcome: string;
}

export const promptLibrary: PromptTemplate[] = [
  {
    id: "growth-pulse-review",
    title: "Growth Channel Pulse Review",
    description:
      "Quickly assess acquisition performance and surface outliers that deserve attention.",
    prompt: `You are a growth strategist reviewing weekly channel performance for a product company. Consider the following inputs:
- Channels: {channels with metrics}
- Core metric: {north star metric}
- Recent experiments: {summaries}

Produce:
1. A concise overview (max 120 words) summarizing what changed and potential causes.
2. Three channels that warrant deeper investigation and why.
3. One opportunity hypothesis ranked by confidence and expected impact.`,
    tags: ["Growth", "Analytics"],
    tone: "Analytical",
    stage: "Scale",
    estimatedDuration: "6 min",
    outcome: "Identifies signal from weekly metrics review."
  },
  {
    id: "persona-synthesis",
    title: "Persona Synthesis Sprint",
    description:
      "Transform raw interview notes into insight-rich personas with clear JTBD statements.",
    prompt: `Act as a product researcher. You will receive raw user interview notes.

Steps:
1. Identify distinct user personas (max 4) present in the transcript.
2. For each persona, summarize: core need, JTBD phrased as “When I…, I want…, so I can…”, 3 strongest pain points, and adoption barriers.
3. Close with a confidence score and list what additional evidence would increase confidence.`,
    tags: ["User Research", "Product Strategy"],
    tone: "Analytical",
    stage: "Discover",
    estimatedDuration: "8 min",
    outcome: "Distills qualitative interviews into actionable personas."
  },
  {
    id: "vision-framing",
    title: "Vision Framing Narrative",
    description:
      "Craft a compelling product vision memo that rallies stakeholders around the future state.",
    prompt: `Imagine you are the Head of Product crafting a future vision narrative.

Inputs:
- Current product snapshot: {status}
- Market shift signal: {insight}
- Customer quote: {quote}

Deliver a 3-section narrative:
1. Momentum: articulate what's working today (max 75 words).
2. Imminent shift: describe the inflection point and risk of inaction (max 120 words).
3. Future horizon: paint the 18-month future with tangible outcomes and customer reactions (max 120 words).
Finish with a rallying tagline in one sentence.`,
    tags: ["Product Strategy", "Marketing"],
    tone: "Visionary",
    stage: "Define",
    estimatedDuration: "7 min",
    outcome: "Aligns leadership around a clear, persuasive product vision."
  },
  {
    id: "support-playbook",
    title: "Support Incident Playbook",
    description:
      "Generate a response protocol for a high severity incident affecting customers.",
    prompt: `You are the operations lead responding to a Sev-1 incident.

Given: {incident summary}, {affected cohorts}, {current status}.

Create:
- Immediate containment steps (bullet list).
- Customer communication template (email format, crisp, empathetic).
- Internal follow-up checklist with owners across engineering, support, product.
- Metrics to monitor during recovery.

Keep the tone direct and accountable.`,
    tags: ["Ops", "Analytics"],
    tone: "Direct",
    stage: "Build",
    estimatedDuration: "5 min",
    outcome: "Provides a calm, structured response path to incidents."
  },
  {
    id: "launch-digest",
    title: "Launch Narrative Digest",
    description:
      "Summarize a feature launch into a compelling go-to-market briefing.",
    prompt: `Act as a product marketer preparing a launch digest.

Inputs:
- Feature overview: {summary}
- Primary user benefit: {value}
- Strategic importance: {reason}
- Beta signals: {result}

Produce:
1. A positioning statement following: “For [audience], who [need], our feature [value promise] unlike [alt].”
2. Messaging pillars (max 3) with proof points.
3. Launch timeline with key moments (table format, 3-5 rows).
4. Success metrics (max 4) and tracking owners.`,
    tags: ["Marketing", "Product Strategy"],
    tone: "Friendly",
    stage: "Launch",
    estimatedDuration: "9 min",
    outcome: "Equips GTM teams with crisp launch messaging."
  },
  {
    id: "design-daily",
    title: "Design Critique Daily",
    description:
      "Structure a daily async critique session for a distributed design team.",
    prompt: `You facilitate a remote design critique ritual.

Given the day's submissions: {list of work items}.

Return:
1. Meeting outline with timeboxes (total 25 minutes).
2. Prompt questions for contributors to prep before critique.
3. Feedback rubric (max 5 criteria) emphasizing clarity and user impact.
4. Follow-up capture template (bullet list).

Tone should be encouraging yet direct.`,
    tags: ["Design", "Ops"],
    tone: "Friendly",
    stage: "Build",
    estimatedDuration: "4 min",
    outcome: "Keeps distributed design critiques efficient and constructive."
  },
  {
    id: "retro-heatmap",
    title: "Team Retro Heatmap",
    description:
      "Turn a sprint retro into a heatmap of focus areas with recommended experiments.",
    prompt: `Act as an agile coach reviewing sprint feedback from {team name}.

Steps:
1. Cluster feedback into themes (max 5) and assign a heat level (Cool, Warming, Hot).
2. For each hot theme, recommend one high-leverage experiment including owner and timebox.
3. Suggest a single team ritual tweak to maintain momentum.`,
    tags: ["Ops", "Growth"],
    tone: "Analytical",
    stage: "Scale",
    estimatedDuration: "6 min",
    outcome: "Transforms retro chatter into focused improvement experiments."
  }
];
