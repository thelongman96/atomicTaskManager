import { useNavigate } from "react-router-dom";

const useNotFound = () => {
	const navigate = useNavigate();

	const goBack = () => {
		navigate('/');
	};

	return {
		goBack,
	};
};

export default useNotFound;
