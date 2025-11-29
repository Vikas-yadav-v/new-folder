import React, { useState, useEffect } from "react";
import './App.css';

function App() {

//useState
const [task, setTask] = useState("");
const [todos, setTodos] = useState([]);

//useEffect
useEffect(() => {
  async function fetchTodos(){
    try {
      const res = await fetch("https://jsonplaceholder.typicode.com/todos?_limit=5");
      const data = await res.json();
      const formatted = data.map((item) => ({
        id: item.id,
        text: item.title,
      }));
      setTodos(formatted);
      localStorage.setItem("todos", JSON.stringify(formatted));
    } catch (error) {
      console.error("Error fetcking Todos", error);
    }
  }
const savedTodos = JSON.parse(localStorage.getItem("todos"));
if (savedTodos && savedTodos.length > 0) {
  setTodos(savedTodos);
} else {
  fetchTodos();
}
}, []);

//LocalStorage update jab todos change ho
useEffect(() => {
localStorage.setItem("todos", JSON.stringify(todos));
}, [todos]);

//Add new Task
const addTask = () => {
  if (task.trim() === "") return;
  const newTodos = [...todos, { id: Date.now(),
     text:task }];
     setTodos(newTodos);
     setTask("");
};

//Task Delete:
const deleteTask = (id) => {
  const updatedTodos = todos.filter((todo) => todo.id !== id)
  setTodos(updatedTodos);
};

  return (
    <div className="App">
      <h1>📝To-Do List with LocalStorage</h1>
      <div className="input-section">
        <input type="text" placeholder="Enter task..."
        value={task}
        onChange={(e) => setTask(e.target.value)}
        onKeyDown={(e) => setTask === "Enter" && addTask()} />
        <button className="add-btn" onClick={addTask}>Add</button>
          </div>
          <ul className="todo-list">
            {todos.length === 0 && <p className="empty">Loading tasks...</p>}
            {todos.map((todo) => (
              <li key={todo.id} className="todo-item">
                <span className="todo-text">{todo.text}</span>
                <button className="delete-btn" onClick={() => deleteTask(todo.id)}>❌</button>
              </li>
            ))}
          </ul>
    </div>
  );
}

export default App;