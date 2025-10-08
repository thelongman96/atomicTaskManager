import type { Task } from "@/types/Task";
import { create } from "zustand";
import { persist } from 'zustand/middleware';

interface TaskStoreState {
	tasks: Task[];
	hasHydrated: boolean;
}

interface TaskStoreActions {
	storeTasks: (tasks: Task[]) => void;
	addTask: (task: Task) => void;
	updateTask: (id: string, updatedTask: Task) => void;
	deleteTask: (id: string) => void;
	setHasHydratedTrue: () => void;
}

type TaskStore = TaskStoreState & TaskStoreActions;

export const useTaskStore = create<TaskStore>()(
  persist(
	(set) => ({
	  tasks: [],
	  hasHydrated: false,
	  storeTasks: (tasks: Task[]) => set(() => ({ tasks })),
	  addTask: (task: Task) => set((state) => ({
			tasks: [...state.tasks, { ...task }]
	  })),
	  updateTask: (id: string, updatedTask: Task) => set((state) => ({
			tasks: state.tasks.map((task: Task) => task.id === id ? { ...task, ...updatedTask } : task)
	  })),
	  deleteTask: (id: string) => set((state) => ({
			tasks: state.tasks.filter((task: Task) => task.id !== id)
	  })),
	  setHasHydratedTrue: () => set({ hasHydrated: true }),
	}),
	{
	  name: 'task-storage',
	  onRehydrateStorage: (state) => {
			return () => {
				state?.setHasHydratedTrue();
			};
	  },
	}
  )
);