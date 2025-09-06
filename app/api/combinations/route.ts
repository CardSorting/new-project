import { NextRequest, NextResponse } from 'next/server';
import * as fs from "node:fs";
import * as path from "node:path";
import db from '@/lib/database';
import { uploadBase64ImageToB2, downloadAndUploadToB2, generateFileName } from '@/lib/services/storageService';
import { startMusicVideoWorkflow } from '@/lib/services/queueService';
import { generateSportsCard } from '@/lib/services/falService';
import type { Sport, SavedSportCard, GeneratedResult } from '@/lib/types';

// FAL configuration is now handled in queueService.ts

// Helper function to load and convert image to base64
const loadImageAsBase64 = (imagePath: string): string => {
  try {
    // Handle both local paths and URLs
    if (imagePath.startsWith('/sports/')) {
      // Local image path - read from public directory
      const fullPath = path.join(process.cwd(), 'public', imagePath);
      const imageData = fs.readFileSync(fullPath);
      return imageData.toString('base64');
    } else if (imagePath.startsWith('http')) {
      // For external URLs, we'll need to fetch them
      // For now, we'll skip external images and use text description
      throw new Error('External images not supported in this context');
    } else {
      throw new Error(`Unsupported image path: ${imagePath}`);
    }
  } catch (error) {
    console.warn(`Failed to load image ${imagePath}:`, error);
    throw error;
  }
};

// All FAL API calls are now handled through Redis queues in queueService.ts

const generateSportsCardOnly = async (
  sport: Sport, 
  userPhoto?: string,
  playerInfo?: {name: string; jerseyNumber?: number; teamName?: string}
): Promise<GeneratedResult> => {
  try {
    if (!userPhoto) {
      throw new Error('User photo is required for sports video generation');
    }

    // Generate the sports card using FAL AI
    console.log('Generating sports card...');
    const thumbnailImageUrl = await generateSportsCard(
      sport, 
      userPhoto, 
      playerInfo?.name, 
      playerInfo?.jerseyNumber, 
      playerInfo?.teamName
    );

    // Upload thumbnail to B2
    console.log('Uploading thumbnail to B2...');
    const thumbnailFileName = generateFileName('thumbnail', 'png');
    const thumbnailB2Url = await downloadAndUploadToB2(thumbnailImageUrl, thumbnailFileName, 'image/png');

    return {
      image: thumbnailB2Url,
      userPhoto,
      videoUrl: undefined, // No video generated yet
    };
  } catch (error) {
    console.error('Error in generateSportsCardOnly:', error);
    throw error;
  }
};

// GET - Retrieve saved combinations
export async function GET() {
  try {
    const stmt = db.prepare(`
      SELECT * FROM combinations 
      ORDER BY created_at DESC 
      LIMIT 50
    `);
    const combinations = stmt.all() as SavedSportCard[];
    
    return NextResponse.json({ combinations });
  } catch (error) {
    console.error('Error fetching combinations:', error);
    return NextResponse.json(
      { error: 'Failed to fetch combinations' },
      { status: 500 }
    );
  }
}

// POST - Create new sports video
export async function POST(request: NextRequest) {
  try {
    const { sport, userPhoto, playerInfo } = await request.json() as {
      sport: Sport;
      userPhoto?: string;
      playerInfo?: {name: string; jerseyNumber?: number; teamName?: string};
    };

    if (!sport) {
      return NextResponse.json(
        { error: 'Sport is required' },
        { status: 400 }
      );
    }

    if (!userPhoto) {
      return NextResponse.json(
        { error: 'User photo is required for sports video generation' },
        { status: 400 }
      );
    }

    // Generate sports card and text immediately
    const result = await generateSportsCardOnly(sport, userPhoto, playerInfo);

    // Save to database
    const stmt = db.prepare(`
      INSERT INTO combinations (
        sport_name, sport_emoji, sport_category, user_photo,
        player_name, jersey_number, team_name,
        generated_text, generated_image, generated_video
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const info = stmt.run(
      sport.name, sport.emoji, sport.category, userPhoto,
      playerInfo?.name || '', playerInfo?.jerseyNumber || null, playerInfo?.teamName || null,
      result.text || '', result.image, null
    );

    // Update usage stats
    updateUsageStats(sport.name);

    // Return the result immediately
    return NextResponse.json({
      id: info.lastInsertRowid,
      image: result.image,
      text: result.text,
      userPhoto: result.userPhoto,
      sport,
      status: 'thumbnail_complete'
    });

  } catch (error) {
    console.error('Error creating sports video:', error);
    return NextResponse.json(
      { error: 'Failed to create sports video' },
      { status: 500 }
    );
  }
}

function updateUsageStats(sportName: string) {
  const updateStmt = db.prepare(`
    INSERT INTO usage_stats (sport_name, usage_count, last_used_at)
    VALUES (?, 1, CURRENT_TIMESTAMP)
    ON CONFLICT(sport_name) DO UPDATE SET
      usage_count = usage_count + 1,
      last_used_at = CURRENT_TIMESTAMP
  `);
  updateStmt.run(sportName);
}