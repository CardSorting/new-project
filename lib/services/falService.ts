import { fal } from "@fal-ai/client";
import type { Sport, GeneratedResult } from "../types";
import { getSportPrompt } from "./prompts";

// Safely access environment variables to avoid "process is not defined" errors in the browser.
const FAL_KEY = typeof process !== 'undefined' ? process.env.FAL_KEY : undefined;

if (FAL_KEY) {
  fal.config({
    credentials: FAL_KEY,
  });
}

export const generateMusicVideo = async (
  sport: Sport, 
  userPhoto: string
): Promise<GeneratedResult> => {
  try {
    const response = await fetch('/api/combinations', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ sport, userPhoto }),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const result = await response.json();
    return result;
  } catch (error) {
    console.error('Error generating music video:', error);
    throw error;
  }
};

export const generateMusicVideoThumbnail = async (
  sport: Sport,
  userPhoto: string
): Promise<string> => {
  try {
    if (!FAL_KEY) {
      throw new Error("FAL_KEY is not configured");
    }

    if (!userPhoto) {
      throw new Error("User photo is required");
    }

    console.log("Generating thumbnail with FAL AI nano-banana/edit model");
    console.log("User photo length:", userPhoto.length);

    // Get sport-specific prompt from the modular prompt system
    const prompt = getSportPrompt(sport);

    // Convert base64 data to proper data URI format for FAL AI
    const imageDataUri = `data:image/png;base64,${userPhoto}`;
    
    const result = await fal.subscribe("fal-ai/nano-banana/edit", {
      input: {
        image_url: imageDataUri,
        prompt: prompt,
        num_inference_steps: 20,
        guidance_scale: 7.5,
        seed: Math.floor(Math.random() * 1000000),
        enable_safety_checker: true,
      },
      logs: true,
      onQueueUpdate: (update) => {
        if (update.status === "IN_PROGRESS") {
          console.log("FAL AI processing...", update);
        }
      },
    });

    if (result && result.data && result.data.image && result.data.image.url) {
      console.log("FAL AI thumbnail generation successful");
      return result.data.image.url;
    } else {
      console.error("FAL AI response structure:", result);
      throw new Error("Invalid response from FAL AI");
    }
  } catch (error) {
    console.error("Error generating sports video thumbnail:", error);
    throw error;
  }
};
