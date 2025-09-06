import type { SportGear } from '../../types';

export const SUMMER_SPORT_GEAR: SportGear[] = [
  // Golf
  { name: 'Golf Polo & Slacks', sport: 'Golf', category: 'Clothing', description: 'Traditional golf attire', colors: ['#FFFFFF', '#0066CC', '#000000'] },
  { name: 'Golf Shoes', sport: 'Golf', category: 'Footwear', description: 'Spiked golf shoes for traction', colors: ['#FFFFFF', '#000000', '#8B4513'] },
  { name: 'Golf Glove', sport: 'Golf', category: 'Equipment', description: 'Leather glove for grip', colors: ['#FFFFFF', '#8B4513', '#000000'] },
  { name: 'Golf Cap', sport: 'Golf', category: 'Accessories', description: 'Baseball cap or visor', colors: ['#FFFFFF', '#000000', '#0066CC'] },

  // Running
  { name: 'Running Shorts', sport: 'Running', category: 'Clothing', description: 'Lightweight running shorts', colors: ['#000000', '#FF0000', '#0000FF'] },
  { name: 'Running Tank Top', sport: 'Running', category: 'Clothing', description: 'Moisture-wicking tank top', colors: ['#FFFFFF', '#000000', '#FF0000'] },
  { name: 'Running Shoes', sport: 'Running', category: 'Footwear', description: 'Cushioned running shoes', colors: ['#FFFFFF', '#000000', '#FF0000'] },
  { name: 'Running Watch', sport: 'Running', category: 'Equipment', description: 'GPS running watch', colors: ['#000000', '#FFFFFF', '#FF0000'] },

  // Cycling
  { name: 'Cycling Jersey', sport: 'Cycling', category: 'Clothing', description: 'Aerodynamic cycling jersey', colors: ['#FF0000', '#0000FF', '#FFFFFF'] },
  { name: 'Cycling Shorts', sport: 'Cycling', category: 'Clothing', description: 'Padded cycling shorts', colors: ['#000000', '#FF0000', '#0000FF'] },
  { name: 'Cycling Helmet', sport: 'Cycling', category: 'Protection', description: 'Safety cycling helmet', colors: ['#FFFFFF', '#000000', '#FF0000'] },
  { name: 'Cycling Shoes', sport: 'Cycling', category: 'Footwear', description: 'Clipless cycling shoes', colors: ['#000000', '#FFFFFF', '#FF0000'] },

  // Track & Field
  { name: 'Track Singlet', sport: 'Track & Field', category: 'Clothing', description: 'Lightweight track singlet', colors: ['#0000FF', '#FF0000', '#FFFFFF'] },
  { name: 'Track Shorts', sport: 'Track & Field', category: 'Clothing', description: 'Short track shorts', colors: ['#000000', '#FF0000', '#0000FF'] },
  { name: 'Spikes', sport: 'Track & Field', category: 'Footwear', description: 'Track spikes', colors: ['#FF0000', '#000000', '#FFFFFF'] },
  { name: 'Starting Blocks', sport: 'Track & Field', category: 'Equipment', description: 'Starting blocks for sprints', colors: ['#000000', '#FF0000', '#FFFFFF'] },

  // Archery
  { name: 'Archery Arm Guard', sport: 'Archery', category: 'Protection', description: 'Forearm protection', colors: ['#8B4513', '#000000', '#FFFFFF'] },
  { name: 'Archery Finger Tab', sport: 'Archery', category: 'Equipment', description: 'Finger protection for string', colors: ['#8B4513', '#000000', '#FFFFFF'] },
  { name: 'Archery Quiver', sport: 'Archery', category: 'Equipment', description: 'Arrow holder', colors: ['#8B4513', '#000000', '#FFFFFF'] },
  { name: 'Archery Glove', sport: 'Archery', category: 'Equipment', description: 'Archery shooting glove', colors: ['#8B4513', '#000000', '#FFFFFF'] },

  // Triathlon
  { name: 'Triathlon Wetsuit', sport: 'Triathlon', category: 'Clothing', description: 'Neoprene wetsuit for swimming', colors: ['#000000', '#0000FF', '#FFFFFF'] },
  { name: 'Triathlon Bike', sport: 'Triathlon', category: 'Equipment', description: 'Aerodynamic triathlon bike', colors: ['#000000', '#FF0000', '#FFFFFF'] },
  { name: 'Triathlon Helmet', sport: 'Triathlon', category: 'Protection', description: 'Aerodynamic cycling helmet', colors: ['#FFFFFF', '#000000', '#FF0000'] },
  { name: 'Triathlon Shoes', sport: 'Triathlon', category: 'Footwear', description: 'Quick-dry triathlon shoes', colors: ['#FFFFFF', '#000000', '#FF0000'] },

  // Marathon
  { name: 'Marathon Shorts', sport: 'Marathon', category: 'Clothing', description: 'Lightweight marathon shorts', colors: ['#000000', '#FF0000', '#FFFFFF'] },
  { name: 'Marathon Singlet', sport: 'Marathon', category: 'Clothing', description: 'Breathable marathon singlet', colors: ['#FFFFFF', '#000000', '#FF0000'] },
  { name: 'Marathon Shoes', sport: 'Marathon', category: 'Footwear', description: 'Cushioned marathon shoes', colors: ['#FFFFFF', '#000000', '#FF0000'] },
  { name: 'Hydration Pack', sport: 'Marathon', category: 'Equipment', description: 'Water carrying system', colors: ['#000000', '#FFFFFF', '#FF0000'] },

  // Long Jump
  { name: 'Long Jump Spikes', sport: 'Long Jump', category: 'Footwear', description: 'Spiked shoes for takeoff', colors: ['#FF0000', '#000000', '#FFFFFF'] },
  { name: 'Long Jump Singlet', sport: 'Long Jump', category: 'Clothing', description: 'Lightweight competition singlet', colors: ['#0000FF', '#FF0000', '#FFFFFF'] },
  { name: 'Long Jump Shorts', sport: 'Long Jump', category: 'Clothing', description: 'Flexible jumping shorts', colors: ['#000000', '#FF0000', '#0000FF'] },
  { name: 'Measuring Tape', sport: 'Long Jump', category: 'Equipment', description: 'Distance measurement tool', colors: ['#FFFFFF', '#000000', '#FF0000'] },

  // High Jump
  { name: 'High Jump Spikes', sport: 'High Jump', category: 'Footwear', description: 'Spiked shoes for approach', colors: ['#FF0000', '#000000', '#FFFFFF'] },
  { name: 'High Jump Singlet', sport: 'High Jump', category: 'Clothing', description: 'Lightweight competition singlet', colors: ['#0000FF', '#FF0000', '#FFFFFF'] },
  { name: 'High Jump Shorts', sport: 'High Jump', category: 'Clothing', description: 'Flexible jumping shorts', colors: ['#000000', '#FF0000', '#0000FF'] },
  { name: 'High Jump Bar', sport: 'High Jump', category: 'Equipment', description: 'Adjustable crossbar', colors: ['#FFFFFF', '#000000', '#FF0000'] },

  // Pole Vault
  { name: 'Pole Vault Spikes', sport: 'Pole Vault', category: 'Footwear', description: 'Spiked shoes for approach', colors: ['#FF0000', '#000000', '#FFFFFF'] },
  { name: 'Pole Vault Singlet', sport: 'Pole Vault', category: 'Clothing', description: 'Lightweight competition singlet', colors: ['#0000FF', '#FF0000', '#FFFFFF'] },
  { name: 'Pole Vault Shorts', sport: 'Pole Vault', category: 'Clothing', description: 'Flexible jumping shorts', colors: ['#000000', '#FF0000', '#0000FF'] },
  { name: 'Vaulting Pole', sport: 'Pole Vault', category: 'Equipment', description: 'Fiberglass vaulting pole', colors: ['#FFFFFF', '#000000', '#FF0000'] },
];
