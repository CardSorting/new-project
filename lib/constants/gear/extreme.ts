import type { SportGear } from '../../types';

export const EXTREME_SPORT_GEAR: SportGear[] = [
  // Skateboarding
  { name: 'Skateboard', sport: 'Skateboarding', category: 'Equipment', description: 'Skateboard deck with trucks', colors: ['#000000', '#FFFFFF', '#FF0000'] },
  { name: 'Skate Shoes', sport: 'Skateboarding', category: 'Footwear', description: 'Flat-soled skate shoes', colors: ['#FFFFFF', '#000000', '#FF0000'] },
  { name: 'Skate Helmet', sport: 'Skateboarding', category: 'Protection', description: 'Safety skate helmet', colors: ['#FFFFFF', '#000000', '#FF0000'] },
  { name: 'Knee Pads', sport: 'Skateboarding', category: 'Protection', description: 'Knee protection pads', colors: ['#000000', '#FFFFFF', '#FF0000'] },

  // BMX
  { name: 'BMX Bike', sport: 'BMX', category: 'Equipment', description: 'BMX freestyle bike', colors: ['#000000', '#FF0000', '#FFFFFF'] },
  { name: 'BMX Helmet', sport: 'BMX', category: 'Protection', description: 'Full-face BMX helmet', colors: ['#FFFFFF', '#000000', '#FF0000'] },
  { name: 'BMX Gloves', sport: 'BMX', category: 'Protection', description: 'Grip and protection gloves', colors: ['#000000', '#FFFFFF', '#FF0000'] },
  { name: 'BMX Pads', sport: 'BMX', category: 'Protection', description: 'Elbow and knee pads', colors: ['#000000', '#FFFFFF', '#FF0000'] },

  // Rock Climbing
  { name: 'Climbing Harness', sport: 'Rock Climbing', category: 'Safety', description: 'Climbing safety harness', colors: ['#000000', '#FFFFFF', '#FF0000'] },
  { name: 'Climbing Shoes', sport: 'Rock Climbing', category: 'Footwear', description: 'Tight climbing shoes', colors: ['#FFFFFF', '#000000', '#FF0000'] },
  { name: 'Climbing Helmet', sport: 'Rock Climbing', category: 'Protection', description: 'Safety climbing helmet', colors: ['#FFFFFF', '#000000', '#FF0000'] },
  { name: 'Chalk Bag', sport: 'Rock Climbing', category: 'Equipment', description: 'Chalk for grip', colors: ['#FFFFFF', '#000000', '#FF0000'] },

  // Paragliding
  { name: 'Paraglider', sport: 'Paragliding', category: 'Equipment', description: 'Paragliding wing', colors: ['#FF0000', '#0000FF', '#FFFFFF'] },
  { name: 'Paragliding Harness', sport: 'Paragliding', category: 'Safety', description: 'Seat harness', colors: ['#000000', '#FFFFFF', '#FF0000'] },
  { name: 'Paragliding Helmet', sport: 'Paragliding', category: 'Protection', description: 'Safety helmet', colors: ['#FFFFFF', '#000000', '#FF0000'] },
  { name: 'Reserve Parachute', sport: 'Paragliding', category: 'Safety', description: 'Emergency reserve', colors: ['#FF0000', '#FFFFFF', '#000000'] },

  // Bungee Jumping
  { name: 'Bungee Cord', sport: 'Bungee Jumping', category: 'Equipment', description: 'Elastic bungee cord', colors: ['#000000', '#FFFFFF', '#FF0000'] },
  { name: 'Bungee Harness', sport: 'Bungee Jumping', category: 'Safety', description: 'Full body harness', colors: ['#000000', '#FFFFFF', '#FF0000'] },
  { name: 'Bungee Helmet', sport: 'Bungee Jumping', category: 'Protection', description: 'Safety helmet', colors: ['#FFFFFF', '#000000', '#FF0000'] },
  { name: 'Bungee Gloves', sport: 'Bungee Jumping', category: 'Protection', description: 'Grip gloves', colors: ['#000000', '#FFFFFF', '#FF0000'] },

  // Motocross
  { name: 'Motocross Bike', sport: 'Motocross', category: 'Equipment', description: 'Dirt bike motorcycle', colors: ['#FF0000', '#000000', '#FFFFFF'] },
  { name: 'Motocross Helmet', sport: 'Motocross', category: 'Protection', description: 'Full-face motocross helmet', colors: ['#FFFFFF', '#000000', '#FF0000'] },
  { name: 'Motocross Jersey', sport: 'Motocross', category: 'Clothing', description: 'Long-sleeve motocross jersey', colors: ['#FF0000', '#000000', '#FFFFFF'] },
  { name: 'Motocross Boots', sport: 'Motocross', category: 'Footwear', description: 'High motocross boots', colors: ['#FFFFFF', '#000000', '#FF0000'] },

  // Skydiving
  { name: 'Parachute', sport: 'Skydiving', category: 'Safety', description: 'Main parachute', colors: ['#FF0000', '#0000FF', '#FFFFFF'] },
  { name: 'Skydiving Suit', sport: 'Skydiving', category: 'Clothing', description: 'Aerodynamic skydiving suit', colors: ['#000000', '#FFFFFF', '#FF0000'] },
  { name: 'Skydiving Helmet', sport: 'Skydiving', category: 'Protection', description: 'Safety skydiving helmet', colors: ['#FFFFFF', '#000000', '#FF0000'] },
  { name: 'Reserve Parachute', sport: 'Skydiving', category: 'Safety', description: 'Emergency reserve parachute', colors: ['#FF0000', '#FFFFFF', '#000000'] },

  // Base Jumping
  { name: 'Base Jumping Parachute', sport: 'Base Jumping', category: 'Safety', description: 'Specialized base jumping parachute', colors: ['#FF0000', '#0000FF', '#FFFFFF'] },
  { name: 'Base Jumping Suit', sport: 'Base Jumping', category: 'Clothing', description: 'Aerodynamic base jumping suit', colors: ['#000000', '#FFFFFF', '#FF0000'] },
  { name: 'Base Jumping Helmet', sport: 'Base Jumping', category: 'Protection', description: 'Safety base jumping helmet', colors: ['#FFFFFF', '#000000', '#FF0000'] },
  { name: 'Base Jumping Gloves', sport: 'Base Jumping', category: 'Protection', description: 'Grip base jumping gloves', colors: ['#000000', '#FFFFFF', '#FF0000'] },

  // Wingsuit Flying
  { name: 'Wingsuit', sport: 'Wingsuit Flying', category: 'Equipment', description: 'Aerodynamic wingsuit', colors: ['#000000', '#FFFFFF', '#FF0000'] },
  { name: 'Wingsuit Helmet', sport: 'Wingsuit Flying', category: 'Protection', description: 'Safety wingsuit helmet', colors: ['#FFFFFF', '#000000', '#FF0000'] },
  { name: 'Wingsuit Gloves', sport: 'Wingsuit Flying', category: 'Protection', description: 'Aerodynamic wingsuit gloves', colors: ['#000000', '#FFFFFF', '#FF0000'] },
  { name: 'Parachute', sport: 'Wingsuit Flying', category: 'Safety', description: 'Emergency parachute', colors: ['#FF0000', '#0000FF', '#FFFFFF'] },

  // Free Solo Climbing
  { name: 'Climbing Shoes', sport: 'Free Solo Climbing', category: 'Footwear', description: 'Tight climbing shoes', colors: ['#FFFFFF', '#000000', '#FF0000'] },
  { name: 'Chalk Bag', sport: 'Free Solo Climbing', category: 'Equipment', description: 'Chalk for grip', colors: ['#FFFFFF', '#000000', '#FF0000'] },
  { name: 'Climbing Shorts', sport: 'Free Solo Climbing', category: 'Clothing', description: 'Flexible climbing shorts', colors: ['#000000', '#FFFFFF', '#FF0000'] },
  { name: 'Climbing Shirt', sport: 'Free Solo Climbing', category: 'Clothing', description: 'Lightweight climbing shirt', colors: ['#FFFFFF', '#000000', '#FF0000'] },
];
