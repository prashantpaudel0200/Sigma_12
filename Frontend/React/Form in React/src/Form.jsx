import { useState } from "react"

export default function Form(){
    let [formData, setFormData ] = useState({
        fullName: "",
        username: "",
    });

    let handleInputChange = (event)=>{
        let fieldname = event.target.name;
        let fieldValue = event.target.value;
        
        setFormData((currData)=>{
            currData[fieldname] = fieldValue;
            return {...currData,
                [fieldname]: fieldValue
            };
        });

    };

    let handleSubmit = (event)=>{
        event.preventDefault();
        console.log(formData);
        setFormData({
            fullName: "",
            username: "",
        });
    };
    

    // let [fullName, setFullName] = useState("");
    // let [username, setUsername] = useState("");

    // let handleNameChange = (event)=>{
    //     setFullName(event.target.value);
    // }

    // let handleUsername = (event)=>{
    //     setUsername(event.target.value);
    // }

    return (
        <div>
             <form onSubmit={handleSubmit}>
                <label htmlFor="fullname">Full Name:</label><br></br><br></br>
                <input 
                    placeholder="Enter your full name" 
                    type="text"
                    value={formData.fullName} 
                    onChange={handleInputChange}
                    id="fullName"
                    name="fullName"
                    ></input>
                <br></br><br></br>
                <label htmlFor="username">username:</label><br></br><br></br>
                <input 
                    placeholder="Username" 
                    type="text"
                    value={formData.username} 
                    onChange={handleInputChange}
                    id="username"
                    name="username"
                    ></input>
                <button>Submit</button>
            </form>
        </div>
    )
}