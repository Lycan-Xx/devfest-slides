import type { SlideDef } from "../deck/types";
import { FolderSlide, LastYearSlide, TitleSlide } from "./act1";
import { LoopSlide, NewCodeSlide, QuestionsSlide, ShiftSlide, WhoSlide } from "./act2";
import { GitVsGitHubSlide, NameSlide, OriginSlide } from "./act3";
import { VideoSlide } from "./act4";
import { Habit1Slide, Habit2Slide, Habit3Slide, Habit4Slide, Habit5Slide, HabitsOverviewSlide } from "./act5";
import { CloseSlide, DeckRepoSlide, ExpertSlide, LimitsSlide, TomorrowSlide } from "./act6to8";

// The full script lives in the "DevFest Yola 2026: Slides and Script" doc.
// Notes here are short cues for the presenter view (press P).
export const slides: SlideDef[] = [
  {
    id: "title", act: "1 · Hook", title: "Title", steps: 1, seconds: 20, render: TitleSlide,
    notes: ["Good morning, DevFest!", "In a festival full of AI talks, the most important tool for you might not be AI at all."],
  },
  {
    id: "last-year", act: "1 · Hook", title: "Last year", steps: 1, seconds: 40, render: LastYearSlide,
    notes: ["Some of you were here last year: photo app, live, Firebase, under 30 minutes.", "Building is easier than you think. I still believe that.", "This year: what happens AFTER you build."],
  },
  {
    id: "folder", act: "1 · Hook", title: "The folder", steps: 7, seconds: 45, render: FolderSlide,
    notes: ["Click through the 5 files.", "Raise your hand if your folder looks like this. Keep it up if you opened the wrong one.", "Last click: Now add AI. It fills ten times faster."],
  },
  {
    id: "who", act: "2 · The shift", title: "Who I am", steps: 1, seconds: 30, render: WhoSlide,
    notes: ["Sani. Self-taught, Chemistry at MAU, started fixing phones.", "LycanForge in Yola, CTO at Hacksat.", "AI every day. When it breaks, it's a real product."],
  },
  {
    id: "shift", act: "2 · The shift", title: "Cheap vs owning", steps: 2, seconds: 35, render: ShiftSlide,
    notes: ["Anyone can describe an app and watch AI build it. Writing code got cheap.", "CLICK: Owning code didn't.", "More code in an afternoon than you can understand in a week."],
  },
  {
    id: "loop", act: "2 · The shift", title: "Never finish", steps: 1, seconds: 35, render: LoopSlide,
    notes: ["You never finish a project.", "Ship, bug, feature, faster, new teammate.", "Software engineering was never only typing code."],
  },
  {
    id: "new-code", act: "2 · The shift", title: "Code nobody understands", steps: 2, seconds: 30, render: NewCodeSlide,
    notes: ["Code only you understand: bad.", "CLICK: Code nobody understands. Not even the person who shipped it.", "Until the day it breaks."],
  },
  {
    id: "questions", act: "2 · The shift", title: "Two questions", steps: 2, seconds: 25, render: QuestionsSlide,
    notes: ["Can you see exactly what changed? Can you undo it?", "If no: the AI is in control, not you.", "CLICK: Git is how you answer yes to both."],
  },
  {
    id: "origin", act: "3 · Git's story", title: "2005", steps: 3, seconds: 45, render: OriginSlide,
    notes: ["2005: Linus, thousands of devs, BitKeeper stopped being free.", "CLICK: He wrote his own. About ten days.", "CLICK: 7 April 2005, first commit, saved by Git itself.", "Many people, one project. Now some of them are AI."],
  },
  {
    id: "name", act: "3 · Git's story", title: "The name", steps: 6, seconds: 45, render: NameSlide,
    notes: ["Names projects after himself. British slang: stubborn, annoying.", "CLICK x4: README lines. Last one: can't say it at a university.", "CLICK: Git. Hard G. GitHub, not Jithub. Go correct your friends."],
  },
  {
    id: "git-vs-github", act: "3 · Git's story", title: "Git vs GitHub", steps: 2, seconds: 40, render: GitVsGitHubSlide,
    notes: ["Git: save points on your computer. Video game save before the hard level.", "CLICK: GitHub keeps a copy online. Laptop dies, project lives.", "Git is the save point. GitHub is where they live."],
  },
  {
    id: "video", act: "4 · Demo", title: "The video", steps: 1, seconds: 120, render: VideoSlide,
    notes: ["SPACE plays and pauses. Arrows still change slides.", "Before: last year's app, gallery works, ask AI to make it more modern.", "During: editing files... refresh... gallery is gone. git restore . ... back.", "After: that's the whole talk in thirty seconds."],
  },
  {
    id: "habits", act: "5 · Habits", title: "Five habits", steps: 1, seconds: 25, render: HabitsOverviewSlide,
    notes: ["Idea, command, what to tell your AI.", "AI can run Git for you. Know what to ask, and watch what it runs."],
  },
  {
    id: "habit-1", act: "5 · Habits", title: "Habit 1: save before you prompt", steps: 1, seconds: 70, render: Habit1Slide,
    notes: ["Phone repair: check screen, speaker, charging BEFORE opening.", "A commit is that job card. The message is a note to future you.", "No Git yet? git init, or tell your AI to set it up."],
  },
  {
    id: "habit-2", act: "5 · Habits", title: "Habit 2: read the diff", steps: 1, seconds: 70, render: Habit2Slide,
    notes: ["AI says 'a few small improvements'. The diff shows the truth.", "Red removed, green added. Count your change before you leave the shop.", "Touched login or payment code you didn't ask about? Stop and ask why."],
  },
  {
    id: "habit-3", act: "5 · Habits", title: "Habit 3: undo without fear", steps: 1, seconds: 70, render: Habit3Slide,
    notes: ["Not committed: git restore . takes you back.", "Committed: git revert makes a new commit that cancels it. History stays honest.", "'Tell me the command before you run it.' Some Git commands delete for good."],
  },
  {
    id: "habit-4", act: "5 · Habits", title: "Habit 4: branch for experiments", steps: 4, seconds: 75, render: Habit4Slide,
    notes: ["Tailor traces a copy of the pattern and cuts the copy.", "CLICK: branch = that copy. AI adds search there. Main doesn't change.", "CLICK: works? merge.", "CLICK: mess? delete. Nothing lost. Bold without dangerous."],
  },
  {
    id: "habit-5", act: "5 · Habits", title: "Habit 5: push it to GitHub", steps: 1, seconds: 60, render: Habit5Slide,
    notes: ["WhatsApp backup: phone in water, chats come back.", "Save points are only as safe as the place they live.", "On GitHub, teams, open source and your portfolio start."],
  },
  {
    id: "limits", act: "6 · Limits", title: "Git is not magic", steps: 6, seconds: 90, render: LimitsSlide,
    notes: ["CLICK per item.", "Uncommitted work. Database and uploads (last year's photos are in Firebase).", "Pushed secrets: still in history, bots scan. Rotate the key, .gitignore your .env.", "Wrong code: Git shows what, not whether it's right. That's your job.", "Never pushed: laptop dies, history dies."],
  },
  {
    id: "expert", act: "7 · Experts", title: "For experienced devs", steps: 1, seconds: 105, render: ExpertSlide,
    notes: ["CUT THIS FIRST if past 14:30.", "diff --stat before reading 40 files.", "bisect: mark good and bad, it halves each time.", "Protect main: PR + approval.", "Umar's agents talk: treat each agent like a new junior dev."],
  },
  {
    id: "deck-repo", act: "8 · Close", title: "This deck is a repo", steps: 1, seconds: 40, render: DeckRepoSlide,
    notes: ["This isn't PowerPoint. It's a website in a Git repo.", "Point at a commit where something broke and the one that fixed it.", "I practice what I preach. Mostly."],
  },
  {
    id: "tomorrow", act: "8 · Close", title: "Start tomorrow", steps: 1, seconds: 35, render: TomorrowSlide,
    notes: ["Commit before you prompt. Read the diff before you accept. Push before you sleep.", "GitHub is free. Git installs in five minutes. Start tonight."],
  },
  {
    id: "close", act: "8 · Close", title: "Last word", steps: 1, seconds: 45, render: CloseSlide,
    notes: ["Last year: building is easier than you think. This year, one thing more.", "No CS degree needed. Start, and know how to undo your mistakes.", "QR: everything is there. Stay for Lucky's open source talk.", "Thank you. Build with AI. Just don't lose control."],
  },
];
