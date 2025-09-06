import type { Sport } from '../../types';

export const EXTREME_SPORTS_PROMPTS = {
  'skateboarding': {
    posture: 'standing on skateboard',
    position: 'arms positioned for balance',
    atmosphere: 'skate park or street setting'
  },
  'bmx': {
    posture: 'sitting on BMX bike',
    position: 'hands gripping handlebars',
    atmosphere: 'BMX track or skate park setting'
  },
  'rock climbing': {
    posture: 'climbing on rock wall',
    position: 'hands gripping climbing holds',
    atmosphere: 'rock climbing gym or outdoor cliff setting'
  },
  'paragliding': {
    posture: 'standing with paraglider',
    position: 'hands gripping paraglider controls',
    atmosphere: 'mountain or cliff setting'
  },
  'bungee jumping': {
    posture: 'standing on platform',
    position: 'arms positioned for jump',
    atmosphere: 'bungee jumping platform setting'
  },
  'motocross': {
    posture: 'sitting on motocross bike',
    position: 'hands gripping handlebars',
    atmosphere: 'motocross track setting'
  },
  'skydiving': {
    posture: 'standing in skydiving position',
    position: 'arms positioned for freefall',
    atmosphere: 'airplane or skydiving center setting'
  },
  'base jumping': {
    posture: 'standing on building or cliff',
    position: 'arms positioned for jump',
    atmosphere: 'tall building or cliff setting'
  },
  'wingsuit flying': {
    posture: 'standing in wingsuit',
    position: 'arms positioned for flight',
    atmosphere: 'mountain or cliff setting'
  },
  'free solo climbing': {
    posture: 'climbing without ropes',
    position: 'hands gripping rock holds',
    atmosphere: 'outdoor cliff or mountain setting'
  }
};

export const getExtremeSportPrompt = (sport: Sport, playerName?: string, jerseyNumber?: number, teamName?: string) => {
  const config = EXTREME_SPORTS_PROMPTS[sport.name.toLowerCase() as keyof typeof EXTREME_SPORTS_PROMPTS];
  
  if (config) {
    const cardTitle = playerName && teamName && jerseyNumber 
      ? `${playerName} ${teamName} #${jerseyNumber}`
      : playerName && teamName 
      ? `${playerName} ${teamName}`
      : playerName 
      ? `${playerName}`
      : `${sport.name} Athlete`;
    
    return `Turn this into a ${sport.name} card titled "${cardTitle}". 
            The card frame needs to be inspired by space, high energy.
            Keep their face and personality exactly the same, but naturally adjust their pose to ${config.posture}.
            Position their ${config.position}.
            Set the scene in a ${config.atmosphere}.
            They should look comfortable and authentic while playing.
            Add appropriate ${sport.name} equipment in a natural position.
            Create a professional sports card design with dynamic lighting and energetic atmosphere.
            The card should have a premium, collectible appearance with space-themed elements.`;
  }
  
  return null;
};
