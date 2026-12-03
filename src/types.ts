export type SubjectCategory = "Programming" | "Data Structures" | "Core CS" | "Placement Skills";
export type Difficulty = "Beginner" | "Intermediate" | "Advanced";
export type ProblemDifficulty = "Easy" | "Medium" | "Hard";

export interface Topic {
  id: string;
  subjectId: string;
  title: string;
  description: string;
  difficulty: Difficulty;
  minutes: number;
  prerequisites: string[];
  videoUrl: string;
  notesUrl: string;
  practiceUrl: string;
}

export interface Subject {
  id: string;
  title: string;
  category: SubjectCategory;
  description: string;
  icon: string;
  color: string;
}

export interface CodingProblem {
  id: string;
  title: string;
  topicId: string;
  difficulty: ProblemDifficulty;
  platform: string;
  url: string;
}

export interface QuizQuestion {
  prompt: string;
  options: string[];
  answer: number;
  explanation: string;
}

export interface Quiz {
  id: string;
  title: string;
  subjectId: string;
  minutes: number;
  questions: QuizQuestion[];
}

export interface QuizAttempt {
  id: string;
  quizId: string;
  score: number;
  total: number;
  date: string;
}

export interface ProblemRecord {
  status: "not-started" | "attempted" | "solved";
  platform: string;
  notes: string;
}

export interface UserProfile {
  name: string;
  college: string;
  graduationYear: number | "";
  preferredLanguage: string;
  dailyStudyGoal: number;
  placementTarget: string;
  darkMode: boolean;
}

export interface UserAppState {
  profile: UserProfile;
  completedTopicIds: string[];
  topicNotes: Record<string, string>;
  problems: Record<string, ProblemRecord>;
  quizAttempts: QuizAttempt[];
  taskCompletion: Record<string, string[]>;
  points: number;
  rewardedEvents: string[];
  activityDates: string[];
  enrolledCourses: string[];
  completedLessons: string[];
  currentLearningPosition: string;
  codingProgress: Record<string, ProblemRecord & { solvedAt?: string }>;
  dailyActivity: Record<string, { date: string; tasks: string[]; studyMinutes: number; focus: string[] }>;
  studyPlans: Record<string, { id: string; title: string; tasks: string[]; generatedAt: string }>;
  recommendations: string[];
  weakSubjects: string[];
  weakTopics: string[];
  bestQuizScore: number;
  latestQuizScore: number;
  failedQuizzes: number;
  passedQuizzes: number;
  courseCompletion: number;
}
