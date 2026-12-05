import type { SlideDef } from "../deck/types";
import { FolderSlide, LastYearSlide, TitleSlide } from "./act1";
import { LoopSlide, NewCodeSlide, QuestionsSlide, ShiftSlide, WhoSlide } from "./act2";
import { GitVsGitHubSlide, GroupSlide, NameSlide, OriginSlide } from "./act3";
import { AiChangeSlide } from "./act4";
import { Habit1Slide, Habit2Slide, Habit3Slide, Habit4Slide, Habit5Slide, HabitsOverviewSlide } from "./act5";
import { CloseSlide, DeckRepoSlide, ExpertSlide, LimitsSlide, TomorrowSlide } from "./act6to8";

// Presenter notes (press P) are the up-to-date script cues after the rehearsal on 5 Dec.
// Planned total: about 19 minutes.
export const slides: SlideDef[] = [
  {
    id: "title", act: "1 · Hook", title: "Title", steps: 1, seconds: 20, render: TitleSlide,
    notes: ["Good morning, DevFest! My name is Sani.", "In a festival full of AI talks, the most important tool for you might not be AI at all. Let me show you why."],
  },
  {
    id: "last-year", act: "1 · Hook", title: "Last year: GDG Post", steps: 1, seconds: 40, render: LastYearSlide,
    notes: ["Last year I built GDG Post here: a mini social app where everyone at the event shares their photos. The photos are still there.", "Building software is easier than you think. I still believe that.", "This year: what happens AFTER you build."],
  },
  {
    id: "folder", act: "1 · Hook", title: "The folder", steps: 7, seconds: 45, render: FolderSlide,
    notes: ["Click through the 5 files.", "Raise your hand if your folder looks like this. You change, rename, change again, and you're scared to delete any of them.", "LAST CLICK: Now add AI. Same problem, just much faster."],
  },
  {
    id: "who", act: "2 · The shift", title: "Who I am", steps: 1, seconds: 30, render: WhoSlide,
    notes: ["Sani. Self-taught full-stack developer, Chemistry at MAU.", "Started in IT as an apprentice in FCE Yola's maintenance department.", "Names and roles only: the cards say what each company does. Don't explain them.", "I build with AI every day, and most of today comes from things I broke."],
  },
  {
    id: "shift", act: "2 · The shift", title: "Cheap vs owning", steps: 2, seconds: 35, render: ShiftSlide,
    notes: ["Anyone in this room can describe an app and watch AI build it in minutes. Writing code got cheap.", "CLICK: Owning it didn't. Fixing it, updating it, keeping it alive.", "You can produce more code in one afternoon than you can understand in a week."],
  },
  {
    id: "loop", act: "2 · The shift", title: "Never finish", steps: 1, seconds: 35, render: LoopSlide,
    notes: ["You never actually finish a product. (Don't call it 'agile'.)", "Ship it, users find a bug, new feature, make it faster, a teammate joins. The cycle never stops.", "Typing code was always the small part."],
  },
  {
    id: "new-code", act: "2 · The shift", title: "Code nobody understands", steps: 2, seconds: 30, render: NewCodeSlide,
    notes: ["We used to say code only you understand is bad code.", "CLICK: Now there's code nobody understands. Not even you. AI wrote it, it worked, you moved on.", "Until the day it breaks."],
  },
  {
    id: "questions", act: "2 · The shift", title: "Two questions", steps: 2, seconds: 25, render: QuestionsSlide,
    notes: ["Can you see exactly what changed? Can you undo it?", "If no: you're not in control. The AI is.", "CLICK: Git is how you answer yes to both."],
  },
  {
    id: "origin", act: "3 · Git's story", title: "2005 · Linus", steps: 3, seconds: 45, render: OriginSlide,
    notes: ["Linus Torvalds, the CREATOR of Linux (not 'infamous').", "The Linux kernel, inside every Android phone, is changed by thousands of people at once. They used BitKeeper, and it stopped being free.", "CLICK: He wrote his own in about ten days.", "CLICK: 7 April 2005, Git's first commit. These are his exact words."],
  },
  {
    id: "group", act: "3 · Git's story", title: "Group assignment", steps: 3, seconds: 40, render: GroupSlide,
    notes: ["Five students, one group assignment. Everyone edits their own copy on their own laptop.", "CLICK: Submission day. Who combines them? Chidi and Dauda both rewrote the Results. Whose wins?", "CLICK: Git merges everything line by line, and only stops to ask when two people changed the same line. That's what it does for code."],
  },
  {
    id: "name", act: "3 · Git's story", title: "The name", steps: 6, seconds: 40, render: NameSlide,
    notes: ["Names projects after himself: Linux, then Git. British slang: a stubborn, annoying person.", "CLICK x4: README lines. When it breaks: I'll leave that to your imagination.", "CLICK: Whatever you call it, Git is the full history of your project."],
  },
  {
    id: "git-vs-github", act: "3 · Git's story", title: "Git vs GitHub", steps: 3, seconds: 60, render: GitVsGitHubSlide,
    notes: ["Git and GitHub are two different things.", "Git takes snapshots. A Word doc with 10 pages on Monday: snapshot. 11 on Tuesday: snapshot. 12 on Wednesday. You can trace every version.", "CLICK: It's like Ctrl+S, except Word asks: what did you change? That note is a commit.", "CLICK: GitHub is like Google Drive for your snapshots. Open them from any computer, work with other people. (Don't say 'till the end of time'.)"],
  },
  {
    id: "ai-change", act: "4 · The danger", title: "AI changes more than you asked", steps: 4, seconds: 90, render: AiChangeSlide,
    notes: ["Honestly, today's AI rarely writes code that crashes. The real danger is quieter.", "CLICK: I ask for one thing: make the upload button green. AI: Done! And I tidied up a few things. 14 files.", "CLICK: Before and after. Button is green. Captions gone. Delete button gone. It still runs. It just isn't my app anymore.", "CLICK: git diff --stat shows all 14 files. git restore . and I'm back. Then I ask again, for just the button."],
  },
  {
    id: "habits", act: "5 · Habits", title: "Five habits", steps: 1, seconds: 10, render: HabitsOverviewSlide,
    notes: ["ONE SENTENCE ONLY: Five habits. Let's take them one by one.", "Don't explain them here. Each gets its own slide next."],
  },
  {
    id: "habit-1", act: "5 · Habits", title: "Habit 1: save before you prompt", steps: 1, seconds: 60, render: Habit1Slide,
    notes: ["Commit = a save point with a note.", "Before you give AI any task, commit. If it goes wrong, you can always get back here.", "Repair job card: write down what works before you open the phone."],
  },
  {
    id: "habit-2", act: "5 · Habits", title: "Habit 2: read the diff", steps: 1, seconds: 65, render: Habit2Slide,
    notes: ["Diff = the before-and-after of every line that changed. Red removed, green added.", "AI says 'a few small improvements'. The diff shows the truth.", "Look at the yellow line: it touched login code you never asked about. Stop and ask why."],
  },
  {
    id: "habit-3", act: "5 · Habits", title: "Habit 3: undo without fear", steps: 1, seconds: 55, render: Habit3Slide,
    notes: ["Don't trust what the AI did anymore? Go back.", "Not committed: git restore . Already committed: git revert. History stays honest.", "'Tell me the command before you run it.' Some Git commands delete work for good."],
  },
  {
    id: "habit-4", act: "5 · Habits", title: "Habit 4: branch for experiments", steps: 4, seconds: 70, render: Habit4Slide,
    notes: ["Branch = a parallel copy of your project. A tailor cuts a copy of the pattern, never the original.", "CLICK: AI builds search on its own branch. Main doesn't change.", "CLICK: Works? Merge it into main.", "CLICK: A mess? Delete the branch. Nothing lost."],
  },
  {
    id: "habit-5", act: "5 · Habits", title: "Habit 5: push it to GitHub", steps: 1, seconds: 55, render: Habit5Slide,
    notes: ["A commit only saves on your laptop. Push = upload to GitHub. Pull = download on another computer.", "WhatsApp backup: phone falls in water, chats come back.", "GitHub is free for most of what you'll do."],
  },
  {
    id: "limits", act: "6 · Limits", title: "Git does one job", steps: 6, seconds: 90, render: LimitsSlide,
    notes: ["Git does one job, and does it very well: the history of your code. Here's what it won't do. CLICK per item.", "Uncommitted work: Ctrl+S isn't a commit.", "Database and uploads: Git keeps code, not data.", "SECRETS: committing your .env is like posting your Google email and password on Facebook. .gitignore = the list of files Git must never save. Pushed one? It's compromised, even in a private repo. Make a new key.", "Wrong code: Git doesn't check correctness.", "Never pushed: commits stay on that laptop. Push, then pull on the other computer.", "SKIP the commit-size tangent."],
  },
  {
    id: "expert", act: "7 · Going further", title: "If you use Git daily", steps: 1, seconds: 75, render: ExpertSlide,
    notes: ["CUT THIS FIRST if you're past 15:00.", "diff --stat: AI hands you 40 files for a button colour. Read the file list first. ('stat', not 'start'.)", "bisect: finds the exact commit that broke things.", "Protect main: nothing merges without a pull request and a human approval."],
  },
  {
    id: "deck-repo", act: "8 · Close", title: "This deck is a repo", steps: 1, seconds: 40, render: DeckRepoSlide,
    notes: ["These slides are a website, and it's open source.", "The code on the left of each line is the commit hash, a unique ID. The text is the commit message: what I changed.", "Like checkpoints in a video game: reach one, save, keep going."],
  },
  {
    id: "tomorrow", act: "8 · Close", title: "Start tomorrow", steps: 1, seconds: 35, render: TomorrowSlide,
    notes: ["Commit before you prompt. Read the diff before you accept. Push before you sleep: you never know what happens before morning.", "Install Git from git-scm.com AND create a GitHub account. Two separate things."],
  },
  {
    id: "close", act: "8 · Close", title: "Last word", steps: 1, seconds: 40, render: CloseSlide,
    notes: ["Last year I said building software is easier than you think. It's even more true this year.", "If you have a laptop and an internet connection, you have everything you need. Don't wait for tomorrow. Start today, and learn how to undo your mistakes.", "QR code opens these slides. Thank you!"],
  },
];
