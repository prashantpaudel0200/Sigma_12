import { useState } from "react";
import { v4 as uuidv4 } from 'uuid';
import './TodoList.css'; // Make sure to import your CSS file

export default function TodoList() {
    let [todos, setTodos] = useState([{ task: "Drink Water", id: uuidv4() }]);
    let [newTodo, setNewTodo] = useState("");

    let addNewTask = () => {
        if (newTodo.trim() === "") return; // Prevents empty tasks
        setTodos([...todos, { task: newTodo, id: uuidv4() }]);
        setNewTodo("");
    };

    let updateTodoValue = (event) => {
        setNewTodo(event.target.value);
    };

    return (
        <div className="todo-wrapper">
            <div className="todo-card">
                <h1 className="todo-header">My Tasks</h1>
                
                <div className="input-group">
                    <input
                        className="todo-input"
                        placeholder="Add a task..."
                        name="Todo"
                        value={newTodo}
                        onChange={updateTodoValue}
                        onKeyDown={(e) => e.key === 'Enter' && addNewTask()}
                    />
                    <button className="add-btn" onClick={addNewTask}>
                        Add Now
                    </button>
                </div>

                <hr className="divider" />

                <h2 className="list-title">Tasks To Do ({todos.length})</h2>
                
                <ul className="todo-list">
                    {todos.map((todo) => (
                        <li className="todo-item" key={todo.id}>
                            <span className="task-text">{todo.task}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}
