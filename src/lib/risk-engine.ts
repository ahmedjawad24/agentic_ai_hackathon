export type RiskLevel = 'Low' | 'Moderate' | 'High';

export interface HealthMetrics {
  temperature: number;
  painLevel: number;
  medicationTaken: boolean;
  fatigueLevel: 'Low' | 'Medium' | 'High';
  newSymptoms: string;
  isWoundDischarge?: boolean; // Dynamic question result
  isPainSpreading?: boolean; // Dynamic question result
}

export interface SBAR {
  situation: string;
  background: string;
  assessment: string;
  recommendation: string;
}

export interface RiskResult {
  score: number;
  level: RiskLevel;
  explanations: string[];
  sbar?: SBAR;
  readmissionRisk: number;
  suggestedActions: string[];
}

const CRITICAL_KEYWORDS = ['pus', 'bleeding', 'vomiting', 'incapacitated', 'severe', 'foul smell'];

export function calculateRisk(metrics: HealthMetrics, history: { score: number, metrics: HealthMetrics }[]): RiskResult {
  let score = 0;
  const explanations: string[] = [];

  // --- 1. PROTOCOL-AWARE ENGINE (Post-Appendectomy) ---

  // Baseline for Day 3 Post-Op
  score += 15;

  // Temperature Protocol (Threshold 100.4°F)
  if (metrics.temperature >= 100.4) {
    score += 25;
    explanations.push('Fever (≥100.4°F) exceeds clinical protocol threshold.');
  } else if (metrics.temperature >= 99.0) {
    score += 10;
    explanations.push('Sub-clinical temperature elevation detected.');
  }

  // Pain Protocol (Expected to decrease daily)
  if (history.length > 0) {
    const prevPain = history[history.length - 1].metrics.painLevel;
    if (metrics.painLevel > prevPain) {
      score += 15;
      explanations.push(`Atypical pain increase (Up ${metrics.painLevel - prevPain}pts) counter to recovery protocol.`);
    }
    // Temporal Rule: Pain increased >= 2 points
    if (metrics.painLevel - prevPain >= 2) {
      score += 20;
      explanations.push('Significant pain escalation (≥2 points) detected.');
    }
  }

  // Medication Protocol
  if (!metrics.medicationTaken) {
    score += 15;
    explanations.push('Medication non-adherence detected.');
  }

  // Red-flag Keywords
  const symptomsLower = metrics.newSymptoms.toLowerCase();
  const foundKeywords = CRITICAL_KEYWORDS.filter(kw => symptomsLower.includes(kw));
  if (foundKeywords.length > 0) {
    score += 25;
    explanations.push(`Critical red-flags: ${foundKeywords.join(', ')}.`);
  }

  // --- 2. TEMPORAL TREND INTELLIGENCE ---

  if (history.length >= 1) {
    // Persistent Fever (2 consecutive days)
    if (metrics.temperature >= 100.4 && history[history.length - 1].metrics.temperature >= 100.4) {
      score += 30;
      explanations.push('Persistent fever detected for 2+ consecutive monitoring cycles.');
    }

    // Persitent Med Miss (2 consecutive days)
    if (!metrics.medicationTaken && !history[history.length - 1].metrics.medicationTaken) {
      score += 20;
      explanations.push('Sustained medication non-adherence (2+ days).');
    }
  }

  // 3-Day Consecutive Rise
  if (history.length >= 2) {
    const lastScore = history[history.length - 1].score;
    const prevScore = history[history.length - 2].score;
    if (score > lastScore && lastScore > prevScore) {
      score = Math.max(score, 85); // Auto-escalate to High
      explanations.push('Critical autonomous escalation: Persistent deterioration over 3 monitored days.');
    }
  }

  // --- 3. DYNAMIC AGENTIC BRANCHING ---
  if (metrics.isWoundDischarge) {
    score += 20;
    explanations.push('Wound discharge confirmed via dynamic follow-up.');
  }
  if (metrics.isPainSpreading) {
    score += 15;
    explanations.push('Pain diffusion (spreading) reported; potential systemic issue.');
  }

  // --- 4. CALCULATION & CLAMPING ---
  score = Math.min(Math.max(score, 12), 100);
  const readmissionRisk = Math.min(score, 100);

  let level: RiskLevel = 'Low';
  if (score >= 70) level = 'High';
  else if (score >= 40) level = 'Moderate';

  // --- 5. AGENTIC RECOMMENDATIONS ---
  const suggestedActions: string[] = [];
  if (level === 'High') {
    suggestedActions.push('Urgent Surgical Consult Required');
    if (metrics.temperature >= 100.4) suggestedActions.push('Collect Blood/Wound Culture');
    if (metrics.isWoundDischarge) suggestedActions.push('Administer IV Antibiotics');
  } else if (level === 'Moderate') {
    suggestedActions.push('Trigger Nurse Call-back');
    suggestedActions.push('Monitor Vitals 4x Daily');
  } else {
    suggestedActions.push('Continue Post-Op Hydration');
    suggestedActions.push('Encourage Gentle Ambulation');
  }

  // --- 6. ESCALATION ENGINE (SBAR Generation) ---
  let sbar: SBAR | undefined;
  if (level === 'High') {
    sbar = {
      situation: `Patient experiencing ${metrics.temperature >= 100.4 ? 'persistent fever' : 'symptom volatility'} and escalating pain.`,
      background: 'Post-appendectomy recovery, Day 3 post-discharge.',
      assessment: `Clinical deterioration detected. Risk score: ${score}/100. Protocol deviation confirmed.`,
      recommendation: `Immediate clinical review and ${suggestedActions[1] || 'intervention'} suggested.`
    };
  }

  return { score, level, explanations, sbar, readmissionRisk, suggestedActions };
}
