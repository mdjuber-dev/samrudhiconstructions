# SAMRUDHI CONSTRUCTIONS

The public website for Samrudhi Constructions, built with React, TypeScript, and TanStack Start.

## Enquiries

Quotation forms validate project details in the browser and open WhatsApp with a pre-filled message to **+91 96200 25346**. Enquiries are not stored by the website; customers must press Send in WhatsApp.

## Client-provided media

Client-supplied WhatsApp photographs and four H.264 MP4 videos are copied into `public/assets/samrudhi/` and indexed in `src/lib/construction-media.ts`. Video poster frames are stored alongside the videos. The hero slider is configured in `src/lib/hero-slides.ts`. Three byte-identical photo-source duplicates are retained in the project root but are not copied again.

The site labels these as client-provided media; project locations and completion status are not claimed unless confirmed by the company.

## Illustrative service visuals

Service cards, service detail banners, and category thumbnails use local construction visuals when no client photograph is available. These assets are visibly labeled as illustrative and are not shown as verified Samrudhi projects. Their generation provenance is not documented, so they should not be described as AI-generated without confirmation. Client-provided photographs take precedence wherever available and remain the only images used in project galleries.

## Development

Requires Node.js and npm.

```sh
npm install
npm run dev
```

Run `npm test`, `npx tsc --noEmit`, and `npm run build` to validate changes.
