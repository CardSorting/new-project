import type { Sport, SportCategory } from '../types';

export const SPORT_CATEGORIES: SportCategory[] = [
  'Team Sports', 
  'Individual Sports', 
  'Combat Sports', 
  'Water Sports', 
  'Winter Sports', 
  'Extreme Sports'
];

export const SPORTS: Sport[] = [
  // Team Sports
  { name: 'Football', emoji: '🏈', category: 'Team Sports' },
  { name: 'Soccer', emoji: '⚽', category: 'Team Sports' },
  { name: 'Basketball', emoji: '🏀', category: 'Team Sports' },
  { name: 'Baseball', emoji: '⚾', category: 'Team Sports' },
  { name: 'Hockey', emoji: '🏒', category: 'Team Sports' },
  { name: 'Volleyball', emoji: '🏐', category: 'Team Sports' },
  { name: 'Tennis', emoji: '🎾', category: 'Team Sports' },
  { name: 'Cricket', emoji: '🏏', category: 'Team Sports' },
  { name: 'Rugby', emoji: '🏉', category: 'Team Sports' },
  { name: 'Lacrosse', emoji: '🥍', category: 'Team Sports' },

  // Individual Sports
  { name: 'Golf', emoji: '⛳', category: 'Individual Sports' },
  { name: 'Swimming', emoji: '🏊', category: 'Individual Sports' },
  { name: 'Running', emoji: '🏃', category: 'Individual Sports' },
  { name: 'Cycling', emoji: '🚴', category: 'Individual Sports' },
  { name: 'Gymnastics', emoji: '🤸', category: 'Individual Sports' },
  { name: 'Track & Field', emoji: '🏃‍♂️', category: 'Individual Sports' },
  { name: 'Weightlifting', emoji: '🏋️', category: 'Individual Sports' },
  { name: 'Archery', emoji: '🏹', category: 'Individual Sports' },
  { name: 'Bowling', emoji: '🎳', category: 'Individual Sports' },
  { name: 'Darts', emoji: '🎯', category: 'Individual Sports' },

  // Combat Sports
  { name: 'Boxing', emoji: '🥊', category: 'Combat Sports' },
  { name: 'Wrestling', emoji: '🤼', category: 'Combat Sports' },
  { name: 'MMA', emoji: '🥋', category: 'Combat Sports' },
  { name: 'Karate', emoji: '🥋', category: 'Combat Sports' },
  { name: 'Judo', emoji: '🥋', category: 'Combat Sports' },
  { name: 'Taekwondo', emoji: '🥋', category: 'Combat Sports' },
  { name: 'Fencing', emoji: '🤺', category: 'Combat Sports' },

  // Water Sports
  { name: 'Surfing', emoji: '🏄', category: 'Water Sports' },
  { name: 'Sailing', emoji: '⛵', category: 'Water Sports' },
  { name: 'Rowing', emoji: '🚣', category: 'Water Sports' },
  { name: 'Water Polo', emoji: '🤽', category: 'Water Sports' },
  { name: 'Diving', emoji: '🤽‍♂️', category: 'Water Sports' },
  { name: 'Kayaking', emoji: '🛶', category: 'Water Sports' },

  // Winter Sports
  { name: 'Skiing', emoji: '🎿', category: 'Winter Sports' },
  { name: 'Snowboarding', emoji: '🏂', category: 'Winter Sports' },
  { name: 'Ice Skating', emoji: '⛸️', category: 'Winter Sports' },
  { name: 'Curling', emoji: '🥌', category: 'Winter Sports' },
  { name: 'Bobsledding', emoji: '🛷', category: 'Winter Sports' },
  { name: 'Luge', emoji: '🛷', category: 'Winter Sports' },

  // Extreme Sports
  { name: 'Skateboarding', emoji: '🛹', category: 'Extreme Sports' },
  { name: 'BMX', emoji: '🚲', category: 'Extreme Sports' },
  { name: 'Rock Climbing', emoji: '🧗', category: 'Extreme Sports' },
  { name: 'Paragliding', emoji: '🪂', category: 'Extreme Sports' },
  { name: 'Bungee Jumping', emoji: '🪂', category: 'Extreme Sports' },
  { name: 'Motocross', emoji: '🏍️', category: 'Extreme Sports' },
];
