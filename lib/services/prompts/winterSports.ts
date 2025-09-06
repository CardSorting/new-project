import type { Sport } from '../../types';

export const WINTER_SPORTS_PROMPTS = {
  'skiing': {
    posture: 'standing on skis',
    position: 'hands gripping ski poles',
    atmosphere: 'mountain ski slope setting'
  },
  'snowboarding': {
    posture: 'standing on snowboard',
    position: 'arms positioned for balance',
    atmosphere: 'mountain snowboard slope setting'
  },
  'ice skating': {
    posture: 'standing on ice skates',
    position: 'arms positioned for balance',
    atmosphere: 'ice rink setting'
  },
  'curling': {
    posture: 'standing with curling stone',
    position: 'hands positioned to release stone',
    atmosphere: 'curling rink setting'
  },
  'bobsledding': {
    posture: 'sitting in bobsled',
    position: 'hands gripping bobsled handles',
    atmosphere: 'bobsled track setting'
  },
  'luge': {
    posture: 'lying on luge sled',
    position: 'hands gripping luge handles',
    atmosphere: 'luge track setting'
  },
  'ice hockey': {
    posture: 'standing on ice with hockey stick',
    position: 'hands gripping hockey stick',
    atmosphere: 'ice hockey rink setting'
  },
  'figure skating': {
    posture: 'standing on ice skates',
    position: 'arms positioned for figure skating',
    atmosphere: 'figure skating rink setting'
  },
  'speed skating': {
    posture: 'standing on speed skates',
    position: 'arms positioned for speed skating',
    atmosphere: 'speed skating oval setting'
  },
  'cross-country skiing': {
    posture: 'standing on cross-country skis',
    position: 'hands gripping ski poles',
    atmosphere: 'cross-country ski trail setting'
  }
};

export const getWinterSportPrompt = (sport: Sport) => {
  const config = WINTER_SPORTS_PROMPTS[sport.name.toLowerCase() as keyof typeof WINTER_SPORTS_PROMPTS];
  
  if (config) {
    return `Transform this person into an athlete playing ${sport.name}. 
            Keep their face and personality exactly the same, but naturally adjust their pose to ${config.posture}.
            Position their ${config.position}.
            Set the scene in a ${config.atmosphere}.
            They should look comfortable and authentic while playing.
            Add appropriate ${sport.name} equipment in a natural position.
            Keep the original photo's mood and lighting - just make it feel like they've always been an athlete.`;
  }
  
  return null;
};
