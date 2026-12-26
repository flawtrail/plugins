import { definePlugin, type FindingDetail, type Flawtrail } from "@flawtrail/plugin-kit";

const SECTIONS = {
  title: "Title",
  description: "Description",
  impact: "Impact",
  steps: "Steps to reproduce",
  recommendation: "Recommendation",
} as const;

interface LooseEnd {
  text: string;
  /** The line it is on. */
  detail?: string;
}

/** Code stays out of it: a TODO in there is usually the customer's own. */
const withoutCode = (markdown: string) => markdown.replace(/^(`{3,})[^\n]*\n[^]*?^\1/gm, "").replace(/`[^`\n]+`/g, "");

/** Finds a word where it stands on its own, so XXX isn't found in XXXL. */
function finder(word: string): RegExp {
  const escaped = word.replace(/[\\^$.*+?()[\]{}|/]/g, "\\$&");
  return new RegExp(`(?<![\\p{L}\\p{N}_])${escaped}(?![\\p{L}\\p{N}_])`, "u");
}

function looseEnds(finding: FindingDetail, { settings }: Flawtrail): LooseEnd[] {
  const words = String(settings.words ?? "").split(",").map((w) => w.trim()).filter(Boolean);
  const found: LooseEnd[] = [];
  for (const [key, name] of Object.entries(SECTIONS) as [keyof typeof SECTIONS, string][]) {
    if (!finding[key].trim()) {
      found.push({ text: `${name} is empty` });
      continue;
    }
    const lines = withoutCode(finding[key]).split("\n");
    for (const word of words) {
      const line = lines.find((l) => finder(word).test(l));
      if (line !== undefined) found.push({ text: `${name} still says “${word}”`, detail: line.trim().slice(0, 200).toWellFormed() });
    }
  }
  return found;
}

export default definePlugin({
  // Every handler gets what it is about first, and Flawtrail itself second.
  panels: {
    async looseEnds({ findingId }, flawtrail) {
      const finding = await flawtrail.findings.get(findingId!);
      // For whoever can do something about it. null keeps the panel away.
      if (!finding.canEdit) return null;
      const found = looseEnds(finding, flawtrail);
      if (!found.length) return { blocks: [{ type: "note", tone: "success", text: "Nothing was left unfinished." }] };
      return { blocks: [{ type: "list", items: found.slice(0, 20).map((f) => ({ ...f, tone: "warning" as const })) }] };
    },
  },

  // Runs when somebody sends a finding to QA or approves it. It gives advice, and stops nobody.
  checks: {
    async looseEnds({ findingId }, flawtrail) {
      if (!findingId) return [];
      const finding = await flawtrail.findings.get(findingId);
      return looseEnds(finding, flawtrail).slice(0, 20).map((f) => ({ message: `${f.text}.` }));
    },
  },
});
