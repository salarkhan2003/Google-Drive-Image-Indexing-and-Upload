export interface Label {
  name: string;
  confidence: number;
}

export interface ImageData {
  id: string;
  url: string;
  filename: string;
  uploadDate: string;
  fileSize?: number;
  metadata: {
    faceCount?: number;
    estimatedFaceCount?: number;
    labels?: Label[];
    uploadDate?: string;
    fileSize?: number;
    imageType?: string;
    analysisDate?: string;
    isLargeImage?: boolean;
    basicProperties?: {
      hasValidFormat: boolean;
      estimatedQuality: string;
    };
    error?: string;
  };
}

export interface UploadResponse {
  success: boolean;
  uploadedCount: number;
  images: ImageData[];
}

export interface ProgressState {
  currentStep: string;
  progress: number;
  message: string;
}