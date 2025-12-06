import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { toggleTask, editTask, deleteTask } from '../redux/todoActions';
import './Task.css';

function Task({ task }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(task.description);
  const dispatch = useDispatch();

  const handleToggle = () => {
    dispatch(toggleTask(task.id));
  };

  const handleEditSave = () => {
    if (editValue.trim()) {
      dispatch(editTask(task.id, editValue.trim()));
      setIsEditing(false);
    }
  };

  const handleDelete = () => {
    dispatch(deleteTask(task.id));
  };

  const handleCancel = () => {
    setEditValue(task.description);
    setIsEditing(false);
  };

  return (
    <div className={`task-item ${task.isDone ? 'done' : ''}`}>
      <div className="task-content">
        <input
          type="checkbox"
          checked={task.isDone}
          onChange={handleToggle}
          className="task-checkbox"
        />
        {isEditing ? (
          <input
            type="text"
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            className="task-edit-input"
            autoFocus
          />
        ) : (
          <span className="task-description">{task.description}</span>
        )}
      </div>
      <div className="task-actions">
        {isEditing ? (
          <>
            <button onClick={handleEditSave} className="save-btn">
              Save
            </button>
            <button onClick={handleCancel} className="cancel-btn">
              Cancel
            </button>
          </>
        ) : (
          <>
            <button onClick={() => setIsEditing(true)} className="edit-btn">
              Edit
            </button>
            <button onClick={handleDelete} className="delete-btn">
              Delete
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default Task;
