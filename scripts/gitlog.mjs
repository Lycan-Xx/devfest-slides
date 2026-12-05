// Reads this repo's own Git history and writes it to src/generated/gitlog.json,
// so slide 21 always shows the real commit count and the latest commits.
import { execSync } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";

let data = { count: 0, commits: [], generatedAt: new Date().toISOString() };
try {
  const count = Number(execSync("git rev-list --count HEAD", { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim());
  const raw = execSync('git log -n 14 --pretty=format:"%h%x09%ad%x09%s" --date=format:"%d %b %H:%M"', {
    encoding: "utf8",
    stdio: ["ignore", "pipe", "ignore"],
  });
  const commits = raw
    .split("\n")
    .filter(Boolean)
    .map((line) => {
      const [hash, date, ...rest] = line.split("\t");
      return { hash, date, message: rest.join("\t") };
    });
  data = { count, commits, generatedAt: data.generatedAt };
} catch {
  console.warn("[gitlog] No Git history found. Slide 21 will show a placeholder.");
}
mkdirSync("src/generated", { recursive: true });
writeFileSync("src/generated/gitlog.json", JSON.stringify(data, null, 2));
console.log(`[gitlog] ${data.count} commits`);
