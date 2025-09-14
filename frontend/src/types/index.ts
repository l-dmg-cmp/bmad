export interface User {
  id: number;
  name: string;
  email: string;
  avatarUrl?: string;
  role: 'developer' | 'business' | 'admin';
}

export interface Developer {
  id: number;
  name: string;
  title: string;
  bio: string;
  location: string;
  profilePicture: string;
  searchStatus: 'ACTIVELY_LOOKING' | 'OPEN' | 'NOT_INTERESTED' | 'INVISIBLE';
  availability: 'available' | 'busy' | 'unavailable';
  rate: string;
  roleLevel: string;
  roleType: string;
  specialties: string[];
  skills: string[];
}

export interface Business {
  id: number;
  name: string;
  bio: string;
  location: string;
  profilePicture: string;
}

export interface Conversation {
  id: number;
  developer: Developer;
  business: Business;
  createdAt: string;
  updatedAt: string;
}

export interface Message {
  id: number;
  conversationId: number;
  senderId: number;
  body: string;
  createdAt: string;
}

export interface Notification {
  id: number;
  userId: number;
  message: string;
  readStatus: boolean;
  createdAt: string;
}

export interface LoginResponse {
  token: string;
  type: string;
  id: number;
  email: string;
  role: 'developer' | 'business' | 'admin';
  suspended: boolean;
}

export interface RegisterResponse extends LoginResponse {}

export interface MessageDTO extends Message {}