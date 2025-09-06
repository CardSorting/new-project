import { recoverActiveJobs } from './services/queueService';
import { JobPersistenceService } from './services/jobPersistenceService';

let isInitialized = false;

export async function initializeServer(): Promise<void> {
  if (isInitialized) {
    return;
  }

  try {
    console.log('Initializing server...');
    
    // Clean up old jobs first
    const cleanedCount = await JobPersistenceService.cleanupOldJobs();
    console.log(`Cleaned up ${cleanedCount} old job records`);
    
    // Recover active jobs
    await recoverActiveJobs();
    
    // Set up periodic cleanup (every hour)
    setInterval(async () => {
      try {
        const cleanedCount = await JobPersistenceService.cleanupOldJobs();
        if (cleanedCount > 0) {
          console.log(`Periodic cleanup: removed ${cleanedCount} old job records`);
        }
      } catch (error) {
        console.error('Periodic cleanup failed:', error);
      }
    }, 60 * 60 * 1000); // 1 hour
    
    isInitialized = true;
    console.log('Server initialization completed');
  } catch (error) {
    console.error('Server initialization failed:', error);
    throw error;
  }
}

// Auto-initialize when this module is imported
initializeServer().catch(console.error);
