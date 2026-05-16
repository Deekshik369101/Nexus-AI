/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type User = {
  id: string;
  email: string;
  name: string;
  avatar?: string;
};

export type Workspace = {
  id: string;
  name: string;
  icon?: string;
};

export type Note = {
  id: string;
  title: string;
  content: string;
  updatedAt: string;
  folderId?: string;
};

export type ChatMessage = {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
};

export type ChatSession = {
  id: string;
  title: string;
  lastMessage?: string;
  updatedAt: string;
};

export type FileAsset = {
  id: string;
  name: string;
  type: string;
  size: number;
  url: string;
  updatedAt: string;
  summary?: string;
};

export type TaskStatus = 'todo' | 'in-progress' | 'completed';

export type Task = {
  id: string;
  title: string;
  description?: string;
  status: TaskStatus;
  priority: 'low' | 'medium' | 'high';
  dueDate?: string;
};
