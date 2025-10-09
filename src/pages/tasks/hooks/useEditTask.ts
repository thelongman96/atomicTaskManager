import { fetchSingleTask } from "@/services/api";
import { useTaskStore } from "@/stores/TaskStore";
import { useCallback, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";

const useEditTask = () => {
  const { taskId } = useParams<string>();
	const navigate = useNavigate();
	const [loading, setLoading] = useState<boolean>(true);
	const [task, setTask] = useState(useTaskStore((state) => state.tasks.find((t) => t.id === taskId)) || null);

	const fetchTaskData = useCallback(async () => {
		setLoading(true);
		if (taskId) {
			const { success, result } = await fetchSingleTask(taskId);
			if (success && result) {
				setTask(result);
			}
		}
		setLoading(false);
	}, [taskId]);

	useEffect(() => {
		fetchTaskData();
	}, [fetchTaskData, taskId]);

	const goBack = () => {
		navigate('/');
	};

	return {
		goBack,
		task,
		loading
	};
};

export default useEditTask;
