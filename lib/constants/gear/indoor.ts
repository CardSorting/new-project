import type { SportGear } from '../../types';

export const INDOOR_SPORT_GEAR: SportGear[] = [
  // Gymnastics
  { name: 'Leotard', sport: 'Gymnastics', category: 'Clothing', description: 'Competition leotard', colors: ['#FF0000', '#0000FF', '#FFFFFF'] },
  { name: 'Gymnastics Grips', sport: 'Gymnastics', category: 'Equipment', description: 'Hand grips for bars', colors: ['#8B4513', '#000000', '#FFFFFF'] },
  { name: 'Wrist Guards', sport: 'Gymnastics', category: 'Protection', description: 'Wrist protection', colors: ['#FFFFFF', '#000000', '#FF0000'] },
  { name: 'Gymnastics Shoes', sport: 'Gymnastics', category: 'Footwear', description: 'Flexible gymnastics shoes', colors: ['#FFFFFF', '#000000', '#FF0000'] },

  // Weightlifting
  { name: 'Weightlifting Belt', sport: 'Weightlifting', category: 'Protection', description: 'Support belt for heavy lifts', colors: ['#8B4513', '#000000', '#FFFFFF'] },
  { name: 'Weightlifting Shoes', sport: 'Weightlifting', category: 'Footwear', description: 'Stable lifting shoes', colors: ['#000000', '#FFFFFF', '#FF0000'] },
  { name: 'Wrist Wraps', sport: 'Weightlifting', category: 'Protection', description: 'Wrist support wraps', colors: ['#FFFFFF', '#000000', '#FF0000'] },
  { name: 'Knee Sleeves', sport: 'Weightlifting', category: 'Protection', description: 'Knee support sleeves', colors: ['#000000', '#FFFFFF', '#FF0000'] },

  // Bowling
  { name: 'Bowling Shirt', sport: 'Bowling', category: 'Clothing', description: 'Comfortable bowling shirt', colors: ['#0000FF', '#FFFFFF', '#FF0000'] },
  { name: 'Bowling Shoes', sport: 'Bowling', category: 'Footwear', description: 'Specialized bowling shoes', colors: ['#FFFFFF', '#000000', '#FF0000'] },
  { name: 'Bowling Glove', sport: 'Bowling', category: 'Equipment', description: 'Bowling support glove', colors: ['#000000', '#FFFFFF', '#FF0000'] },
  { name: 'Bowling Wrist Support', sport: 'Bowling', category: 'Equipment', description: 'Wrist support for consistency', colors: ['#000000', '#FFFFFF', '#FF0000'] },

  // Darts
  { name: 'Darts Shirt', sport: 'Darts', category: 'Clothing', description: 'Comfortable darts shirt', colors: ['#000000', '#FFFFFF', '#FF0000'] },
  { name: 'Darts Glove', sport: 'Darts', category: 'Equipment', description: 'Grip enhancement glove', colors: ['#000000', '#FFFFFF', '#FF0000'] },
  { name: 'Darts Case', sport: 'Darts', category: 'Equipment', description: 'Dart storage case', colors: ['#8B4513', '#000000', '#FFFFFF'] },
  { name: 'Darts Mat', sport: 'Darts', category: 'Equipment', description: 'Throwing line mat', colors: ['#000000', '#FFFFFF', '#FF0000'] },

  // Table Tennis
  { name: 'Table Tennis Paddle', sport: 'Table Tennis', category: 'Equipment', description: 'Table tennis racket', colors: ['#8B4513', '#000000', '#FFFFFF'] },
  { name: 'Table Tennis Shirt', sport: 'Table Tennis', category: 'Clothing', description: 'Lightweight table tennis shirt', colors: ['#FFFFFF', '#000000', '#FF0000'] },
  { name: 'Table Tennis Shorts', sport: 'Table Tennis', category: 'Clothing', description: 'Flexible table tennis shorts', colors: ['#000000', '#FFFFFF', '#FF0000'] },
  { name: 'Table Tennis Shoes', sport: 'Table Tennis', category: 'Footwear', description: 'Non-marking table tennis shoes', colors: ['#FFFFFF', '#000000', '#FF0000'] },

  // Badminton
  { name: 'Badminton Racket', sport: 'Badminton', category: 'Equipment', description: 'Lightweight badminton racket', colors: ['#FFFFFF', '#000000', '#FF0000'] },
  { name: 'Badminton Shirt', sport: 'Badminton', category: 'Clothing', description: 'Lightweight badminton shirt', colors: ['#FFFFFF', '#000000', '#FF0000'] },
  { name: 'Badminton Shorts', sport: 'Badminton', category: 'Clothing', description: 'Flexible badminton shorts', colors: ['#000000', '#FFFFFF', '#FF0000'] },
  { name: 'Badminton Shoes', sport: 'Badminton', category: 'Footwear', description: 'Non-marking badminton shoes', colors: ['#FFFFFF', '#000000', '#FF0000'] },

  // Squash
  { name: 'Squash Racket', sport: 'Squash', category: 'Equipment', description: 'Squash racket', colors: ['#FFFFFF', '#000000', '#FF0000'] },
  { name: 'Squash Shirt', sport: 'Squash', category: 'Clothing', description: 'Lightweight squash shirt', colors: ['#FFFFFF', '#000000', '#FF0000'] },
  { name: 'Squash Shorts', sport: 'Squash', category: 'Clothing', description: 'Flexible squash shorts', colors: ['#000000', '#FFFFFF', '#FF0000'] },
  { name: 'Squash Shoes', sport: 'Squash', category: 'Footwear', description: 'Non-marking squash shoes', colors: ['#FFFFFF', '#000000', '#FF0000'] },

  // Racquetball
  { name: 'Racquetball Racket', sport: 'Racquetball', category: 'Equipment', description: 'Racquetball racket', colors: ['#FFFFFF', '#000000', '#FF0000'] },
  { name: 'Racquetball Shirt', sport: 'Racquetball', category: 'Clothing', description: 'Lightweight racquetball shirt', colors: ['#FFFFFF', '#000000', '#FF0000'] },
  { name: 'Racquetball Shorts', sport: 'Racquetball', category: 'Clothing', description: 'Flexible racquetball shorts', colors: ['#000000', '#FFFFFF', '#FF0000'] },
  { name: 'Racquetball Shoes', sport: 'Racquetball', category: 'Footwear', description: 'Non-marking racquetball shoes', colors: ['#FFFFFF', '#000000', '#FF0000'] },

  // Billiards
  { name: 'Billiards Shirt', sport: 'Billiards', category: 'Clothing', description: 'Comfortable billiards shirt', colors: ['#000000', '#FFFFFF', '#FF0000'] },
  { name: 'Billiards Gloves', sport: 'Billiards', category: 'Equipment', description: 'Grip enhancement gloves', colors: ['#000000', '#FFFFFF', '#FF0000'] },
  { name: 'Billiards Chalk', sport: 'Billiards', category: 'Equipment', description: 'Cue tip chalk', colors: ['#FFFFFF', '#000000', '#FF0000'] },
  { name: 'Billiards Cue', sport: 'Billiards', category: 'Equipment', description: 'Billiards cue stick', colors: ['#8B4513', '#000000', '#FFFFFF'] },

  // Chess
  { name: 'Chess Shirt', sport: 'Chess', category: 'Clothing', description: 'Comfortable chess shirt', colors: ['#000000', '#FFFFFF', '#FF0000'] },
  { name: 'Chess Clock', sport: 'Chess', category: 'Equipment', description: 'Tournament chess clock', colors: ['#000000', '#FFFFFF', '#FF0000'] },
  { name: 'Chess Set', sport: 'Chess', category: 'Equipment', description: 'Tournament chess set', colors: ['#FFFFFF', '#000000', '#8B4513'] },
  { name: 'Chess Board', sport: 'Chess', category: 'Equipment', description: 'Standard chess board', colors: ['#FFFFFF', '#000000', '#8B4513'] },
];
