import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addTask } from '../redux/todoActions';
import './AddTask.css';

function AddTask() {
  const [input, setInput] = useState('');
  const dispatch = useDispatch();

  const handleAddTask = (e) => {
    e.preventDefault();
    if (input.trim()) {
      dispatch(addTask(input.trim()));
      setInput('');
    }
  };

  return (
    <div className="add-task-container">
      <form onSubmit={handleAddTask}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter a new task..."
          className="task-input"
        />
        <button type="submit" className="add-btn">
          Add Task
        </button>
      </form>
    </div>
  );
}

export default AddTask;
