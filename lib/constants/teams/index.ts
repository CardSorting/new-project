// Teams organized by sport
export * from './football';
export * from './basketball';
export * from './soccer';
export * from './baseball';
export * from './hockey';
export * from './other';

// Sport gear for individual sports
export * from '../gear';

// Re-export all teams for convenience
export { FOOTBALL_TEAMS } from './football';
export { BASKETBALL_TEAMS } from './basketball';
export { SOCCER_TEAMS } from './soccer';
export { BASEBALL_TEAMS } from './baseball';
export { HOCKEY_TEAMS } from './hockey';
export { OTHER_SPORT_TEAMS } from './other';

// Re-export all gear for convenience
export { 
  SUMMER_SPORT_GEAR,
  INDOOR_SPORT_GEAR,
  COMBAT_SPORT_GEAR, 
  WATER_SPORT_GEAR, 
  WINTER_SPORT_GEAR, 
  EXTREME_SPORT_GEAR, 
  ALL_SPORT_GEAR 
} from '../gear';

// Combined teams array
import { FOOTBALL_TEAMS } from './football';
import { BASKETBALL_TEAMS } from './basketball';
import { SOCCER_TEAMS } from './soccer';
import { BASEBALL_TEAMS } from './baseball';
import { HOCKEY_TEAMS } from './hockey';
import { OTHER_SPORT_TEAMS } from './other';
import { ALL_SPORT_GEAR } from '../gear';

export const ALL_TEAMS = [
  ...FOOTBALL_TEAMS,
  ...BASKETBALL_TEAMS,
  ...SOCCER_TEAMS,
  ...BASEBALL_TEAMS,
  ...HOCKEY_TEAMS,
  ...OTHER_SPORT_TEAMS,
];

// Helper function to get teams by sport
export const getTeamsBySport = (sport: string) => {
  switch (sport.toLowerCase()) {
    case 'football':
      return FOOTBALL_TEAMS;
    case 'basketball':
      return BASKETBALL_TEAMS;
    case 'soccer':
      return SOCCER_TEAMS;
    case 'baseball':
      return BASEBALL_TEAMS;
    case 'hockey':
      return HOCKEY_TEAMS;
    default:
      return OTHER_SPORT_TEAMS;
  }
};

// Helper function to get gear by sport
export const getGearBySport = (sport: string) => {
  return ALL_SPORT_GEAR.filter((gear: any) => 
    gear.sport.toLowerCase() === sport.toLowerCase()
  );
};

// Helper function to determine if sport uses teams or gear
export const getSportOptions = (sport: string) => {
  const teamSports = ['football', 'basketball', 'soccer', 'baseball', 'hockey', 'tennis', 'volleyball', 'cricket', 'rugby', 'lacrosse'];
  
  if (teamSports.includes(sport.toLowerCase())) {
    return {
      type: 'teams',
      options: getTeamsBySport(sport)
    };
  } else {
    return {
      type: 'gear',
      options: getGearBySport(sport)
    };
  }
};
