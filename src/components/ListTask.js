import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setFilter } from '../redux/todoActions';
import Task from './Task';
import './ListTask.css';

function ListTask() {
  const dispatch = useDispatch();
  const tasks = useSelector((state) => state.tasks);
  const filter = useSelector((state) => state.filter);

  const getFilteredTasks = () => {
    switch (filter) {
      case 'done':
        return tasks.filter((task) => task.isDone);
      case 'notDone':
        return tasks.filter((task) => !task.isDone);
      default:
        return tasks;
    }
  };

  const filteredTasks = getFilteredTasks();

  return (
    <div className="list-task-container">
      <div className="filter-buttons">
        <button
          className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
          onClick={() => dispatch(setFilter('all'))}
        >
          All Tasks ({tasks.length})
        </button>
        <button
          className={`filter-btn ${filter === 'notDone' ? 'active' : ''}`}
          onClick={() => dispatch(setFilter('notDone'))}
        >
          Not Done ({tasks.filter((t) => !t.isDone).length})
        </button>
        <button
          className={`filter-btn ${filter === 'done' ? 'active' : ''}`}
          onClick={() => dispatch(setFilter('done'))}
        >
          Done ({tasks.filter((t) => t.isDone).length})
        </button>
      </div>

      <div className="tasks-list">
        {filteredTasks.length > 0 ? (
          filteredTasks.map((task) => <Task key={task.id} task={task} />)
        ) : (
          <p className="no-tasks">
            {filter === 'all'
              ? 'No tasks yet. Add one to get started!'
              : `No ${filter === 'done' ? 'completed' : 'pending'} tasks.`}
          </p>
        )}
      </div>
    </div>
  );
}

export default ListTask;
