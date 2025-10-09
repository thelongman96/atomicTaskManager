import { editTask } from "@/services/api";
import { useTaskStore } from "@/stores/TaskStore";
import { useState } from "react";

const useTaskListItem = () => {
	const { updateTask } = useTaskStore();
	const { tasks } = useTaskStore((state) => state);
	const [updating, setUpdating] = useState(false);

	const updateCompleteStatus = async (id: string, isCompleted: boolean) => {
		// Update task completion status
		setUpdating(true);
		const taskToUpdate = tasks.find(t => t.id === id);
		if (taskToUpdate) {
			const {success, result} = await editTask({ ...taskToUpdate, isCompleted }, id);
			if(success && result) {
				updateTask(id, result);
			}
		}
		setUpdating(false);
	}
	return { updateCompleteStatus, updating };
};

export default useTaskListItem;