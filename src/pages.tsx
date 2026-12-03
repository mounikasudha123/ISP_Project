import { useEffect, useMemo, useRef, useState } from "react";
import { Link, Navigate, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Activity, ArrowDownRight, ArrowLeft, ArrowRight, ArrowUpRight, Award, BarChart3, BookOpen,
  Brain, Check, CheckCircle2, ChevronDown, ChevronLeft, ChevronRight, Circle, Clock3,
  Code2, Flame, Lightbulb, LockKeyhole, Play, Search, Sparkles, Target, Trophy,
  TrendingUp, Video, X,
} from "lucide-react";
import {
  Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer,
  Tooltip, XAxis, YAxis,
} from "recharts";
import { toast } from "sonner";
import { badges, problems, quizzes, subjects, topics } from "./data/seed";
import { useAppData, getTodayKey } from "./context/AppDataContext";
import { useAuth } from "./context/AuthContext";
import type { CodingProblem } from "./types";

const subjectColor: Record<string, string> = {
  violet: "violet", blue: "blue", indigo: "indigo", teal: "teal",
  orange: "orange", pink: "pink", green: "green", yellow: "yellow",
};

const subjectProgress = (subjectId: string, completed: string[]) => {
  const all = topics.filter((topic) => topic.subjectId === subjectId);
  return all.length ? Math.round((all.filter((topic) => completed.includes(topic.id)).length / all.length) * 100) : 0;
};

const welcomeName = (name: string) => name.trim().split(/\s+/)[0] || "there";

function SubjectIcon({ name, size = 20 }: { name: string; size?: number }) {
  const icons: Record<string, typeof BookOpen> = {
    coffee: BookOpen, terminal: Code2, binary: Code2, database: Target,
    cpu: Target, network: Target, table: BarChart3, lightbulb: Lightbulb,
  };
  const Icon = icons[name] ?? BookOpen;
  return <Icon size={size} strokeWidth={1.8} />;
}

function ProgressBar({ value, color = "indigo" }: { value: number; color?: string }) {
  return <div className="progress-track"><div className={`progress-fill fill-${color}`} style={{ width: `${value}%` }} /></div>;
}

function PageIntro({ label, title, description, action }: { label?: string; title: string; description: string; action?: React.ReactNode }) {
  return <div className="page-intro"><div>{label && <p className="eyebrow">{label}</p>}<h2>{title}</h2><p>{description}</p></div>{action}</div>;
}

export function HomePage() {
  const { user } = useAuth();
  return (
    <div className="marketing">
      <header className="marketing-nav">
        <Link to="/" className="brand"><span className="brand-mark"><Sparkles size={19} fill="currentColor" /></span><span>prep<span className="brand-accent">path</span></span></Link>
        <nav className="marketing-links"><a href="#features">Features</a><a href="#roadmaps">Roadmaps</a><a href="#how">How it works</a></nav>
        <div className="marketing-actions">
          <Link className="nav-login" to={user ? "/app" : "/auth"}>{user ? "Dashboard" : "Log in"}</Link>
          <Link to={user ? "/app" : "/auth?mode=signup"} className="button button-primary button-small">Get started <ArrowRight size={15} /></Link>
        </div>
      </header>
      <main>
        <section className="hero-section">
          <div className="hero-copy">
            <div className="pill-label"><span className="pulse-dot" /> THE PLACEMENT PREP THAT MOVES WITH YOU</div>
            <h1>Your complete roadmap to <span>placement success.</span></h1>
            <p className="hero-subtitle">A clearer path from “where do I start?” to “I’m ready.” Learn, practice, and track your progress—all in one focused workspace.</p>
            <div className="hero-actions"><Link to={user ? "/app" : "/auth?mode=signup"} className="button button-primary button-large">Start preparing <ArrowRight size={17} /></Link><a className="button button-quiet button-large" href="#roadmaps">Explore roadmaps <ArrowDownRight size={17} /></a></div>
            <div className="hero-proof"><div className="proof-avatars"><span>A</span><span>R</span><span>M</span></div><p><strong>A better way to prepare</strong><br />Built for your next step.</p><div className="proof-divider" /><div className="proof-stars">★★★★★<small>Structured. Focused. Yours.</small></div></div>
          </div>
          <div className="hero-visual">
            <div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" />
            <div className="preview-card">
              <div className="preview-top"><div><span className="preview-kicker">SAMPLE DASHBOARD PREVIEW</span><h3>Your prep, at a glance</h3></div><span className="preview-avatar">A</span></div>
              <div className="preview-stats"><div><span className="preview-stat-icon icon-indigo"><Target size={16} /></span><strong>68%</strong><small>Readiness</small></div><div><span className="preview-stat-icon icon-orange"><Flame size={16} /></span><strong>7 days</strong><small>Study streak</small></div><div><span className="preview-stat-icon icon-purple"><Trophy size={16} /></span><strong>840</strong><small>Points earned</small></div></div>
              <div className="preview-roadmap"><div className="preview-section-title"><span>DSA ROADMAP</span><strong>7 of 14 topics</strong></div><ProgressBar value={50} /><div className="preview-next"><span className="preview-check"><Check size={14} /></span><div><strong>Searching & sorting</strong><small>Up next · 45 min</small></div><span className="preview-play"><Play size={13} fill="currentColor" /></span></div><div className="preview-next preview-next-dim"><span className="preview-empty"><Circle size={14} /></span><div><strong>Recursion</strong><small>Unlocks after this topic</small></div><LockKeyhole size={14} /></div></div>
              <div className="preview-task"><span className="task-sparkle"><Sparkles size={15} /></span><div><small>YOUR NEXT STEP</small><strong>One focused session. Real progress.</strong></div><ArrowRight size={15} /></div>
            </div>
            <div className="floating-note"><span className="floating-icon"><CheckCircle2 size={16} /></span><span><strong>Small wins add up</strong><small>One topic at a time</small></span></div>
            <div className="floating-badge"><span>✦</span><div><strong>Quiz complete!</strong><small>+20 learning points</small></div></div>
          </div>
        </section>
        <div className="trust-strip"><span>ONE PLACE FOR THE SKILLS THAT MATTER</span><div><span><Code2 size={17} /> Coding</span><span><Brain size={17} /> Core CS</span><span><Target size={17} /> Aptitude</span><span><BarChart3 size={17} /> Progress</span></div></div>
        <section className="marketing-section features-section" id="features">
          <div className="section-heading"><span className="eyebrow">A BETTER WAY TO PREPARE</span><h2>Everything you need.<br /><span>Nothing you don't.</span></h2><p>Less time searching for what to learn. More time building the skills that move you forward.</p></div>
          <div className="feature-grid">
            {[
              [BookOpen, "Clear learning roadmaps", "Follow a thoughtful, ordered path through DSA, core CS, programming, and placement skills.", "feature-indigo"],
              [Code2, "Practice that sticks", "Keep your coding practice organized by topic and difficulty, with a record of what you’ve solved.", "feature-violet"],
              [Brain, "Check your understanding", "Short, focused quizzes make it easier to spot what’s clicking—and what to revisit.", "feature-blue"],
              [BarChart3, "Progress you can see", "A meaningful view of topics completed, study activity, and the next step on your path.", "feature-teal"],
              [Flame, "Momentum, not pressure", "Build a steady habit with streaks, points, and milestone badges that celebrate showing up.", "feature-orange"],
              [Sparkles, "A plan for today", "Turn a big preparation goal into a few manageable tasks you can actually finish.", "feature-pink"],
            ].map(([Icon, title, description, color]) => {
              const FeatureIcon = Icon as typeof BookOpen;
              return <article className="feature-card" key={title as string}><span className={`feature-icon ${color as string}`}><FeatureIcon size={21} /></span><h3>{title as string}</h3><p>{description as string}</p><a href="#roadmaps">Explore feature <ArrowRight size={14} /></a></article>;
            })}
          </div>
        </section>
        <section className="roadmap-showcase" id="roadmaps">
          <div><span className="eyebrow">START WHERE YOU ARE</span><h2>One step at a time.<br /><span>A clearer path ahead.</span></h2><p>Choose a subject, find your next topic, and keep moving. Your progress stays yours, wherever you begin.</p><Link to={user ? "/app/roadmaps" : "/auth?mode=signup"} className="button button-primary">Explore all roadmaps <ArrowRight size={16} /></Link></div>
          <div className="roadmap-showcase-list">{subjects.slice(0, 4).map((subject, index) => <Link to={user ? "/app/roadmaps" : "/auth?mode=signup"} className="showcase-row" key={subject.id}><span className={`subject-icon subject-${subjectColor[subject.color]}`}><SubjectIcon name={subject.icon} size={19} /></span><div><strong>{subject.title}</strong><small>{topics.filter((topic) => topic.subjectId === subject.id).length} guided topics · {subject.category}</small></div><span className="showcase-count">0{index + 1}</span><ArrowUpRight size={16} /></Link>)}</div>
        </section>
        <section className="marketing-section how-section" id="how">
          <div className="section-heading"><span className="eyebrow">YOUR NEXT STEP IS SIMPLE</span><h2>From scattered to <span>structured.</span></h2><p>PrepPath helps you make progress without making preparation your whole life.</p></div>
          <div className="steps-grid">{[["01", "Choose your focus", "Pick a roadmap or take a look at the topics that matter for your target."], ["02", "Learn, then practice", "Use free resources, make your notes, and try a few problems while it’s fresh."], ["03", "Keep your momentum", "See what you’ve done, celebrate the wins, and choose a sensible next step."]].map(([number, title, copy]) => <article className="step-card" key={number}><span>{number}</span><h3>{title}</h3><p>{copy}</p></article>)}</div>
        </section>
        <section className="final-cta"><div className="final-cta-spark"><Sparkles size={23} /></div><h2>Make your next hour count.</h2><p>A calmer, more focused way to prepare for the opportunities ahead.</p><Link to={user ? "/app" : "/auth?mode=signup"} className="button button-light button-large">Start your PrepPath <ArrowRight size={17} /></Link><small>Free to start · Your progress stays yours</small></section>
      </main>
      <footer className="marketing-footer"><Link to="/" className="brand"><span className="brand-mark"><Sparkles size={18} fill="currentColor" /></span><span>prep<span className="brand-accent">path</span></span></Link><span>Learn Smart. Practice Daily. Get Placed.</span><div><a href="#features">About</a><a href="mailto:hello@preppath.example">Contact</a><span>© 2026 PrepPath</span></div></footer>
    </div>
  );
}

const authSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").optional(),
  email: z.string().trim().email("Enter a valid email address."),
  password: z.string().min(8, "Use at least 8 characters.").optional(),
  confirmPassword: z.string().min(8, "Please confirm your password.").optional(),
  college: z.string().trim().min(2, "Please enter your college name.").optional(),
  graduationYear: z.union([z.literal(""), z.string(), z.number()]).optional(),
  preferredLanguage: z.string().min(1, "Choose a language.").optional(),
  termsAccepted: z.boolean().optional(),
  rememberMe: z.boolean().optional(),
}).refine((values) => {
  if (!values.password || !values.confirmPassword) return true;
  return values.password === values.confirmPassword;
}, {
  message: "Passwords do not match.",
  path: ["confirmPassword"],
}).refine((values) => {
  if (!values.password) return true;
  return /[A-Z]/.test(values.password) && /\d/.test(values.password) && /[^A-Za-z0-9]/.test(values.password);
}, {
  message: "Use 8+ characters with a number, uppercase letter, and symbol.",
  path: ["password"],
});
type AuthFields = z.infer<typeof authSchema>;

export function AuthPage() {
  const [params] = useSearchParams();
  const signUpMode = params.get("mode") === "signup";
  const [isSignUp, setIsSignUp] = useState(signUpMode);
  const [isReset, setIsReset] = useState(false);
  const { signIn, signUp, signInWithGoogle, resetPassword, enterDemo, demoMode, authError, user } = useAuth();
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<AuthFields>({
    resolver: zodResolver(authSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
      college: "",
      graduationYear: "",
      preferredLanguage: "Java",
      termsAccepted: false,
      rememberMe: true,
    },
  });
  useEffect(() => { if (user) navigate("/app", { replace: true }); }, [navigate, user]);

  const onSubmit = async (values: AuthFields) => {
    try {
      if (isReset) {
        await resetPassword(values.email);
        toast.success("Password reset email sent.");
        setIsReset(false);
      } else if (isSignUp) {
        if (!values.name || !values.password) {
          throw new Error("Please complete all required sign-up fields.");
        }
        if (!values.termsAccepted) {
          throw new Error("You need to accept the terms and conditions.");
        }
        await signUp(values.name, values.email, values.password, {
          college: values.college,
          graduationYear: values.graduationYear ?? "",
          preferredLanguage: values.preferredLanguage ?? "Java",
        }, Boolean(values.rememberMe));
        toast.success("Your account is ready.");
      } else {
        await signIn(values.email, values.password ?? "", Boolean(values.rememberMe));
      }
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Something went wrong. Please try again.");
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-left"><Link to="/" className="brand"><span className="brand-mark"><Sparkles size={19} fill="currentColor" /></span><span>prep<span className="brand-accent">path</span></span></Link><div className="auth-message"><span className="eyebrow">YOUR NEXT CHAPTER STARTS HERE</span><h1>A little more prepared.<br /><span>A lot more confident.</span></h1><p>Build your skills with a plan you can follow, progress you can see, and practice that fits your day.</p><div className="auth-quote"><div className="quote-stars">★★★★★</div><p>“A good plan makes a big goal feel possible.”</p><small>A reminder for every step of your journey</small></div></div><div className="auth-bottom"><span>© 2026 PrepPath</span><span>Learn Smart. Practice Daily.</span></div></div>
      <div className="auth-right"><Link className="auth-back" to="/"><ArrowLeft size={16} /> Back to home</Link><div className="auth-card">
        <div className="auth-card-heading"><span className="auth-icon"><LockKeyhole size={19} /></span><h2>{isReset ? "Reset your password" : isSignUp ? "Create your account" : "Welcome back"}</h2><p>{isReset ? "We’ll send you a link to get back into your account." : isSignUp ? "Start building a preparation routine that works for you." : "Pick up right where you left off."}</p></div>
        {demoMode ? <div className="demo-banner"><Sparkles size={17} /><div><strong>Demo mode is ready</strong><span>Your progress will be saved in this browser.</span></div></div> : null}
        {authError && <div className="inline-error">Firebase authentication could not start: {authError}</div>}
        {!demoMode && <form className="auth-form" onSubmit={handleSubmit(onSubmit)} noValidate>
          {isSignUp && !isReset && <>
            <label>Full name<input {...register("name")} placeholder="Your name" autoComplete="name" />{errors.name && <span className="field-error">{errors.name.message}</span>}</label>
            <label>College name<input {...register("college")} placeholder="Your college" autoComplete="organization" />{errors.college && <span className="field-error">{errors.college.message}</span>}</label>
            <div className="auth-row">
              <label>Graduation year<input {...register("graduationYear")} type="number" min="2020" max="2040" placeholder="2027" />{errors.graduationYear && <span className="field-error">{errors.graduationYear.message}</span>}</label>
              <label>Preferred language<select {...register("preferredLanguage")}><option value="Java">Java</option><option value="Python">Python</option><option value="C">C</option><option value="C++">C++</option><option value="JavaScript">JavaScript</option></select>{errors.preferredLanguage && <span className="field-error">{errors.preferredLanguage.message}</span>}</label>
            </div>
          </>}
          <label>Email address<input {...register("email")} type="email" placeholder="you@college.edu" autoComplete="email" />{errors.email && <span className="field-error">{errors.email.message}</span>}</label>
          {!isReset && <>
            <label>Password<input {...register("password")} type="password" placeholder="At least 8 characters" autoComplete={isSignUp ? "new-password" : "current-password"} />{errors.password && <span className="field-error">{errors.password.message}</span>}</label>
            {isSignUp && <label>Confirm password<input {...register("confirmPassword")} type="password" placeholder="Confirm your password" autoComplete="new-password" />{errors.confirmPassword && <span className="field-error">{errors.confirmPassword.message}</span>}</label>}
          </>}
          {!isSignUp && !isReset && <div className="auth-row auth-row-inline"><label className="checkbox-row"><input type="checkbox" {...register("rememberMe")} defaultChecked /> <span>Remember me</span></label><button className="text-button forgot-link" type="button" onClick={() => setIsReset(true)}>Forgot password?</button></div>}
          {isSignUp && !isReset && <label className="checkbox-row"><input type="checkbox" {...register("termsAccepted")} /> <span>I agree to the terms and conditions</span>{errors.termsAccepted && <span className="field-error">{errors.termsAccepted.message}</span>}</label>}
          <button type="submit" className="button button-primary button-full" disabled={isSubmitting}>{isSubmitting ? "Please wait…" : isReset ? "Send reset link" : isSignUp ? "Create account" : "Log in"} <ArrowRight size={16} /></button>
          {isReset && <button type="button" className="text-button" onClick={() => setIsReset(false)}>Back to login</button>}
          {!isReset && <div className="auth-separator"><span>or continue with</span></div>}
          {!isReset && <button type="button" className="button button-google button-full" onClick={() => void signInWithGoogle().catch((error: unknown) => toast.error(error instanceof Error ? error.message : "Google sign-in failed."))}><span className="google-g">G</span> Continue with Google</button>}
        </form>}
        {demoMode && <button className="button button-primary button-full demo-continue" onClick={() => { enterDemo(); navigate("/app"); }}>Continue as a demo student <ArrowRight size={16} /></button>}
        {!demoMode && <button className="button button-secondary button-full demo-continue" onClick={() => { enterDemo(); navigate("/app"); }}>Try the local demo instead</button>}
        <p className="auth-switch">{isSignUp ? "Already have an account?" : "New to PrepPath?"} <button type="button" className="text-button" onClick={() => { setIsSignUp((value) => !value); setIsReset(false); }}>{isSignUp ? "Log in" : "Create an account"}</button></p>
        <p className="auth-privacy">Your progress is private and belongs to you.</p>
      </div></div>
    </div>
  );
}

export function DashboardPage() {
  const { data, streaks, earnedBadges, completeTask, ready, syncError } = useAppData();
  const today = getTodayKey();
  const tasksDone = data.taskCompletion[today] ?? [];
  const incompleteTopic = topics.find((topic) => !data.completedTopicIds.includes(topic.id));
  const nextProblem = problems.find((problem) => data.problems[problem.id]?.status !== "solved");
  const recentQuiz = quizzes.find((quiz) => quiz.id === "dsa-quiz");
  const taskList = [
    { id: "learn-topic", title: incompleteTopic ? `Learn ${incompleteTopic.title}` : "Explore a new topic", detail: `${incompleteTopic?.minutes ?? 30} min · Learning roadmap`, to: incompleteTopic ? `/app/roadmaps/${incompleteTopic.subjectId}/${incompleteTopic.id}` : "/app/roadmaps", icon: BookOpen },
    { id: "solve-problem", title: nextProblem ? `Try ${nextProblem.title}` : "Try another coding challenge", detail: "20 min · Coding practice", to: "/app/practice", icon: Code2 },
    { id: "quick-quiz", title: "Take a quick knowledge check", detail: "8 min · Quizzes", to: `/app/quizzes/${recentQuiz?.id ?? "dsa-quiz"}`, icon: Brain },
  ];
  const doneCount = taskList.filter((task) => tasksDone.includes(task.id)).length;
  const solvedCount = Object.values(data.problems).filter((problem) => problem.status === "solved").length;
  const overall = topics.length ? Math.round((data.completedTopicIds.length / topics.length) * 100) : 0;
  const recommendationTasks = data.studyPlans.primary?.tasks ?? ["Review your weakest topic", "Retake a short quiz", "Keep your daily streak alive"];
  const weakSubjectNames = data.weakSubjects.map((subjectId) => subjects.find((subject) => subject.id === subjectId)?.title).filter(Boolean);
  const greeting = new Date().getHours() < 12 ? "Good morning" : new Date().getHours() < 17 ? "Good afternoon" : "Good evening";
  if (!ready) return <div className="inline-error">{syncError || "Loading your saved progress…"}</div>;
  return (
    <div className="dashboard-page">
      <section className="welcome-row"><div><span className="eyebrow">{greeting.toUpperCase()} · YOUR NEXT STEP IS READY</span><h2>Hey, {welcomeName(data.profile.name)} <span className="wave">✦</span></h2><p>You don’t need to do it all today. Just keep moving forward.</p></div><Link to="/app/roadmaps" className="button button-primary">Continue learning <ArrowRight size={16} /></Link></section>
      {syncError && <div className="sync-warning"><span>Progress sync needs attention:</span> {syncError}</div>}
      <section className="stat-grid">
        <article className="stat-card stat-card-primary"><span className="stat-symbol"><Sparkles size={19} /></span><span className="stat-label">Learning points</span><strong>{data.points.toLocaleString()}</strong><small><TrendingUp size={13} /> Earn points as you learn</small></article>
        <article className="stat-card"><span className="stat-symbol stat-orange"><Flame size={19} /></span><span className="stat-label">Current streak</span><strong>{streaks.current}<small className="stat-suffix"> days</small></strong><small>Longest: {streaks.longest} days</small></article>
        <article className="stat-card"><span className="stat-symbol stat-green"><CheckCircle2 size={19} /></span><span className="stat-label">Topics completed</span><strong>{data.completedTopicIds.length}<small className="stat-suffix"> / {topics.length}</small></strong><small>Across {subjects.length} learning paths</small></article>
        <article className="stat-card"><span className="stat-symbol stat-blue"><Code2 size={19} /></span><span className="stat-label">Problems solved</span><strong>{solvedCount}</strong><small>Tracked by you</small></article>
      </section>
      <section className="dashboard-main-grid">
        <article className="panel readiness-panel"><div className="panel-heading"><div><span className="eyebrow">YOUR LEARNING JOURNEY</span><h3>Preparation overview</h3></div><Link to="/app/analytics" className="icon-link">See progress <ArrowRight size={14} /></Link></div><div className="readiness-content"><div className="readiness-circle" style={{ "--progress": `${overall * 3.6}deg` } as React.CSSProperties}><div><strong>{overall}<small>%</small></strong><span>topics done</span></div></div><div className="readiness-copy"><strong>Every completed topic counts.</strong><p>Your progress is calculated from the roadmap topics you’ve completed—not a preset score.</p><Link to="/app/roadmaps" className="subtle-link">Pick up a roadmap <ArrowRight size={14} /></Link></div></div><div className="subject-progress-list">{subjects.slice(0, 4).map((subject) => { const progress = subjectProgress(subject.id, data.completedTopicIds); return <div className="subject-progress-row" key={subject.id}><span className={`subject-icon subject-${subjectColor[subject.color]}`}><SubjectIcon name={subject.icon} size={16} /></span><span className="subject-progress-name">{subject.title}</span><ProgressBar value={progress} color={subject.color} /><strong>{progress}%</strong></div>; })}</div>{data.recommendations.length > 0 && <div className="readiness-copy" style={{ marginTop: "12px" }}><strong>Personalized focus</strong><p>{weakSubjectNames.length > 0 ? `Your weakest area is ${weakSubjectNames.join(", ")}.` : "Your performance is balanced."}</p><ul style={{ marginTop: "8px", paddingLeft: "18px", color: "#5f6478" }}>{data.recommendations.map((item) => <li key={item}>{item}</li>)}{recommendationTasks.map((task) => <li key={task}>{task}</li>)}</ul></div>}</article>
        <article className="panel tasks-panel"><div className="panel-heading"><div><span className="eyebrow">A PLAN THAT FITS TODAY</span><h3>Your daily focus</h3></div><span className="task-count">{doneCount}/{taskList.length}</span></div><div className="daily-progress-copy"><span>{doneCount === taskList.length ? "You showed up for yourself today. Nice work." : "Small, focused sessions build real momentum."}</span><strong>{Math.round((doneCount / taskList.length) * 100)}%</strong></div><ProgressBar value={(doneCount / taskList.length) * 100} /><div className="task-list">{taskList.map((task) => { const Icon = task.icon; const done = tasksDone.includes(task.id); return <div className={`daily-task${done ? " task-done" : ""}`} key={task.id}><button className="task-check" aria-label={done ? "Task completed" : `Mark ${task.title} complete`} onClick={() => { if (!done) { completeTask(today, task.id, taskList.map((item) => item.id)); toast.success(doneCount === taskList.length - 1 ? "Daily plan complete · +15 bonus points" : "Daily task completed."); } }}>{done ? <Check size={14} /> : <Circle size={17} />}</button><span className="task-icon"><Icon size={17} /></span><Link to={task.to} className="task-copy"><strong>{task.title}</strong><small>{task.detail}</small></Link><Link to={task.to} aria-label={`Open ${task.title}`} className="task-open"><ArrowUpRight size={15} /></Link></div>; })}</div><div className="task-footer"><span><Clock3 size={14} /> {data.profile.dailyStudyGoal} min daily goal</span><Link to="/app/settings">Adjust goal</Link></div></article>
      </section>
      <section className="dashboard-bottom-grid"><article className="panel roadmap-panel"><div className="panel-heading"><div><span className="eyebrow">KEEP THE MOMENTUM</span><h3>Pick up a roadmap</h3></div><Link to="/app/roadmaps" className="icon-link">All subjects <ArrowRight size={14} /></Link></div><div className="roadmap-mini-grid">{subjects.slice(0, 3).map((subject) => { const count = topics.filter((topic) => topic.subjectId === subject.id).length; const progress = subjectProgress(subject.id, data.completedTopicIds); return <Link to="/app/roadmaps" className="roadmap-mini-card" key={subject.id}><span className={`subject-icon subject-${subjectColor[subject.color]}`}><SubjectIcon name={subject.icon} /></span><strong>{subject.title}</strong><small>{progress}% complete · {count} topics</small><ProgressBar value={progress} color={subject.color} /></Link>; })}</div></article>
        <article className="panel badges-panel"><div className="panel-heading"><div><span className="eyebrow">CELEBRATE THE SMALL WINS</span><h3>Your badges</h3></div><span className="badge-count">{earnedBadges.length} earned</span></div><div className="badge-strip">{badges.slice(0, 4).map((badge) => { const earned = earnedBadges.includes(badge.id); return <div className={`badge-item${earned ? " badge-earned" : ""}`} key={badge.id} title={badge.description}><span className="badge-medal">{earned ? <Award size={19} /> : <LockKeyhole size={16} />}</span><small>{badge.title}</small></div>; })}</div><Link to="/app/analytics" className="subtle-link">View your progress <ArrowRight size={14} /></Link></article></section>
    </div>
  );
}

export function RoadmapsPage() {
  const { data } = useAppData();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All subjects");
  const [difficulty, setDifficulty] = useState("Any level");
  const [sort, setSort] = useState("Recommended");
  const filtered = useMemo(() => {
    const result = subjects.filter((subject) => {
      const subjectTopics = topics.filter((topic) => topic.subjectId === subject.id);
      const queryMatch = !search || `${subject.title} ${subject.description} ${subject.category} ${subjectTopics.map((topic) => topic.title).join(" ")}`.toLowerCase().includes(search.toLowerCase());
      const categoryMatch = category === "All subjects" || subject.category === category;
      const difficultyMatch = difficulty === "Any level" || subjectTopics.some((topic) => topic.difficulty === difficulty);
      return queryMatch && categoryMatch && difficultyMatch;
    });
    if (sort === "A to Z") result.sort((a, b) => a.title.localeCompare(b.title));
    if (sort === "Most topics") result.sort((a, b) => topics.filter((topic) => topic.subjectId === b.id).length - topics.filter((topic) => topic.subjectId === a.id).length);
    return result;
  }, [category, difficulty, search, sort]);
  return <div>
    <PageIntro label="YOUR SKILLS, STRUCTURED" title="Explore your learning paths" description="Choose a subject and follow a clear sequence of topics. Start anywhere, then build steadily." action={<span className="catalog-count"><BookOpen size={16} /> {topics.length} guided topics</span>} />
    <div className="filters-bar"><label className="search-field"><Search size={17} /><input placeholder="Search subjects or topics…" value={search} onChange={(event) => setSearch(event.target.value)} /><kbd>⌘ K</kbd></label><label className="select-label"><span>Category</span><select value={category} onChange={(event) => setCategory(event.target.value)}>{["All subjects", "Programming", "Data Structures", "Core CS", "Placement Skills"].map((item) => <option key={item}>{item}</option>)}</select><ChevronDown size={14} /></label><label className="select-label"><span>Level</span><select value={difficulty} onChange={(event) => setDifficulty(event.target.value)}>{["Any level", "Beginner", "Intermediate", "Advanced"].map((item) => <option key={item}>{item}</option>)}</select><ChevronDown size={14} /></label><label className="select-label"><span>Sort by</span><select value={sort} onChange={(event) => setSort(event.target.value)}>{["Recommended", "A to Z", "Most topics"].map((item) => <option key={item}>{item}</option>)}</select><ChevronDown size={14} /></label></div>
    <div className="subject-grid">{filtered.map((subject) => { const subjectTopics = topics.filter((topic) => topic.subjectId === subject.id); const progress = subjectProgress(subject.id, data.completedTopicIds); const next = subjectTopics.find((topic) => !data.completedTopicIds.includes(topic.id)) ?? subjectTopics[0]; return <article className="subject-card" key={subject.id}><div className="subject-card-top"><span className={`subject-icon subject-${subjectColor[subject.color]}`}><SubjectIcon name={subject.icon} size={20} /></span><span className="subject-tag">{subject.category}</span></div><h3>{subject.title}</h3><p>{subject.description}</p><div className="subject-meta"><span><BookOpen size={14} /> {subjectTopics.length} topics</span><span><Clock3 size={14} /> {subjectTopics.reduce((sum, topic) => sum + topic.minutes, 0) >= 60 ? `${Math.round(subjectTopics.reduce((sum, topic) => sum + topic.minutes, 0) / 60)}h` : `${subjectTopics.reduce((sum, topic) => sum + topic.minutes, 0)} min`}</span></div><div className="subject-card-progress"><div><span>Your progress</span><strong>{progress}%</strong></div><ProgressBar value={progress} color={subject.color} /></div><Link to={next ? `/app/roadmaps/${subject.id}/${next.id}` : "/app/roadmaps"} className="subject-card-link">{progress ? "Continue roadmap" : "Start this roadmap"} <ArrowRight size={15} /></Link></article>; })}</div>
    {filtered.length === 0 && <div className="empty-state"><span><Search size={23} /></span><h3>No matching subjects</h3><p>Try a different search, category, or difficulty level.</p><button className="button button-secondary" onClick={() => { setSearch(""); setCategory("All subjects"); setDifficulty("Any level"); }}>Clear filters</button></div>}
  </div>;
}

export function TopicPage() {
  const { subjectId = "", topicId = "" } = useParams();
  const { data, completeTopic, saveTopicNote } = useAppData();
  const topic = topics.find((item) => item.id === topicId && item.subjectId === subjectId);
  const subject = subjects.find((item) => item.id === subjectId);
  const subjectTopics = topics.filter((item) => item.subjectId === subjectId);
  const index = subjectTopics.findIndex((item) => item.id === topicId);
  if (!topic || !subject) return <Navigate to="/app/roadmaps" replace />;
  const isComplete = data.completedTopicIds.includes(topic.id);
  const lockedBy = topic.prerequisites.filter((id) => !data.completedTopicIds.includes(id));
  const previous = subjectTopics[index - 1];
  const next = subjectTopics[index + 1];
  const note = data.topicNotes[topic.id] ?? "";
  const requiredQuiz = quizzes.find((quiz) => quiz.subjectId === subjectId);
  return <div className="topic-page">
    <Link to="/app/roadmaps" className="back-link"><ArrowLeft size={15} /> All learning paths <span>/</span> {subject.title}</Link>
    <div className="topic-layout"><div className="topic-main">
      <div className="topic-heading"><span className={`subject-icon subject-${subjectColor[subject.color]}`}><SubjectIcon name={subject.icon} /></span><div><span className="eyebrow">{subject.title.toUpperCase()} · TOPIC {index + 1} OF {subjectTopics.length}</span><h2>{topic.title}</h2><p>{topic.description}</p></div></div>
      <div className="topic-tags"><span className={`difficulty-tag difficulty-${topic.difficulty.toLowerCase()}`}>{topic.difficulty}</span><span><Clock3 size={14} /> {topic.minutes} min</span><span><BookOpen size={14} /> Guided lesson</span></div>
      {lockedBy.length > 0 && <div className="prerequisite-notice"><LockKeyhole size={17} /><div><strong>Prerequisites still in progress</strong><span>Complete {lockedBy.map((id) => topics.find((item) => item.id === id)?.title).join(", ")} before marking this topic complete.</span></div><Link to={`/app/roadmaps/${subjectId}/${lockedBy[0]}`} className="text-button">Go to prerequisite</Link></div>}
      {requiredQuiz && <div className="quiz-required-callout"><Brain size={18} /><div><strong>Mandatory checkpoint</strong><span>Complete the {requiredQuiz.title.toLowerCase()} before moving to the next lesson.</span></div><Link to={`/app/quizzes/${requiredQuiz.id}`} className="button button-primary button-small">Take quiz</Link></div>}
      <article className="topic-section"><span className="topic-section-icon"><Target size={18} /></span><div><h3>What you’ll learn</h3><p>Build a practical understanding of {topic.title.toLowerCase()} and recognize when to apply these ideas in an interview or coding challenge.</p><ul className="objective-list"><li><Check size={15} /> Explain the key concepts in your own words.</li><li><Check size={15} /> Identify the right approach for common problems.</li><li><Check size={15} /> Apply what you learned in a short practice session.</li></ul></div></article>
      <section className="resource-section"><div className="resource-section-heading"><div><span className="eyebrow">CURATED FOR THIS TOPIC</span><h3>Learn from trusted resources</h3></div></div><div className="resource-grid"><a className="resource-card" href={topic.videoUrl} target="_blank" rel="noreferrer"><span className="resource-icon resource-video"><Video size={18} /></span><div><strong>Video lessons</strong><span>Find a tutorial on YouTube</span></div><ArrowUpRight size={15} /></a><a className="resource-card" href={topic.notesUrl} target="_blank" rel="noreferrer"><span className="resource-icon resource-notes"><BookOpen size={18} /></span><div><strong>Notes & documentation</strong><span>Read trusted reference material</span></div><ArrowUpRight size={15} /></a><a className="resource-card" href={topic.practiceUrl} target="_blank" rel="noreferrer"><span className="resource-icon resource-code"><Code2 size={18} /></span><div><strong>Practice this topic</strong><span>Try examples and exercises</span></div><ArrowUpRight size={15} /></a></div><p className="resource-disclaimer">External links open in a new tab. Video links search by topic so you can choose a lesson that fits your learning style.</p></section>
      <section className="notes-section"><div><span className="eyebrow">YOUR PRIVATE NOTES</span><h3>Keep a thought for later</h3><p>Notes are saved with your progress in this workspace.</p></div><textarea value={note} onChange={(event) => saveTopicNote(topic.id, event.target.value)} placeholder="Key ideas, examples, or questions to revisit…" rows={4} maxLength={2000} /><span className="char-count">{note.length}/2000</span></section>
      <div className="topic-complete-row"><div><strong>{isComplete ? "Nice work—you completed this topic." : "Ready to call this one done?"}</strong><span>{isComplete ? "Your progress is saved. You can reopen this topic anytime." : "Mark it complete when you feel comfortable with the concepts."}</span></div><button className={`button ${isComplete ? "button-secondary" : "button-primary"}`} disabled={lockedBy.length > 0} onClick={() => { completeTopic(topic.id); toast.success(isComplete ? "Topic reopened." : "Topic completed · +10 points"); }}>{isComplete ? "Reopen topic" : <><CheckCircle2 size={16} /> Mark complete</>}</button></div>
      <div className="topic-pagination">{previous ? <Link to={`/app/roadmaps/${subjectId}/${previous.id}`}><ChevronLeft size={16} /><span><small>PREVIOUS TOPIC</small><strong>{previous.title}</strong></span></Link> : <span />}{next ? <Link to={`/app/roadmaps/${subjectId}/${next.id}`}><span><small>NEXT TOPIC</small><strong>{next.title}</strong></span><ChevronRight size={16} /></Link> : <Link to="/app/roadmaps" className="topic-done-link">Roadmap complete <CheckCircle2 size={16} /></Link>}</div>
    </div><aside className="topic-aside"><div className="panel topic-progress-panel"><span className="eyebrow">YOUR ROADMAP</span><h3>{subject.title}</h3><div className="topic-progress-copy"><span>{subjectTopics.filter((item) => data.completedTopicIds.includes(item.id)).length} of {subjectTopics.length} topics</span><strong>{subjectProgress(subjectId, data.completedTopicIds)}%</strong></div><ProgressBar value={subjectProgress(subjectId, data.completedTopicIds)} color={subject.color} /><div className="roadmap-topic-list">{subjectTopics.map((item, topicIndex) => { const done = data.completedTopicIds.includes(item.id); const blocked = item.prerequisites.some((id) => !data.completedTopicIds.includes(id)); return <Link key={item.id} to={`/app/roadmaps/${subjectId}/${item.id}`} className={`roadmap-topic-item${item.id === topicId ? " current-topic" : ""}${done ? " completed-topic" : ""}`}><span className="roadmap-topic-marker">{done ? <Check size={12} /> : blocked ? <LockKeyhole size={11} /> : <span>{topicIndex + 1}</span>}</span><span>{item.title}</span></Link>; })}</div></div><div className="tip-card"><span><Lightbulb size={17} /></span><div><strong>A note on progress</strong><p>You can explore any topic anytime. Prerequisites only guide when to mark it complete.</p></div></div></aside></div>
  </div>;
}

export function PracticePage() {
  const { data, updateProblem } = useAppData();
  const [search, setSearch] = useState("");
  const [difficulty, setDifficulty] = useState("All levels");
  const [topicFilter, setTopicFilter] = useState("All topics");
  const [statusFilter, setStatusFilter] = useState("All status");
  const matchingTopics = topics.filter((topic) => topic.subjectId === "dsa");
  const filtered = problems.filter((problem) => {
    const record = data.problems[problem.id];
    return (!search || problem.title.toLowerCase().includes(search.toLowerCase()))
      && (difficulty === "All levels" || problem.difficulty === difficulty)
      && (topicFilter === "All topics" || problem.topicId === topicFilter)
      && (statusFilter === "All status" || (record?.status ?? "not-started") === statusFilter);
  });
  const solvedCount = Object.values(data.problems).filter((problem) => problem.status === "solved").length;
  const statusLabel = (status: string) => status === "solved" ? "Solved" : status === "attempted" ? "Attempted" : "Not started";
  const setStatus = (problem: CodingProblem, status: "not-started" | "attempted" | "solved") => {
    const old = data.problems[problem.id];
    updateProblem(problem.id, { status, platform: old?.platform ?? problem.platform, notes: old?.notes ?? "" });
    if (status === "solved" && old?.status !== "solved") toast.success("Problem marked solved · +30 points");
    else toast.success(`Status updated to ${statusLabel(status).toLowerCase()}.`);
  };
  return <div>
    <PageIntro label="PRACTICE WITH PURPOSE" title="Your coding practice, organized" description="Choose a challenge, track your status, and keep your notes in one place. Solved status is self-reported." action={<div className="practice-score"><Code2 size={16} /><strong>{solvedCount}</strong><span>solved</span></div>} />
    <div className="practice-summary"><div className="practice-summary-icon"><Target size={19} /></div><div><strong>One solved problem at a time.</strong><span>Points are awarded once per problem when you mark it solved. PrepPath doesn’t verify submissions on external platforms.</span></div><Link to="/app/roadmaps">Review a topic <ArrowRight size={14} /></Link></div>
    <div className="filters-bar practice-filters"><label className="search-field"><Search size={17} /><input placeholder="Find a problem…" value={search} onChange={(event) => setSearch(event.target.value)} /></label><label className="select-label"><span>Difficulty</span><select value={difficulty} onChange={(event) => setDifficulty(event.target.value)}>{["All levels", "Easy", "Medium", "Hard"].map((item) => <option key={item}>{item}</option>)}</select><ChevronDown size={14} /></label><label className="select-label"><span>Topic</span><select value={topicFilter} onChange={(event) => setTopicFilter(event.target.value)}><option>All topics</option>{matchingTopics.map((topic) => <option value={topic.id} key={topic.id}>{topic.title}</option>)}</select><ChevronDown size={14} /></label><label className="select-label"><span>Status</span><select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}>{["All status", "not-started", "attempted", "solved"].map((item) => <option key={item} value={item}>{item === "All status" ? item : statusLabel(item)}</option>)}</select><ChevronDown size={14} /></label></div>
    <div className="table-card"><div className="table-heading"><div><h3>Practice problems</h3><span>{filtered.length} curated challenges</span></div><span className="table-demo-label">DEMO CONTENT</span></div><div className="responsive-table"><table><thead><tr><th>Problem</th><th>Topic</th><th>Difficulty</th><th>Platform</th><th>Your status</th><th></th></tr></thead><tbody>{filtered.map((problem) => { const record = data.problems[problem.id] ?? { status: "not-started" as const, platform: problem.platform, notes: "" }; const titleTopic = topics.find((topic) => topic.id === problem.topicId)?.title ?? "General"; return <tr key={problem.id}><td><a href={problem.url} target="_blank" rel="noreferrer" className="problem-title">{problem.title}<ArrowUpRight size={13} /></a></td><td>{titleTopic}</td><td><span className={`difficulty-tag difficulty-${problem.difficulty.toLowerCase()}`}>{problem.difficulty}</span></td><td><span className="platform-pill">{record.platform || problem.platform}</span></td><td><select className={`status-select status-${record.status}`} value={record.status} onChange={(event) => setStatus(problem, event.target.value as "not-started" | "attempted" | "solved")} aria-label={`Status for ${problem.title}`}><option value="not-started">Not started</option><option value="attempted">Attempted</option><option value="solved">Solved</option></select></td><td><button className="table-action" aria-label={`Open ${problem.title}`} onClick={() => window.open(problem.url, "_blank", "noopener,noreferrer")}><ArrowUpRight size={16} /></button></td></tr>; })}</tbody></table></div>{filtered.length === 0 && <div className="table-empty"><p>No problems match these filters.</p><button className="text-button" onClick={() => { setSearch(""); setDifficulty("All levels"); setTopicFilter("All topics"); setStatusFilter("All status"); }}>Clear filters</button></div>}</div>
    <div className="practice-bottom"><Link to="/app/roadmaps" className="practice-tip"><span><Lightbulb size={17} /></span><div><strong>Stuck on a topic?</strong><small>Review a roadmap lesson and try again with a fresh perspective.</small></div><ArrowRight size={15} /></Link><p>Problem links lead to third-party platforms. Your solved status and notes are stored in your PrepPath workspace.</p></div>
  </div>;
}

