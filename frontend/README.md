# Image Indexer Frontend

Frontend application for the Google Drive Image Indexing and Upload web application.

## Features

- Google Drive folder link input with validation
- Real-time upload progress indicator
- Image gallery with metadata display
- Responsive design for all device sizes
- Image detail modal with download functionality

## Tech Stack

- React 18 + TypeScript
- Vite for build tooling
- Tailwind CSS for styling
- React Router for navigation
- Axios for API communication
- React Hot Toast for notifications

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create a `.env` file:
   ```bash
   echo "VITE_API_URL=http://localhost:5000/api" > .env
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Build for production:
   ```bash
   npm run build
   ```

## Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   ├── DriveUploader.tsx
│   │   ├── ProgressBar.tsx
│   │   ├── ImageGallery.tsx
│   │   ├── ImageCard.tsx
│   │   └── ImageModal.tsx
│   ├── hooks/
│   │   └── useImages.ts
│   ├── pages/
│   │   ├── UploadPage.tsx
│   │   └── GalleryPage.tsx
│   ├── services/
│   │   └── api.ts
│   ├── types/
│   │   └── index.ts
│   ├── App.tsx
│   └── main.tsx
├── public/
├── index.html
├── vite.config.ts
├── tailwind.config.js
├── tsconfig.json
├── package.json
└── README.md
```

## Components

### Header
Navigation header with logo and page links.

### Footer
Footer with attribution text.

### DriveUploader
Main upload component with Google Drive link input and progress tracking.

### ProgressBar
Visual progress indicator with step descriptions.

### ImageGallery
Grid display of all uploaded images with loading skeletons.

### ImageCard
Individual image card with thumbnail, face count badge, and labels.

### ImageModal
Detailed view modal for images with metadata and download option.

## Hooks

### useImages
Custom hook for fetching and managing image data with loading and error states.

## Services

### API
Axios-based service for communicating with the backend API.

## Types

TypeScript interfaces for:
- Label
- ImageData
- UploadResponse
- ProgressState

## Styling

The application uses Tailwind CSS with a custom color palette:

| Color | Usage | Hex |
|-------|-------|-----|
| Primary | Main brand color | #3B82F6 (Blue) |
| Secondary | Accent color | #8B5CF6 (Purple) |
| Success | Success states | #10B981 (Green) |
| Error | Error states | #EF4444 (Red) |
| Background | Page background | #F9FAFB (Light Gray) |

## Responsive Design

The image gallery is responsive:
- 1 column on mobile (< 640px)
- 3 columns on tablet (640px - 1024px)
- 4 columns on desktop (> 1024px)

## Animations

- Page transitions: fade in
- Image loading: skeleton pulse → fade-in
- Button hover: scale(1.05) + shadow
- Modal: slide up from bottom on mobile, fade in on desktop

## Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| VITE_API_URL | Backend API URL | http://localhost:5000/api |

## Deployment

The frontend can be deployed to Vercel or Netlify using the provided configuration files:

- `vercel.json` for Vercel deployment
- `dist/` directory for manual deployment

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Code Quality

- TypeScript strict mode
- ESLint with recommended rules
- Proper error handling
- Responsive design
- Accessibility features