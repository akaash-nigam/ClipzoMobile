import { create } from 'zustand';
import { DesignProject } from '../types';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { STORAGE_KEYS } from '../constants';
import api from '../services/api';

interface DesignState {
  designs: DesignProject[];
  currentDesign: DesignProject | null;
  isLoading: boolean;
  fetchDesigns: () => Promise<void>;
  getDesignById: (id: string) => Promise<DesignProject | null>;
  saveDesign: (design: Partial<DesignProject>) => Promise<DesignProject>;
  updateDesign: (id: string, design: Partial<DesignProject>) => Promise<DesignProject>;
  deleteDesign: (id: string) => Promise<void>;
  setCurrentDesign: (design: DesignProject | null) => void;
  exportDesign: (designId: string, format: 'png' | 'jpg' | 'pdf', quality?: number) => Promise<string>;
}

export const useDesignStore = create<DesignState>((set, get) => ({
  designs: [],
  currentDesign: null,
  isLoading: false,

  fetchDesigns: async () => {
    set({ isLoading: true });
    try {
      const response = await api.getMyDesigns(1, 100);
      set({
        designs: response.designs,
        isLoading: false,
      });
    } catch (error) {
      console.error('Fetch designs error:', error);
      set({ isLoading: false });
    }
  },

  getDesignById: async (id: string) => {
    try {
      const design = await api.getDesignById(id);
      return design;
    } catch (error) {
      console.error('Get design by ID error:', error);
      return null;
    }
  },

  saveDesign: async (design: Partial<DesignProject>) => {
    try {
      const savedDesign = await api.saveDesign(design);
      set({ designs: [savedDesign, ...get().designs] });
      return savedDesign;
    } catch (error) {
      console.error('Save design error:', error);
      throw error;
    }
  },

  updateDesign: async (id: string, design: Partial<DesignProject>) => {
    try {
      const updatedDesign = await api.updateDesign(id, design);
      set({
        designs: get().designs.map(d => (d.id === id ? updatedDesign : d)),
      });
      if (get().currentDesign?.id === id) {
        set({ currentDesign: updatedDesign });
      }
      return updatedDesign;
    } catch (error) {
      console.error('Update design error:', error);
      throw error;
    }
  },

  deleteDesign: async (id: string) => {
    try {
      await api.deleteDesign(id);
      set({
        designs: get().designs.filter(d => d.id !== id),
      });
      if (get().currentDesign?.id === id) {
        set({ currentDesign: null });
      }
    } catch (error) {
      console.error('Delete design error:', error);
      throw error;
    }
  },

  setCurrentDesign: (design: DesignProject | null) => {
    set({ currentDesign: design });
  },

  exportDesign: async (designId: string, format: 'png' | 'jpg' | 'pdf', quality: number = 100) => {
    try {
      const response = await api.exportDesign(designId, format, quality);
      return response.url;
    } catch (error) {
      console.error('Export design error:', error);
      throw error;
    }
  },
}));
