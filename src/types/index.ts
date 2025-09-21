export interface UserProfile {
  id: string;
  name: string;
  email: string;
  age: number;
  education: string;
  location: string;
  interests: string[];
  skills: Skill[];
  careerGoals: string[];
  workPreferences: WorkPreferences;
  personalityTraits: PersonalityTraits;
  createdAt: Date;
  updatedAt: Date;
}

export interface Skill {
  name: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';
  category: string;
  yearsOfExperience?: number;
}

export interface WorkPreferences {
  workEnvironment: 'Remote' | 'Office' | 'Hybrid' | 'Flexible';
  companySize: 'Startup' | 'Medium' | 'Large' | 'Any';
  workLifeBalance: number; // 1-10 scale
  salaryExpectation: string;
  willingToRelocate: boolean;
}

export interface PersonalityTraits {
  creativity: number;
  leadership: number;
  analyticalThinking: number;
  communication: number;
  teamwork: number;
  problemSolving: number;
}

export interface CareerPath {
  id: string;
  title: string;
  description: string;
  matchPercentage: number;
  averageSalary: string;
  growthProjection: string;
  requiredSkills: string[];
  skillsGap: string[];
  learningPath: LearningResource[];
  jobRoles: string[];
  companies: string[];
  location: string[];
}

export interface LearningResource {
  id: string;
  title: string;
  type: 'Course' | 'Certification' | 'Book' | 'Project' | 'Workshop';
  provider: string;
  duration: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  url?: string;
  priority: 'High' | 'Medium' | 'Low';
}

export interface MarketTrend {
  skill: string;
  demand: number;
  growth: number;
  averageSalary: string;
  jobOpenings: number;
}