import { fetchSingleTask } from "@/services/api";
import { useTaskStore } from "@/stores/TaskStore";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";

const useEditTask = () => {
  const { taskId } = useParams<string>();
	const navigate = useNavigate();
	const [task, setTask] = useState(useTaskStore((state) => {return state.tasks.find(t => t.id === taskId)}));
	

	useEffect(() => {
		if (taskId) {
			fetchSingleTask(taskId).then((res) => {
				if (res.success && res.result) {
					setTask(res.result);
				} else {
					navigate('/');
				}
			});
		}
	}, [taskId, navigate]);

	const goBack = () => {
		navigate('/');
	};

	return {
		goBack,
		task
	};
};

export default useEditTask;
