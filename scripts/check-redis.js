#!/usr/bin/env node

const IORedis = require('ioredis');

async function checkRedis() {
  console.log('🔍 Checking Redis connection...');
  
  const redisConfig = {
    maxRetriesPerRequest: null, // Required by BullMQ
    enableReadyCheck: true,
    lazyConnect: true,
    connectTimeout: 5000,
    commandTimeout: 3000,
  };

  // The REDIS_URL already includes authentication, so we don't need to add password separately
  const redis = new IORedis(process.env.REDIS_URL || 'redis://localhost:6379', redisConfig);

  try {
    await redis.ping();
    console.log('✅ Redis is running and accessible!');
    
    // Test basic operations
    await redis.set('test-key', 'test-value', 'EX', 10);
    const value = await redis.get('test-key');
    console.log('✅ Redis read/write operations working');
    
    await redis.del('test-key');
    console.log('✅ Redis cleanup working');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Redis connection failed:', error.message);
    console.log('\n📋 To fix this issue:');
    console.log('1. Install Redis:');
    console.log('   - macOS: brew install redis');
    console.log('   - Ubuntu: sudo apt-get install redis-server');
    console.log('   - Windows: Download from https://redis.io/download');
    console.log('\n2. Start Redis:');
    console.log('   - macOS: brew services start redis');
    console.log('   - Ubuntu: sudo systemctl start redis-server');
    console.log('   - Windows: redis-server');
    console.log('\n3. Or use Docker:');
    console.log('   docker run -d -p 6379:6379 redis:alpine');
    console.log('\n4. If Redis requires authentication:');
    console.log('   Set REDIS_PASSWORD environment variable');
    console.log('\n5. Set REDIS_URL environment variable if using a different host/port');
    console.log('\n6. The app will work without Redis (using fallback storage) but job progress may be lost on restart');
    
    process.exit(1);
  } finally {
    await redis.disconnect();
  }
}

checkRedis();
