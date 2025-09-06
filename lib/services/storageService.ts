import B2 from 'backblaze-b2';

// Backblaze B2 configuration
const B2_ENDPOINT = process.env.B2_ENDPOINT;
const B2_REGION = process.env.B2_REGION;
const B2_BUCKET = process.env.B2_BUCKET;
const B2_BUCKET_ID = process.env.B2_BUCKET_ID;
const B2_KEY_ID = process.env.B2_KEY_ID;
const B2_APP_KEY = process.env.B2_APP_KEY;
const B2_PUBLIC_URL = process.env.B2_PUBLIC_URL;

// Initialize B2 client only if environment variables are available
let b2: B2 | null = null;

if (B2_KEY_ID && B2_APP_KEY && B2_BUCKET_ID) {
  b2 = new B2({
    applicationKeyId: B2_KEY_ID,
    applicationKey: B2_APP_KEY,
  });
}

// Authenticate with B2
let isAuthenticated = false;

const authenticate = async () => {
  if (!b2) {
    throw new Error('B2 client not initialized. Missing environment variables.');
  }
  
  if (!isAuthenticated) {
    try {
      await b2.authorize();
      isAuthenticated = true;
      console.log('B2 authentication successful');
    } catch (error) {
      console.error('B2 authentication failed:', error);
      throw new Error('Failed to authenticate with Backblaze B2');
    }
  }
};

// Upload a file to B2
export const uploadToB2 = async (
  fileBuffer: Buffer,
  fileName: string,
  contentType: string
): Promise<string> => {
  if (!b2 || !B2_BUCKET_ID) {
    throw new Error('B2 storage not configured. Missing environment variables.');
  }

  try {
    await authenticate();

    // Get upload URL
    const uploadUrlResponse = await b2.getUploadUrl({
      bucketId: B2_BUCKET_ID,
    });

    const { uploadUrl, authorizationToken } = uploadUrlResponse.data;

    // Upload the file
    const uploadResponse = await b2.uploadFile({
      uploadUrl,
      uploadAuthToken: authorizationToken,
      fileName: `music-videos/${fileName}`,
      data: fileBuffer,
      mime: contentType,
    });

    // Return the public URL
    const publicUrl = `${B2_PUBLIC_URL}/${uploadResponse.data.fileName}`;
    console.log(`File uploaded to B2: ${publicUrl}`);
    return publicUrl;
  } catch (error) {
    console.error('Error uploading to B2:', error);
    throw new Error(`Failed to upload file to B2: ${error}`);
  }
};

// Upload a base64 image to B2
export const uploadBase64ImageToB2 = async (
  base64Data: string,
  fileName: string
): Promise<string> => {
  try {
    // Remove data URL prefix if present
    const base64String = base64Data.includes(',') 
      ? base64Data.split(',')[1] 
      : base64Data;

    // Convert base64 to buffer
    const buffer = Buffer.from(base64String, 'base64');
    
    // Determine content type from base64 data
    const contentType = base64Data.startsWith('data:image/png') 
      ? 'image/png' 
      : base64Data.startsWith('data:image/jpeg') 
      ? 'image/jpeg' 
      : 'image/png'; // default

    return await uploadToB2(buffer, fileName, contentType);
  } catch (error) {
    console.error('Error uploading base64 image to B2:', error);
    throw error;
  }
};

// Download a file from URL and upload to B2
export const downloadAndUploadToB2 = async (
  url: string,
  fileName: string,
  contentType: string
): Promise<string> => {
  try {
    // Download the file
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Failed to download file: ${response.statusText}`);
    }

    const buffer = Buffer.from(await response.arrayBuffer());
    
    return await uploadToB2(buffer, fileName, contentType);
  } catch (error) {
    console.error('Error downloading and uploading to B2:', error);
    throw error;
  }
};

// Generate a unique filename
export const generateFileName = (prefix: string, extension: string): string => {
  const timestamp = Date.now();
  const random = Math.random().toString(36).substring(2, 8);
  return `${prefix}_${timestamp}_${random}.${extension}`;
};
