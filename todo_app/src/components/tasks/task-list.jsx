// frontend/src/components/tasks/task-list.jsx
'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/src/hooks/useAuth';
import apiClient from '@/src/lib/api';
import TaskItem from '@/src/components/tasks/task-item';
import LoadingSpinner from '@/src/components/ui/loading-spinner';
import ErrorMessage from '@/src/components/ui/error-message';

export default function TaskList() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { user, loading: authLoading } = useAuth();

  useEffect(() => {
    if (user && !authLoading) {
      fetchTasks();
    }
  }, [user, authLoading]);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const data = await apiClient.getTasks();
      setTasks(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleTaskUpdate = async (updatedTask) => {
    try {
      const data = await apiClient.updateTask(updatedTask.id, updatedTask);
      setTasks(tasks.map(task => task.id === data.id ? data : task));
    } catch (err) {
      setError(err.message);
    }
  };

  const handleTaskDelete = async (taskId) => {
    try {
      await apiClient.deleteTask(taskId);
      setTasks(tasks.filter(task => task.id !== taskId));
    } catch (err) {
      setError(err.message);
    }
  };

  // Show loading if auth is still loading or tasks are loading
  if (authLoading || loading) {
    return (
      <div className="flex justify-center items-center py-10">
        <LoadingSpinner />
      </div>
    );
  }

  if (error) {
    return <ErrorMessage message={`Failed to load tasks: ${error}`} />;
  }

  return (
    <div className="space-y-4">
      {tasks.length === 0 ? (
        <div className="text-center py-10">
          <p className="text-gray-500">No tasks found. Create your first task!</p>
        </div>
      ) : (
        tasks.map(task => (
          <TaskItem
            key={task.id}
            task={task}
            onUpdate={handleTaskUpdate}
            onDelete={handleTaskDelete}
          />
        ))
      )}
    </div>
  );
}