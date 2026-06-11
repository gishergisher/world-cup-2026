import { hasApiCredentials } from "@/lib/config";
import { getFixtures, getLiveFixtures, getMatchDetail, getStandings, getTeams } from "@/lib/api/api-football";
import type { Match, MatchDetail, Team, WorldCupData } from "@/lib/types";

function mergeLiveMatches(matches: Match[], liveMatches: Match[]) {
  if (liveMatches.length === 0) return matches;
  const liveById = new Map(liveMatches.map((match) => [match.id, match]));
  const merged = matches.map((match) => liveById.get(match.id) ?? match);
  const known = new Set(merged.map((match) => match.id));
  for (const match of liveMatches) {
    if (!known.has(match.id)) merged.push(match);
  }
  return merged.sort((a, b) => a.timestamp - b.timestamp);
}

export async function getWorldCupData(): Promise<WorldCupData> {
  if (!hasApiCredentials()) {
    return { matches: [], standings: {}, teams: [] };
  }

  const [matches, liveMatches, standings, teams] = await Promise.all([
    getFixtures(),
    getLiveFixtures().catch(() => []),
    getStandings(),
    getTeams()
  ]);
  return { matches: mergeLiveMatches(matches, liveMatches), standings, teams };
}

export async function getWorldCupMatches(): Promise<Match[]> {
  if (!hasApiCredentials()) return [];
  const [matches, liveMatches] = await Promise.all([getFixtures(), getLiveFixtures().catch(() => [])]);
  return mergeLiveMatches(matches, liveMatches);
}

export async function getWorldCupLiveMatches(): Promise<Match[]> {
  return hasApiCredentials() ? getLiveFixtures() : [];
}

export async function getWorldCupTeams(): Promise<Team[]> {
  return hasApiCredentials() ? getTeams() : [];
}

export async function getWorldCupMatchDetail(id: string): Promise<MatchDetail | null> {
  return hasApiCredentials() ? getMatchDetail(id) : null;
}
