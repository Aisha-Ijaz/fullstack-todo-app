// frontend/src/components/tasks/task-form.jsx
'use client';

import { useState } from 'react';
import Input from '@/src/components/ui/input';
import Button from '@/src/components/ui/button';
import { useAuth } from '@/src/hooks/useAuth';
import apiClient from '@/src/lib/api';

export default function TaskForm({ onSuccess, onCancel, task = null }) {
  const [formData, setFormData] = useState({
    title: task?.title || '',
    description: task?.description || '',
    completed: task?.completed || false,
    due_date: task?.due_date || '',
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const { user, loading: authLoading } = useAuth();

  // Don't render form if auth is still loading
  if (authLoading) {
    return <div>Loading...</div>;
  }

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    } else if (formData.title.length > 255) {
      newErrors.title = 'Title is too long';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    setIsLoading(true);

    try {
      if (task) {
        // Update existing task
        const updatedTask = await apiClient.updateTask(task.id, formData);
        onSuccess(updatedTask);
      } else {
        // Create new task
        const newTask = await apiClient.createTask(formData);
        onSuccess(newTask);
      }
    } catch (error) {
      console.error('Error saving task:', error);
      setErrors({ general: error.message });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <Input
          id="title"
          name="title"
          type="text"
          placeholder="Task title"
          value={formData.title}
          onChange={handleChange}
          error={errors.title}
          required
        />
      </div>

      <div>
        <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
          Description
        </label>
        <textarea
          id="description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Task description"
          className="w-full p-2 border border-input rounded-md focus:ring-blue-500 focus:border-blue-500"
          rows="3"
        />
      </div>

      <div>
        <label htmlFor="due_date" className="block text-sm font-medium text-gray-700 mb-1">
          Due Date
        </label>
        <input
          type="date"
          id="due_date"
          name="due_date"
          value={formData.due_date}
          onChange={handleChange}
          className="w-full p-2 border border-input rounded-md focus:ring-blue-500 focus:border-blue-500"
        />
      </div>

      <div className="flex items-center">
        <input
          type="checkbox"
          id="completed"
          name="completed"
          checked={formData.completed}
          onChange={handleChange}
          className="h-4 w-4 text-blue-600 rounded"
        />
        <label htmlFor="completed" className="ml-2 text-sm text-gray-700">
          Completed
        </label>
      </div>

      {errors.general && (
        <div className="text-red-500 text-sm">{errors.general}</div>
      )}

      <div className="flex space-x-2">
        <Button type="submit" disabled={isLoading}>
          {isLoading ? (task ? 'Updating...' : 'Creating...') : (task ? 'Update Task' : 'Create Task')}
        </Button>
        {onCancel && (
          <Button type="button" variant="secondary" onClick={onCancel}>
            Cancel
          </Button>
        )}
      </div>
    </form>
  );
}