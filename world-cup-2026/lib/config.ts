export const appConfig = {
  leagueId: process.env.WORLD_CUP_LEAGUE_ID ?? "1",
  season: Number(process.env.WORLD_CUP_SEASON ?? "2026"),
  apiFootballHost: process.env.API_FOOTBALL_HOST ?? "v3.football.api-sports.io",
  apiFootballKey: process.env.API_FOOTBALL_KEY,
  liveRefreshMs: Number(process.env.LIVE_REFRESH_MS ?? "30000")
};

export function hasApiCredentials() {
  return Boolean(appConfig.apiFootballKey);
}
