import type { Sport, SportCategory } from '../types';

export const SPORT_CATEGORIES: SportCategory[] = [
  'Team Sports', 
  'Summer Sports', 
  'Indoor Sports', 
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

  // Summer Sports (Outdoor individual sports)
  { name: 'Golf', emoji: '⛳', category: 'Summer Sports' },
  { name: 'Running', emoji: '🏃', category: 'Summer Sports' },
  { name: 'Cycling', emoji: '🚴', category: 'Summer Sports' },
  { name: 'Track & Field', emoji: '🏃‍♂️', category: 'Summer Sports' },
  { name: 'Archery', emoji: '🏹', category: 'Summer Sports' },
  { name: 'Triathlon', emoji: '🏊‍♂️', category: 'Summer Sports' },
  { name: 'Marathon', emoji: '🏃‍♀️', category: 'Summer Sports' },
  { name: 'Long Jump', emoji: '🏃‍♂️', category: 'Summer Sports' },
  { name: 'High Jump', emoji: '🏃‍♂️', category: 'Summer Sports' },
  { name: 'Pole Vault', emoji: '🏃‍♂️', category: 'Summer Sports' },

  // Indoor Sports
  { name: 'Gymnastics', emoji: '🤸', category: 'Indoor Sports' },
  { name: 'Weightlifting', emoji: '🏋️', category: 'Indoor Sports' },
  { name: 'Bowling', emoji: '🎳', category: 'Indoor Sports' },
  { name: 'Darts', emoji: '🎯', category: 'Indoor Sports' },
  { name: 'Table Tennis', emoji: '🏓', category: 'Indoor Sports' },
  { name: 'Badminton', emoji: '🏸', category: 'Indoor Sports' },
  { name: 'Squash', emoji: '🏓', category: 'Indoor Sports' },
  { name: 'Racquetball', emoji: '🏓', category: 'Indoor Sports' },
  { name: 'Billiards', emoji: '🎱', category: 'Indoor Sports' },
  { name: 'Chess', emoji: '♟️', category: 'Indoor Sports' },

  // Combat Sports
  { name: 'Boxing', emoji: '🥊', category: 'Combat Sports' },
  { name: 'Wrestling', emoji: '🤼', category: 'Combat Sports' },
  { name: 'MMA', emoji: '🥋', category: 'Combat Sports' },
  { name: 'Karate', emoji: '🥋', category: 'Combat Sports' },
  { name: 'Judo', emoji: '🥋', category: 'Combat Sports' },
  { name: 'Taekwondo', emoji: '🥋', category: 'Combat Sports' },
  { name: 'Fencing', emoji: '🤺', category: 'Combat Sports' },
  { name: 'Muay Thai', emoji: '🥊', category: 'Combat Sports' },
  { name: 'Brazilian Jiu-Jitsu', emoji: '🥋', category: 'Combat Sports' },
  { name: 'Kickboxing', emoji: '🥊', category: 'Combat Sports' },

  // Water Sports
  { name: 'Swimming', emoji: '🏊', category: 'Water Sports' },
  { name: 'Surfing', emoji: '🏄', category: 'Water Sports' },
  { name: 'Sailing', emoji: '⛵', category: 'Water Sports' },
  { name: 'Rowing', emoji: '🚣', category: 'Water Sports' },
  { name: 'Water Polo', emoji: '🤽', category: 'Water Sports' },
  { name: 'Diving', emoji: '🤽‍♂️', category: 'Water Sports' },
  { name: 'Kayaking', emoji: '🛶', category: 'Water Sports' },
  { name: 'Canoeing', emoji: '🛶', category: 'Water Sports' },
  { name: 'Water Skiing', emoji: '🏄‍♂️', category: 'Water Sports' },
  { name: 'Wakeboarding', emoji: '🏄‍♂️', category: 'Water Sports' },

  // Winter Sports
  { name: 'Skiing', emoji: '🎿', category: 'Winter Sports' },
  { name: 'Snowboarding', emoji: '🏂', category: 'Winter Sports' },
  { name: 'Ice Skating', emoji: '⛸️', category: 'Winter Sports' },
  { name: 'Curling', emoji: '🥌', category: 'Winter Sports' },
  { name: 'Bobsledding', emoji: '🛷', category: 'Winter Sports' },
  { name: 'Luge', emoji: '🛷', category: 'Winter Sports' },
  { name: 'Ice Hockey', emoji: '🏒', category: 'Winter Sports' },
  { name: 'Figure Skating', emoji: '⛸️', category: 'Winter Sports' },
  { name: 'Speed Skating', emoji: '⛸️', category: 'Winter Sports' },
  { name: 'Cross-Country Skiing', emoji: '🎿', category: 'Winter Sports' },

  // Extreme Sports
  { name: 'Skateboarding', emoji: '🛹', category: 'Extreme Sports' },
  { name: 'BMX', emoji: '🚲', category: 'Extreme Sports' },
  { name: 'Rock Climbing', emoji: '🧗', category: 'Extreme Sports' },
  { name: 'Paragliding', emoji: '🪂', category: 'Extreme Sports' },
  { name: 'Bungee Jumping', emoji: '🪂', category: 'Extreme Sports' },
  { name: 'Motocross', emoji: '🏍️', category: 'Extreme Sports' },
  { name: 'Skydiving', emoji: '🪂', category: 'Extreme Sports' },
  { name: 'Base Jumping', emoji: '🪂', category: 'Extreme Sports' },
  { name: 'Wingsuit Flying', emoji: '🪂', category: 'Extreme Sports' },
  { name: 'Free Solo Climbing', emoji: '🧗', category: 'Extreme Sports' },
];
