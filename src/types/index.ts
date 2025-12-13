// Core type definitions for Clipzo Mobile App

export interface Template {
  id: string;
  title: string;
  category: TemplateCategory;
  thumbnail: string;
  isPremium: boolean;
  tags: string[];
  language?: string;
  dimensions: {
    width: number;
    height: number;
  };
  elements: TemplateElement[];
}

export type TemplateCategory =
  | 'festival'
  | 'business'
  | 'motivational'
  | 'spiritual'
  | 'news'
  | 'custom';

export interface TemplateElement {
  id: string;
  type: 'text' | 'image' | 'shape' | 'background';
  x: number;
  y: number;
  width: number;
  height: number;
  rotation?: number;
  opacity?: number;
  data: TextElementData | ImageElementData | ShapeElementData;
}

export interface TextElementData {
  content: string;
  fontFamily: string;
  fontSize: number;
  color: string;
  align: 'left' | 'center' | 'right';
  bold?: boolean;
  italic?: boolean;
  language?: string;
}

export interface ImageElementData {
  url: string;
  fit: 'cover' | 'contain' | 'fill';
}

export interface ShapeElementData {
  shape: 'rectangle' | 'circle' | 'line';
  fill?: string;
  stroke?: string;
  strokeWidth?: number;
}

export interface User {
  id: string;
  email: string;
  name: string;
  phone?: string;
  isPremium: boolean;
  subscriptionExpiry?: Date;
  businessProfile?: BusinessProfile;
}

export interface BusinessProfile {
  businessName: string;
  logo?: string;
  phone: string;
  address?: string;
  website?: string;
  tagline?: string;
}

export interface DesignProject {
  id: string;
  userId: string;
  templateId: string;
  title: string;
  thumbnail: string;
  elements: TemplateElement[];
  createdAt: Date;
  updatedAt: Date;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}
