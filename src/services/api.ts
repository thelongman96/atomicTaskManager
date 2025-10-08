import { getTasks, createTask, updateTask, deleteTask, getTaskById } from '@/services/mock-api';
import type { Task } from '@/types/Task';
import { toast } from 'react-toastify';

export const fetchTasks = async () => {
	try {
		const response = await getTasks();
		return {success: true, result: response};
	} catch (error) {
		toast.error(`Failed to fetch tasks: ${(error as Error).message}`);
		return { success: false, result: null };
	}
}

export const fetchSingleTask = async (taskId: string) => {
	try {
		const response = await getTaskById(taskId);
		return {success: true, result: response};
	} catch (error) {
		toast.error(`Failed to retrieve task: ${(error as Error).message}`);
		return { success: false, result: null };
	}
}

export const createNewTask = async (task: Omit<Task, 'id' | 'isCompleted'>) => {
	try {
		const response = await createTask(task);
		toast.success("Task created successfully");
		return {success: true, result: response};
	} catch (error) {
		toast.error(`Failed to create task: ${(error as Error).message}`);
		return { success: false, result: null };
	}
}

export const editTask = async (task: Omit<Task, 'id'>, taskId: string) => {
	try {
		const response = await updateTask(taskId, task);
		toast.success("Task updated successfully");
		return {success: true, result: response};
	} catch (error) {
		toast.error(`Failed to update task: ${(error as Error).message}`);
		return { success: false, result: null };
	}
}

export const deleteTaskItem = async (taskId: string) => {
	try {
		await deleteTask(taskId);
		toast.success("Task deleted successfully");
		return { success: true };
	} catch (error) {
		toast.error(`Failed to delete task: ${(error as Error).message}`);
		return { success: false };
	}
}