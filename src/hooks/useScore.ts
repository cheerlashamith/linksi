import { useState, useMemo } from 'react';
import { Student, Job, calculateMatchScore } from '../data/dummy';

export interface ScoreBreakdown {
  skills: number;
  cgpa: number;
  department: number;
  projects: number;
  total: number;
}

export function useScore(student: Student, job: Job) {
  const [isExpanded, setIsExpanded] = useState(false);

  const breakdown = useMemo<ScoreBreakdown>(() => {
    const skillsVerified = student.verifiedSkills.filter(s => 
      job.requiredSkills.includes(s)
    ).length;
    const skillsTotal = job.requiredSkills.length;
    const skillsScore = (skillsVerified / skillsTotal) * 40;

    const cgpaScore = student.cgpa >= job.cgpaMinimum 
      ? 25 
      : Math.max(0, (student.cgpa / job.cgpaMinimum) * 25);

    const departmentScore = job.eligibleDepartments.includes(student.department) ? 25 : 10;
    
    const projectScore = student.resumeCount >= 2 ? 10 : (student.resumeCount * 5);

    const total = Math.min(100, Math.round(skillsScore + cgpaScore + departmentScore + projectScore));

    return {
      skills: Math.round(skillsScore),
      cgpa: Math.round(cgpaScore),
      department: Math.round(departmentScore),
      projects: Math.round(projectScore),
      total,
    };
  }, [student, job]);

  return { breakdown, isExpanded, setIsExpanded };
}
