# Sports Card Prompt Examples

## Before (Generic Athlete Transformation)
```
Transform this person into an athlete playing basketball. 
Keep their face and personality exactly the same, but naturally adjust their pose to standing in basketball ready position.
Position their hands positioned to dribble or shoot.
Set the scene in a basketball court or arena setting.
They should look comfortable and authentic while playing.
Add appropriate basketball equipment in a natural position.
Keep the original photo's mood and lighting - just make it feel like they've always been an athlete.
```

## After (Sports Card Format)
```
Turn this into a basketball card titled "Michael Jordan Bulls #23". 
The card frame needs to be inspired by space, high energy.
Keep their face and personality exactly the same, but naturally adjust their pose to standing in basketball ready position.
Position their hands positioned to dribble or shoot.
Set the scene in a basketball court or arena setting.
They should look comfortable and authentic while playing.
Add appropriate basketball equipment in a natural position.
Create a professional sports card design with dynamic lighting and energetic atmosphere.
The card should have a premium, collectible appearance with space-themed elements.
```

## Key Changes Made

1. **Card Title**: Now includes player name, team, and jersey number (e.g., "Michael Jordan Bulls #23")
2. **Card Frame**: Specified "inspired by space, high energy" as requested
3. **Professional Design**: Added instructions for "professional sports card design"
4. **Premium Appearance**: Emphasized "premium, collectible appearance with space-themed elements"
5. **Dynamic Lighting**: Added "dynamic lighting and energetic atmosphere"

## Function Signature Updates

All prompt functions now accept optional player information:
```typescript
getSportPrompt(sport: Sport, playerName?: string, jerseyNumber?: number, teamName?: string)
```

## Card Title Logic

The system intelligently creates card titles based on available information:
- Full info: "Michael Jordan Bulls #23"
- Name + Team: "Michael Jordan Bulls"  
- Name only: "Michael Jordan"
- Fallback: "Basketball Player"

## Updated Files

- `lib/services/prompts/index.ts` - Main prompt function
- `lib/services/prompts/teamSports.ts` - Team sports prompts
- `lib/services/prompts/indoorSports.ts` - Indoor sports prompts
- `lib/services/prompts/combatSports.ts` - Combat sports prompts
- `lib/services/prompts/waterSports.ts` - Water sports prompts
- `lib/services/prompts/winterSports.ts` - Winter sports prompts
- `lib/services/prompts/summerSports.ts` - Summer sports prompts
- `lib/services/prompts/extremeSports.ts` - Extreme sports prompts
- `lib/services/falService.ts` - Updated function signature
- `app/api/combinations/route.ts` - Fixed import and function call
