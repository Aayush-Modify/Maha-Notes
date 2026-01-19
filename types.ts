
export type AppState = 'LOGIN' | 'OTP' | 'PROFILE_SETUP' | 'STREAM_SETUP' | 'MARKETPLACE' | 'CHAT' | 'UPLOAD' | 'PROFILE' | 'PAYMENT';

export type Stream = 'Science' | 'Commerce' | 'Arts';

export interface User {
  mobile: string;
  nickname: string;
  profileImage: string;
  selectedClass: string;
  isCreator: boolean;
  stream?: Stream;
}

export interface Note {
  id: string;
  title: string;
  description: string;
  subject: string;
  chapterName: string;
  price: number;
  author: string;
  class: string;
  pdfUrl: string;
  isImportant?: boolean;
  mobileOwner?: string; // Tracks who uploaded this note
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}
