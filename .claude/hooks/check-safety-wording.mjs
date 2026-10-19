#!/usr/bin/env node
// PreToolUse hook for Write and Edit.
// Checks text written to src/data/ (where all patient-facing wording lives).
// Blocks dose amounts and wording that tells the user what to do with a medicine.
// Exit 0 = allow. Exit 2 = block, and the message on stderr goes back to Claude.
//
// This gives fast feedback during Claude Code sessions only.
// The automated test planned in docs/design/risks.md (risk 1) is the real guarantee,
// because it also catches edits made by hand.

import path from "node:path";

let raw = "";
for await (const chunk of process.stdin) raw += chunk;

let input;
try {
  input = JSON.parse(raw);
} catch {
  process.exit(0); // Can't read the input: don't block.
}

const toolInput = input?.tool_input ?? {};
const filePath = toolInput.file_path ?? "";
const projectDir = process.env.CLAUDE_PROJECT_DIR || input.cwd || process.cwd();
const relative = path.relative(projectDir, path.resolve(projectDir, filePath)).split(path.sep).join("/");

// Only check the data folder.
if (!relative.startsWith("src/data/")) process.exit(0);

// Collect the new text: Write sends "content", Edit sends "new_string".
const texts = [];
if (typeof toolInput.content === "string") texts.push(toolInput.content);
if (typeof toolInput.new_string === "string") texts.push(toolInput.new_string);
if (Array.isArray(toolInput.edits)) {
  for (const edit of toolInput.edits) {
    if (typeof edit?.new_string === "string") texts.push(edit.new_string);
  }
}
const text = texts.join("\n");

// "do not", "don't" and "never" before a phrase make it a safety message, not advice.
const notNegated = "(?<!(?:not|n't|never)\\s)";

const banned = [
  {
    why: "a dose amount (a number with a unit)",
    pattern: /\b\d+(?:[.,]\d+)?\s*(?:mg|mcg|µg|micrograms?|milligrams?|mg\/kg|ml|units?|tablets?|pills?|capsules?)\b/gi,
  },
  {
    why: "a percentage of a dose",
    pattern: /\b\d+(?:[.,]\d+)?\s*%\s*(?:of\s+)?(?:the\s+|your\s+)?(?:\w+\s+)?dose\b/gi,
  },
  {
    why: "telling the user to change their dose",
    pattern: /\b(?:increase|decrease|reduce|lower|raise|adjust|double|halve|change|skip)\s+your\s+dose\b/gi,
  },
  {
    why: "telling the user what to take",
    pattern: /\byou\s+(?:should|must|need\s+to)\s+(?:take|stop|start|switch|avoid)\b/gi,
  },
  {
    why: "telling the user to switch medicines",
    pattern: new RegExp(`\\b${notNegated}switch\\s+to\\b`, "gi"),
  },
  {
    why: "telling the user to stop a medicine",
    pattern: new RegExp(`\\b${notNegated}stop\\s+taking\\b`, "gi"),
  },
];

const problems = [];
for (const { why, pattern } of banned) {
  for (const match of text.matchAll(pattern)) {
    problems.push(`- "${match[0]}": ${why}`);
  }
}

if (problems.length > 0) {
  console.error(
    `Blocked: ${relative} would contain treatment or dose advice.\n` +
      problems.join("\n") +
      "\nExplain what the result means and point to the doctor instead. " +
      "Never include dose amounts. See the hard rules in CLAUDE.md."
  );
  process.exit(2);
}

process.exit(0);
