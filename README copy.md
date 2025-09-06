<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/temp/1

## Run Locally

**Prerequisites:**  Node.js

1. Install dependencies:
   `npm install`

2. Set up environment variables in `.env.local`:
   ```bash
   # Google Gemini API Key
   API_KEY=your_gemini_api_key_here
   
   # FAL AI API Key
   FAL_KEY=your_fal_api_key_here
   
   # Backblaze B2 Configuration
   B2_ENDPOINT=https://s3.us-east-005.backblazeb2.com
   B2_REGION=us-east-005
   B2_BUCKET=printeregg
   B2_BUCKET_ID=7b8297d8647555379c880a14
   B2_KEY_ID=005b2784557c8a40000000036
   B2_APP_KEY=REDACTED_SECRET
   B2_PUBLIC_URL=https://f005.backblazeb2.com/file/printeregg
   
   # Redis Configuration (required for job queue)
   REDIS_URL=redis://:MyStrongPassword123!@108.175.14.173:6379
   ```

**Note**: Your Redis server (v6.0.16) is compatible with BullMQ. While Redis 6.2.0+ is recommended for optimal performance, your current version works perfectly fine.

3. Run the app:
   `npm run dev`

## Features

- **Music Video Generation**: Upload your photo and select an instrument to create AI-generated music video thumbnails
- **Video with Sound**: Generate animated videos with sound effects using FAL AI
- **Object Storage**: All generated content is stored in Backblaze B2 for fast, reliable access
- **Job Queue System**: Uses BullMQ with Redis for reliable, scalable background processing
- **Real-time Progress**: Track job progress with live updates and status indicators
- **History Tracking**: View your previous music video creations and usage statistics

## Architecture

The app uses a distributed job queue system with the following workflow:

1. **Thumbnail Generation**: Creates music video thumbnail using Gemini AI
2. **Video Generation**: Converts thumbnail to animated video using FAL AI
3. **Sound Effects**: Adds musical sound effects to the video using FAL AI
4. **Storage**: Uploads final content to Backblaze B2 for fast access

Each step runs as a separate job in the queue, allowing for:
- **Scalability**: Multiple jobs can run concurrently
- **Reliability**: Failed jobs can be retried automatically
- **Monitoring**: Real-time progress tracking and error handling
- **Performance**: Non-blocking API responses
