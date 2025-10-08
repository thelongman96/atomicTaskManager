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
  Button,
  Fab,
} from "@mui/material";
import Grid from "@mui/material/Grid";
import TaskListItem from "../../components/tasks/TaskListItem";
import SpinningLogo from "@/components/common/SpinningLogo";
import { Add } from "@mui/icons-material";
import { CSSTransition, TransitionGroup } from "react-transition-group";
import "./styles/TaskList.css";
import { createRef } from "react";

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
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={() => handleCreateClick()}
          sx={{ display: { xs: "none", sm: "flex" } }}
          data-testid="add-task-button"
          data-cy="add-task-button"
        >
          Add New Task
        </Button>
      </Box>
      {loading ? (
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: 2,
            flexDirection: "column",
            mt: 10,
          }}
        >
          <Typography
            variant="body1"
            color="text.secondary"
            fontSize={18}
            fontWeight={800}
          >
            Loading tasks...
          </Typography>
          <SpinningLogo />
        </Box>
      ) : !tasks || tasks?.length === 0 ? (
        <Card>
          <CardContent sx={{ textAlign: "center", py: 8 }}>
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
          <Button onClick={handleClose} data-testid="cancel-button">
            Cancel
          </Button>
          <Button
            variant="contained"
            color="error"
            onClick={handleDeleteTask}
            autoFocus
            data-testid="confirm-delete-button"
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>
      <Fab
        color="primary"
        aria-label="add"
        sx={{
          display: {
            xs: "flex",
            sm: "none",
            md: "none",
            lg: "none",
            xl: "none",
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
