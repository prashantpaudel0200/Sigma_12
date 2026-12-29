import { use, useState } from "react"
export default function TodoList(){
    let [todos, setTodos] = useState(["Sample Task"]);
    return(
        <div>
            <input placeholder="Add a task" name="Todo"></input>
            <button>Add Now</button>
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