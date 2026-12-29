import { useState } from "react";
import { v4 as uuidv4 } from 'uuid';
import './TodoList.css'; // Make sure to import your CSS file

export default function TodoList() {
    let [todos, setTodos] = useState([{ task: "Drink Water", id: uuidv4(), isDone: false }]);
    let [newTodo, setNewTodo] = useState("");

    let addNewTask = () => {
        if (newTodo.trim() === "") return; // Prevents empty tasks
        setTodos((prevsTodos)=>{
            return [...prevsTodos, { task: newTodo, id: uuidv4(), isDone: false }]
        });
        setNewTodo("");
    };

    let updateTodoValue = (event) => {
        setNewTodo(event.target.value);
    };
    let styles = {
     "color": "rgb(244, 7, 7)",
    };

    let deleteTodo = (id)=>{
        setTodos(todos.filter((todo) => todo.id != id));
    }
    let markAllDone = () =>{
        setTodos((prevsTodo)=> prevsTodo.map((todo)=>{
            return { ...todo, isDone: true}
        })
    )};
    let markAllNotDone = ()=>{
       setTodos((prevsTodo)=> prevsTodo.map((todo)=>{
            return { ...todo, isDone: false}
        })
    )}
    let uppcaseOne = (id) => {
        setTodos(
            (prevsTodo)=>{
               return prevsTodo.map((todo)=>{
                    if(todo.id == id){
                        return {
                            ...todo,
                            task: todo.task.toUpperCase(),
                        }
                    } else{
                        return todo;
                    }
                })
            }
        )
    };
    let isCompleted = (id) =>{
        setTodos( (prevs)=>{
            return prevs.map((todo)=>{
                if(todo.id == id){
                    return{
                        ...todo,
                        isDone: true,
                    }
                 } else{
                        return todo;
                    }
            })})
    }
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
                            <span className="task-text" 
                            style={todo.isDone? {textDecoration: "line-through"} : {} }
                            >{todo.task}</span>
                            &nbsp;  &nbsp;  &nbsp; 
                            <i className="fa-solid fa-circle-minus" style={styles} onClick={()=>deleteTodo(todo.id)}></i>
                            <i className="fa-solid fa-u" style={styles} onClick={()=>uppcaseOne(todo.id)}></i>
                            <i class="fa-regular fa-square-check" style={styles} onClick={()=> isCompleted(todo.id)}></i>
                        </li>
                    ))}
                </ul>
                <br></br>
                <div className="btnss">
                    <button className="add-btn" onClick={markAllNotDone}>Mark All Remaning</button>
                     <button className="add-btn" onClick={markAllDone}>Mark All Done</button>
                </div>
                
            </div>
        </div>
    );
}