export function QuizPage() {
  const { data } = useAppData();
  const quizAccuracy = data.quizAttempts.length ? Math.round(data.quizAttempts.reduce((sum, attempt) => sum + attempt.score / attempt.total, 0) / data.quizAttempts.length * 100) : 0;
  return <div>
    <PageIntro label="CHECK WHAT YOU KNOW" title="A little practice goes a long way" description="Quick quizzes help you reinforce the ideas you’ve been learning. Review explanations after each attempt." />
    <section className="quiz-overview"><div className="quiz-overview-copy"><span className="quiz-overview-icon"><Brain size={21} /></span><div><span className="eyebrow">YOUR LEARNING CHECK-IN</span><h3>Practice at your own pace.</h3><p>Each quiz is short, focused, and includes explanations so every attempt helps you learn.</p></div></div><div className="quiz-overview-stats"><div><strong>{data.quizAttempts.length}</strong><span>Attempts</span></div><div><strong>{quizAccuracy}%</strong><span>Average score</span></div><div><strong>{new Set(data.quizAttempts.map((attempt) => attempt.quizId)).size}</strong><span>Quizzes tried</span></div></div></section>
    <div className="section-title-row"><div><span className="eyebrow">PICK A QUICK CHECK</span><h3>Available quizzes</h3></div><span>{quizzes.length} quizzes · 3 questions each</span></div>
    <div className="quiz-grid">{quizzes.map((quiz) => { const subject = subjects.find((item) => item.id === quiz.subjectId)!; const attempts = data.quizAttempts.filter((attempt) => attempt.quizId === quiz.id); const latest = attempts[0]; return <article className="quiz-card" key={quiz.id}><div className="quiz-card-top"><span className={`subject-icon subject-${subjectColor[subject.color]}`}><SubjectIcon name={subject.icon} /></span><span className="quiz-card-subject">{subject.title}</span></div><h3>{quiz.title}</h3><p>A short knowledge check with clear explanations after you submit.</p><div className="quiz-card-meta"><span><Brain size={14} /> {quiz.questions.length} questions</span><span><Clock3 size={14} /> {quiz.minutes} min</span></div>{latest && <div className="quiz-last-score"><span>Last attempt</span><strong>{Math.round((latest.score / latest.total) * 100)}%</strong><small>{latest.date}</small></div>}<Link className="quiz-start-link" to={`/app/quizzes/${quiz.id}`}>{latest ? "Try again" : "Start quiz"} <ArrowRight size={15} /></Link></article>; })}</div>
    {data.quizAttempts.length > 0 && <section className="table-card quiz-history"><div className="table-heading"><div><h3>Recent quiz attempts</h3><span>Your latest scores across all topics</span></div></div><div className="responsive-table"><table><thead><tr><th>Quiz</th><th>Date</th><th>Score</th><th>Result</th></tr></thead><tbody>{data.quizAttempts.slice(0, 8).map((attempt) => { const quiz = quizzes.find((item) => item.id === attempt.quizId); const percent = Math.round(attempt.score / attempt.total * 100); return <tr key={attempt.id}><td>{quiz?.title ?? "Quiz"}</td><td>{attempt.date}</td><td>{attempt.score}/{attempt.total}</td><td><span className={`score-pill${percent >= 70 ? " score-good" : ""}`}>{percent}%</span></td></tr>; })}</tbody></table></div></section>}
  </div>;
}

