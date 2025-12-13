/**
 * API Service Layer
 * Handles all communication with the Clipzo backend
 */

import axios, {AxiosInstance, AxiosError} from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {API_BASE_URL, STORAGE_KEYS} from '../constants';
import {Template, User, DesignProject, BusinessProfile} from '../types';

/**
 * API Response Types
 */
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

export interface LoginResponse {
  user: User;
  token: string;
}

export interface RegisterResponse {
  user: User;
  token: string;
}

export interface TemplateListResponse {
  templates: Template[];
  total: number;
  page: number;
  limit: number;
}

/**
 * API Client Configuration
 */
class ApiClient {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: API_BASE_URL,
      timeout: 30000,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Request interceptor - add auth token
    this.client.interceptors.request.use(
      async config => {
        const token = await AsyncStorage.getItem(STORAGE_KEYS.USER_TOKEN);
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      error => {
        return Promise.reject(error);
      },
    );

    // Response interceptor - handle errors
    this.client.interceptors.response.use(
      response => response,
      async (error: AxiosError) => {
        if (error.response?.status === 401) {
          // Unauthorized - clear auth data
          await AsyncStorage.multiRemove([
            STORAGE_KEYS.USER_TOKEN,
            STORAGE_KEYS.USER_DATA,
          ]);
        }
        return Promise.reject(error);
      },
    );
  }

  /**
   * Authentication APIs
   */
  async login(email: string, password: string): Promise<LoginResponse> {
    const response = await this.client.post<ApiResponse<LoginResponse>>(
      '/api/auth/login',
      {email, password},
    );
    if (!response.data.success || !response.data.data) {
      throw new Error(response.data.error || 'Login failed');
    }
    return response.data.data;
  }

  async register(
    name: string,
    email: string,
    password: string,
  ): Promise<RegisterResponse> {
    const response = await this.client.post<ApiResponse<RegisterResponse>>(
      '/api/auth/register',
      {name, email, password},
    );
    if (!response.data.success || !response.data.data) {
      throw new Error(response.data.error || 'Registration failed');
    }
    return response.data.data;
  }

  async logout(): Promise<void> {
    await this.client.post('/api/auth/logout');
  }

  async getCurrentUser(): Promise<User> {
    const response = await this.client.get<ApiResponse<User>>('/api/auth/me');
    if (!response.data.success || !response.data.data) {
      throw new Error(response.data.error || 'Failed to fetch user');
    }
    return response.data.data;
  }

  /**
   * Template APIs
   */
  async getTemplates(
    page: number = 1,
    limit: number = 20,
    category?: string,
    search?: string,
    language?: string,
  ): Promise<TemplateListResponse> {
    const params: any = {page, limit};
    if (category && category !== 'all') {
      params.category = category;
    }
    if (search) {
      params.search = search;
    }
    if (language) {
      params.language = language;
    }

    const response = await this.client.get<ApiResponse<TemplateListResponse>>(
      '/api/templates',
      {params},
    );
    if (!response.data.success || !response.data.data) {
      throw new Error(response.data.error || 'Failed to fetch templates');
    }
    return response.data.data;
  }

  async getTemplateById(id: string): Promise<Template> {
    const response = await this.client.get<ApiResponse<Template>>(
      `/api/templates/${id}`,
    );
    if (!response.data.success || !response.data.data) {
      throw new Error(response.data.error || 'Failed to fetch template');
    }
    return response.data.data;
  }

  async getFeaturedTemplates(limit: number = 6): Promise<Template[]> {
    const response = await this.client.get<ApiResponse<Template[]>>(
      '/api/templates/featured',
      {params: {limit}},
    );
    if (!response.data.success || !response.data.data) {
      throw new Error(response.data.error || 'Failed to fetch featured templates');
    }
    return response.data.data;
  }

