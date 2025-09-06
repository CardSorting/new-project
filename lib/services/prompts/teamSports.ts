import type { Sport } from '../../types';

export const TEAM_SPORTS_PROMPTS = {
  'football': {
    posture: 'standing in football stance',
    position: 'hands positioned to catch or throw',
    atmosphere: 'football field or stadium setting'
  },
  'basketball': {
    posture: 'standing in basketball ready position',
    position: 'hands positioned to dribble or shoot',
    atmosphere: 'basketball court or arena setting'
  },
  'soccer': {
    posture: 'standing in soccer ready position',
    position: 'feet positioned to kick the ball',
    atmosphere: 'soccer field or stadium setting'
  },
  'baseball': {
    posture: 'standing in baseball stance',
    position: 'hands positioned to bat or catch',
    atmosphere: 'baseball diamond or stadium setting'
  },
  'hockey': {
    posture: 'standing with hockey stick',
    position: 'hands gripping hockey stick',
    atmosphere: 'hockey rink or arena setting'
  },
  'volleyball': {
    posture: 'standing in volleyball ready position',
    position: 'hands positioned to serve or spike',
    atmosphere: 'volleyball court or beach setting'
  },
  'tennis': {
    posture: 'standing with tennis racket',
    position: 'hands gripping tennis racket',
    atmosphere: 'tennis court setting'
  },
  'cricket': {
    posture: 'standing with cricket bat',
    position: 'hands gripping cricket bat',
    atmosphere: 'cricket pitch setting'
  },
  'rugby': {
    posture: 'standing in rugby ready position',
    position: 'hands positioned to pass or tackle',
    atmosphere: 'rugby field setting'
  },
  'lacrosse': {
    posture: 'standing with lacrosse stick',
    position: 'hands gripping lacrosse stick',
    atmosphere: 'lacrosse field setting'
  }
};

export const getTeamSportPrompt = (sport: Sport) => {
  const config = TEAM_SPORTS_PROMPTS[sport.name.toLowerCase() as keyof typeof TEAM_SPORTS_PROMPTS];
  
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