export function QuizRunnerPage() {
  const { quizId = "" } = useParams();
  const quiz = quizzes.find((item) => item.id === quizId);
  const { submitQuiz } = useAppData();
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [result, setResult] = useState<number | null>(null);
  const [remaining, setRemaining] = useState((quiz?.minutes ?? 8) * 60);
  const submitted = useRef(false);
  const finishRef = useRef<() => void>(() => undefined);
  const finish = () => {
    if (!quiz || submitted.current) return;
    submitted.current = true;
    const score = quiz.questions.reduce((count, question, index) => count + (answers[index] === question.answer ? 1 : 0), 0);
    setResult(score);
    submitQuiz(quiz.id, score, quiz.questions.length);
    toast.success(`Quiz complete · ${score}/${quiz.questions.length} correct · +20 points`);
  };
  finishRef.current = finish;
  useEffect(() => {
    setQuestionIndex(0);
    setAnswers({});
    setResult(null);
    setRemaining((quiz?.minutes ?? 8) * 60);
    submitted.current = false;
  }, [quizId]);
  useEffect(() => {
    if (!quiz || result !== null) return;
    const timer = window.setInterval(() => setRemaining((value) => {
      if (value <= 1) {
        window.clearInterval(timer);
        finishRef.current();
        return 0;
      }
      return value - 1;
    }), 1000);
    return () => window.clearInterval(timer);
  }, [quiz, result]);
  if (!quiz) return <Navigate to="/app/quizzes" replace />;
  const question = quiz.questions[questionIndex];
  const formatTime = `${String(Math.floor(remaining / 60)).padStart(2, "0")}:${String(remaining % 60).padStart(2, "0")}`;
  if (result !== null) {
    const percent = Math.round((result / quiz.questions.length) * 100);
    return <div className="quiz-result-page"><Link to="/app/quizzes" className="back-link"><ArrowLeft size={15} /> All quizzes</Link><article className="quiz-result-card"><div className={`result-medallion${percent >= 70 ? " result-success" : ""}`}>{percent >= 70 ? <Trophy size={27} /> : <Target size={27} />}</div><span className="eyebrow">QUIZ COMPLETE</span><h2>{percent >= 70 ? "Nice work. Keep building." : "A good first pass."}</h2><p>{percent >= 70 ? "You’ve got a solid grasp of these ideas. Review any misses to make them stick." : "Each attempt is useful practice. Read through the explanations and try again when you’re ready."}</p>    <div className="result-score"><strong>{percent}<small>%</small></strong><span>{result} correct out of {quiz.questions.length}</span></div><div className="result-actions"><button className="button button-primary" onClick={() => { submitted.current = false; setQuestionIndex(0); setAnswers({}); setRemaining(quiz.minutes * 60); setResult(null); }}>Retake quiz <ArrowRight size={16} /></button><Link className="button button-secondary" to="/app/quizzes">Back to quizzes</Link></div></article><section className="result-review"><div className="section-title-row"><div><span className="eyebrow">LEARN FROM THE ANSWERS</span><h3>Question review</h3></div></div>{quiz.questions.map((item, index) => <article className="review-question" key={item.prompt}><div className="review-question-heading"><span className={answers[index] === item.answer ? "review-correct" : "review-incorrect"}>{answers[index] === item.answer ? <Check size={14} /> : <X size={14} />}</span><strong>{item.prompt}</strong></div><p>Your answer: <strong>{answers[index] === undefined ? "Not answered" : item.options[answers[index]]}</strong></p><p className="correct-answer">Correct answer: {item.options[item.answer]}</p><small>{item.explanation}</small></article>)}</section></div>;
  }
  return <div className="quiz-runner"><Link to="/app/quizzes" className="back-link"><ArrowLeft size={15} /> Exit quiz</Link><div className="quiz-runner-header"><div><span className="eyebrow">{subjects.find((item) => item.id === quiz.subjectId)?.title.toUpperCase()} · KNOWLEDGE CHECK</span><h2>{quiz.title}</h2></div><div className={`quiz-timer${remaining < 60 ? " timer-warning" : ""}`}><Clock3 size={16} /> {formatTime}</div></div><div className="quiz-question-progress"><span>Question {questionIndex + 1} of {quiz.questions.length}</span><span>{Object.keys(answers).length} answered</span></div><ProgressBar value={(questionIndex + 1) / quiz.questions.length * 100} /><article className="quiz-question-card"><div className="quiz-question-top"><span>QUESTION {String(questionIndex + 1).padStart(2, "0")}</span><span className="difficulty-tag difficulty-beginner">Choose one answer</span></div><h3>{question.prompt}</h3><div className="answer-options">{question.options.map((option, index) => <button key={option} className={`answer-option${answers[questionIndex] === index ? " answer-selected" : ""}`} onClick={() => setAnswers((current) => ({ ...current, [questionIndex]: index }))}><span className="answer-letter">{String.fromCharCode(65 + index)}</span>{option}{answers[questionIndex] === index && <Check size={17} />}</button>)}</div></article><div className="quiz-runner-footer"><button className="button button-secondary" disabled={questionIndex === 0} onClick={() => setQuestionIndex((index) => index - 1)}><ChevronLeft size={16} /> Previous</button><span>{Object.keys(answers).length} of {quiz.questions.length} answered</span>{questionIndex < quiz.questions.length - 1 ? <button className="button button-primary" onClick={() => setQuestionIndex((index) => index + 1)}>Next question <ChevronRight size={16} /></button> : <button className="button button-primary" onClick={() => { if (Object.keys(answers).length < quiz.questions.length && !window.confirm("You have unanswered questions. Submit anyway?")) return; finish(); }}>Submit quiz <Check size={16} /></button>}</div></div>;
}

