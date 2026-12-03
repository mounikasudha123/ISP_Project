import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { quizzes, subjects, topics } from "../data/seed";
import { getFirebaseFirestore } from "../lib/firebase";
import { useAuth } from "./AuthContext";
import type { ProblemRecord, UserAppState, UserProfile } from "../types";

interface AppDataContextValue {
  data: UserAppState;
  ready: boolean;
  syncError: string;
  updateProfile: (profile: UserProfile) => void;
  completeTopic: (topicId: string) => void;
  saveTopicNote: (topicId: string, note: string) => void;
  updateProblem: (problemId: string, record: ProblemRecord) => void;
  submitQuiz: (quizId: string, score: number, total: number) => void;
  completeTask: (date: string, taskId: string, allTaskIds?: string[]) => void;
  streaks: { current: number; longest: number };
  earnedBadges: string[];
}

const stateKeyFor = (uid: string) => `preppath-user-data-${uid}`;
const profileKeyFor = (uid: string) => `preppath-profile-${uid}`;

const initialState = (name = "Alex Morgan"): UserAppState => ({
  profile: {
    name,
    college: "",
    graduationYear: "",
    preferredLanguage: "Java",
    dailyStudyGoal: 60,
    placementTarget: "",
    darkMode: false,
  },
  completedTopicIds: [],
  topicNotes: {},
  problems: {},
  quizAttempts: [],
  taskCompletion: {},
  points: 0,
  rewardedEvents: [],
  activityDates: [],
  enrolledCourses: ["java", "python", "dsa", "sql", "c", "cpp"],
  completedLessons: [],
  currentLearningPosition: "java-intro",
  codingProgress: {},
  dailyActivity: {},
  studyPlans: {},
  recommendations: [],
  weakSubjects: [],
  weakTopics: [],
  bestQuizScore: 0,
  latestQuizScore: 0,
  failedQuizzes: 0,
  passedQuizzes: 0,
  courseCompletion: 0,
});

const localDate = () => {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
};

const utcDateKey = (date: Date) => `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, "0")}-${String(date.getUTCDate()).padStart(2, "0")}`;

const withActivity = (state: UserAppState, event: string, points: number): UserAppState => {
  const date = localDate();
  const firstReward = !state.rewardedEvents.includes(event);
  return {
    ...state,
    points: state.points + (firstReward ? points : 0),
    rewardedEvents: firstReward ? [...state.rewardedEvents, event] : state.rewardedEvents,
    activityDates: state.activityDates.includes(date) ? state.activityDates : [...state.activityDates, date],
  };
};

function calculateStreaks(activityDates: string[]) {
  const dates = [...new Set(activityDates)].sort();
  const dateSet = new Set(dates);
  let longest = 0;
  let run = 0;
  let previous: Date | null = null;
  for (const date of dates) {
    const current = new Date(`${date}T00:00:00Z`);
    const consecutive = previous !== null && (current.getTime() - previous.getTime()) / 86400000 === 1;
    run = consecutive ? run + 1 : 1;
    longest = Math.max(longest, run);
    previous = current;
  }
  const today = new Date(`${localDate()}T00:00:00Z`);
  const yesterday = new Date(today);
  yesterday.setUTCDate(yesterday.getUTCDate() - 1);
  let anchor = dateSet.has(localDate()) ? today : yesterday;
  let current = 0;
  while (dateSet.has(utcDateKey(anchor))) {
    current += 1;
    anchor.setUTCDate(anchor.getUTCDate() - 1);
  }
  return { current, longest };
}

