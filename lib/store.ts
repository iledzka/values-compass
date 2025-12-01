'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { AppState, Value } from '@/types';

interface StoreActions {
  setProudMoment: (text: string) => void;
  setQuietGood: (text: string) => void;
  toggleMeaning: (meaning: string) => void;
  toggleWorkFeeling: (feeling: string) => void;
  toggleLifeFeeling: (feeling: string) => void;
  setNonNegotiable: (key: 'need' | 'cantLiveWithout' | 'matters', value: string) => void;
  toggleTheme: (theme: string) => void;
  setThemeResponse: (theme: string, response: string) => void;
  setSynthesizedValues: (values: Value[]) => void;
  reset: () => void;
}

type Store = AppState & StoreActions;

const initialState: AppState = {
  proudMoment: '',
  quietGood: '',
  extractedMeanings: [],
  workFeelings: [],
  lifeFeelings: [],
  nonNegotiables: {
    need: '',
    cantLiveWithout: '',
    matters: '',
  },
  selectedThemes: [],
  themeResponses: {},
  synthesizedValues: [],
};

export const useStore = create<Store>()(
  persist(
    (set) => ({
      ...initialState,

      setProudMoment: (text) => set({ proudMoment: text }),
      
      setQuietGood: (text) => set({ quietGood: text }),
      
      toggleMeaning: (meaning) =>
        set((state) => ({
          extractedMeanings: state.extractedMeanings.includes(meaning)
            ? state.extractedMeanings.filter((m) => m !== meaning)
            : [...state.extractedMeanings, meaning],
        })),
      
      toggleWorkFeeling: (feeling) =>
        set((state) => {
          const current = state.workFeelings;
          if (current.includes(feeling)) {
            return { workFeelings: current.filter((f) => f !== feeling) };
          }
          if (current.length >= 3) return state;
          return { workFeelings: [...current, feeling] };
        }),
      
      toggleLifeFeeling: (feeling) =>
        set((state) => {
          const current = state.lifeFeelings;
          if (current.includes(feeling)) {
            return { lifeFeelings: current.filter((f) => f !== feeling) };
          }
          if (current.length >= 3) return state;
          return { lifeFeelings: [...current, feeling] };
        }),
      
      setNonNegotiable: (key, value) =>
        set((state) => ({
          nonNegotiables: { ...state.nonNegotiables, [key]: value },
        })),
      
      toggleTheme: (theme) =>
        set((state) => {
          const current = state.selectedThemes;
          if (current.includes(theme)) {
            return { selectedThemes: current.filter((t) => t !== theme) };
          }
          if (current.length >= 6) return state;
          return { selectedThemes: [...current, theme] };
        }),
      
      setThemeResponse: (theme, response) =>
        set((state) => ({
          themeResponses: { ...state.themeResponses, [theme]: response },
        })),
      
      setSynthesizedValues: (values) => set({ synthesizedValues: values }),
      
      reset: () => set(initialState),
    }),
    {
      name: 'values-compass-storage',
    }
  )
);
