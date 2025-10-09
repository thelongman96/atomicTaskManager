import CustomTextInput from "@/components/common/CustomTextInput";
import { Box, Divider } from "@mui/material";
import CustomButton from "@/components/common/CustomButton";
import useTaskForm from "./hooks/useTaskForm";
import CustomDatePicker from "@/components/common/CustomDatePicker";
import CustomSwitch from "@/components/common/CustomSwitch";
import type { Task } from "@/types/TaskTypes";

const TaskForm = (props: { isEditing: boolean; initialValues?: Task }) => {
  const {
    handleFormSubmit,
    handleInputChange,
    formData,
    errors,
    handleResetClick,
    disabled,
    isEditing,
    isSubmitting,
    canReset = false,
  } = useTaskForm(props);

  return (
    <Box component="form" onSubmit={handleFormSubmit}>
      <CustomTextInput
        fullWidth
        fieldId="title"
        fieldLabel="Task Title"
        fieldType="text"
        value={formData.title}
        onChange={handleInputChange("title")}
        errors={errors.title ? [errors.title] : []}
        sx={{ mb: 3 }}
      />
      <CustomTextInput
        fullWidth
        fieldId="description"
        fieldLabel="Description"
        fieldType="text"
        value={formData.description}
        onChange={handleInputChange("description")}
        errors={errors.description ? [errors.description] : []}
        sx={{ mb: 3 }}
        multiline={true}
        minRows={3}
      />

      <CustomDatePicker
        value={formData.dueDate}
        label="Due Date"
        onChangeFunc={(date) =>
          handleInputChange("dueDate")(date ? date.toString() : "")
        }
        errors={errors.dueDate ? [errors.dueDate] : []}
      />

      {isEditing && (
        <CustomSwitch
          value={formData.isCompleted}
          onClickFunc={() =>
            handleInputChange("isCompleted")(!formData.isCompleted)
          }
          label="Completed"
          disabled={isSubmitting}
        />
      )}

      <Divider sx={{ my: 2 }} />

      <Box sx={{ display: "flex", justifyContent: "flex-start", gap: 2 }}>
        {handleResetClick && (
          <Box style={{ width: "100px" }}>
            <CustomButton
              disabled={isSubmitting || !canReset}
              buttonText="Reset"
              onClickFunc={handleResetClick}
              testId="reset"
            />
          </Box>
        )}
        <Box sx={{ width: "100px" }}>
          <CustomButton
            buttonText={isEditing ? "Update" : "Create"}
            isLoading={isSubmitting}
            onClickFunc={handleFormSubmit}
            disabled={isSubmitting || disabled}
            testId="submit"
          />
        </Box>
      </Box>
    </Box>
  );
};

export default TaskForm;
