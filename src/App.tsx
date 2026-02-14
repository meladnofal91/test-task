import { useTasks } from "./hooks/useTasks";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import FilterBar from "./components/FilterBar";
import ConfirmModal from "./components/ConfirmModal";

import "./index.css";

export default function App() {
  const {
    filteredTasks,
    filter,
    setFilter,
    taskToDelete,
    addTask,
    toggleTask,
    requestDelete,
    confirmDelete,
    cancelDelete,
  } = useTasks();

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-2xl mx-auto space-y-6">
        <h1 className="text-3xl font-bold text-center">Advanced Todo App</h1>

        <TaskForm onAdd={addTask} />
        <FilterBar filter={filter} onChange={setFilter} />
        <TaskList
          tasks={filteredTasks}
          onToggle={toggleTask}
          onDelete={requestDelete}
        />

        <ConfirmModal
          open={!!taskToDelete}
          title="Delete Task"
          message={
            taskToDelete
              ? `Are you sure you want to delete "${taskToDelete.title}"?`
              : ""
          }
          onConfirm={confirmDelete}
          onCancel={cancelDelete}
        />
      </div>
    </div>
  );
}
