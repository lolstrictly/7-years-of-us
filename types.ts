export enum MediaType {
  IMAGE = 'image',
  VIDEO = 'video'
}

export interface Memory {
  id: number;
  type: MediaType;
  url: string;
  caption: string;
  rotation?: number; // For that scattered polaroid look
  date?: string;
}

export interface LetterContent {
  title: string;
  body: string[];
  signature: string;
}
