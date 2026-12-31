import { useState } from "react"

export default function Form(){
    let [fullName, setFullName] = useState("");
    let [username, setUsername] = useState("");

    let handleNameChange = (event)=>{
        setFullName(event.target.value);
    }

    let handleUsername = (event)=>{
        setUsername(event.target.value);
    }

    return (
        <div>
             <form>
                <label htmlFor="fullname">Full Name:</label><br></br><br></br>
                <input 
                    placeholder="Enter your full name" 
                    type="text"
                    value={fullName} 
                    onChange={handleNameChange}
                    id="fullName"
                    ></input>
                <br></br><br></br>
                <label htmlFor="username">Full Name:</label><br></br><br></br>
                <input 
                    placeholder="Username" 
                    type="text"
                    value={username} 
                    onChange={handleUsername}
                    id="username"
                    ></input>
                <button>Submit</button>
            </form>
        </div>
    )
}