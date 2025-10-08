import { fireEvent, render } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import TaskList from "../TaskList";
import useTaskList from "../hooks/useTaskList";

const initialValues = {
  tasks: [
    {
      id: "1",
      title: "Task 1",
      description: "Description 1",
      isCompleted: false,
      dueDate: null,
    },
    {
      id: "2",
      title: "Task 2",
      description: "Description 2",
      isCompleted: true,
      dueDate: "2023-12-31",
    },
  ],
  handleEditClick: vi.fn(),
  loading: false,
  handleDelete: vi.fn(),
  handleDeleteTask: vi.fn(),
  handleClose: vi.fn(),
  showDeleteModal: false,
  handleCreateClick: vi.fn(),
  nodeRefs: {
    current: {},
  },
};

vi.mock("@/pages/tasks/hooks/useTaskList");

const mockedUseTaskList = vi.mocked(useTaskList);

describe("TaskList", () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  it("render snapshot", () => {
    mockedUseTaskList.mockImplementation(() => initialValues);
    const { asFragment } = render(<TaskList />);
    expect(asFragment()).toMatchSnapshot();
  });
  describe("should show delete modal when showDeleteModal is true", () => {
    it("render snapshot", () => {
      mockedUseTaskList.mockImplementation(() => ({
        ...initialValues,
        showDeleteModal: true,
      }));
      const { asFragment } = render(<TaskList />);
      expect(asFragment()).toMatchSnapshot();
    });
    it("on delete click should call handleDeleteTask", () => {
      mockedUseTaskList.mockImplementation(() => ({
        ...initialValues,
        showDeleteModal: true,
      }));
      const { getByTestId } = render(<TaskList />);
      const confirmDeleteButton = getByTestId("confirm-delete-button");

      fireEvent.click(confirmDeleteButton);
      expect(initialValues.handleDeleteTask).toHaveBeenCalled();
    });

    it("on cancel click should call handleClose", () => {
      mockedUseTaskList.mockImplementation(() => ({
        ...initialValues,
        showDeleteModal: true,
      }));
      const { getByTestId } = render(<TaskList />);
      const cancelButton = getByTestId("cancel-button");

      fireEvent.click(cancelButton);
      expect(initialValues.handleClose).toHaveBeenCalled();
    });
  });

  it("clicking add button calls handleCreateClick", () => {
    mockedUseTaskList.mockImplementation(() => initialValues);
    const { getByTestId } = render(<TaskList />);
    const addButton = getByTestId("add-task-button");

    fireEvent.click(addButton);
    expect(initialValues.handleCreateClick).toHaveBeenCalled();
  });

  it("render snapshot - with no tasks", () => {
    mockedUseTaskList.mockImplementation(() => ({
      ...initialValues,
      tasks: [],
    }));
    const { asFragment } = render(<TaskList />);
    expect(asFragment()).toMatchSnapshot();
  });
});
