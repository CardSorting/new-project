import type { SportGear } from '../../types';

export const WATER_SPORT_GEAR: SportGear[] = [
  // Swimming
  { name: 'Swimsuit', sport: 'Swimming', category: 'Clothing', description: 'Competition swimsuit', colors: ['#0000FF', '#FF0000', '#00FF00'] },
  { name: 'Swim Cap', sport: 'Swimming', category: 'Accessories', description: 'Silicone or latex swim cap', colors: ['#0000FF', '#FF0000', '#FFFFFF'] },
  { name: 'Goggles', sport: 'Swimming', category: 'Equipment', description: 'Swimming goggles', colors: ['#000000', '#0000FF', '#FFFFFF'] },
  { name: 'Kickboard', sport: 'Swimming', category: 'Training Equipment', description: 'Training kickboard', colors: ['#FF0000', '#0000FF', '#FFFFFF'] },

  // Surfing
  { name: 'Wetsuit', sport: 'Surfing', category: 'Clothing', description: 'Neoprene wetsuit', colors: ['#000000', '#0000FF', '#FFFFFF'] },
  { name: 'Surfboard', sport: 'Surfing', category: 'Equipment', description: 'Surfboard', colors: ['#FFFFFF', '#0000FF', '#FF0000'] },
  { name: 'Surf Wax', sport: 'Surfing', category: 'Equipment', description: 'Board traction wax', colors: ['#FFFFFF', '#000000', '#FFD700'] },
  { name: 'Surf Leash', sport: 'Surfing', category: 'Equipment', description: 'Board leash', colors: ['#000000', '#FFFFFF', '#FF0000'] },

  // Sailing
  { name: 'Sailing Jacket', sport: 'Sailing', category: 'Clothing', description: 'Waterproof sailing jacket', colors: ['#0000FF', '#FFFFFF', '#FF0000'] },
  { name: 'Sailing Pants', sport: 'Sailing', category: 'Clothing', description: 'Waterproof sailing pants', colors: ['#0000FF', '#FFFFFF', '#000000'] },
  { name: 'Sailing Boots', sport: 'Sailing', category: 'Footwear', description: 'Non-slip sailing boots', colors: ['#000000', '#FFFFFF', '#8B4513'] },
  { name: 'Life Jacket', sport: 'Sailing', category: 'Safety', description: 'Personal flotation device', colors: ['#FF0000', '#FFFFFF', '#0000FF'] },

  // Rowing
  { name: 'Rowing Uni', sport: 'Rowing', category: 'Clothing', description: 'One-piece rowing uniform', colors: ['#0000FF', '#FFFFFF', '#FF0000'] },
  { name: 'Rowing Gloves', sport: 'Rowing', category: 'Equipment', description: 'Grip gloves for oars', colors: ['#000000', '#FFFFFF', '#8B4513'] },
  { name: 'Rowing Shoes', sport: 'Rowing', category: 'Footwear', description: 'Rowing shoes with heel', colors: ['#FFFFFF', '#000000', '#FF0000'] },
  { name: 'Rowing Cap', sport: 'Rowing', category: 'Accessories', description: 'Sun protection cap', colors: ['#FFFFFF', '#000000', '#0000FF'] },

  // Water Polo
  { name: 'Water Polo Cap', sport: 'Water Polo', category: 'Equipment', description: 'Ear protection cap', colors: ['#0000FF', '#FFFFFF', '#FF0000'] },
  { name: 'Water Polo Suit', sport: 'Water Polo', category: 'Clothing', description: 'Competition swimsuit', colors: ['#0000FF', '#FF0000', '#FFFFFF'] },
  { name: 'Water Polo Ball', sport: 'Water Polo', category: 'Equipment', description: 'Water polo ball', colors: ['#FFFFFF', '#000000', '#FF0000'] },
  { name: 'Goggles', sport: 'Water Polo', category: 'Equipment', description: 'Swimming goggles', colors: ['#000000', '#0000FF', '#FFFFFF'] },

  // Diving
  { name: 'Diving Suit', sport: 'Diving', category: 'Clothing', description: 'Competition diving suit', colors: ['#0000FF', '#FF0000', '#FFFFFF'] },
  { name: 'Diving Goggles', sport: 'Diving', category: 'Equipment', description: 'Competition diving goggles', colors: ['#000000', '#0000FF', '#FFFFFF'] },
  { name: 'Diving Cap', sport: 'Diving', category: 'Accessories', description: 'Swimming cap', colors: ['#0000FF', '#FFFFFF', '#FF0000'] },
  { name: 'Diving Board', sport: 'Diving', category: 'Equipment', description: 'Springboard or platform', colors: ['#FFFFFF', '#000000', '#8B4513'] },

  // Kayaking
  { name: 'Kayak Paddle', sport: 'Kayaking', category: 'Equipment', description: 'Double-bladed paddle', colors: ['#8B4513', '#FFFFFF', '#000000'] },
  { name: 'Kayak PFD', sport: 'Kayaking', category: 'Safety', description: 'Personal flotation device', colors: ['#FF0000', '#FFFFFF', '#0000FF'] },
  { name: 'Kayak Spray Skirt', sport: 'Kayaking', category: 'Equipment', description: 'Waterproof spray skirt', colors: ['#000000', '#FFFFFF', '#FF0000'] },
  { name: 'Kayak Helmet', sport: 'Kayaking', category: 'Protection', description: 'Safety helmet', colors: ['#FFFFFF', '#000000', '#FF0000'] },

  // Canoeing
  { name: 'Canoe Paddle', sport: 'Canoeing', category: 'Equipment', description: 'Single-bladed canoe paddle', colors: ['#8B4513', '#FFFFFF', '#000000'] },
  { name: 'Canoe PFD', sport: 'Canoeing', category: 'Safety', description: 'Personal flotation device', colors: ['#FF0000', '#FFFFFF', '#0000FF'] },
  { name: 'Canoe Spray Skirt', sport: 'Canoeing', category: 'Equipment', description: 'Waterproof spray skirt', colors: ['#000000', '#FFFFFF', '#FF0000'] },
  { name: 'Canoe Helmet', sport: 'Canoeing', category: 'Protection', description: 'Safety helmet', colors: ['#FFFFFF', '#000000', '#FF0000'] },

  // Water Skiing
  { name: 'Water Skiing Suit', sport: 'Water Skiing', category: 'Clothing', description: 'Competition water skiing suit', colors: ['#0000FF', '#FF0000', '#FFFFFF'] },
  { name: 'Water Skis', sport: 'Water Skiing', category: 'Equipment', description: 'Water skis', colors: ['#FFFFFF', '#0000FF', '#FF0000'] },
  { name: 'Water Skiing Gloves', sport: 'Water Skiing', category: 'Equipment', description: 'Grip gloves for handle', colors: ['#000000', '#FFFFFF', '#FF0000'] },
  { name: 'Life Jacket', sport: 'Water Skiing', category: 'Safety', description: 'Personal flotation device', colors: ['#FF0000', '#FFFFFF', '#0000FF'] },

  // Wakeboarding
  { name: 'Wakeboard', sport: 'Wakeboarding', category: 'Equipment', description: 'Wakeboard', colors: ['#FFFFFF', '#0000FF', '#FF0000'] },
  { name: 'Wakeboard Bindings', sport: 'Wakeboarding', category: 'Equipment', description: 'Wakeboard bindings', colors: ['#000000', '#FFFFFF', '#FF0000'] },
  { name: 'Wakeboard Handle', sport: 'Wakeboarding', category: 'Equipment', description: 'Wakeboard handle', colors: ['#000000', '#FFFFFF', '#FF0000'] },
  { name: 'Life Jacket', sport: 'Wakeboarding', category: 'Safety', description: 'Personal flotation device', colors: ['#FF0000', '#FFFFFF', '#0000FF'] },
];
