// Main type definitions - single source of truth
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
 linkedin?: string;
 github?: string;
 twitter?: string;
}

export interface Business {
  id: number;
  name: string;
  bio: string;
  location: string;
  profilePicture: string;
 companyWebsite?: string;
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
  sender: User;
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

export interface Referral {
  id: number;
  referrer: User;
  referred: User;
  createdAt: string;
}

export interface Specialty {
  id: number;
  name: string;
}

export interface NotificationSettings {
  newMessages: boolean;
  hiringRequests: boolean;
}

export interface Pageable {
  page: number;
  size: number;
  sort?: string;
}

export interface Page<T> {
  content: T[];
  pageable: {
    sort: {
      sorted: boolean;
      unsorted: boolean;
      empty: boolean;
    };
    offset: number;
    pageNumber: number;
    pageSize: number;
    paged: boolean;
    unpaged: boolean;
  };
  last: boolean;
  totalPages: number;
  totalElements: number;
  size: number;
  number: number;
  sort: {
    sorted: boolean;
    unsorted: boolean;
    empty: boolean;
  };
  first: boolean;
  numberOfElements: number;
  empty: boolean;
}

export interface LoginResponse {
  token: string;
  type: string;
  id: number;
  email: string;
  role: 'developer' | 'business' | 'admin';
  suspended: boolean;
  profileId?: number;
}

export interface RegisterResponse extends LoginResponse {}

export interface MessageDTO extends Message {}