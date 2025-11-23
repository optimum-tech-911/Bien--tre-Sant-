export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  duration: string;
  price: string;
  icon: 'foot' | 'hand' | 'face' | 'lotus';
}

export interface Testimonial {
  id: number;
  name: string;
  text: string;
  rating: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export enum ViewState {
  HOME = 'HOME',
  BOOKING = 'BOOKING',
}