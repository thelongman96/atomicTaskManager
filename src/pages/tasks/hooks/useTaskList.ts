import { deleteTaskItem, fetchTasks } from "@/services/api";
import { useTaskStore } from "@/stores/TaskStore";
import { useCallback, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

const useTaskList = () => {
  const navigate = useNavigate();
	  const nodeRefs = useRef<
    Record<string, React.RefObject<HTMLDivElement | null>>
  >({});
	const { tasks, storeTasks } = useTaskStore((state) => state);
	const [loading, setLoading] = useState(true);
	const [showDeleteModal, setShowDeleteModal] = useState(false);
	const [taskToDelete, setTaskToDelete] = useState<string | null>(null);

	const { deleteTask } = useTaskStore((state) => state);

	const fetchTaskData = useCallback(async() => {
		setLoading(true);
		const {success, result} = await fetchTasks();
		if (success && result) {
			storeTasks(result);
		}
		setLoading(false);
	}, [storeTasks])

	useEffect(() => {
		fetchTaskData();
	}, [fetchTaskData]);

	const handleEditClick = (id: string) => navigate(`edit/${id}`);

	const handleCreateClick = () => navigate(`new`);

	const handleDelete = (id: string) => {
		setTaskToDelete(id);
		setShowDeleteModal(true);
	};

	const handleClose = () => {
		setShowDeleteModal(false);
		setTaskToDelete(null);
	};

	const handleDeleteTask = async () => {
		if (taskToDelete) {
			const { success } = await deleteTaskItem(taskToDelete);
			if (success) {
				deleteTask(taskToDelete);
			}
			handleClose();
		}
	};

	return {
		tasks,
		handleEditClick,
		handleCreateClick,
		loading,
		handleDelete,
		handleDeleteTask,
    handleClose,
    showDeleteModal,
		nodeRefs
	};
};

export default useTaskList;