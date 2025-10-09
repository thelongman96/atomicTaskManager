import { getTasks, createTask, updateTask, deleteTask, getTaskById } from '@/services/mock-api';
import type { ApiResponse, Task } from '@/types/TaskTypes';
import { toast } from 'react-toastify';

const handleError = (message: string) => {
	toast.error(message);
	return { success: false, result: null };
}

export const fetchTasks = async (): Promise<ApiResponse<Task[] | null>> => {
	try {
		const response = await getTasks();
		return {success: true, result: response};
	} catch (error) {
		return handleError(`Failed to fetch tasks: ${(error as Error).message}`);
	}
}

export const fetchSingleTask = async (taskId: string): Promise<ApiResponse<Task | null>> => {
	try {
		const response = await getTaskById(taskId);
		return {success: true, result: response};
	} catch (error) {
		return handleError(`Failed to retrieve task: ${(error as Error).message}`);
	}
}

export const createNewTask = async (task: Omit<Task, 'id' | 'isCompleted'>): Promise<ApiResponse<Task | null>> => {
	try {
		const response = await createTask(task);
		toast.success("Task created successfully");
		return {success: true, result: response};
	} catch (error) {
		return handleError(`Failed to create task: ${(error as Error).message}`);
	}
}

export const editTask = async (task: Omit<Task, 'id'>, taskId: string): Promise<ApiResponse<Task | null>> => {
	try {
		const response = await updateTask(taskId, task);
		toast.success("Task updated successfully");
		return {success: true, result: response};
	} catch (error) {
		return handleError(`Failed to update task: ${(error as Error).message}`);
	}
}

export const deleteTaskItem = async (taskId: string): Promise<ApiResponse<null>> => {
	try {
		await deleteTask(taskId);
		toast.success("Task deleted successfully");
		return { success: true };
	} catch (error) {
		return handleError(`Failed to delete task: ${(error as Error).message}`);
	}
}