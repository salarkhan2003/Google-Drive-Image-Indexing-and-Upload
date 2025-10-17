# Image Indexer Backend

Backend service for the Google Drive Image Indexing and Upload application.

## Features

- Google Drive integration for fetching images
- Image compression using Sharp
- Face detection and labeling with AWS Rekognition
- Image storage in AWS S3
- RESTful API for frontend communication

## Tech Stack

- Node.js + Express.js
- Google Drive API v3
- AWS SDK (S3, Rekognition)
- Sharp for image processing
- Winston for logging

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create a `.env` file based on `.env.example`:
   ```bash
   cp .env.example .env
   ```

3. Configure environment variables in `.env`:
   - AWS credentials and region
   - Google Drive API credentials
   - S3 bucket name
   - Rekognition collection ID

4. Start the server:
   ```bash
   npm run dev
   ```

## API Endpoints

### Upload Images from Google Drive
```
POST /api/upload-from-drive
```

### Get All Images
```
GET /api/images
```

### Get Image Metadata
```
GET /api/images/:id/metadata
```

## Project Structure

```
backend/
├── controllers/
│   ├── uploadController.js
│   └── galleryController.js
├── middleware/
│   ├── errorHandler.js
│   └── rateLimiter.js
├── routes/
│   ├── uploadRoutes.js
│   └── galleryRoutes.js
├── services/
│   ├── driveService.js
│   ├── imageProcessor.js
│   ├── rekognitionService.js
│   └── s3Service.js
├── utils/
│   └── logger.js
├── server.js
├── package.json
└── .env.example
```

## Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| PORT | Server port | 5000 |
| NODE_ENV | Environment | development/production |
| FRONTEND_URL | Frontend URL | http://localhost:5173 |
| AWS_ACCESS_KEY_ID | AWS Access Key | AKIA... |
| AWS_SECRET_ACCESS_KEY | AWS Secret Key | abc123... |
| AWS_REGION | AWS Region | us-east-1 |
| S3_BUCKET_NAME | S3 Bucket Name | image-indexer-bucket |
| REKOGNITION_COLLECTION_ID | Rekognition Collection | image-indexer-collection |
| GOOGLE_CLIENT_EMAIL | Google Service Account Email | your-service@project.iam.gserviceaccount.com |
| GOOGLE_PRIVATE_KEY | Google Service Account Private Key | "-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n" |

## Logging

The application uses Winston for logging. Logs are output to:
- Console (all levels)
- `logs/error.log` (errors only)
- `logs/combined.log` (all logs)

## Error Handling

Global error handling middleware catches and logs all unhandled errors, returning appropriate HTTP status codes and error messages.

## Rate Limiting

The API implements rate limiting to prevent abuse:
- 100 requests per 15 minutes per IP address

## Deployment

The backend can be deployed to any Node.js hosting platform like Render, Railway, or Heroku.

For Render deployment, use the provided `render.yaml` configuration file.