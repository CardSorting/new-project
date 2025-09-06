import { NextRequest, NextResponse } from 'next/server';
import { downloadAndUploadToB2, generateFileName } from '@/lib/services/storageService';
import { startVideoGenerationWorkflow } from '@/lib/services/queueService';
import db from '@/lib/database';
import '@/lib/serverInit'; // Initialize server on first import

// FAL configuration is now handled in queueService.ts

// All FAL API calls are now handled through Redis queues in queueService.ts

// POST - Generate video from existing thumbnail
export async function POST(request: NextRequest) {
  try {
    const { combinationId, imageUrl } = await request.json() as {
      combinationId: number;
      imageUrl: string;
    };

    if (!combinationId || !imageUrl) {
      return NextResponse.json(
        { error: 'combinationId and imageUrl are required' },
        { status: 400 }
      );
    }

    // Start the video generation workflow using job queues
    const jobId = await startVideoGenerationWorkflow(combinationId, imageUrl);

    // Return the job ID for tracking
    return NextResponse.json({
      jobId,
      status: 'video_generation_started'
    });

  } catch (error) {
    console.error('Error generating video:', error);
    return NextResponse.json(
      { error: 'Failed to generate video' },
      { status: 500 }
    );
  }
}
