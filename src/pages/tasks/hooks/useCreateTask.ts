import { useNavigate } from "react-router-dom";

const useCreateTask = () => {
	const navigate = useNavigate();

	const goBack = () => {
		navigate('/');
	};

	return {
		goBack
	};
};

export default useCreateTask;
