import { create } from 'zustand';
import type { Task } from '../types/task';
import { fetchTasks } from '../services/taskService';

interface TaskState {
  tasks: Task[];
  isLoading: boolean;
  error: string | null;
  isLoggedIn: boolean;
  loadTasks: () => Promise<void>;
  addTask: (task: Task) => void;
  updateTask: (task: Task) => void;
  deleteTask: (id: number) => void;
  login: () => void;
  logout: () => void;
}

export const useTaskStore = create<TaskState>((set) => ({
  tasks: [],
  isLoading: false,
  error: null,
  isLoggedIn: false,

  loadTasks: async () => {
    set({ isLoading: true, error: null });
    try {
      const tasks = await fetchTasks();
      set({ tasks, isLoading: false });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unknown error';
      set({ error: message, isLoading: false });
    }
  },

  addTask: (task) => set((state) => ({ tasks: [...state.tasks, task] })),

  updateTask: (updatedTask) =>
    set((state) => ({
      tasks: state.tasks.map((t) => (t.id === updatedTask.id ? updatedTask : t)),
    })),

  deleteTask: (id) =>
    set((state) => ({ tasks: state.tasks.filter((t) => t.id !== id) })),

  login: () => set({ isLoggedIn: true }),
  logout: () => set({ isLoggedIn: false }),
}));