import type { Task } from "@/types/TaskTypes";
import { create } from "zustand";

interface TaskStoreState {
	tasks: Task[];
}

interface TaskStoreActions {
	storeTasks: (tasks: Task[]) => void;
	addTask: (task: Task) => void;
	updateTask: (id: string, updatedTask: Task) => void;
	deleteTask: (id: string) => void;
}

type TaskStore = TaskStoreState & TaskStoreActions;

export const useTaskStore = create<TaskStore>()(
	(set) => ({
	  tasks: [],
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
	}),
);