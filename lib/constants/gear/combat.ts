import type { SportGear } from '../../types';

export const COMBAT_SPORT_GEAR: SportGear[] = [
  // Boxing
  { name: 'Boxing Gloves', sport: 'Boxing', category: 'Equipment', description: 'Training or competition gloves', colors: ['#8B4513', '#000000', '#FF0000'] },
  { name: 'Boxing Shorts', sport: 'Boxing', category: 'Clothing', description: 'Elastic waist boxing shorts', colors: ['#000000', '#FF0000', '#FFFFFF'] },
  { name: 'Boxing Shoes', sport: 'Boxing', category: 'Footwear', description: 'High-top boxing shoes', colors: ['#000000', '#FFFFFF', '#FF0000'] },
  { name: 'Mouthguard', sport: 'Boxing', category: 'Protection', description: 'Protective mouthguard', colors: ['#FFFFFF', '#000000', '#FF0000'] },

  // Wrestling
  { name: 'Wrestling Singlet', sport: 'Wrestling', category: 'Clothing', description: 'One-piece wrestling uniform', colors: ['#0000FF', '#FF0000', '#FFFFFF'] },
  { name: 'Wrestling Shoes', sport: 'Wrestling', category: 'Footwear', description: 'Flexible wrestling shoes', colors: ['#000000', '#FFFFFF', '#FF0000'] },
  { name: 'Headgear', sport: 'Wrestling', category: 'Protection', description: 'Ear protection headgear', colors: ['#000000', '#FFFFFF', '#FF0000'] },
  { name: 'Knee Pads', sport: 'Wrestling', category: 'Protection', description: 'Knee protection pads', colors: ['#000000', '#FFFFFF', '#FF0000'] },

  // MMA
  { name: 'MMA Gloves', sport: 'MMA', category: 'Equipment', description: 'Open-finger MMA gloves', colors: ['#8B4513', '#000000', '#FF0000'] },
  { name: 'MMA Shorts', sport: 'MMA', category: 'Clothing', description: 'Board shorts style', colors: ['#000000', '#FF0000', '#FFFFFF'] },
  { name: 'Mouthguard', sport: 'MMA', category: 'Protection', description: 'Protective mouthguard', colors: ['#FFFFFF', '#000000', '#FF0000'] },
  { name: 'Groin Protector', sport: 'MMA', category: 'Protection', description: 'Groin protection cup', colors: ['#000000', '#FFFFFF', '#FF0000'] },

  // Karate
  { name: 'Gi/Kimono', sport: 'Karate', category: 'Clothing', description: 'Traditional martial arts uniform', colors: ['#FFFFFF', '#000000', '#FF0000'] },
  { name: 'Belt', sport: 'Karate', category: 'Accessories', description: 'Rank belt', colors: ['#FFFFFF', '#FFD700', '#000000'] },
  { name: 'Martial Arts Shoes', sport: 'Karate', category: 'Footwear', description: 'Flexible martial arts shoes', colors: ['#FFFFFF', '#000000', '#FF0000'] },
  { name: 'Sparring Gear', sport: 'Karate', category: 'Protection', description: 'Headgear and padding', colors: ['#000000', '#FFFFFF', '#FF0000'] },

  // Judo
  { name: 'Judo Gi', sport: 'Judo', category: 'Clothing', description: 'Heavy judo uniform', colors: ['#FFFFFF', '#000000', '#FF0000'] },
  { name: 'Judo Belt', sport: 'Judo', category: 'Accessories', description: 'Rank belt', colors: ['#FFFFFF', '#FFD700', '#000000'] },
  { name: 'Judo Shoes', sport: 'Judo', category: 'Footwear', description: 'Flexible judo shoes', colors: ['#FFFFFF', '#000000', '#FF0000'] },
  { name: 'Judo Mat', sport: 'Judo', category: 'Equipment', description: 'Training mat', colors: ['#000000', '#FFFFFF', '#FF0000'] },

  // Taekwondo
  { name: 'Taekwondo Dobok', sport: 'Taekwondo', category: 'Clothing', description: 'Traditional taekwondo uniform', colors: ['#FFFFFF', '#000000', '#FF0000'] },
  { name: 'Taekwondo Belt', sport: 'Taekwondo', category: 'Accessories', description: 'Rank belt', colors: ['#FFFFFF', '#FFD700', '#000000'] },
  { name: 'Taekwondo Shoes', sport: 'Taekwondo', category: 'Footwear', description: 'Flexible taekwondo shoes', colors: ['#FFFFFF', '#000000', '#FF0000'] },
  { name: 'Sparring Gear', sport: 'Taekwondo', category: 'Protection', description: 'Headgear and padding', colors: ['#000000', '#FFFFFF', '#FF0000'] },

  // Fencing
  { name: 'Fencing Jacket', sport: 'Fencing', category: 'Clothing', description: 'Protective fencing jacket', colors: ['#FFFFFF', '#000000', '#FF0000'] },
  { name: 'Fencing Mask', sport: 'Fencing', category: 'Protection', description: 'Wire mesh fencing mask', colors: ['#000000', '#FFFFFF', '#FF0000'] },
  { name: 'Fencing Glove', sport: 'Fencing', category: 'Protection', description: 'Padded fencing glove', colors: ['#FFFFFF', '#000000', '#FF0000'] },
  { name: 'Fencing Shoes', sport: 'Fencing', category: 'Footwear', description: 'Lightweight fencing shoes', colors: ['#FFFFFF', '#000000', '#FF0000'] },

  // Muay Thai
  { name: 'Muay Thai Shorts', sport: 'Muay Thai', category: 'Clothing', description: 'Traditional muay thai shorts', colors: ['#000000', '#FF0000', '#FFFFFF'] },
  { name: 'Muay Thai Gloves', sport: 'Muay Thai', category: 'Equipment', description: 'Muay thai boxing gloves', colors: ['#8B4513', '#000000', '#FF0000'] },
  { name: 'Shin Guards', sport: 'Muay Thai', category: 'Protection', description: 'Shin protection guards', colors: ['#000000', '#FFFFFF', '#FF0000'] },
  { name: 'Mouthguard', sport: 'Muay Thai', category: 'Protection', description: 'Protective mouthguard', colors: ['#FFFFFF', '#000000', '#FF0000'] },

  // Brazilian Jiu-Jitsu
  { name: 'BJJ Gi', sport: 'Brazilian Jiu-Jitsu', category: 'Clothing', description: 'Brazilian jiu-jitsu uniform', colors: ['#FFFFFF', '#000000', '#FF0000'] },
  { name: 'BJJ Belt', sport: 'Brazilian Jiu-Jitsu', category: 'Accessories', description: 'Rank belt', colors: ['#FFFFFF', '#FFD700', '#000000'] },
  { name: 'BJJ Rash Guard', sport: 'Brazilian Jiu-Jitsu', category: 'Clothing', description: 'Compression rash guard', colors: ['#000000', '#FFFFFF', '#FF0000'] },
  { name: 'BJJ Shorts', sport: 'Brazilian Jiu-Jitsu', category: 'Clothing', description: 'Flexible BJJ shorts', colors: ['#000000', '#FFFFFF', '#FF0000'] },

  // Kickboxing
  { name: 'Kickboxing Shorts', sport: 'Kickboxing', category: 'Clothing', description: 'Flexible kickboxing shorts', colors: ['#000000', '#FF0000', '#FFFFFF'] },
  { name: 'Kickboxing Gloves', sport: 'Kickboxing', category: 'Equipment', description: 'Kickboxing gloves', colors: ['#8B4513', '#000000', '#FF0000'] },
  { name: 'Shin Guards', sport: 'Kickboxing', category: 'Protection', description: 'Shin protection guards', colors: ['#000000', '#FFFFFF', '#FF0000'] },
  { name: 'Mouthguard', sport: 'Kickboxing', category: 'Protection', description: 'Protective mouthguard', colors: ['#FFFFFF', '#000000', '#FF0000'] },
];