function buildPerformanceSnapshot(state: UserAppState) {
  const subjectPerformance: Record<string, number> = {};

  for (const subject of subjects) {
    const subjectTopics = topics.filter((topic) => topic.subjectId === subject.id);
    const relatedQuizzes = quizzes.filter((quiz) => quiz.subjectId === subject.id);
    const subjectAttempts = state.quizAttempts.filter((attempt) => relatedQuizzes.some((quiz) => quiz.id === attempt.quizId));
    const averagedAccuracy = subjectAttempts.length
      ? Math.round(subjectAttempts.reduce((sum, attempt) => sum + (attempt.score / attempt.total) * 100, 0) / subjectAttempts.length)
      : 0;
    const completedTopics = subjectTopics.filter((topic) => state.completedTopicIds.includes(topic.id)).length;
    const proxyProgress = subjectTopics.length ? Math.round((completedTopics / subjectTopics.length) * 100) : 0;
    const combined = Math.round((averagedAccuracy * 0.6) + (proxyProgress * 0.4));
    subjectPerformance[subject.id] = combined;
  }

  const weakSubjects = Object.entries(subjectPerformance)
    .sort(([, left], [, right]) => left - right)
    .slice(0, 2)
    .map(([subjectId]) => subjectId);

  const weakTopics = topics
    .filter((topic) => weakSubjects.includes(topic.subjectId))
    .sort((left, right) => (state.completedTopicIds.includes(left.id) ? 1 : 0) - (state.completedTopicIds.includes(right.id) ? 1 : 0))
    .slice(0, 3)
    .map((topic) => topic.id);

  const recommendations = weakSubjects.length
    ? [
        `Prioritize ${subjects.find((subject) => subject.id === weakSubjects[0])?.title ?? "your weakest subject"} fundamentals and practice before moving on.`,
        `Review recent notes and solve one targeted problem in ${weakTopics[0] ? topics.find((topic) => topic.id === weakTopics[0])?.title ?? "your weakest topic" : "your next weakest topic"}.`,
      ]
    : [
        "Your performance is balanced. Keep your daily streak and maintain a steady learning rhythm.",
      ];

  const nextTopic = topics.find((topic) => !state.completedTopicIds.includes(topic.id));
  const studyPlan = {
    primary: {
      id: "primary",
      title: "Daily focus plan",
      tasks: [
        nextTopic ? `Study ${nextTopic.title}` : "Review your strongest learning area",
        weakSubjects.length ? `Practice ${subjects.find((subject) => subject.id === weakSubjects[0])?.title ?? "your weak subject"}` : "Review a topic you enjoy",
        "Retake a short quiz and reflect on your mistakes",
      ],
      generatedAt: new Date().toISOString(),
    },
  };

  const bestQuizScore = state.quizAttempts.reduce((best, attempt) => Math.max(best, Math.round((attempt.score / attempt.total) * 100)), 0);
  const latestQuizScore = state.quizAttempts[0] ? Math.round((state.quizAttempts[0].score / state.quizAttempts[0].total) * 100) : 0;
  const passedQuizzes = state.quizAttempts.filter((attempt) => Math.round((attempt.score / attempt.total) * 100) >= 70).length;
  const failedQuizzes = state.quizAttempts.filter((attempt) => Math.round((attempt.score / attempt.total) * 100) < 70).length;
  const courseCompletion = topics.length ? Math.round((state.completedTopicIds.length / topics.length) * 100) : 0;

  return {
    recommendations,
    weakSubjects,
    weakTopics,
    studyPlans: studyPlan,
    bestQuizScore,
    latestQuizScore,
    passedQuizzes,
    failedQuizzes,
    courseCompletion,
    currentLearningPosition: nextTopic?.id ?? (state.currentLearningPosition || "all-topics-complete"),
    completedLessons: state.completedTopicIds,
    enrolledCourses: state.enrolledCourses.length ? state.enrolledCourses : ["java", "python", "dsa", "sql", "c", "cpp"],
  };
}

function normalizeState(rawState: Partial<UserAppState> | undefined, fallbackName: string): UserAppState {
  const base = initialState(fallbackName);
  const merged = { ...base, ...rawState, profile: { ...base.profile, ...rawState?.profile } };
  const summary = buildPerformanceSnapshot(merged);
  return {
    ...merged,
    recommendations: summary.recommendations,
    weakSubjects: summary.weakSubjects,
    weakTopics: summary.weakTopics,
    studyPlans: summary.studyPlans,
    bestQuizScore: summary.bestQuizScore,
    latestQuizScore: summary.latestQuizScore,
    failedQuizzes: summary.failedQuizzes,
    passedQuizzes: summary.passedQuizzes,
    courseCompletion: summary.courseCompletion,
    currentLearningPosition: summary.currentLearningPosition,
    completedLessons: summary.completedLessons,
    enrolledCourses: summary.enrolledCourses,
  };
}

