import type { Sport } from '../../types';

export const INDOOR_SPORTS_PROMPTS = {
  'gymnastics': {
    posture: 'standing in gymnastics ready position',
    position: 'arms positioned for routine',
    atmosphere: 'gymnastics gym setting'
  },
  'weightlifting': {
    posture: 'standing with weights',
    position: 'hands gripping barbell or dumbbells',
    atmosphere: 'weightlifting gym setting'
  },
  'bowling': {
    posture: 'standing with bowling ball',
    position: 'hands gripping bowling ball',
    atmosphere: 'bowling alley setting'
  },
  'darts': {
    posture: 'standing with dart',
    position: 'hand positioned to throw dart',
    atmosphere: 'darts bar or pub setting'
  },
  'table tennis': {
    posture: 'standing with ping pong paddle',
    position: 'hands gripping ping pong paddle',
    atmosphere: 'table tennis court setting'
  },
  'badminton': {
    posture: 'standing with badminton racket',
    position: 'hands gripping badminton racket',
    atmosphere: 'badminton court setting'
  },
  'squash': {
    posture: 'standing with squash racket',
    position: 'hands gripping squash racket',
    atmosphere: 'squash court setting'
  },
  'racquetball': {
    posture: 'standing with racquetball racket',
    position: 'hands gripping racquetball racket',
    atmosphere: 'racquetball court setting'
  },
  'billiards': {
    posture: 'standing with pool cue',
    position: 'hands gripping pool cue',
    atmosphere: 'billiards hall setting'
  },
  'chess': {
    posture: 'sitting at chess board',
    position: 'hands positioned to move pieces',
    atmosphere: 'chess club or tournament setting'
  }
};

export const getIndoorSportPrompt = (sport: Sport) => {
  const config = INDOOR_SPORTS_PROMPTS[sport.name.toLowerCase() as keyof typeof INDOOR_SPORTS_PROMPTS];
  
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
