import { NextRequest, NextResponse } from 'next/server';
import * as fs from "node:fs";
import * as path from "node:path";
import db from '@/lib/database';
import { uploadBase64ImageToB2, downloadAndUploadToB2, generateFileName } from '@/lib/services/storageService';
import { startMusicVideoWorkflow } from '@/lib/services/queueService';
import { generateMusicVideoThumbnail } from '@/lib/services/falService';
import type { Instrument, SavedCombination, GeneratedResult } from '@/lib/types';

// FAL configuration is now handled in queueService.ts

// Helper function to load and convert image to base64
const loadImageAsBase64 = (imagePath: string): string => {
  try {
    // Handle both local paths and URLs
    if (imagePath.startsWith('/instruments/')) {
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

const generateMusicVideoThumbnailOnly = async (
  instrument: Instrument, 
  userPhoto?: string
): Promise<GeneratedResult> => {
  try {
    if (!userPhoto) {
      throw new Error('User photo is required for music video generation');
    }

    // Generate the music video thumbnail using FAL AI
    console.log('Generating music video thumbnail...');
    const thumbnailImageUrl = await generateMusicVideoThumbnail(instrument, userPhoto);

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
    console.error('Error in generateMusicVideoThumbnailOnly:', error);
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
    const combinations = stmt.all() as SavedCombination[];
    
    return NextResponse.json({ combinations });
  } catch (error) {
    console.error('Error fetching combinations:', error);
    return NextResponse.json(
      { error: 'Failed to fetch combinations' },
      { status: 500 }
    );
  }
}

// POST - Create new music video
export async function POST(request: NextRequest) {
  try {
    const { instrument, userPhoto } = await request.json() as {
      instrument: Instrument;
      userPhoto?: string;
    };

    if (!instrument) {
      return NextResponse.json(
        { error: 'Instrument is required' },
        { status: 400 }
      );
    }

    if (!userPhoto) {
      return NextResponse.json(
        { error: 'User photo is required for music video generation' },
        { status: 400 }
      );
    }

    // Generate thumbnail and text immediately
    const result = await generateMusicVideoThumbnailOnly(instrument, userPhoto);

    // Save to database
    const stmt = db.prepare(`
      INSERT INTO combinations (
        instrument1_name, instrument1_emoji, instrument1_category,
        instrument2_name, instrument2_emoji, instrument2_category,
        generated_text, generated_image, generated_video
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const info = stmt.run(
      instrument.name, instrument.emoji, instrument.category,
      'Music Video', '🎬', 'Video',
      result.text || '', result.image, null
    );

    // Update usage stats
    updateUsageStats(instrument.name);

    // Return the result immediately
    return NextResponse.json({
      id: info.lastInsertRowid,
      image: result.image,
      text: result.text,
      userPhoto: result.userPhoto,
      instrument,
      status: 'thumbnail_complete'
    });

  } catch (error) {
    console.error('Error creating music video:', error);
    return NextResponse.json(
      { error: 'Failed to create music video' },
      { status: 500 }
    );
  }
}

function updateUsageStats(instrumentName: string) {
  const updateStmt = db.prepare(`
    INSERT INTO usage_stats (instrument_name, usage_count, last_used_at)
    VALUES (?, 1, CURRENT_TIMESTAMP)
    ON CONFLICT(instrument_name) DO UPDATE SET
      usage_count = usage_count + 1,
      last_used_at = CURRENT_TIMESTAMP
  `);
  updateStmt.run(instrumentName);
}