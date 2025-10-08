import {
  renderHook,
  cleanup,
  waitFor,
  act,
} from '@testing-library/react';
import useTaskList from '../useTaskList';
import * as api from "@/services/api";

const mockDeleteTaskItem = vi.spyOn(api, 'deleteTaskItem').mockResolvedValue({ success: true });
vi.spyOn(api, 'fetchTasks').mockResolvedValue([{ id: '1', title: 'Test Task' }]);

const mockNavigate = vi.fn();

vi.mock('react-router-dom', (importActual) => ({
  ...importActual,
  useNavigate: () => mockNavigate,
}));

describe('useTaskList', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    cleanup();
  });

  it('invokes handleChangeInput function changes form state', async () => {
    const { result } = renderHook(useTaskList);
    act(() => {
      result.current.handleCreateClick();
    });

    await waitFor(() => {
      expect(mockNavigate).toHaveBeenCalled();
    });
  });

	it('invokes handleEditClick function changes form state', async () => {
    const { result } = renderHook(useTaskList);
    act(() => {
      result.current.handleEditClick("1");
    });

    await waitFor(() => {
      expect(mockNavigate).toHaveBeenCalled();
    });
	});

	it('invokes handleDelete function changes form state', async () => {
		const { result } = renderHook(useTaskList);
		act(() => {
			result.current.handleDelete('1');
		});
		expect (result.current.showDeleteModal).toBe(true);
		act(() => {
			result.current.handleDeleteTask();
		});
		expect(mockDeleteTaskItem).toHaveBeenCalled();
	});

});
