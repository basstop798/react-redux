import React from 'react';
import { Provider } from 'react-redux';
import store from './redux/store';
import './App.css';
import Header from './header';
import AddTask from './components/AddTask';
import ListTask from './components/ListTask';

function App() {
  return (
    <Provider store={store}>
      <div className="App">
        <Header />
        <div className="todo-container">
          <AddTask />
          <ListTask />
        </div>
      </div>
    </Provider>
  );
}

export default App;
