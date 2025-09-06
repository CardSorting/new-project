import type { Sport } from '../../types';

export const WATER_SPORTS_PROMPTS = {
  'swimming': {
    posture: 'standing in swimming ready position',
    position: 'arms positioned for swimming stroke',
    atmosphere: 'swimming pool or beach setting'
  },
  'surfing': {
    posture: 'standing on surfboard',
    position: 'arms positioned for balance',
    atmosphere: 'ocean or beach setting'
  },
  'sailing': {
    posture: 'standing on sailboat',
    position: 'hands gripping sail lines',
    atmosphere: 'ocean or lake setting'
  },
  'rowing': {
    posture: 'sitting in rowing shell',
    position: 'hands gripping oars',
    atmosphere: 'lake or river setting'
  },
  'water polo': {
    posture: 'standing in water',
    position: 'arms positioned to throw ball',
    atmosphere: 'swimming pool setting'
  },
  'diving': {
    posture: 'standing on diving board',
    position: 'arms positioned for dive',
    atmosphere: 'swimming pool or diving platform setting'
  },
  'kayaking': {
    posture: 'sitting in kayak',
    position: 'hands gripping paddle',
    atmosphere: 'river or lake setting'
  },
  'canoeing': {
    posture: 'sitting in canoe',
    position: 'hands gripping paddle',
    atmosphere: 'river or lake setting'
  },
  'water skiing': {
    posture: 'standing on water skis',
    position: 'hands gripping tow rope',
    atmosphere: 'lake setting'
  },
  'wakeboarding': {
    posture: 'standing on wakeboard',
    position: 'hands gripping tow rope',
    atmosphere: 'lake setting'
  }
};

export const getWaterSportPrompt = (sport: Sport) => {
  const config = WATER_SPORTS_PROMPTS[sport.name.toLowerCase() as keyof typeof WATER_SPORTS_PROMPTS];
  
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
