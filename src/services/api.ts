/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Note, ChatMessage, FileAsset, Task } from '../types';

// Mock API responses
export const api = {
  notes: {
    getAll: async (): Promise<Note[]> => {
      return [
        { id: '1', title: 'Product Roadmap 2025', content: '# Roadmap...', updatedAt: new Date().toISOString() },
      ];
    },
    save: async (note: Partial<Note>) => {
      console.log('Saving note:', note);
      return { success: true };
    }
  },
  ai: {
    chat: async (messages: ChatMessage[]): Promise<string> => {
      console.log('Sending to AI:', messages);
      // Simulate API delay
      await new Promise(r => setTimeout(r, 1000));
      return "This is a simulated AI response based on your workspace context.";
    },
    summarize: async (fileId: string): Promise<string> => {
      return "This document discusses the strategic goals for Q2 2024...";
    }
  },
  files: {
    upload: async (file: File) => {
      console.log('Uploading:', file.name);
      return { success: true, url: URL.createObjectURL(file) };
    }
  }
};
