export interface MatchCandidate {
  skills: string[];
  cgpa?: number;
  department?: string;
  projectTags?: string[];
}

export interface MatchOpportunity {
  id: string;
  skills: string[];
  minimumCgpa?: number;
  eligibleDepartments?: string[];
  projectTags?: string[];
}

export interface MatchBreakdown {
  score: number;
  skills: { earned: number; possible: number; matched: string[]; missing: string[] };
  cgpa: { earned: number; possible: number; eligible: boolean | null };
  projects: { earned: number; possible: number; matched: string[] };
  eligibility: { eligible: boolean; reasons: string[] };
  source: { queryId: string; scoringVersion: string; evaluatedAt: string };
}

const normalise = (value: string) => value.trim().toLowerCase();

/**
 * Computes a repeatable match from supplied profile facts only. An AI may explain
 * this result, but must not generate or alter the score.
 */
export function calculateDeterministicMatch(
  candidate: MatchCandidate,
  opportunity: MatchOpportunity,
): MatchBreakdown {
  const candidateSkills = new Set(candidate.skills.map(normalise));
  const matched = opportunity.skills.filter(skill => candidateSkills.has(normalise(skill)));
  const missing = opportunity.skills.filter(skill => !candidateSkills.has(normalise(skill)));
  const skillEarned = opportunity.skills.length ? Math.round((matched.length / opportunity.skills.length) * 60) : 60;

  const cgpaEligible = opportunity.minimumCgpa == null || candidate.cgpa == null
    ? null
    : candidate.cgpa >= opportunity.minimumCgpa;
  const cgpaEarned = cgpaEligible === null ? 10 : cgpaEligible ? 20 : 0;

  const candidateTags = new Set((candidate.projectTags ?? []).map(normalise));
  const matchedProjects = (opportunity.projectTags ?? []).filter(tag => candidateTags.has(normalise(tag)));
  const projectPossible = opportunity.projectTags?.length ? 20 : 0;
  const projectEarned = projectPossible ? Math.round((matchedProjects.length / projectPossible) * 20) : 20;

  const departmentEligible = !opportunity.eligibleDepartments?.length || !candidate.department ||
    opportunity.eligibleDepartments.some(department => normalise(department) === normalise(candidate.department));
  const eligible = departmentEligible && cgpaEligible !== false;
  const reasons = [
    ...(departmentEligible ? [] : [`This role is limited to ${opportunity.eligibleDepartments?.join(', ')}.`]),
    ...(cgpaEligible === false ? [`CGPA ${opportunity.minimumCgpa}+ is required.`] : []),
  ];
  const score = Math.min(100, skillEarned + cgpaEarned + projectEarned);

  return {
    score,
    skills: { earned: skillEarned, possible: 60, matched, missing },
    cgpa: { earned: cgpaEarned, possible: 20, eligible: cgpaEligible },
    projects: { earned: projectEarned, possible: 20, matched: matchedProjects },
    eligibility: { eligible, reasons },
    source: {
      queryId: `local-${opportunity.id}-${candidate.skills.length}`,
      scoringVersion: 'match-v1',
      evaluatedAt: new Date().toISOString(),
    },
  };
}
