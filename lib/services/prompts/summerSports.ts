import type { Sport } from '../../types';

export const SUMMER_SPORTS_PROMPTS = {
  'golf': {
    posture: 'standing in golf swing position',
    position: 'hands gripping golf club',
    atmosphere: 'golf course setting'
  },
  'running': {
    posture: 'standing in running ready position',
    position: 'arms positioned for running',
    atmosphere: 'track or outdoor running setting'
  },
  'cycling': {
    posture: 'sitting on bicycle',
    position: 'hands gripping handlebars',
    atmosphere: 'road or cycling track setting'
  },
  'track & field': {
    posture: 'standing in athletic ready position',
    position: 'arms positioned for sprinting',
    atmosphere: 'track and field stadium setting'
  },
  'archery': {
    posture: 'standing with bow drawn',
    position: 'hands gripping bow and arrow',
    atmosphere: 'archery range setting'
  },
  'triathlon': {
    posture: 'standing in triathlon ready position',
    position: 'arms positioned for swimming',
    atmosphere: 'triathlon course setting'
  },
  'marathon': {
    posture: 'standing in marathon ready position',
    position: 'arms positioned for long-distance running',
    atmosphere: 'marathon course setting'
  },
  'long jump': {
    posture: 'standing in long jump ready position',
    position: 'arms positioned for takeoff',
    atmosphere: 'track and field stadium setting'
  },
  'high jump': {
    posture: 'standing in high jump ready position',
    position: 'arms positioned for approach',
    atmosphere: 'track and field stadium setting'
  },
  'pole vault': {
    posture: 'standing with pole vault pole',
    position: 'hands gripping pole vault pole',
    atmosphere: 'track and field stadium setting'
  }
};

export const getSummerSportPrompt = (sport: Sport) => {
  const config = SUMMER_SPORTS_PROMPTS[sport.name.toLowerCase() as keyof typeof SUMMER_SPORTS_PROMPTS];
  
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
