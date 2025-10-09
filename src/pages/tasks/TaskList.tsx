import useTaskList from "./hooks/useTaskList";
import {
  Typography,
  Container,
  Box,
  Card,
  CardContent,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Fab,
} from "@mui/material";
import Grid from "@mui/material/Grid";
import TaskListItem from "../../components/tasks/TaskListItem";
import { Add } from "@mui/icons-material";
import { CSSTransition, TransitionGroup } from "react-transition-group";
import "./styles/TaskList.css";
import { createRef } from "react";
import CustomButton from "@/components/common/CustomButton";
import LoadingSpinner from "@/components/common/LoadingSpinner";

const Tasklist = () => {
  const {
    tasks,
    handleEditClick,
    loading,
    handleDelete,
    handleDeleteTask,
    handleClose,
    showDeleteModal,
    handleCreateClick,
    nodeRefs,
  } = useTaskList();

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box
        sx={{
          mb: 3,
          display: "flex",
          alignItems: "center",
          gap: 2,
          justifyContent: "space-between",
        }}
      >
        <Typography
          variant="h4"
          sx={{ fontSize: { xs: "1.5rem", sm: "2rem", md: "2.5rem" } }}
          gutterBottom
        >
          Atomic Task Manager
        </Typography>
        <CustomButton
          buttonText="Add New Task"
          startIcon={<Add />}
          onClickFunc={() => handleCreateClick()}
          sx={{ display: { xs: "none", sm: "flex" } }}
          testId="add-task"
        />
      </Box>
      {loading ? (
        <LoadingSpinner message="Loading tasks..." />
      ) : !tasks || tasks?.length === 0 ? (
        <Card>
          <CardContent
            sx={{
              textAlign: "center",
              height: 200,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              gap: 2,
            }}
          >
            <Typography variant="h6" color="text.secondary">
              No tasks found. Create your first task to get started!
            </Typography>
          </CardContent>
        </Card>
      ) : (
        <Grid container spacing={3}>
          <TransitionGroup component={null}>
            {tasks.map((task) => {
              if (!nodeRefs.current[task.id]) {
                nodeRefs.current[task.id] = createRef();
              }
              return (
                <CSSTransition
                  key={task.id}
                  timeout={300}
                  classNames="fade"
                  nodeRef={nodeRefs.current[task.id]}
                >
                  <Grid
                    item
                    size={{ xs: 12, md: 6, lg: 4 }}
                    key={task.id}
                    ref={nodeRefs.current[task.id]}
                  >
                    <TaskListItem
                      task={task}
                      handleEditClick={handleEditClick}
                      handleDelete={handleDelete}
                    />
                  </Grid>
                </CSSTransition>
              );
            })}
          </TransitionGroup>
        </Grid>
      )}
      <Dialog
        open={showDeleteModal}
        onClose={handleClose}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title">{"Confirm Delete"}</DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-description">
            Are you sure you want to delete this task?
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <CustomButton
            buttonText="Cancel"
            onClickFunc={handleClose}
            variant="text"
            testId="cancel-button"
          />
          <CustomButton
            buttonText="Delete"
            onClickFunc={handleDeleteTask}
            variant="contained"
            sx={{ backgroundColor: "error.main" }}
            testId="confirm-delete-button"
            color="error"
          />
        </DialogActions>
      </Dialog>
      <Fab
        color="primary"
        aria-label="add"
        sx={{
          display: {
            xs: "flex",
            sm: "none",
          },
          position: "fixed",
          top: 70,
          right: 16,
        }}
        onClick={() => handleCreateClick()}
      >
        <Add />
      </Fab>
    </Container>
  );
};

export default Tasklist;
