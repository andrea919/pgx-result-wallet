#!/usr/bin/env node
// PreToolUse hook for Bash.
// Blocks "git commit" and "git push" while the current branch is main.
// Exit 0 = allow. Exit 2 = block, and the message on stderr goes back to Claude.

import { execSync } from "node:child_process";

let raw = "";
for await (const chunk of process.stdin) raw += chunk;

let input;
try {
  input = JSON.parse(raw);
} catch {
  process.exit(0); // Can't read the input: don't block.
}

const command = input?.tool_input?.command ?? "";
if (!/\bgit\s+(commit|push)\b/.test(command)) process.exit(0);

let branch = "";
try {
  branch = execSync("git rev-parse --abbrev-ref HEAD", {
    cwd: input.cwd || process.env.CLAUDE_PROJECT_DIR || process.cwd(),
    encoding: "utf8",
    stdio: ["ignore", "pipe", "ignore"],
  }).trim();
} catch {
  process.exit(0); // Not a git repo, or git missing: don't block.
}

if (branch === "main") {
  console.error(
    "Blocked: you are on main. Nobody commits or pushes to main directly.\n" +
      "Create a branch first, in a separate command: git switch -c type/short-description\n" +
      "Types: docs/, feat/, fix/, data/, test/, chore/. See .github/CONTRIBUTING.md."
  );
  process.exit(2);
}

process.exit(0);
