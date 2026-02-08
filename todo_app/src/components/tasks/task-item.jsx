// frontend/src/components/tasks/task-item.jsx
'use client';

import { useState } from 'react';
import Button from '@/src/components/ui/button';
import Input from '@/src/components/ui/input';
import { TrashIcon, PencilIcon, CheckCircleIcon, XCircleIcon } from '@heroicons/react/24/outline';

export default function TaskItem({ task, onUpdate, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    title: task.title,
    description: task.description || '',
    completed: task.completed,
  });

  const handleEditToggle = () => {
    setIsEditing(!isEditing);
    setEditData({
      title: task.title,
      description: task.description || '',
      completed: task.completed,
    });
  };

  const handleEditChange = (e) => {
    const { name, value, type, checked } = e.target;
    setEditData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSave = async () => {
    try {
      await onUpdate({
        ...task,
        ...editData
      });
      setIsEditing(false);
    } catch (error) {
      console.error('Error updating task:', error);
    }
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditData({
      title: task.title,
      description: task.description || '',
      completed: task.completed,
    });
  };

  const handleStatusToggle = async () => {
    try {
      await onUpdate({
        ...task,
        completed: !task.completed
      });
    } catch (error) {
      console.error('Error updating task status:', error);
    }
  };

  return (
    <div className={`border rounded-lg p-4 ${task.completed ? 'bg-green-50' : 'bg-white'}`}>
      {isEditing ? (
        <div className="space-y-3">
          <Input
            name="title"
            value={editData.title}
            onChange={handleEditChange}
            placeholder="Task title"
          />
          <textarea
            name="description"
            value={editData.description}
            onChange={handleEditChange}
            placeholder="Task description"
            className="w-full p-2 border rounded-md"
            rows="3"
          />
          <div className="flex items-center space-x-2">
            <input
              type="checkbox"
              id="completed-edit"
              name="completed"
              checked={editData.completed}
              onChange={handleEditChange}
              className="h-4 w-4 text-blue-600 rounded"
            />
            <label htmlFor="completed-edit" className="text-sm">
              Completed
            </label>
          </div>
          <div className="flex space-x-2">
            <Button onClick={handleSave} variant="primary" size="sm">
              Save
            </Button>
            <Button onClick={handleCancel} variant="secondary" size="sm">
              Cancel
            </Button>
          </div>
        </div>
      ) : (
        <div className="flex flex-col space-y-2">
          <div className="flex items-start justify-between">
            <div className="flex items-start space-x-2">
              <button 
                onClick={handleStatusToggle}
                className={`mt-1 ${task.completed ? 'text-green-500' : 'text-gray-400'}`}
                aria-label={task.completed ? "Mark as incomplete" : "Mark as complete"}
              >
                {task.completed ? (
                  <CheckCircleIcon className="h-5 w-5" />
                ) : (
                  <XCircleIcon className="h-5 w-5" />
                )}
              </button>
              <div>
                <h3 className={`font-medium ${task.completed ? 'line-through text-gray-500' : ''}`}>
                  {task.title}
                </h3>
                {task.description && (
                  <p className={`text-sm mt-1 ${task.completed ? 'line-through text-gray-500' : 'text-gray-600'}`}>
                    {task.description}
                  </p>
                )}
              </div>
            </div>
            <div className="flex space-x-1">
              <Button 
                onClick={handleEditToggle} 
                variant="ghost" 
                size="sm"
                className="p-2"
              >
                <PencilIcon className="h-4 w-4" />
              </Button>
              <Button 
                onClick={() => onDelete(task.id)} 
                variant="ghost" 
                size="sm"
                className="p-2 text-red-500 hover:text-red-700"
              >
                <TrashIcon className="h-4 w-4" />
              </Button>
            </div>
          </div>
          <div className="text-xs text-gray-500">
            Created: {new Date(task.created_at).toLocaleDateString()}
            {task.due_date && ` | Due: ${new Date(task.due_date).toLocaleDateString()}`}
          </div>
        </div>
      )}
    </div>
  );
}