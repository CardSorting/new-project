import { NextRequest, NextResponse } from 'next/server';
import { getJobProgress } from '@/lib/services/queueService';
import { JobPersistenceService } from '@/lib/services/jobPersistenceService';
import '@/lib/serverInit'; // Initialize server on first import

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ jobId: string }> }
) {
  try {
    const { jobId } = await params;
    
    if (!jobId) {
      return NextResponse.json({ error: 'Job ID is required' }, { status: 400 });
    }

    // Try to get job progress from the queue service first
    let progress = await getJobProgress(jobId);
    
    // If not found, try to get from persistent storage
    if (!progress) {
      const persistentJob = await JobPersistenceService.getJobProgress(jobId);
      if (persistentJob) {
        progress = {
          jobId: persistentJob.id,
          status: persistentJob.status,
          progress: persistentJob.progress,
          message: persistentJob.message,
          result: persistentJob.result,
          error: persistentJob.error,
        };
      }
    }
    
    if (!progress) {
      return NextResponse.json({ error: 'Job not found' }, { status: 404 });
    }

    return NextResponse.json(progress);
  } catch (error) {
    console.error('Error fetching job progress:', error);
    return NextResponse.json({ error: 'Failed to fetch job progress' }, { status: 500 });
  }
}
