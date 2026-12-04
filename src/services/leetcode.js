// LeetCode Stats Service
// Uses CORS-friendly public LeetCode proxy endpoints configured in src/data/portfolio.js

import { leetcode } from "../data/portfolio.js";

const { username, apiEndpoint, fallbackEndpoint } = leetcode;

function normalise(raw) {
  if (!raw || raw.errors || raw.status === "error") {
    throw new Error(raw?.message || "Invalid LeetCode API response");
  }

  const totalSolved =
    raw.totalSolved ??
    raw.solvedProblem ??
    raw.acSubmissionNum?.find((x) => x.difficulty === "All")?.count ??
    null;

  if (typeof totalSolved !== "number") {
    throw new Error("Stats payload missing solved count");
  }

  return {
    totalSolved,
    totalQuestions:
      raw.totalQuestions ??
      raw.totalSubmissionNum?.find((x) => x.difficulty === "All")?.count ??
      null,
    easySolved:
      raw.easySolved ??
      raw.acSubmissionNum?.find((x) => x.difficulty === "Easy")?.count ??
      null,
    totalEasy:
      raw.totalEasy ??
      raw.totalSubmissionNum?.find((x) => x.difficulty === "Easy")?.count ??
      null,
    mediumSolved:
      raw.mediumSolved ??
      raw.acSubmissionNum?.find((x) => x.difficulty === "Medium")?.count ??
      null,
    totalMedium:
      raw.totalMedium ??
      raw.totalSubmissionNum?.find((x) => x.difficulty === "Medium")?.count ??
      null,
    hardSolved:
      raw.hardSolved ??
      raw.acSubmissionNum?.find((x) => x.difficulty === "Hard")?.count ??
      null,
    totalHard:
      raw.totalHard ??
      raw.totalSubmissionNum?.find((x) => x.difficulty === "Hard")?.count ??
      null,
  };
}

async function fetchJson(url) {
  const res = await fetch(url, { signal: AbortSignal.timeout(9000) });
  if (!res.ok) throw new Error(`Endpoint returned ${res.status}`);
  const data = await res.json();
  return normalise(data);
}

export async function fetchLeetCodeStats() {
  const endpoints = [
    `${apiEndpoint}${username}`,
    `${fallbackEndpoint}${username}/solved`,
  ];

  let lastError;
  for (const url of endpoints) {
    try {
      return await fetchJson(url);
    } catch (err) {
      lastError = err;
    }
  }

  throw new Error(lastError?.message || "All LeetCode endpoints unavailable");
}
