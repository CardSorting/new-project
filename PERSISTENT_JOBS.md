# Persistent Job System

This document explains how the persistent job system works to allow video generation requests to continue running even when users navigate away from the application.

## Overview

The persistent job system ensures that long-running video generation tasks (which can take up to 10 minutes) continue processing even if:
- Users navigate away from the page
- Users close their browser
- The server restarts
- Network connections are lost

## Architecture

### 1. Database Persistence
- **Jobs Table**: Stores job metadata, status, progress, and results
- **Combinations Table**: Links jobs to specific user combinations
- **Automatic Cleanup**: Old completed/failed jobs are automatically cleaned up after 24 hours

### 2. Multi-Layer Storage
The system uses a three-tier approach for job progress tracking:
1. **Redis** (fast access, temporary)
2. **SQLite Database** (persistent, reliable)
3. **In-Memory Fallback** (when Redis is unavailable)

### 3. Job Recovery
- **Server Startup**: Automatically recovers active jobs when the server starts
- **Client Recovery**: Frontend checks for existing jobs when the page loads
- **State Persistence**: User state is saved in localStorage for seamless recovery

## Key Components

### JobPersistenceService
Located in `lib/services/jobPersistenceService.ts`, this service provides:
- `createJob()`: Create a new persistent job record
- `updateJobProgress()`: Update job status and progress
- `getJobProgress()`: Retrieve job information
- `getActiveJobs()`: Get all pending/processing jobs
- `cleanupOldJobs()`: Remove old completed jobs
- `getJobStats()`: Get job statistics

### Enhanced Queue Service
The `queueService.ts` has been updated to:
- Create persistent job records when starting workflows
- Update both Redis and database on progress changes
- Check database as fallback when Redis is unavailable
- Provide job recovery functionality

### Server Initialization
The `serverInit.ts` module:
- Runs job recovery on server startup
- Sets up periodic cleanup of old jobs
- Ensures the system is ready to handle persistent jobs

## API Endpoints

### GET /api/jobs/[jobId]
Retrieves job progress, checking Redis first, then database.

### GET /api/jobs
- `?combinationId=X`: Get jobs for a specific combination
- `?stats=true`: Get job statistics
- No params: Get all active jobs

### POST /api/jobs
- `{ "action": "recover" }`: Manually trigger job recovery
- `{ "action": "cleanup" }`: Manually trigger cleanup

### DELETE /api/jobs?jobId=X
Delete a specific job.

## Frontend Integration

### State Persistence
The frontend automatically:
- Saves current state to localStorage
- Restores state when the page loads
- Checks for existing active jobs
- Resumes job monitoring if a job is found

### User Experience
- Users can navigate away and return to see their job progress
- No need to restart video generation if the page is refreshed
- Seamless recovery of interrupted workflows

## Job Lifecycle

1. **Creation**: Job is created in database when video generation starts
2. **Processing**: Progress updates are saved to both Redis and database
3. **Completion**: Final results are stored in database
4. **Recovery**: If interrupted, job can be resumed from database
5. **Cleanup**: Old jobs are automatically removed after 24 hours

## Testing

Run the test script to verify the system works:
```bash
node scripts/test-job-persistence.js
```

## Benefits

1. **Reliability**: Jobs continue even if users navigate away
2. **Recovery**: Server restarts don't lose active jobs
3. **User Experience**: Seamless continuation of long-running tasks
4. **Scalability**: System can handle multiple concurrent jobs
5. **Monitoring**: Full visibility into job status and progress

## Configuration

The system uses the existing Redis and SQLite configuration. No additional setup is required beyond the standard application setup.

## Monitoring

You can monitor job status through:
- API endpoints for programmatic access
- Database queries for direct inspection
- Server logs for debugging and monitoring
- Job statistics endpoint for overview

This persistent job system ensures that the 10-minute video generation process is robust and user-friendly, allowing users to start a video generation and return later to see the results.
