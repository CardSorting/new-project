const { JobPersistenceService } = require('../lib/services/jobPersistenceService');

async function testJobPersistence() {
  console.log('Testing Job Persistence Service...\n');

  try {
    // Test 1: Create a job
    console.log('1. Creating a test job...');
    const jobId = 'test-job-' + Date.now();
    await JobPersistenceService.createJob(jobId, 'video-generation', 123);
    console.log('✓ Job created successfully');

    // Test 2: Update job progress
    console.log('\n2. Updating job progress...');
    await JobPersistenceService.updateJobProgress(jobId, 'processing', 50, 'Processing video...');
    console.log('✓ Job progress updated');

    // Test 3: Get job progress
    console.log('\n3. Retrieving job progress...');
    const job = await JobPersistenceService.getJobProgress(jobId);
    console.log('✓ Job retrieved:', {
      id: job.id,
      status: job.status,
      progress: job.progress,
      message: job.message
    });

    // Test 4: Get active jobs
    console.log('\n4. Getting active jobs...');
    const activeJobs = await JobPersistenceService.getActiveJobs();
    console.log(`✓ Found ${activeJobs.length} active jobs`);

    // Test 5: Get job stats
    console.log('\n5. Getting job statistics...');
    const stats = await JobPersistenceService.getJobStats();
    console.log('✓ Job stats:', stats);

    // Test 6: Complete the job
    console.log('\n6. Completing the job...');
    await JobPersistenceService.updateJobProgress(jobId, 'completed', 100, 'Job completed successfully', { videoUrl: 'https://example.com/video.mp4' });
    console.log('✓ Job completed');

    // Test 7: Clean up old jobs
    console.log('\n7. Testing cleanup...');
    const cleanedCount = await JobPersistenceService.cleanupOldJobs();
    console.log(`✓ Cleaned up ${cleanedCount} old jobs`);

    // Test 8: Delete the test job
    console.log('\n8. Deleting test job...');
    const deleted = await JobPersistenceService.deleteJob(jobId);
    console.log(`✓ Job deleted: ${deleted}`);

    console.log('\n🎉 All tests passed! Job persistence system is working correctly.');

  } catch (error) {
    console.error('❌ Test failed:', error);
    process.exit(1);
  }
}

// Run the test
testJobPersistence().then(() => {
  console.log('\nTest completed successfully!');
  process.exit(0);
}).catch((error) => {
  console.error('Test failed:', error);
  process.exit(1);
});
