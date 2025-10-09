import { Box, Typography, Paper, Grid, Container } from "@mui/material";
import TaskForm from "../../components/tasks/TaskForm";
import useEditTask from "./hooks/useEditTask";
import CustomButton from "@/components/common/CustomButton";
import LoadingSpinner from "@/components/common/LoadingSpinner";

const EditTask = () => {
  const { goBack, task, loading } = useEditTask();

  if (loading) {
    return <LoadingSpinner message="Loading task..." />;
  }

  if (!task) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Grid item xs={12} lg={8}>
          <Paper elevation={2} sx={{ p: 3, mb: 3 }}>
            <Container
              maxWidth="lg"
              sx={{
                py: 4,
                display: "flex",
                justifyContent: "center",
                flexDirection: "column",
                alignItems: "center",
              }}
            >
              <Typography variant="h6" color="text.secondary" gutterBottom>
                We could not find the task you are looking for.
              </Typography>
              <CustomButton
                onClickFunc={goBack}
                buttonText="Return Home"
                variant="contained"
                testId="return-home"
              />
            </Container>
          </Paper>
        </Grid>
      </Container>
    );
  }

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
              Edit Task
            </Typography>
          </Box>
          <Box sx={{ maxWidth: 800 }}>
            <TaskForm isEditing={true} initialValues={task} />
          </Box>
        </Paper>
      </Grid>
    </Container>
  );
};

export default EditTask;