export function AnalyticsPage() {
  const { data, streaks, earnedBadges } = useAppData();
  const solved = Object.entries(data.problems).filter(([, problem]) => problem.status === "solved");
  const completedProblemsByDifficulty = ["Easy", "Medium", "Hard"].map((difficulty) => ({ name: difficulty, solved: solved.filter(([id]) => problems.find((problem) => problem.id === id)?.difficulty === difficulty).length }));
  const activity = Array.from({ length: 7 }, (_, index) => {
    const date = new Date();
    date.setDate(date.getDate() - (6 - index));
    const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
    return { day: date.toLocaleDateString(undefined, { weekday: "short" }), active: data.activityDates.includes(key) ? 1 : 0 };
  });
  const subjectData = subjects.map((subject) => ({ name: subject.title.length > 14 ? `${subject.title.slice(0, 12)}…` : subject.title, progress: subjectProgress(subject.id, data.completedTopicIds), color: `var(--${subjectColor[subject.color]})` }));
  const attempts = data.quizAttempts;
  const accuracy = attempts.length ? Math.round(attempts.reduce((sum, attempt) => sum + attempt.score / attempt.total, 0) / attempts.length * 100) : 0;
  const overall = Math.round(data.completedTopicIds.length / topics.length * 100);
  return <div>
    <PageIntro label="YOUR WORK, MADE VISIBLE" title="A clear view of your progress" description="Your analytics come from the topics, practice, and quizzes you’ve actually recorded." action={<span className="period-pill"><Activity size={15} /> Last 7 days</span>} />
    <section className="analytics-kpis"><article><span className="kpi-icon kpi-indigo"><Target size={18} /></span><div><small>Roadmap completion</small><strong>{overall}%</strong><span>{data.completedTopicIds.length} of {topics.length} topics</span></div></article><article><span className="kpi-icon kpi-green"><Code2 size={18} /></span><div><small>Problems solved</small><strong>{solved.length}</strong><span>Across {new Set(solved.map(([id]) => problems.find((problem) => problem.id === id)?.topicId)).size} topics</span></div></article><article><span className="kpi-icon kpi-violet"><Brain size={18} /></span><div><small>Quiz accuracy</small><strong>{accuracy}%</strong><span>{attempts.length} recorded attempts</span></div></article><article><span className="kpi-icon kpi-orange"><Flame size={18} /></span><div><small>Longest streak</small><strong>{streaks.longest}<small> days</small></strong><span>{streaks.current} day current streak</span></div></article></section>
    <section className="analytics-chart-grid"><article className="panel chart-panel"><div className="panel-heading"><div><span className="eyebrow">CONSISTENCY BUILDS MOMENTUM</span><h3>Study activity</h3></div><span className="chart-legend"><i /> Active day</span></div>{data.activityDates.length ? <div className="chart-container"><ResponsiveContainer width="100%" height="100%"><AreaChart data={activity} margin={{ left: -20, right: 12, top: 16, bottom: 0 }}><defs><linearGradient id="activityFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#6656e8" stopOpacity={0.2} /><stop offset="95%" stopColor="#6656e8" stopOpacity={0.02} /></linearGradient></defs><CartesianGrid stroke="#eef0f6" vertical={false} /><XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: "#9196a8", fontSize: 12 }} /><YAxis domain={[0, 1]} ticks={[0, 1]} tickFormatter={(value: number) => value ? "Active" : "—"} axisLine={false} tickLine={false} tick={{ fill: "#9196a8", fontSize: 11 }} /><Tooltip formatter={(value: number) => [value ? "Activity recorded" : "No activity", ""]} /><Area type="monotone" dataKey="active" stroke="#6656e8" strokeWidth={2.5} fill="url(#activityFill)" activeDot={{ r: 5 }} /></AreaChart></ResponsiveContainer></div> : <div className="chart-empty"><span><Activity size={21} /></span><strong>Your activity chart is ready when you are.</strong><p>Complete a lesson, quiz, coding problem, or daily task to see your study activity here.</p><Link to="/app/roadmaps" className="text-button">Start with a roadmap <ArrowRight size={14} /></Link></div>}</article>
      <article className="panel chart-panel"><div className="panel-heading"><div><span className="eyebrow">BUILD SKILLS ACROSS SUBJECTS</span><h3>Roadmap completion</h3></div></div><div className="subject-chart-list">{subjectData.map((item) => <div className="subject-chart-row" key={item.name}><span>{item.name}</span><ProgressBar value={item.progress} color={subjects.find((subject) => subject.title.startsWith(item.name.replace("…", "")))?.color ?? "indigo"} /><strong>{item.progress}%</strong></div>)}</div></article>
      <article className="panel chart-panel difficulty-panel"><div className="panel-heading"><div><span className="eyebrow">CODING PRACTICE</span><h3>Solved by difficulty</h3></div></div>{solved.length ? <div className="chart-container"><ResponsiveContainer width="100%" height="100%"><BarChart data={completedProblemsByDifficulty} margin={{ left: -18, right: 12, top: 12, bottom: 0 }}><CartesianGrid stroke="#eef0f6" vertical={false} /><XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: "#9196a8", fontSize: 12 }} /><YAxis allowDecimals={false} axisLine={false} tickLine={false} tick={{ fill: "#9196a8", fontSize: 11 }} /><Tooltip /><Bar dataKey="solved" name="Problems solved" radius={[5, 5, 0, 0]}>{completedProblemsByDifficulty.map((entry) => <Cell key={entry.name} fill={entry.name === "Easy" ? "#43b889" : entry.name === "Medium" ? "#e5aa3a" : "#ee7e73"} />)}</Bar></BarChart></ResponsiveContainer></div> : <div className="chart-empty chart-empty-short"><span><Code2 size={20} /></span><strong>No solved problems yet.</strong><p>Mark a practice challenge solved to start tracking.</p><Link to="/app/practice" className="text-button">Explore practice <ArrowRight size={14} /></Link></div>}</article>
      <article className="panel chart-panel milestones-panel"><div className="panel-heading"><div><span className="eyebrow">RECOGNIZE YOUR PROGRESS</span><h3>Milestones</h3></div><span className="badge-count">{earnedBadges.length}/{badges.length}</span></div><div className="milestone-list">{badges.map((badge) => { const isEarned = earnedBadges.includes(badge.id); return <div className={`milestone-row${isEarned ? " milestone-earned" : ""}`} key={badge.id}><span className="milestone-icon">{isEarned ? <Award size={17} /> : <LockKeyhole size={15} />}</span><div><strong>{badge.title}</strong><small>{badge.description}</small></div>{isEarned && <CheckCircle2 size={16} />}</div>; })}</div></article>
    </section>
    <div className="analytics-note"><Lightbulb size={17} /><p><strong>Keep the numbers in perspective.</strong> Readiness is an estimate based on your recorded roadmap completion; it isn't a placement prediction or guarantee.</p></div>
  </div>;
}

const profileSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  college: z.string().max(100, "Keep your college name under 100 characters."),
  graduationYear: z.union([z.literal(""), z.coerce.number().int().min(2020).max(2040)]),
  preferredLanguage: z.string().min(1, "Choose a language."),
  dailyStudyGoal: z.coerce.number().int().min(10, "Set at least 10 minutes.").max(600, "Daily goal cannot exceed 10 hours."),
  placementTarget: z.string().max(80, "Keep your target under 80 characters."),
});
type ProfileFields = z.infer<typeof profileSchema>;

export function SettingsPage() {
  const { data, updateProfile } = useAppData();
  const { register, handleSubmit, reset, setValue, watch, formState: { errors, isDirty } } = useForm<z.input<typeof profileSchema>, unknown, ProfileFields>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: data.profile.name,
      college: data.profile.college,
      graduationYear: data.profile.graduationYear === "" ? "" : data.profile.graduationYear,
      preferredLanguage: data.profile.preferredLanguage,
      dailyStudyGoal: data.profile.dailyStudyGoal,
      placementTarget: data.profile.placementTarget,
    },
  });
  const [darkMode, setDarkMode] = useState(data.profile.darkMode);
  const selectedGoal = watch("dailyStudyGoal");
  const onSubmit = (values: ProfileFields) => {
    updateProfile({ ...data.profile, ...values, graduationYear: values.graduationYear === "" ? "" : Number(values.graduationYear), darkMode });
    toast.success("Your profile and study goals have been saved.");
    reset(values);
  };
  const updateTheme = (enabled: boolean) => {
    setDarkMode(enabled);
    updateProfile({ ...data.profile, darkMode: enabled });
    toast.success(`${enabled ? "Dark" : "Light"} theme enabled.`);
  };
  return <div>
    <PageIntro label="MAKE PREPPATH YOURS" title="Profile & study preferences" description="Set a goal that feels realistic for your schedule. You can change it anytime without losing your progress." />
    <div className="settings-layout"><form className="settings-form panel" onSubmit={handleSubmit(onSubmit)} noValidate><div className="settings-section-head"><span className="settings-section-icon"><BookOpen size={18} /></span><div><h3>Your profile</h3><p>These details help personalize your learning workspace.</p></div></div><div className="profile-form-grid"><label>Full name<input {...register("name")} placeholder="Your name" />{errors.name && <span className="field-error">{errors.name.message}</span>}</label><label>College or university <span className="optional-label">Optional</span><input {...register("college")} placeholder="Your college" />{errors.college && <span className="field-error">{errors.college.message}</span>}</label><label>Graduation year <span className="optional-label">Optional</span><input {...register("graduationYear")} type="number" placeholder="2027" min="2020" max="2040" />{errors.graduationYear && <span className="field-error">{errors.graduationYear.message}</span>}</label><label>Preferred programming language<select {...register("preferredLanguage")}><option>Java</option><option>Python</option><option>C++</option><option>JavaScript</option><option>C</option></select></label><label className="full-field">Placement target <span className="optional-label">Optional</span><input {...register("placementTarget")} placeholder="e.g. Software engineering internship" />{errors.placementTarget && <span className="field-error">{errors.placementTarget.message}</span>}</label></div><div className="settings-section-divider" /><div className="settings-section-head"><span className="settings-section-icon settings-goal-icon"><Target size={18} /></span><div><h3>Your daily study goal</h3><p>A gentle target is easier to keep than a perfect plan.</p></div></div><label className="goal-input">Daily study goal <div className="input-with-suffix"><input {...register("dailyStudyGoal")} type="number" min="10" max="600" step="5" /><span>minutes / day</span></div>{errors.dailyStudyGoal && <span className="field-error">{errors.dailyStudyGoal.message}</span>}</label><div className="goal-presets">{[30, 45, 60, 90].map((goal) => <button type="button" className={selectedGoal === goal ? "preset-active" : ""} key={goal} onClick={() => setValue("dailyStudyGoal", goal, { shouldDirty: true, shouldValidate: true })}>{goal} min</button>)}</div><div className="settings-form-footer"><span>Changes are saved to your PrepPath workspace.</span><button type="submit" className="button button-primary" disabled={!isDirty}>Save changes <Check size={15} /></button></div></form>
      <aside className="settings-side"><article className="panel preference-card"><div className="settings-section-head"><span className="settings-section-icon settings-theme-icon"><Sparkles size={18} /></span><div><h3>Appearance</h3><p>Choose a comfortable theme.</p></div></div><label className="toggle-row"><span><strong>Dark mode</strong><small>Reduce brightness across your workspace.</small></span><input type="checkbox" checked={darkMode} onChange={(event) => updateTheme(event.target.checked)} /><span className="toggle-ui" /></label></article><article className="privacy-card"><span><LockKeyhole size={17} /></span><div><strong>Your progress stays yours.</strong><p>Only you can see your private learning records. Public rankings and social features are not enabled in this MVP.</p></div></article><article className="profile-completion panel"><div className="profile-avatar-large">{(data.profile.name || "A").slice(0, 1).toUpperCase()}</div><span className="eyebrow">YOUR WORKSPACE</span><h3>{data.profile.name}</h3><p>{data.profile.college || "Add your college to complete your profile"}</p><div className="profile-stat"><span>Learning points</span><strong>{data.points}</strong></div><div className="profile-stat"><span>Topics completed</span><strong>{data.completedTopicIds.length}</strong></div></article></aside></div>
  </div>;
}
