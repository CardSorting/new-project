import { fal } from "@fal-ai/client";
import type { Instrument, GeneratedResult } from "../types";

// Safely access environment variables to avoid "process is not defined" errors in the browser.
const FAL_KEY = typeof process !== 'undefined' ? process.env.FAL_KEY : undefined;

if (FAL_KEY) {
  fal.config({
    credentials: FAL_KEY,
  });
}

export const generateMusicVideo = async (
  instrument: Instrument, 
  userPhoto: string
): Promise<GeneratedResult> => {
  try {
    const response = await fetch('/api/combinations', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        instrument,
        userPhoto,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || 'Failed to generate music video');
    }

    const result = await response.json();
    // Extract just the generated result data, excluding the database ID and instrument objects
    return {
      image: result.image,
      text: result.text,
      userPhoto: result.userPhoto,
      videoUrl: result.videoUrl,
    };
  } catch (error) {
    console.error('Error in generateMusicVideo:', error);
    throw error;
  }
};

// Generate music video thumbnail using FAL AI nano-banana edit
export const generateMusicVideoThumbnail = async (
  instrument: Instrument,
  userPhoto: string
): Promise<string> => {
  if (!FAL_KEY) {
    throw new Error("FAL_KEY environment variable is not set.");
  }

  try {
    // Validate input
    if (!userPhoto) {
      throw new Error("User photo is required for thumbnail generation");
    }

    console.log("Generating thumbnail with FAL AI nano-banana/edit model");
    console.log("User photo length:", userPhoto.length);

    // Create dynamic prompt based on instrument type
    const getInstrumentSpecificPrompt = (instrument: Instrument): string => {
      const instrumentName = instrument.name.toLowerCase();
      
      // Define instrument-specific requirements
      const instrumentConfigs = {
        // Keyboard instruments - require sitting
        'piano': {
          posture: 'sitting at a piano bench',
          position: 'hands positioned over piano keys',
          atmosphere: 'elegant and classical setting'
        },
        'electric-piano': {
          posture: 'sitting at an electric piano',
          position: 'hands on the keyboard',
          atmosphere: 'modern studio or stage setting'
        },
        'harpsichord': {
          posture: 'sitting at a harpsichord',
          position: 'hands on the keyboard',
          atmosphere: 'classical or baroque setting'
        },
        'pipe-organ': {
          posture: 'sitting at an organ console',
          position: 'hands on multiple keyboards, feet on pedals',
          atmosphere: 'church or concert hall setting'
        },
        'celesta': {
          posture: 'sitting at a celesta',
          position: 'hands on the keyboard',
          atmosphere: 'orchestral or chamber music setting'
        },
        
        // Percussion instruments - require sitting
        'drum-kit': {
          posture: 'sitting on a drum stool',
          position: 'hands holding drumsticks, feet on pedals',
          atmosphere: 'dynamic stage or studio setting'
        },
        'drums': {
          posture: 'sitting on a drum stool',
          position: 'hands holding drumsticks',
          atmosphere: 'energetic performance setting'
        },
        'bongos': {
          posture: 'sitting with bongos between knees',
          position: 'hands playing the bongo drums',
          atmosphere: 'rhythmic and vibrant setting'
        },
        'conga-drum': {
          posture: 'standing or sitting with conga drum',
          position: 'hands playing the conga',
          atmosphere: 'latin or world music setting'
        },
        'steel-drums': {
          posture: 'standing at steel drums',
          position: 'hands holding mallets',
          atmosphere: 'caribbean or tropical setting'
        },
        'xylophone': {
          posture: 'standing at a xylophone',
          position: 'hands holding mallets',
          atmosphere: 'orchestral or marching band setting'
        },
        
        // String instruments - can be standing or sitting
        'guitar': {
          posture: 'standing or sitting with guitar',
          position: 'guitar held against body, hands on strings and neck',
          atmosphere: 'rock, folk, or acoustic setting'
        },
        'electric-guitar': {
          posture: 'standing with electric guitar',
          position: 'guitar strapped on, hands on strings and neck',
          atmosphere: 'rock stage or studio setting'
        },
        'acoustic-guitar': {
          posture: 'sitting or standing with acoustic guitar',
          position: 'guitar held naturally, hands on strings',
          atmosphere: 'intimate acoustic or folk setting'
        },
        'violin': {
          posture: 'standing with violin under chin',
          position: 'violin held between chin and shoulder, bow in hand',
          atmosphere: 'classical concert or chamber setting'
        },
        'viola': {
          posture: 'standing with viola under chin',
          position: 'viola held between chin and shoulder, bow in hand',
          atmosphere: 'orchestral or chamber music setting'
        },
        'cello': {
          posture: 'sitting with cello between knees',
          position: 'cello held between knees, bow in hand',
          atmosphere: 'classical concert hall setting'
        },
        'double-bass': {
          posture: 'standing with double bass',
          position: 'bass held upright, hands on strings and neck',
          atmosphere: 'jazz club or orchestral setting'
        },
        'harp': {
          posture: 'sitting with harp',
          position: 'harp between knees, hands plucking strings',
          atmosphere: 'ethereal and angelic setting'
        },
        'banjo': {
          posture: 'sitting or standing with banjo',
          position: 'banjo held against body, hands on strings',
          atmosphere: 'bluegrass or folk setting'
        },
        'ukulele': {
          posture: 'sitting or standing with ukulele',
          position: 'ukulele held against body, hands on strings',
          atmosphere: 'hawaiian or casual setting'
        },
        'mandolin': {
          posture: 'sitting or standing with mandolin',
          position: 'mandolin held against body, hands on strings',
          atmosphere: 'folk or bluegrass setting'
        },
        'sitar': {
          posture: 'sitting with sitar',
          position: 'sitar held across lap, hands on strings',
          atmosphere: 'indian classical or world music setting'
        },
        'lute': {
          posture: 'sitting with lute',
          position: 'lute held against body, hands on strings',
          atmosphere: 'renaissance or medieval setting'
        },
        'koto': {
          posture: 'sitting with koto',
          position: 'koto on floor, hands with picks on strings',
          atmosphere: 'japanese traditional setting'
        },
        
        // Wind instruments - standing
        'saxophone': {
          posture: 'standing with saxophone',
          position: 'saxophone held to mouth, hands on keys',
          atmosphere: 'jazz club or big band setting'
        },
        'trumpet': {
          posture: 'standing with trumpet',
          position: 'trumpet held to mouth, hands on valves',
          atmosphere: 'jazz, classical, or marching band setting'
        },
        'trombone': {
          posture: 'standing with trombone',
          position: 'trombone held to mouth, hand on slide',
          atmosphere: 'jazz, classical, or marching band setting'
        },
        'flute': {
          posture: 'standing with flute',
          position: 'flute held horizontally to mouth, hands on keys',
          atmosphere: 'classical orchestral or chamber setting'
        },
        'clarinet': {
          posture: 'standing with clarinet',
          position: 'clarinet held to mouth, hands on keys',
          atmosphere: 'classical orchestral or jazz setting'
        },
        'oboe': {
          posture: 'standing with oboe',
          position: 'oboe held to mouth, hands on keys',
          atmosphere: 'classical orchestral setting'
        },
        'bassoon': {
          posture: 'standing with bassoon',
          position: 'bassoon held to mouth with strap, hands on keys',
          atmosphere: 'classical orchestral setting'
        },
        'french-horn': {
          posture: 'standing with french horn',
          position: 'french horn held to mouth, hand in bell',
          atmosphere: 'classical orchestral setting'
        },
        'tuba': {
          posture: 'standing with tuba',
          position: 'tuba held to mouth, hands on valves',
          atmosphere: 'marching band or orchestral setting'
        },
        'harmonica': {
          posture: 'standing or sitting with harmonica',
          position: 'harmonica held to mouth, hands cupping it',
          atmosphere: 'blues, folk, or country setting'
        },
        'pan-flute': {
          posture: 'standing with pan flute',
          position: 'pan flute held vertically to mouth',
          atmosphere: 'world music or new age setting'
        },
        'didgeridoo': {
          posture: 'standing with didgeridoo',
          position: 'didgeridoo held vertically to mouth',
          atmosphere: 'australian aboriginal or world music setting'
        },
        
        // Electronic instruments
        'synthesizer': {
          posture: 'standing at synthesizer',
          position: 'hands on keyboard and controls',
          atmosphere: 'electronic music studio or stage setting'
        },
        'keytar': {
          posture: 'standing with keytar',
          position: 'keytar strapped on, hands on keyboard',
          atmosphere: '80s synth-pop or electronic stage setting'
        },
        'sampler': {
          posture: 'standing at sampler',
          position: 'hands on pads and controls',
          atmosphere: 'hip-hop studio or electronic music setting'
        },
        'drum-machine': {
          posture: 'standing at drum machine',
          position: 'hands on pads and controls',
          atmosphere: 'electronic music studio setting'
        },
        'dj-mixer': {
          posture: 'standing at DJ mixer',
          position: 'hands on turntables and mixer',
          atmosphere: 'club or electronic music setting'
        },
        'theremin': {
          posture: 'standing with theremin',
          position: 'hands in air controlling the theremin',
          atmosphere: 'sci-fi or experimental music setting'
        },
        'vocoder': {
          posture: 'standing with microphone and vocoder',
          position: 'singing into microphone',
          atmosphere: 'electronic or robotic music setting'
        },
        
        // Vocal and other instruments
        'microphone': {
          posture: 'standing with microphone',
          position: 'singing into microphone',
          atmosphere: 'concert stage or recording studio setting'
        },
        'opera-singing': {
          posture: 'standing in operatic pose',
          position: 'dramatic singing pose with microphone',
          atmosphere: 'opera house or classical concert setting'
        },
        'beatboxing': {
          posture: 'standing with microphone',
          position: 'beatboxing into microphone',
          atmosphere: 'hip-hop or urban music setting'
        },
        'whistling': {
          posture: 'standing or sitting',
          position: 'whistling naturally',
          atmosphere: 'casual or folk music setting'
        },
        
        // Percussion accessories
        'tambourine': {
          posture: 'standing or sitting with tambourine',
          position: 'tambourine in hand, shaking or striking',
          atmosphere: 'folk, gospel, or world music setting'
        },
        'maracas': {
          posture: 'standing or sitting with maracas',
          position: 'maracas in both hands, shaking rhythmically',
          atmosphere: 'latin or caribbean music setting'
        },
        'castanets': {
          posture: 'standing or sitting with castanets',
          position: 'castanets in hands, clicking rhythmically',
          atmosphere: 'flamenco or spanish music setting'
        },
        'triangle': {
          posture: 'standing with triangle',
          position: 'triangle in one hand, striker in other',
          atmosphere: 'orchestral or marching band setting'
        },
        'cymbals': {
          posture: 'standing with cymbals',
          position: 'cymbals in both hands, ready to crash',
          atmosphere: 'orchestral or marching band setting'
        },
        'gong': {
          posture: 'standing with gong mallet',
          position: 'mallet raised, ready to strike gong',
          atmosphere: 'orchestral or ceremonial setting'
        },
        'cowbell': {
          posture: 'standing with cowbell',
          position: 'cowbell in one hand, striker in other',
          atmosphere: 'rock, latin, or marching band setting'
        }
      };
      
      const config = instrumentConfigs[instrumentName as keyof typeof instrumentConfigs];
      
      if (config) {
        return `Transform this person into a musician playing a ${instrument.name}. 
                Keep their face and personality exactly the same, but naturally adjust their pose to ${config.posture}.
                They should look comfortable and authentic while ${config.position}.
                The setting should feel like a ${config.atmosphere} where this performance would naturally happen.
                Keep the original photo's mood and lighting, just add the instrument in a way that feels completely natural.`;
      }
      
      // Fallback for unknown instruments
      return `Transform this person into a musician playing a ${instrument.name}. 
              Keep their face and personality exactly the same, but naturally adjust their pose to accommodate the instrument.
              They should look comfortable and authentic while playing.
              Add the ${instrument.name} in a natural playing position.
              Keep the original photo's mood and lighting - just make it feel like they've always been a musician.`;
    };

    const prompt = getInstrumentSpecificPrompt(instrument);

    // Convert base64 data to proper data URI format for FAL AI
    const imageDataUri = `data:image/png;base64,${userPhoto}`;
    
    const result = await fal.subscribe("fal-ai/nano-banana/edit", {
      input: {
        prompt: prompt,
        image_urls: [imageDataUri], // Use the properly formatted data URI
        num_images: 1,
        output_format: "png"
      },
      logs: true,
      onQueueUpdate: (update) => {
        if (update.status === "IN_PROGRESS") {
          update.logs.map((log) => log.message).forEach(console.log);
        }
      },
    });

    const imageUrl = result?.data?.images?.[0]?.url;
    if (!imageUrl) {
      throw new Error("Failed to generate music video thumbnail. The API did not return an image URL.");
    }

    return imageUrl;
  } catch (error) {
    console.error('Error in generateMusicVideoThumbnail:', error);
    
    // Log more detailed error information for debugging
    if (error && typeof error === 'object' && 'body' in error) {
      console.error('FAL AI Error Details:', JSON.stringify(error.body, null, 2));
    }
    
    throw error;
  }
};


// generateSoundEffect function removed - now handled by Redis queues in queueService.ts

// generateVideo function removed - now handled by Redis queues in queueService.ts

// generateVideoWithSound function removed - now handled by Redis queues in queueService.ts
