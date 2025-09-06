import type { Sport } from '../../types';

export const COMBAT_SPORTS_PROMPTS = {
  'boxing': {
    posture: 'standing in boxing stance',
    position: 'hands in boxing guard position',
    atmosphere: 'boxing gym or ring setting'
  },
  'wrestling': {
    posture: 'standing in wrestling stance',
    position: 'hands positioned for grappling',
    atmosphere: 'wrestling mat setting'
  },
  'mma': {
    posture: 'standing in MMA stance',
    position: 'hands in MMA guard position',
    atmosphere: 'MMA gym or octagon setting'
  },
  'karate': {
    posture: 'standing in karate stance',
    position: 'hands in karate guard position',
    atmosphere: 'karate dojo setting'
  },
  'judo': {
    posture: 'standing in judo stance',
    position: 'hands positioned for throws',
    atmosphere: 'judo dojo setting'
  },
  'taekwondo': {
    posture: 'standing in taekwondo stance',
    position: 'hands in taekwondo guard position',
    atmosphere: 'taekwondo dojang setting'
  },
  'fencing': {
    posture: 'standing with fencing sword',
    position: 'hands gripping fencing sword',
    atmosphere: 'fencing salle setting'
  },
  'muay thai': {
    posture: 'standing in muay thai stance',
    position: 'hands in muay thai guard position',
    atmosphere: 'muay thai gym setting'
  },
  'brazilian jiu-jitsu': {
    posture: 'standing in BJJ stance',
    position: 'hands positioned for grappling',
    atmosphere: 'BJJ academy setting'
  },
  'kickboxing': {
    posture: 'standing in kickboxing stance',
    position: 'hands in kickboxing guard position',
    atmosphere: 'kickboxing gym setting'
  }
};

export const getCombatSportPrompt = (sport: Sport, playerName?: string, jerseyNumber?: number, teamName?: string) => {
  const config = COMBAT_SPORTS_PROMPTS[sport.name.toLowerCase() as keyof typeof COMBAT_SPORTS_PROMPTS];
  
  if (config) {
    const cardTitle = playerName && teamName && jerseyNumber 
      ? `${playerName} ${teamName} #${jerseyNumber}`
      : playerName && teamName 
      ? `${playerName} ${teamName}`
      : playerName 
      ? `${playerName}`
      : `${sport.name} Fighter`;
    
    return `Turn this into a ${sport.name} card titled "${cardTitle}". 
            The card frame needs to be inspired by space, high energy.
            Keep their face and personality exactly the same, but naturally adjust their pose to ${config.posture}.
            Position their ${config.position}.
            Set the scene in a ${config.atmosphere}.
            They should look comfortable and authentic while training.
            Add appropriate ${sport.name} equipment in a natural position.
            Create a professional sports card design with dynamic lighting and energetic atmosphere.
            The card should have a premium, collectible appearance with space-themed elements.`;
  }
  
  return null;
};
