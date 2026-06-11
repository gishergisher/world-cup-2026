export type MatchStatus = "scheduled" | "live" | "finished" | "postponed" | "cancelled";

export type Team = {
  id: number;
  name: string;
  code?: string;
  country?: string;
  logo?: string;
  founded?: number;
  venue?: string;
};

export type Match = {
  id: number;
  utcDate: string;
  timestamp: number;
  round: string;
  group?: string;
  status: MatchStatus;
  elapsed?: number | null;
  venue?: string;
  city?: string;
  referee?: string;
  homeTeam: Team;
  awayTeam: Team;
  homeGoals?: number | null;
  awayGoals?: number | null;
};

export type StandingRow = {
  rank: number;
  team: Team;
  played: number;
  won: number;
  draw: number;
  lost: number;
  goalsFor: number;
  goalsAgainst: number;
  goalDifference: number;
  points: number;
  form?: string;
  group: string;
};

export type KnockoutRound = {
  name: string;
  matches: Match[];
};

export type MatchDetail = Match & {
  events: MatchEvent[];
  lineups: Lineup[];
  statistics: TeamStatistic[];
};

export type MatchEvent = {
  minute: number;
  team: Team;
  player?: string;
  assist?: string;
  type: string;
  detail: string;
};

export type Lineup = {
  team: Team;
  formation?: string;
  coach?: string;
  starters: Player[];
  substitutes: Player[];
};

export type Player = {
  id?: number;
  name: string;
  number?: number;
  position?: string;
  photo?: string;
};

export type TeamStatistic = {
  team: Team;
  stats: Array<{ label: string; value: string | number | null }>;
};

export type WorldCupData = {
  matches: Match[];
  standings: Record<string, StandingRow[]>;
  teams: Team[];
};
