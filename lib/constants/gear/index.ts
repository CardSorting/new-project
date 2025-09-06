// Gear organized by sport category
export * from './summer';
export * from './indoor';
export * from './combat';
export * from './water';
export * from './winter';
export * from './extreme';

// Re-export all gear for convenience
export { SUMMER_SPORT_GEAR } from './summer';
export { INDOOR_SPORT_GEAR } from './indoor';
export { COMBAT_SPORT_GEAR } from './combat';
export { WATER_SPORT_GEAR } from './water';
export { WINTER_SPORT_GEAR } from './winter';
export { EXTREME_SPORT_GEAR } from './extreme';

// Combined gear array
import { SUMMER_SPORT_GEAR } from './summer';
import { INDOOR_SPORT_GEAR } from './indoor';
import { COMBAT_SPORT_GEAR } from './combat';
import { WATER_SPORT_GEAR } from './water';
import { WINTER_SPORT_GEAR } from './winter';
import { EXTREME_SPORT_GEAR } from './extreme';

export const ALL_SPORT_GEAR = [
  ...SUMMER_SPORT_GEAR,
  ...INDOOR_SPORT_GEAR,
  ...COMBAT_SPORT_GEAR,
  ...WATER_SPORT_GEAR,
  ...WINTER_SPORT_GEAR,
  ...EXTREME_SPORT_GEAR,
];

// Helper function to get gear by sport
export const getGearBySport = (sport: string) => {
  return ALL_SPORT_GEAR.filter((gear) => 
    gear.sport.toLowerCase() === sport.toLowerCase()
  );
};

// Helper function to get gear by category
export const getGearByCategory = (category: string) => {
  return ALL_SPORT_GEAR.filter((gear) => 
    gear.category.toLowerCase() === category.toLowerCase()
  );
};

// Helper function to get gear by sport category
export const getGearBySportCategory = (sportCategory: string) => {
  switch (sportCategory.toLowerCase()) {
    case 'summer sports':
      return SUMMER_SPORT_GEAR;
    case 'indoor sports':
      return INDOOR_SPORT_GEAR;
    case 'combat sports':
      return COMBAT_SPORT_GEAR;
    case 'water sports':
      return WATER_SPORT_GEAR;
    case 'winter sports':
      return WINTER_SPORT_GEAR;
    case 'extreme sports':
      return EXTREME_SPORT_GEAR;
    default:
      return ALL_SPORT_GEAR;
  }
};
