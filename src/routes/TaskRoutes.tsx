import { Route, Routes } from "react-router-dom";
import { TaskLayout } from "@/layouts/TaskLayout";
import { lazy } from "react";
import TaskList from "@/pages/tasks/TaskList";
import NotFoundPage from "@/pages/404";

const EditTask = lazy(() => import("@/pages/tasks/EditTask"));
const CreateTask = lazy(() => import("@/pages/tasks/CreateTask"));

const TaskRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<TaskLayout />}>
        <Route index element={<TaskList />} />
        <Route path="new" element={<CreateTask />} />
        <Route path="edit/:taskId" element={<EditTask />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
};

export default TaskRoutes;
