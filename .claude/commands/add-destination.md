# Command: Add New Destination

Creates a new destination entry with all required files.

## Usage
Tell Claude: "Add a new destination: [DESTINATION_NAME] in [COUNTRY]"

## What it creates
1. `src/app/destinations/[slug]/page.tsx` — destination detail page
2. `src/types/destination.ts` update — add new destination type if needed
3. Data entry in `src/lib/destinations.ts` — destination data

## Required Information
- Destination name
- Country / Region
- Short description (1-2 sentences)
- Long description (for detail page)
- Best time to visit
- Duration (typical trip length)
- Highlights (array of strings)
- Category: adventure | luxury | cultural | beach | mountain | city
