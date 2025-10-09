import { Box, Typography, Paper, Grid, Container } from "@mui/material";
import TaskForm from "../../components/tasks/TaskForm";
import useCreateTask from "./hooks/useCreateTask";
import CustomButton from "@/components/common/CustomButton";

const CreateTask = () => {
  const { goBack } = useCreateTask();
  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Grid item xs={12} lg={8}>
        <Paper elevation={2} sx={{ p: 3, mb: 3 }}>
          <Box sx={{ mb: 3 }}>
            <CustomButton
              onClickFunc={goBack}
              sx={{
                marginBottom: 2,
                display: "inline-block",
                cursor: "pointer",
              }}
              buttonText="&larr; Back"
              variant="text"
              testId="back-button"
            />
            <Typography
              variant="h4"
              fontWeight="bold"
              color="text.primary"
              gutterBottom
            >
              New Task
            </Typography>
          </Box>
          <Box sx={{ maxWidth: 800 }}>
            <TaskForm isEditing={false} />
          </Box>
        </Paper>
      </Grid>
    </Container>
  );
};

export default CreateTask;
