export interface Task {
  id: string;
  title: string;
  description?: string;
  isCompleted?: boolean;
  dueDate?: Date; // ISO 8601 Date String
}

export interface FormData {
  title: string;
  description: string;
  isCompleted: boolean;
  dueDate?: Date | undefined;
}

export interface TaskFormErrors {
  title?: string;
  description?: string;
  dueDate?: string;
  [key: string]: string | undefined;
}

export interface ApiResponse<T> {
  success: boolean;
  result?: T;
};