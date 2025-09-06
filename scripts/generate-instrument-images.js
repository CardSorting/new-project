const { GoogleGenAI } = require("@google/genai");
const fs = require("fs");
const path = require("path");

// Load environment variables
require('dotenv').config({ path: '.env.local' });

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.error("API_KEY environment variable is not set.");
  process.exit(1);
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

// List of instruments to generate images for
const instruments = [
  'Acoustic Guitar',
  'Violin', 
  'Banjo',
  'Cello',
  'Harp',
  'Ukulele',
  'Double Bass',
  'Sitar',
  'Mandolin',
  'Viola',
  'Lute',
  'Koto',
  'Piano',
  'Accordion',
  'Pipe Organ',
  'Harpsichord',
  'Melodica',
  'Celesta',
  'Electric Piano',
  'Drum Kit',
  'Conga Drum',
  'Maracas',
  'Bongos',
  'Tambourine',
  'Cymbals',
  'Xylophone',
  'Gong',
  'Triangle',
  'Steel Drums',
  'Cowbell',
  'Castanets',
  'Saxophone',
  'Trumpet',
  'French Horn',
  'Pan Flute',
  'Clarinet',
  'Trombone',
  'Harmonica',
  'Bagpipes',
  'Tuba',
  'Flute',
  'Oboe',
  'Didgeridoo',
  'Electric Guitar',
  'Synthesizer',
  'DJ Mixer',
  'Drum Machine',
  'Theremin',
  'Sampler',
  'Vocoder',
  'Keytar',
  'Microphone',
  'Megaphone',
  'Beatboxing',
  'Yodeling',
  'Opera Singing',
  'Whistling'
];

async function generateInstrumentImage(instrumentName) {
  try {
    console.log(`Generating image for ${instrumentName}...`);
    
    const prompt = `A high-quality, photorealistic image of a ${instrumentName}. The instrument should be the main focus, captured in a clean, neutral studio background. The image should be square (1:1 aspect ratio) and showcase the instrument clearly and professionally.`;
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image-preview',
      contents: prompt,
    });

    const imagePart = response.candidates?.[0]?.content?.parts?.find(part => part.inlineData);
    
    if (!imagePart?.inlineData?.data) {
      throw new Error(`No image generated for ${instrumentName}`);
    }
    
    // Convert base64 to buffer and save
    const imageBuffer = Buffer.from(imagePart.inlineData.data, 'base64');
    const filename = `${instrumentName.toLowerCase().replace(/\s+/g, '-')}.png`;
    const filepath = path.join(__dirname, '..', 'public', 'instruments', filename);
    
    // Create directory if it doesn't exist
    const dir = path.dirname(filepath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    
    fs.writeFileSync(filepath, imageBuffer);
    console.log(`✅ Saved ${instrumentName} image to ${filepath}`);
    
    return `/instruments/${filename}`;
  } catch (error) {
    console.error(`❌ Error generating image for ${instrumentName}:`, error.message);
    return null;
  }
}

async function generateAllImages() {
  console.log("🎵 Starting instrument image generation...");
  
  const results = {};
  let successCount = 0;
  
  for (const instrument of instruments) {
    const imagePath = await generateInstrumentImage(instrument);
    if (imagePath) {
      results[instrument] = imagePath;
      successCount++;
    }
    
    // Add a small delay to avoid rate limiting
    await new Promise(resolve => setTimeout(resolve, 1000));
  }
  
  console.log(`\n🎉 Generated ${successCount}/${instruments.length} instrument images!`);
  
  // Save the results to a JSON file
  const resultsPath = path.join(__dirname, '..', 'public', 'instruments', 'image-mapping.json');
  fs.writeFileSync(resultsPath, JSON.stringify(results, null, 2));
  console.log(`📝 Saved image mapping to ${resultsPath}`);
  
  return results;
}

// Run the script
generateAllImages().catch(console.error);
