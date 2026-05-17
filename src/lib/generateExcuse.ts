import {
  type ExcuseCategory,
  type ExcuseHumor,
  type ExcuseIntensity,
  type ExcuseParts,
  excuseClosersByHumor,
  excuseConnectorsByIntensity,
  excusePartsByCategory,
  humorScoreAdjustments,
} from "@/data/excuses";

export type GeneratedExcuse = {
  category: ExcuseCategory;
  intensity: ExcuseIntensity;
  humor: ExcuseHumor;
  text: string;
  believabilityScore: number;
};

function pickRandom<T>(items: T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}

function scoreExcuse(parts: ExcuseParts, humor: ExcuseHumor): number {
  const baseScore = 62 + Math.floor(Math.random() * 25);
  const detailBonus = Math.min(parts.subjects.length + parts.twists.length, 12);

  return Math.min(100, baseScore + detailBonus + humorScoreAdjustments[humor]);
}

function startsWithCapitalAfterConnector(connector: string): boolean {
  return connector.endsWith(":");
}

function lowerFirst(value: string): string {
  return value.charAt(0).toLowerCase() + value.slice(1);
}

function asSentenceFragment(value: string): string {
  return value
    .replace(/[.!?]+/g, ",")
    .replace(/\s+/g, " ")
    .replace(/,+/g, ",")
    .replace(/,\s*$/g, "")
    .trim();
}

function upperFirst(value: string): string {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

export function generateExcuse(
  category: ExcuseCategory,
  intensity: ExcuseIntensity,
  humor: ExcuseHumor,
): GeneratedExcuse {
  const parts = excusePartsByCategory[category];
  const connector = pickRandom(excuseConnectorsByIntensity[intensity]);
  const subject = pickRandom(parts.subjects);
  const action = pickRandom(parts.actions);
  const twist = pickRandom(parts.twists);
  const closer = pickRandom(excuseClosersByHumor[humor]);
  const lead = startsWithCapitalAfterConnector(connector)
    ? subject
    : lowerFirst(subject);
  const punchline = `${upperFirst(asSentenceFragment(twist))}; ${lowerFirst(
    asSentenceFragment(closer),
  )}.`;

  return {
    category,
    intensity,
    humor,
    text: `${connector} ${lead} ${action}. ${punchline}`,
    believabilityScore: scoreExcuse(parts, humor),
  };
}
