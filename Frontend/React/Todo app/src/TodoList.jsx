import { use, useState } from "react"
export default function TodoList(){
    let [todos, setTodos] = useState(["Sample Task"]);
    let [newTodo, setNewTodo] = useState("");
    let addNewTask = ()=>{
        setTodos([...todos, newTodo]);
        setNewTodo("");
    }
    let updateTodoValue = (event)=>{
        setNewTodo(event.target.value);

    }
    return(
        <div>
            <input placeholder="Add a task" name="Todo" value={newTodo} onChange={updateTodoValue}></input>
            <button onClick={addNewTask}>Add Now</button>
            <br></br><br></br><br></br>
            <hr></hr>
            <h2>Task To do: </h2>
            <ul>
                {todos.map((todo)=>(
                        <li>{todo}</li>
                ))}
            </ul>
        </div>
    )
}