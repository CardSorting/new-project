import type { SportGear } from '../../types';

export const WINTER_SPORT_GEAR: SportGear[] = [
  // Skiing
  { name: 'Ski Jacket', sport: 'Skiing', category: 'Clothing', description: 'Insulated ski jacket', colors: ['#0000FF', '#FFFFFF', '#FF0000'] },
  { name: 'Ski Pants', sport: 'Skiing', category: 'Clothing', description: 'Waterproof ski pants', colors: ['#0000FF', '#FFFFFF', '#000000'] },
  { name: 'Ski Boots', sport: 'Skiing', category: 'Footwear', description: 'Rigid ski boots', colors: ['#FFFFFF', '#000000', '#FF0000'] },
  { name: 'Ski Helmet', sport: 'Skiing', category: 'Protection', description: 'Safety ski helmet', colors: ['#FFFFFF', '#000000', '#FF0000'] },

  // Snowboarding
  { name: 'Snowboard Jacket', sport: 'Snowboarding', category: 'Clothing', description: 'Insulated snowboard jacket', colors: ['#000000', '#FFFFFF', '#FF0000'] },
  { name: 'Snowboard Pants', sport: 'Snowboarding', category: 'Clothing', description: 'Baggy snowboard pants', colors: ['#000000', '#FFFFFF', '#0000FF'] },
  { name: 'Snowboard Boots', sport: 'Snowboarding', category: 'Footwear', description: 'Soft snowboard boots', colors: ['#000000', '#FFFFFF', '#FF0000'] },
  { name: 'Snowboard Helmet', sport: 'Snowboarding', category: 'Protection', description: 'Safety snowboard helmet', colors: ['#000000', '#FFFFFF', '#FF0000'] },

  // Ice Skating
  { name: 'Figure Skating Dress', sport: 'Ice Skating', category: 'Clothing', description: 'Elegant skating dress', colors: ['#FF0000', '#0000FF', '#FFFFFF'] },
  { name: 'Ice Skates', sport: 'Ice Skating', category: 'Equipment', description: 'Figure or hockey skates', colors: ['#FFFFFF', '#000000', '#FF0000'] },
  { name: 'Skating Gloves', sport: 'Ice Skating', category: 'Accessories', description: 'Warm skating gloves', colors: ['#FFFFFF', '#000000', '#FF0000'] },
  { name: 'Skating Tights', sport: 'Ice Skating', category: 'Clothing', description: 'Warm skating tights', colors: ['#FFFFFF', '#000000', '#FF0000'] },

  // Curling
  { name: 'Curling Shoes', sport: 'Curling', category: 'Footwear', description: 'Specialized curling shoes', colors: ['#FFFFFF', '#000000', '#FF0000'] },
  { name: 'Curling Broom', sport: 'Curling', category: 'Equipment', description: 'Curling sweep broom', colors: ['#8B4513', '#FFFFFF', '#000000'] },
  { name: 'Curling Gloves', sport: 'Curling', category: 'Accessories', description: 'Grip curling gloves', colors: ['#FFFFFF', '#000000', '#FF0000'] },
  { name: 'Curling Pants', sport: 'Curling', category: 'Clothing', description: 'Comfortable curling pants', colors: ['#0000FF', '#FFFFFF', '#000000'] },

  // Bobsledding
  { name: 'Bobsled Suit', sport: 'Bobsledding', category: 'Clothing', description: 'Aerodynamic bobsled suit', colors: ['#0000FF', '#FFFFFF', '#FF0000'] },
  { name: 'Bobsled Helmet', sport: 'Bobsledding', category: 'Protection', description: 'Safety bobsled helmet', colors: ['#FFFFFF', '#000000', '#FF0000'] },
  { name: 'Bobsled Shoes', sport: 'Bobsledding', category: 'Footwear', description: 'Spiked bobsled shoes', colors: ['#FFFFFF', '#000000', '#FF0000'] },
  { name: 'Bobsled Gloves', sport: 'Bobsledding', category: 'Accessories', description: 'Grip bobsled gloves', colors: ['#FFFFFF', '#000000', '#FF0000'] },

  // Luge
  { name: 'Luge Suit', sport: 'Luge', category: 'Clothing', description: 'Aerodynamic luge suit', colors: ['#FF0000', '#FFFFFF', '#0000FF'] },
  { name: 'Luge Helmet', sport: 'Luge', category: 'Protection', description: 'Safety luge helmet', colors: ['#FFFFFF', '#000000', '#FF0000'] },
  { name: 'Luge Boots', sport: 'Luge', category: 'Footwear', description: 'Rigid luge boots', colors: ['#FFFFFF', '#000000', '#FF0000'] },
  { name: 'Luge Gloves', sport: 'Luge', category: 'Accessories', description: 'Grip luge gloves', colors: ['#FFFFFF', '#000000', '#FF0000'] },

  // Ice Hockey
  { name: 'Hockey Jersey', sport: 'Ice Hockey', category: 'Clothing', description: 'Ice hockey jersey', colors: ['#0000FF', '#FFFFFF', '#FF0000'] },
  { name: 'Hockey Pants', sport: 'Ice Hockey', category: 'Clothing', description: 'Padded hockey pants', colors: ['#000000', '#FFFFFF', '#FF0000'] },
  { name: 'Hockey Skates', sport: 'Ice Hockey', category: 'Footwear', description: 'Ice hockey skates', colors: ['#FFFFFF', '#000000', '#FF0000'] },
  { name: 'Hockey Helmet', sport: 'Ice Hockey', category: 'Protection', description: 'Safety hockey helmet', colors: ['#FFFFFF', '#000000', '#FF0000'] },

  // Figure Skating
  { name: 'Figure Skating Costume', sport: 'Figure Skating', category: 'Clothing', description: 'Elegant figure skating costume', colors: ['#FF0000', '#0000FF', '#FFFFFF'] },
  { name: 'Figure Skates', sport: 'Figure Skating', category: 'Equipment', description: 'Figure skating boots and blades', colors: ['#FFFFFF', '#000000', '#FF0000'] },
  { name: 'Figure Skating Gloves', sport: 'Figure Skating', category: 'Accessories', description: 'Elegant skating gloves', colors: ['#FFFFFF', '#000000', '#FF0000'] },
  { name: 'Figure Skating Tights', sport: 'Figure Skating', category: 'Clothing', description: 'Warm skating tights', colors: ['#FFFFFF', '#000000', '#FF0000'] },

  // Speed Skating
  { name: 'Speed Skating Suit', sport: 'Speed Skating', category: 'Clothing', description: 'Aerodynamic speed skating suit', colors: ['#0000FF', '#FFFFFF', '#FF0000'] },
  { name: 'Speed Skates', sport: 'Speed Skating', category: 'Equipment', description: 'Long blade speed skates', colors: ['#FFFFFF', '#000000', '#FF0000'] },
  { name: 'Speed Skating Gloves', sport: 'Speed Skating', category: 'Accessories', description: 'Aerodynamic gloves', colors: ['#FFFFFF', '#000000', '#FF0000'] },
  { name: 'Speed Skating Helmet', sport: 'Speed Skating', category: 'Protection', description: 'Aerodynamic helmet', colors: ['#FFFFFF', '#000000', '#FF0000'] },

  // Cross-Country Skiing
  { name: 'Cross-Country Ski Jacket', sport: 'Cross-Country Skiing', category: 'Clothing', description: 'Lightweight cross-country jacket', colors: ['#0000FF', '#FFFFFF', '#FF0000'] },
  { name: 'Cross-Country Ski Pants', sport: 'Cross-Country Skiing', category: 'Clothing', description: 'Flexible cross-country pants', colors: ['#0000FF', '#FFFFFF', '#000000'] },
  { name: 'Cross-Country Ski Boots', sport: 'Cross-Country Skiing', category: 'Footwear', description: 'Flexible cross-country boots', colors: ['#FFFFFF', '#000000', '#FF0000'] },
  { name: 'Cross-Country Skis', sport: 'Cross-Country Skiing', category: 'Equipment', description: 'Narrow cross-country skis', colors: ['#FFFFFF', '#000000', '#FF0000'] },
];
