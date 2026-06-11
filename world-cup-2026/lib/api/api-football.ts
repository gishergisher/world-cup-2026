import { appConfig } from "@/lib/config";
import { DataProviderError } from "@/lib/api/errors";
import type { Lineup, Match, MatchDetail, MatchEvent, MatchStatus, StandingRow, Team, TeamStatistic } from "@/lib/types";

type ApiEnvelope<T> = {
  errors: unknown[];
  response: T;
};

async function request<T>(path: string, params: Record<string, string | number | undefined>, revalidate = 60): Promise<T> {
  const apiKey = appConfig.apiFootballKey;
  if (!apiKey) {
    throw new DataProviderError("Missing API_FOOTBALL_KEY");
  }

  const url = new URL(`https://${appConfig.apiFootballHost}/${path}`);
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined) url.searchParams.set(key, String(value));
  }

  const response = await fetch(url, {
    headers: {
      "x-apisports-key": apiKey,
      "x-rapidapi-host": appConfig.apiFootballHost,
      "x-rapidapi-key": apiKey
    },
    next: { revalidate }
  });

  if (!response.ok) {
    throw new DataProviderError(`Football API returned ${response.status}`, response.status);
  }

  const payload = (await response.json()) as ApiEnvelope<T>;
  if (Array.isArray(payload.errors) && payload.errors.length > 0) {
    throw new DataProviderError("Football API returned errors");
  }

  return payload.response;
}

function normalizeStatus(short?: string): MatchStatus {
  if (["1H", "HT", "2H", "ET", "BT", "P", "SUSP", "INT"].includes(short ?? "")) return "live";
  if (["FT", "AET", "PEN"].includes(short ?? "")) return "finished";
  if (["PST"].includes(short ?? "")) return "postponed";
  if (["CANC", "ABD", "AWD", "WO"].includes(short ?? "")) return "cancelled";
  return "scheduled";
}

function normalizeTeam(team: { id: number; name: string; code?: string; country?: string; logo?: string }): Team {
  return {
    id: team.id,
    name: team.name,
    code: team.code,
    country: team.country,
    logo: team.logo
  };
}

function normalizeFixture(item: any): Match {
  return {
    id: item.fixture.id,
    utcDate: item.fixture.date,
    timestamp: item.fixture.timestamp,
    round: item.league.round,
    group: item.league.round?.startsWith("Group") ? item.league.round : undefined,
    status: normalizeStatus(item.fixture.status?.short),
    elapsed: item.fixture.status?.elapsed ?? null,
    venue: item.fixture.venue?.name,
    city: item.fixture.venue?.city,
    referee: item.fixture.referee,
    homeTeam: normalizeTeam(item.teams.home),
    awayTeam: normalizeTeam(item.teams.away),
    homeGoals: item.goals.home,
    awayGoals: item.goals.away
  };
}

export async function getFixtures(): Promise<Match[]> {
  const fixtures = await request<any[]>(
    "fixtures",
    { league: appConfig.leagueId, season: appConfig.season },
    60
  );

  return fixtures.map(normalizeFixture).sort((a, b) => a.timestamp - b.timestamp);
}

export async function getLiveFixtures(): Promise<Match[]> {
  const fixtures = await request<any[]>("fixtures", { live: "all" }, 15);
  return fixtures
    .filter((item) => String(item.league?.id) === String(appConfig.leagueId))
    .map(normalizeFixture)
    .sort((a, b) => a.timestamp - b.timestamp);
}

export async function getStandings(): Promise<Record<string, StandingRow[]>> {
  const response = await request<any[]>(
    "standings",
    { league: appConfig.leagueId, season: appConfig.season },
    120
  );

  const league = response[0]?.league;
  const groups = league?.standings ?? [];

  return Object.fromEntries(
    groups.map((rows: any[]) => [
      rows[0]?.group ?? "Group",
      rows.map((row) => ({
        rank: row.rank,
        team: normalizeTeam(row.team),
        played: row.all.played,
        won: row.all.win,
        draw: row.all.draw,
        lost: row.all.lose,
        goalsFor: row.all.goals.for,
        goalsAgainst: row.all.goals.against,
        goalDifference: row.goalsDiff,
        points: row.points,
        form: row.form,
        group: row.group
      }))
    ])
  );
}

export async function getTeams(): Promise<Team[]> {
  const response = await request<any[]>(
    "teams",
    { league: appConfig.leagueId, season: appConfig.season },
    3600
  );

  return response
    .map((item) => ({
      ...normalizeTeam(item.team),
      founded: item.team.founded,
      venue: item.venue?.name
    }))
    .sort((a, b) => a.name.localeCompare(b.name));
}

function normalizeEvents(events: any[]): MatchEvent[] {
  return events.map((event) => ({
    minute: event.time.elapsed,
    team: normalizeTeam(event.team),
    player: event.player?.name,
    assist: event.assist?.name,
    type: event.type,
    detail: event.detail
  }));
}

function normalizeLineups(lineups: any[]): Lineup[] {
  return lineups.map((lineup) => ({
    team: normalizeTeam(lineup.team),
    formation: lineup.formation,
    coach: lineup.coach?.name,
    starters: lineup.startXI?.map((item: any) => item.player) ?? [],
    substitutes: lineup.substitutes?.map((item: any) => item.player) ?? []
  }));
}

function normalizeStatistics(statistics: any[]): TeamStatistic[] {
  return statistics.map((item) => ({
    team: normalizeTeam(item.team),
    stats: item.statistics.map((stat: any) => ({
      label: stat.type,
      value: stat.value
    }))
  }));
}

export async function getMatchDetail(id: string): Promise<MatchDetail> {
  const [fixtures, events, lineups, statistics] = await Promise.all([
    request<any[]>("fixtures", { id }, 30),
    request<any[]>("fixtures/events", { fixture: id }, 30),
    request<any[]>("fixtures/lineups", { fixture: id }, 30),
    request<any[]>("fixtures/statistics", { fixture: id }, 30)
  ]);

  return {
    ...normalizeFixture(fixtures[0]),
    events: normalizeEvents(events),
    lineups: normalizeLineups(lineups),
    statistics: normalizeStatistics(statistics)
  };
}
