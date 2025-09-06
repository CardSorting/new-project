
export type SportCategory = 'Team Sports' | 'Individual Sports' | 'Combat Sports' | 'Water Sports' | 'Winter Sports' | 'Extreme Sports';

export interface Sport {
  name: string;
  emoji: string;
  category: SportCategory;
  imageUrl?: string; // Stock image URL from CDN
}

export interface Team {
  name: string;
  sport: string;
  league?: string;
  colors: string[];
  logoUrl?: string;
}

export interface PlayerInfo {
  name: string;
  jerseyNumber?: number;
  position?: string;
}

export interface GeneratedResult {
  image: string; // base64 data URL
  text?: string; // Optional description text
  userPhoto?: string; // User's uploaded photo (base64)
  videoUrl?: string; // URL of generated video with sound effects
  playerInfo?: PlayerInfo; // Player information for the sport card
  selectedSport?: Sport; // Selected sport
  selectedTeam?: Team; // Selected team
}


export interface SavedSportCard {
  id: number;
  sport_name: string;
  sport_emoji: string;
  sport_category: string;
  team_name?: string;
  team_league?: string;
  player_name: string;
  jersey_number?: number;
  position?: string;
  generated_text: string;
  generated_image: string;
  generated_video?: string;
  created_at: string;
}

export interface UsageStats {
  id: number;
  sport_name: string;
  usage_count: number;
  last_used_at: string;
}
