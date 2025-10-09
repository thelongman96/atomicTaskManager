import { createNewTask, editTask } from "@/services/api";
import { useTaskStore } from "@/stores/TaskStore";
import dayjs from "dayjs";
import { useState } from "react";
import { useNavigate } from "react-router";
import { isEmpty } from "lodash";
import type { Task, FormData, TaskFormErrors } from "@/types/TaskTypes";

const useTaskForm = (props: { isEditing: boolean; initialValues?: Task }) => {
	const navigate = useNavigate();
	const {updateTask, addTask} = useTaskStore((state) => state);
 	const { isEditing = false, initialValues } = props;

  // Form state
	const [formData, setFormData] = useState<FormData>({
		title: initialValues?.title || '',
		description: initialValues?.description || '',
		dueDate: initialValues?.dueDate || undefined,
		isCompleted: initialValues?.isCompleted || false,
	});


  const [errors, setErrors] = useState<TaskFormErrors>({});
	const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (field: string) => (value: string | boolean) => {
    // Update form data
    setFormData({
      ...formData,
      [field]: value
    });
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors({
        ...errors,
        [field]: ''
      });
    }
  };

	const validateForm = () => {
    // Basic validation
    const newErrors: TaskFormErrors = {};
    
    if (!formData.title) {
      // Title is required
      newErrors.title = 'Title is required';
    }

		if (formData.title.length > 50) {
      // Title max length 50 chars
      newErrors.title = 'Title must be at most 50 characters';
    }

    if (!formData.description) {
      // Description is required
      newErrors.description = 'Description is required';
    }

		if (formData.dueDate && dayjs(formData.dueDate).isBefore(dayjs())) {
      // Due date cannot be in the past if set
      newErrors.dueDate = 'Due date cannot be in the past';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleFormSubmit = async () => {
    if (!validateForm()) return;

    setIsSubmitting(true);
    const {success, result} = isEditing && initialValues ? await editTask(formData, initialValues.id) : await createNewTask(formData);
    if (success && result?.id) {
			if (isEditing) {
				updateTask(result.id, result);
			} else {
				addTask(result);
			}
			navigate(`/`);
    }
    setIsSubmitting(false);
  };

	const handleResetClick = () => {
    //set form data back to initial values
		setErrors({});
		setFormData({
			title: initialValues?.title || '',
			description: initialValues?.description || '',
			dueDate: initialValues?.dueDate || undefined,
			isCompleted: initialValues?.isCompleted || false,
		});
	};

  const disabled =
    formData.title === '' ||
    formData.description === '' ||
		(initialValues && initialValues.title === formData.title && initialValues.description === formData.description && initialValues.isCompleted === formData.isCompleted && (initialValues.dueDate === formData.dueDate || (!initialValues.dueDate && formData.dueDate === undefined)));

  const canReset = !isEmpty(initialValues)
    ? formData.title !== initialValues?.title ||
      formData.description !== initialValues?.description ||
      formData.isCompleted !== initialValues?.isCompleted ||
      formData.dueDate !== initialValues?.dueDate
    : formData.title !== '' || formData.description !== '' || formData.dueDate !== undefined;

	return {
		formData,
		errors,
		isSubmitting,
		handleInputChange,
		handleFormSubmit,
		handleResetClick,
		isEditing,
		disabled,
    canReset
	};
};

export default useTaskForm;