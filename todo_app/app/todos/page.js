'use client';

import { useState, useEffect } from 'react';
import ProtectedRoute from '@/src/components/ProtectedRoute';

export default function TodosPage() {
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState('');
  const [loading, setLoading] = useState(true);

  // Load todos when component mounts
  useEffect(() => {
    const fetchTodos = async () => {
      try {
        // This would be the actual API call with authentication
        // const response = await fetch('/api/todos', {
        //   headers: {
        //     'Authorization': `Bearer ${/* user's JWT token */}`
        //   }
        // });
        // const data = await response.json();
        // setTodos(data);

        // For now, using mock data
        setTodos([
          { id: 1, title: 'Sample Todo 1', completed: false },
          { id: 2, title: 'Sample Todo 2', completed: true },
        ]);
      } catch (error) {
        console.error('Failed to fetch todos:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchTodos();
  }, []);

  const addTodo = async (e) => {
    e.preventDefault();
    if (!newTodo.trim()) return;

    try {
      // This would be the actual API call with authentication
      // const response = await fetch('/api/todos', {
      //   method: 'POST',
      //   headers: {
      //     'Content-Type': 'application/json',
      //     'Authorization': `Bearer ${/* user's JWT token */}`
      //   },
      //   body: JSON.stringify({ title: newTodo })
      // });

      // Mock implementation
      const newTodoItem = {
        id: Date.now(),
        title: newTodo,
        completed: false
      };
      
      setTodos([...todos, newTodoItem]);
      setNewTodo('');
    } catch (error) {
      console.error('Failed to add todo:', error);
    }
  };

  return (
    <ProtectedRoute>
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6">My Todos</h1>
        
        <form onSubmit={addTodo} className="mb-6">
          <div className="flex gap-2">
            <input
              type="text"
              value={newTodo}
              onChange={(e) => setNewTodo(e.target.value)}
              placeholder="Add a new todo..."
              className="flex-1 px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <button
              type="submit"
              className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              Add
            </button>
          </div>
        </form>

        {loading ? (
          <p>Loading todos...</p>
        ) : (
          <ul className="space-y-2">
            {todos.map((todo) => (
              <li 
                key={todo.id} 
                className={`flex items-center justify-between p-4 border rounded-md ${
                  todo.completed ? 'bg-green-50' : 'bg-white'
                }`}
              >
                <span className={todo.completed ? 'line-through text-gray-500' : ''}>
                  {todo.title}
                </span>
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      // Toggle completed status
                      setTodos(todos.map(t => 
                        t.id === todo.id ? { ...t, completed: !t.completed } : t
                      ));
                    }}
                    className={`px-3 py-1 rounded text-sm ${
                      todo.completed 
                        ? 'bg-yellow-500 text-white' 
                        : 'bg-gray-200 text-gray-700'
                    }`}
                  >
                    {todo.completed ? 'Undo' : 'Complete'}
                  </button>
                  <button
                    onClick={() => {
                      // Delete todo
                      setTodos(todos.filter(t => t.id !== todo.id));
                    }}
                    className="px-3 py-1 bg-red-500 text-white rounded text-sm"
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </ProtectedRoute>
  );
}