import { useState, useEffect, useMemo, useCallback } from "react";
import type { Task, FilterType } from "../types";

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>(() => {
    const stored = localStorage.getItem("tasks");
    return stored ? JSON.parse(stored) : [];
  });
  const [filter, setFilter] = useState<FilterType>("all");
  const [taskToDelete, setTaskToDelete] = useState<Task | null>(null);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = useCallback((title: string, description?: string) => {
    const newTask: Task = {
      id: Date.now(),
      title,
      description,
      completed: false,
      createdAt: new Date().toISOString(),
    };
    setTasks((prev) => [newTask, ...prev]);
  }, []);

  const toggleTask = useCallback((id: number) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    );
  }, []);

  const requestDelete = useCallback((task: Task) => {
    setTaskToDelete(task);
  }, []);

  const confirmDelete = useCallback(() => {
    if (!taskToDelete) return;
    setTasks((prev) => prev.filter((task) => task.id !== taskToDelete.id));
    setTaskToDelete(null);
  }, [taskToDelete]);

  const cancelDelete = useCallback(() => {
    setTaskToDelete(null);
  }, []);

  const filteredTasks = useMemo(() => {
    switch (filter) {
      case "completed":
        return tasks.filter((t) => t.completed);
      case "active":
        return tasks.filter((t) => !t.completed);
      default:
        return tasks;
    }
  }, [tasks, filter]);

  return {
    tasks,
    filteredTasks,
    filter,
    setFilter,
    taskToDelete,
    addTask,
    toggleTask,
    requestDelete,
    confirmDelete,
    cancelDelete,
  };
}