  /**
   * Design Project APIs
   */
  async getMyDesigns(
    page: number = 1,
    limit: number = 20,
  ): Promise<{designs: DesignProject[]; total: number}> {
    const response = await this.client.get<
      ApiResponse<{designs: DesignProject[]; total: number}>
    >('/api/designs', {params: {page, limit}});
    if (!response.data.success || !response.data.data) {
      throw new Error(response.data.error || 'Failed to fetch designs');
    }
    return response.data.data;
  }

  async getDesignById(id: string): Promise<DesignProject> {
    const response = await this.client.get<ApiResponse<DesignProject>>(
      `/api/designs/${id}`,
    );
    if (!response.data.success || !response.data.data) {
      throw new Error(response.data.error || 'Failed to fetch design');
    }
    return response.data.data;
  }

  async saveDesign(design: Partial<DesignProject>): Promise<DesignProject> {
    const response = await this.client.post<ApiResponse<DesignProject>>(
      '/api/designs',
      design,
    );
    if (!response.data.success || !response.data.data) {
      throw new Error(response.data.error || 'Failed to save design');
    }
    return response.data.data;
  }

  async updateDesign(
    id: string,
    design: Partial<DesignProject>,
  ): Promise<DesignProject> {
    const response = await this.client.put<ApiResponse<DesignProject>>(
      `/api/designs/${id}`,
      design,
    );
    if (!response.data.success || !response.data.data) {
      throw new Error(response.data.error || 'Failed to update design');
    }
    return response.data.data;
  }

  async deleteDesign(id: string): Promise<void> {
    const response = await this.client.delete<ApiResponse<void>>(
      `/api/designs/${id}`,
    );
    if (!response.data.success) {
      throw new Error(response.data.error || 'Failed to delete design');
    }
  }

  /**
   * Export APIs
   */
  async exportDesign(
    designId: string,
    format: 'png' | 'jpg' | 'pdf',
    quality: number = 100,
  ): Promise<{url: string}> {
    const response = await this.client.post<ApiResponse<{url: string}>>(
      `/api/designs/${designId}/export`,
      {format, quality},
    );
    if (!response.data.success || !response.data.data) {
      throw new Error(response.data.error || 'Failed to export design');
    }
    return response.data.data;
  }

  /**
   * Business Profile APIs
   */
  async getBusinessProfile(): Promise<BusinessProfile | null> {
    const response = await this.client.get<ApiResponse<BusinessProfile>>(
      '/api/profile/business',
    );
    if (!response.data.success) {
      return null;
    }
    return response.data.data || null;
  }

  async saveBusinessProfile(
    profile: Partial<BusinessProfile>,
  ): Promise<BusinessProfile> {
    const response = await this.client.post<ApiResponse<BusinessProfile>>(
      '/api/profile/business',
      profile,
    );
    if (!response.data.success || !response.data.data) {
      throw new Error(response.data.error || 'Failed to save business profile');
    }
    return response.data.data;
  }

  /**
   * Payment APIs
   */
  async createPaymentOrder(planId: string): Promise<{
    orderId: string;
    amount: number;
    currency: string;
  }> {
    const response = await this.client.post<
      ApiResponse<{orderId: string; amount: number; currency: string}>
    >('/api/payment/create-order', {planId});
    if (!response.data.success || !response.data.data) {
      throw new Error(response.data.error || 'Failed to create payment order');
    }
    return response.data.data;
  }

  async verifyPayment(
    orderId: string,
    paymentId: string,
    signature: string,
  ): Promise<{success: boolean; user: User}> {
    const response = await this.client.post<
      ApiResponse<{success: boolean; user: User}>
    >('/api/payment/verify', {orderId, paymentId, signature});
    if (!response.data.success || !response.data.data) {
      throw new Error(response.data.error || 'Failed to verify payment');
    }
    return response.data.data;
  }

  /**
   * Health Check
   */
  async healthCheck(): Promise<{status: string}> {
    const response = await this.client.get<{status: string}>('/api/health');
    return response.data;
  }
}

// Export singleton instance
export const api = new ApiClient();
export default api;
