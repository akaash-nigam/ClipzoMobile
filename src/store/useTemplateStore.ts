import { create } from 'zustand';
import { Template, TemplateCategory } from '../types';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { STORAGE_KEYS } from '../constants';
import api from '../services/api';

interface TemplateState {
  templates: Template[];
  featuredTemplates: Template[];
  isLoading: boolean;
  selectedCategory: TemplateCategory | 'all';
  searchQuery: string;
  fetchTemplates: () => Promise<void>;
  getTemplateById: (id: string) => Template | undefined;
  setSelectedCategory: (category: TemplateCategory | 'all') => void;
  setSearchQuery: (query: string) => void;
  getFilteredTemplates: () => Template[];
  cacheTemplates: () => Promise<void>;
  loadCachedTemplates: () => Promise<void>;
}

// Mock templates for development
const MOCK_TEMPLATES: Template[] = [
  {
    id: '1',
    title: 'Diwali Greeting',
    category: 'festival',
    thumbnail: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=400',
    isPremium: false,
    tags: ['diwali', 'festival', 'greeting'],
    language: 'en',
    dimensions: { width: 1080, height: 1080 },
    elements: [],
  },
  {
    id: '2',
    title: 'Business Promotion',
    category: 'business',
    thumbnail: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=400',
    isPremium: false,
    tags: ['business', 'promotion', 'sale'],
    language: 'en',
    dimensions: { width: 1080, height: 1080 },
    elements: [],
  },
  {
    id: '3',
    title: 'Motivational Quote',
    category: 'motivational',
    thumbnail: 'https://images.unsplash.com/photo-1557426272-fc759fdf7a8d?w=400',
    isPremium: true,
    tags: ['motivation', 'quote', 'inspiration'],
    language: 'en',
    dimensions: { width: 1080, height: 1080 },
    elements: [],
  },
  {
    id: '4',
    title: 'Holi Celebration',
    category: 'festival',
    thumbnail: 'https://images.unsplash.com/photo-1583391733981-5ec8f6e15e68?w=400',
    isPremium: false,
    tags: ['holi', 'festival', 'colors'],
    language: 'hi',
    dimensions: { width: 1080, height: 1350 },
    elements: [],
  },
  {
    id: '5',
    title: 'Aaj Ke Darshan',
    category: 'spiritual',
    thumbnail: 'https://images.unsplash.com/photo-1508084133331-22a9b323a429?w=400',
    isPremium: true,
    tags: ['spiritual', 'darshan', 'temple'],
    language: 'hi',
    dimensions: { width: 1080, height: 1920 },
    elements: [],
  },
  {
    id: '6',
    title: 'Restaurant Menu',
    category: 'business',
    thumbnail: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=400',
    isPremium: true,
    tags: ['restaurant', 'menu', 'food'],
    language: 'en',
    dimensions: { width: 1080, height: 1350 },
    elements: [],
  },
];

export const useTemplateStore = create<TemplateState>((set, get) => ({
  templates: [],
  featuredTemplates: [],
  isLoading: false,
  selectedCategory: 'all',
  searchQuery: '',

  fetchTemplates: async () => {
    set({ isLoading: true });
    try {
      const { selectedCategory, searchQuery } = get();

      // Fetch regular templates
      const templatesResponse = await api.getTemplates(
        1,
        100,
        selectedCategory !== 'all' ? selectedCategory : undefined,
        searchQuery || undefined
      );

      // Fetch featured templates
      const featuredTemplates = await api.getFeaturedTemplates(6);

      set({
        templates: templatesResponse.templates,
        featuredTemplates,
        isLoading: false,
      });
      await get().cacheTemplates();
    } catch (error) {
      console.error('Fetch templates error:', error);
      // Try to load from cache on error
      await get().loadCachedTemplates();
      set({ isLoading: false });
    }
  },

  getTemplateById: (id: string) => {
    return get().templates.find(t => t.id === id);
  },

  setSelectedCategory: (category: TemplateCategory | 'all') => {
    set({ selectedCategory: category });
  },

  setSearchQuery: (query: string) => {
    set({ searchQuery: query });
  },

  getFilteredTemplates: () => {
    const { templates, selectedCategory, searchQuery } = get();
    let filtered = templates;

    if (selectedCategory !== 'all') {
      filtered = filtered.filter(t => t.category === selectedCategory);
    }

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        t =>
          t.title.toLowerCase().includes(query) ||
          t.tags.some(tag => tag.toLowerCase().includes(query))
      );
    }

    return filtered;
  },

  cacheTemplates: async () => {
    try {
      const { templates } = get();
      await AsyncStorage.setItem(
        STORAGE_KEYS.CACHED_TEMPLATES,
        JSON.stringify(templates)
      );
    } catch (error) {
      console.error('Cache templates error:', error);
    }
  },

  loadCachedTemplates: async () => {
    try {
      const cached = await AsyncStorage.getItem(STORAGE_KEYS.CACHED_TEMPLATES);
      if (cached) {
        const templates = JSON.parse(cached);
        set({
          templates,
          featuredTemplates: templates.slice(0, 3),
        });
      }
    } catch (error) {
      console.error('Load cached templates error:', error);
    }
  },
}));
