import {
  Typography,
  Box,
  Button,
  Card,
  CardContent,
  CardActions,
  Chip,
  IconButton,
  CircularProgress,
} from "@mui/material";
import {
  Edit,
  Delete,
  CheckCircle,
  RadioButtonUnchecked,
} from "@mui/icons-material";
import type { Task } from "@/types/TaskTypes";
import useTaskListItem from "./hooks/useTaskListItem";

const TaskListItem = ({
  task,
  handleEditClick,
  handleDelete,
}: {
  task: Task;
  handleEditClick: (id: string) => void;
  handleDelete: (id: string) => void;
}) => {
  const { updateCompleteStatus, updating } = useTaskListItem();
  return (
    <Card
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <CardContent sx={{ flexGrow: 1 }}>
        <Typography variant="h6" gutterBottom>
          {task.title}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {task.description}
        </Typography>
        {task.dueDate && (
          <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
            Due: {new Date(task.dueDate).toLocaleDateString()}
          </Typography>
        )}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            mt: 1,
          }}
        >
          <Chip
            label={task.isCompleted ? "Completed" : "In Progress"}
            color={task.isCompleted ? "success" : "default"}
            size="small"
            icon={task.isCompleted ? <CheckCircle /> : <RadioButtonUnchecked />}
          />
        </Box>
      </CardContent>
      <CardActions sx={{ justifyContent: "flex-end" }}>
        <Button
          size="small"
          onClick={() => updateCompleteStatus(task.id, !task.isCompleted)}
        >
          {updating ? (
            <CircularProgress size={16} />
          ) : task.isCompleted ? (
            "Set to In Progress"
          ) : (
            "Set to Complete"
          )}
        </Button>
        <IconButton size="small" onClick={() => handleEditClick(task.id)}>
          <Edit fontSize="small" />
        </IconButton>
        <IconButton
          size="small"
          color="error"
          onClick={() => handleDelete(task.id)}
        >
          <Delete fontSize="small" />
        </IconButton>
      </CardActions>
    </Card>
  );
};

export default TaskListItem;
