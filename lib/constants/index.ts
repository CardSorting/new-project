// Main constants export file
export * from './sports';
export * from './teams';
export * from './positions';

// Re-export commonly used constants for convenience
export { SPORTS, SPORT_CATEGORIES } from './sports';
export { ALL_TEAMS as TEAMS, getTeamsBySport, getGearBySport, getSportOptions } from './teams';
export { SPORT_POSITIONS } from './positions';

// Re-export individual sport teams for convenience
export { FOOTBALL_TEAMS } from './teams/football';
export { BASKETBALL_TEAMS } from './teams/basketball';
export { SOCCER_TEAMS } from './teams/soccer';
export { BASEBALL_TEAMS } from './teams/baseball';
export { HOCKEY_TEAMS } from './teams/hockey';
export { OTHER_SPORT_TEAMS } from './teams/other';

// Re-export sport gear for individual sports
export { 
  SUMMER_SPORT_GEAR,
  INDOOR_SPORT_GEAR,
  COMBAT_SPORT_GEAR, 
  WATER_SPORT_GEAR, 
  WINTER_SPORT_GEAR, 
  EXTREME_SPORT_GEAR, 
  ALL_SPORT_GEAR 
} from './gear';
