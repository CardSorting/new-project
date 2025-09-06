import { NextRequest, NextResponse } from 'next/server';
import { recoverActiveJobs } from '@/lib/services/queueService';
import { JobPersistenceService } from '@/lib/services/jobPersistenceService';
import '@/lib/serverInit'; // Initialize server on first import

// GET - Get all jobs or jobs by combination ID
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const combinationId = searchParams.get('combinationId');
    const stats = searchParams.get('stats');

    if (stats === 'true') {
      // Return job statistics
      const jobStats = await JobPersistenceService.getJobStats();
      return NextResponse.json(jobStats);
    }

    if (combinationId) {
      // Get jobs for specific combination
      const jobs = await JobPersistenceService.getJobsByCombinationId(parseInt(combinationId));
      return NextResponse.json(jobs);
    } else {
      // Get all active jobs
      const activeJobs = await JobPersistenceService.getActiveJobs();
      return NextResponse.json(activeJobs);
    }
  } catch (error) {
    console.error('Error fetching jobs:', error);
    return NextResponse.json({ error: 'Failed to fetch jobs' }, { status: 500 });
  }
}

// POST - Recover active jobs (admin endpoint)
export async function POST(request: NextRequest) {
  try {
    const { action } = await request.json();

    if (action === 'recover') {
      await recoverActiveJobs();
      return NextResponse.json({ message: 'Job recovery initiated' });
    }

    if (action === 'cleanup') {
      const cleanedCount = await JobPersistenceService.cleanupOldJobs();
      return NextResponse.json({ message: `Cleaned up ${cleanedCount} old jobs` });
    }

    return NextResponse.json({ error: 'Invalid action' }, { status: 400 });
  } catch (error) {
    console.error('Error processing job action:', error);
    return NextResponse.json({ error: 'Failed to process job action' }, { status: 500 });
  }
}

// DELETE - Delete a specific job
export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const jobId = searchParams.get('jobId');

    if (!jobId) {
      return NextResponse.json({ error: 'Job ID is required' }, { status: 400 });
    }

    const deleted = await JobPersistenceService.deleteJob(jobId);
    
    if (!deleted) {
      return NextResponse.json({ error: 'Job not found' }, { status: 404 });
    }

    return NextResponse.json({ message: 'Job deleted successfully' });
  } catch (error) {
    console.error('Error deleting job:', error);
    return NextResponse.json({ error: 'Failed to delete job' }, { status: 500 });
  }
}
