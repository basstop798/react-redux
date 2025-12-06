import React from 'react';
import { Provider } from 'react-redux';
import store from './redux/store';
import './App.css';
import AddTask from './components/AddTask';
import ListTask from './components/ListTask';

function App() {
  return (
    <Provider store={store}>
      <div className="App">
       
        <div className="todo-container">
          <AddTask />
          <ListTask />
        </div>
      </div>
    </Provider>
  );
}

export default App;
