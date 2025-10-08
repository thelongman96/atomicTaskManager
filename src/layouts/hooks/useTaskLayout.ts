import { useNavigate } from "react-router";

const useTaskLayout = () => {
	const navigate = useNavigate();

	const navToHome = () => {
		navigate('/');
	}

	const handleCreateClick = () => {
		navigate('/new');
	}

	return {
		handleCreateClick,
		navToHome
	};
};

export default useTaskLayout;
