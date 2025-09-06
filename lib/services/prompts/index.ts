import type { Sport } from '../../types';
import { getTeamSportPrompt } from './teamSports';
import { getSummerSportPrompt } from './summerSports';
import { getIndoorSportPrompt } from './indoorSports';
import { getCombatSportPrompt } from './combatSports';
import { getWaterSportPrompt } from './waterSports';
import { getWinterSportPrompt } from './winterSports';
import { getExtremeSportPrompt } from './extremeSports';

/**
 * Get sport-specific prompt based on sport category
 */
export const getSportPrompt = (sport: Sport): string => {
  // Try each category's prompt function
  const promptFunctions = [
    getTeamSportPrompt,
    getSummerSportPrompt,
    getIndoorSportPrompt,
    getCombatSportPrompt,
    getWaterSportPrompt,
    getWinterSportPrompt,
    getExtremeSportPrompt
  ];

  for (const getPrompt of promptFunctions) {
    const prompt = getPrompt(sport);
    if (prompt) {
      return prompt;
    }
  }

  // Fallback for unknown sports
  return `Transform this person into an athlete playing ${sport.name}. 
          Keep their face and personality exactly the same, but naturally adjust their pose to accommodate the sport.
          They should look comfortable and authentic while playing.
          Add appropriate ${sport.name} equipment in a natural position.
          Keep the original photo's mood and lighting - just make it feel like they've always been an athlete.`;
};

// Re-export all individual prompt functions for direct use if needed
export {
  getTeamSportPrompt,
  getSummerSportPrompt,
  getIndoorSportPrompt,
  getCombatSportPrompt,
  getWaterSportPrompt,
  getWinterSportPrompt,
  getExtremeSportPrompt
};