const AppDataContext = createContext<AppDataContextValue | null>(null);

export function AppDataProvider({ children }: { children: ReactNode }) {
  const { user, loading: authLoading } = useAuth();
  const [data, setData] = useState<UserAppState>(initialState());
  const [readyFor, setReadyFor] = useState("");
  const [syncError, setSyncError] = useState("");
  const ready = Boolean(user && readyFor === user.uid);

  useEffect(() => {
    let active = true;
    setReadyFor("");
    setSyncError("");

    if (authLoading) return () => { active = false; };
    if (!user) {
      setData(initialState());
      return () => { active = false; };
    }

    const load = async () => {
      try {
        const localProfile = localStorage.getItem(profileKeyFor(user.uid));
        const parsedProfile = localProfile ? JSON.parse(localProfile) as Partial<UserProfile> : {};
        if (user.isDemo || !import.meta.env.VITE_FIREBASE_PROJECT_ID) {
          const localStateKey = stateKeyFor(user.uid);
          const saved = localStorage.getItem(localStateKey);
          const parsed = saved ? JSON.parse(saved) as Partial<UserAppState> : {};
          const mergedLocalProfile: UserProfile = {
            ...initialState(user.displayName).profile,
            ...parsedProfile,
            ...(parsed.profile ?? {}),
            name: user.displayName || (parsed.profile as Partial<UserProfile> | undefined)?.name || "Student",
            college: (parsed.profile as Partial<UserProfile> | undefined)?.college ?? parsedProfile.college ?? "",
            graduationYear: (parsed.profile as Partial<UserProfile> | undefined)?.graduationYear ?? parsedProfile.graduationYear ?? "",
            preferredLanguage: (parsed.profile as Partial<UserProfile> | undefined)?.preferredLanguage ?? parsedProfile.preferredLanguage ?? "Java",
            dailyStudyGoal: (parsed.profile as Partial<UserProfile> | undefined)?.dailyStudyGoal ?? parsedProfile.dailyStudyGoal ?? 60,
            placementTarget: (parsed.profile as Partial<UserProfile> | undefined)?.placementTarget ?? parsedProfile.placementTarget ?? "",
            darkMode: (parsed.profile as Partial<UserProfile> | undefined)?.darkMode ?? parsedProfile.darkMode ?? false,
          };
          if (active) {
            setData(normalizeState({ ...parsed, profile: mergedLocalProfile }, user.displayName));
            setReadyFor(user.uid);
          }
          return;
        }

        const [{ doc, getDoc }, db] = await Promise.all([import("firebase/firestore"), getFirebaseFirestore()]);
        const snapshot = await getDoc(doc(db, "users", user.uid));
        const accountData = snapshot.exists() ? snapshot.data() as Record<string, unknown> : {};
        const rootState = (accountData.state as Partial<UserAppState>) ?? accountData as Partial<UserAppState>;
        const mergedProfile: UserProfile = {
          ...initialState(user.displayName).profile,
          ...parsedProfile,
          ...(rootState.profile ?? {}),
          name: user.displayName || (rootState.profile as Partial<UserProfile> | undefined)?.name || "Student",
          college: (rootState.profile as Partial<UserProfile> | undefined)?.college ?? parsedProfile.college ?? "",
          graduationYear: (rootState.profile as Partial<UserProfile> | undefined)?.graduationYear ?? parsedProfile.graduationYear ?? "",
          preferredLanguage: (rootState.profile as Partial<UserProfile> | undefined)?.preferredLanguage ?? parsedProfile.preferredLanguage ?? "Java",
          dailyStudyGoal: (rootState.profile as Partial<UserProfile> | undefined)?.dailyStudyGoal ?? parsedProfile.dailyStudyGoal ?? 60,
          placementTarget: (rootState.profile as Partial<UserProfile> | undefined)?.placementTarget ?? parsedProfile.placementTarget ?? "",
          darkMode: (rootState.profile as Partial<UserProfile> | undefined)?.darkMode ?? parsedProfile.darkMode ?? false,
        };

        if (active) {
          setData(normalizeState({ ...rootState, ...accountData, profile: mergedProfile }, user.displayName));
          setReadyFor(user.uid);
        }
      } catch (error) {
        if (active) {
          setSyncError(error instanceof Error ? error.message : "Could not load your saved progress.");
        }
      }
    };

    void load();
    return () => { active = false; };
  }, [authLoading, user]);

  useEffect(() => {
    if (!ready || !user) return;

    const syncUserState = async () => {
      const completeState = normalizeState(data, user.displayName || data.profile.name);
      if (user.isDemo || !import.meta.env.VITE_FIREBASE_PROJECT_ID) {
        localStorage.setItem(stateKeyFor(user.uid), JSON.stringify(completeState));
        localStorage.setItem(profileKeyFor(user.uid), JSON.stringify({
          name: completeState.profile.name,
          college: completeState.profile.college ?? "",
          preferredLanguage: completeState.profile.preferredLanguage ?? "Java",
          graduationYear: completeState.profile.graduationYear ?? "",
        }));
        return;
      }

      try {
        const [{ doc, setDoc }, db] = await Promise.all([import("firebase/firestore"), getFirebaseFirestore()]);
        const payload = {
          uid: user.uid,
          email: user.email,
          displayName: completeState.profile.name || user.displayName,
          profile: completeState.profile,
          state: {
            profile: completeState.profile,
            completedTopicIds: completeState.completedTopicIds,
            topicNotes: completeState.topicNotes,
            problems: completeState.problems,
            quizAttempts: completeState.quizAttempts,
            taskCompletion: completeState.taskCompletion,
            points: completeState.points,
            rewardedEvents: completeState.rewardedEvents,
            activityDates: completeState.activityDates,
            enrolledCourses: completeState.enrolledCourses,
            completedLessons: completeState.completedLessons,
            currentLearningPosition: completeState.currentLearningPosition,
            codingProgress: completeState.codingProgress,
            dailyActivity: completeState.dailyActivity,
            studyPlans: completeState.studyPlans,
            recommendations: completeState.recommendations,
            weakSubjects: completeState.weakSubjects,
            weakTopics: completeState.weakTopics,
            bestQuizScore: completeState.bestQuizScore,
            latestQuizScore: completeState.latestQuizScore,
            failedQuizzes: completeState.failedQuizzes,
            passedQuizzes: completeState.passedQuizzes,
            courseCompletion: completeState.courseCompletion,
          },
          updatedAt: new Date().toISOString(),
          lastLoginAt: new Date().toISOString(),
        };
        await setDoc(doc(db, "users", user.uid), payload, { merge: true });

        const today = localDate();
        await setDoc(doc(db, "users", user.uid, "courseProgress", "default"), {
          courseId: "default",
          completionPercentage: completeState.courseCompletion,
          updatedAt: new Date().toISOString(),
        }, { merge: true });
        await setDoc(doc(db, "users", user.uid, "dailyActivity", today), {
          uid: user.uid,
          date: today,
          tasks: completeState.taskCompletion[today] ?? [],
          focus: completeState.recommendations,
          studyMinutes: completeState.profile.dailyStudyGoal,
        }, { merge: true });
        await setDoc(doc(db, "users", user.uid, "studyPlans", "primary"), {
          ...completeState.studyPlans.primary,
          userId: user.uid,
          generatedAt: new Date().toISOString(),
        }, { merge: true });
        await setDoc(doc(db, "users", user.uid, "lessonProgress", completeState.currentLearningPosition || "default"), {
          lessonId: completeState.currentLearningPosition || "default",
          completed: completeState.completedTopicIds.includes(completeState.currentLearningPosition || "default"),
          updatedAt: new Date().toISOString(),
        }, { merge: true });

        setSyncError("");
      } catch (error) {
        setSyncError(error instanceof Error ? error.message : "Could not sync your progress.");
      }
    };

    void syncUserState();
  }, [data, ready, user]);

  const updateProfile = useCallback((profile: UserProfile) => setData((state) => ({ ...state, profile })), []);
  const completeTopic = useCallback((topicId: string) => setData((state) => {
    const completed = state.completedTopicIds.includes(topicId);
    const next = {
      ...state,
      completedTopicIds: completed ? state.completedTopicIds.filter((id) => id !== topicId) : [...state.completedTopicIds, topicId],
    };
    return completed ? next : withActivity(next, `topic:${topicId}`, 10);
  }), []);
  const saveTopicNote = useCallback((topicId: string, note: string) => setData((state) => ({ ...state, topicNotes: { ...state.topicNotes, [topicId]: note } })), []);
  const updateProblem = useCallback((problemId: string, record: ProblemRecord) => setData((state) => {
    const next = { ...state, problems: { ...state.problems, [problemId]: record } };
    return record.status === "solved" && state.problems[problemId]?.status !== "solved"
      ? withActivity(next, `problem:${problemId}`, 30)
      : next;
  }), []);
  const submitQuiz = useCallback((quizId: string, score: number, total: number) => setData((state) => {
    const attempt = { id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`, quizId, score, total, date: localDate() };
    const next = withActivity({ ...state, quizAttempts: [attempt, ...state.quizAttempts] }, `quiz:${quizId}`, 20);
    return {
      ...next,
      latestQuizScore: Math.round((score / total) * 100),
      bestQuizScore: Math.max(next.bestQuizScore, Math.round((score / total) * 100)),
      passedQuizzes: next.quizAttempts.filter((item) => Math.round((item.score / item.total) * 100) >= 70).length,
      failedQuizzes: next.quizAttempts.filter((item) => Math.round((item.score / item.total) * 100) < 70).length,
    };
  }), []);
  const completeTask = useCallback((date: string, taskId: string, allTaskIds: string[] = []) => setData((state) => {
    const current = state.taskCompletion[date] ?? [];
    if (current.includes(taskId)) return state;
    const next = { ...state, taskCompletion: { ...state.taskCompletion, [date]: [...current, taskId] } };
    const updatedTasks = next.taskCompletion[date];
    return allTaskIds.length > 0 && allTaskIds.every((id) => updatedTasks.includes(id))
      ? withActivity(next, `daily-bonus:${date}`, 15)
      : withActivity(next, `task:${date}:${taskId}`, 0);
  }), []);

  const streaks = useMemo(() => calculateStreaks(data.activityDates), [data.activityDates]);
  const earnedBadges = useMemo(() => {
    const solved = Object.values(data.problems).filter((problem) => problem.status === "solved").length;
    const dsaCompleted = data.completedTopicIds.filter((id) => topics.find((item) => item.id === id)?.subjectId === "dsa").length;
    const dbmsTopics = topics.filter((item) => item.subjectId === "dbms");
    const ids: string[] = [];
    if (data.completedTopicIds.length > 0) ids.push("first-lesson");
    if (solved > 0) ids.push("first-problem");
    if (data.quizAttempts.length > 0) ids.push("quiz-champion");
    if (streaks.longest >= 7) ids.push("streak-7");
    if (streaks.longest >= 30) ids.push("streak-30");
    if (solved >= 100) ids.push("hundred-problems");
    if (dsaCompleted >= 5) ids.push("dsa-explorer");
    if (dbmsTopics.every((item) => data.completedTopicIds.includes(item.id))) ids.push("dbms-master");
    return ids;
  }, [data, streaks.longest]);

  const value = useMemo(() => ({
    data,
    ready,
    syncError,
    updateProfile,
    completeTopic,
    saveTopicNote,
    updateProblem,
    submitQuiz,
    completeTask,
    streaks,
    earnedBadges,
  }), [completeTask, completeTopic, data, earnedBadges, ready, saveTopicNote, streaks, submitQuiz, syncError, updateProblem, updateProfile]);

  return <AppDataContext.Provider value={value}>{children}</AppDataContext.Provider>;
}

export function useAppData() {
  const value = useContext(AppDataContext);
  if (!value) throw new Error("useAppData must be used inside AppDataProvider");
  return value;
}

export const getTodayKey = localDate;
export const initialDemoData = initialState;
