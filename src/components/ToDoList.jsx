// components/ToDoList.jsx
import React, { useState, useEffect } from 'react';
import './ToDoList.css';

function ToDoList() {
  const [tasks, setTasks] = useState(() => {
    const stored = localStorage.getItem('tasks');
    return stored ? JSON.parse(stored) : [];
  });
  const [input, setInput] = useState('');
  const [editingIdx, setEditingIdx] = useState(null);
  const [editValue, setEditValue] = useState('');

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (e) => {
    e.preventDefault();
    if (input.trim()) {
      setTasks([...tasks, { text: input, completed: false }]);
      setInput('');
    }
  };

  const toggleTask = (idx) => {
    setTasks(tasks.map((task, i) =>
      i === idx ? { ...task, completed: !task.completed } : task
    ));
  };

  const startEdit = (idx) => {
    setEditingIdx(idx);
    setEditValue(tasks[idx].text);
  };

  const saveEdit = (idx) => {
    setTasks(tasks.map((task, i) =>
      i === idx ? { ...task, text: editValue } : task
    ));
    setEditingIdx(null);
    setEditValue('');
  };

  const deleteTask = (idx) => {
    setTasks(tasks.filter((_, i) => i !== idx));
  };

  return (
    <div className="todo-container">
      <h2>To-Do List</h2>
      <form onSubmit={addTask}>
        <input
          type="text"
          placeholder="Add task..."
          value={input}
          onChange={e => setInput(e.target.value)}
          required
        />
        <button type="submit">Add</button>
      </form>
      <ul>
        {tasks.map((task, idx) => (
          <li key={idx} className={task.completed ? 'done' : ''}>
            {editingIdx === idx ? (
              <>
                <input
                  type="text"
                  value={editValue}
                  onChange={e => setEditValue(e.target.value)}
                />
                <button onClick={() => saveEdit(idx)}>Save</button>
              </>
            ) : (
              <>
                <span onClick={() => toggleTask(idx)}>{task.text}</span>
                <button onClick={() => startEdit(idx)}>Edit</button>
                <button onClick={() => deleteTask(idx)}>Delete</button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ToDoList;
