import { useState } from "react"
export default function CommentsForm() {

    let init = {
        username: "",
        message: "",
        rating: 5,
    };

    let [formData, setData] = useState(init);


    let handleInputChange = (event)=>{
        let fieldname = event.target.name;
        let fieldValue = event.target.value;  
        setData((currData)=>{
            currData[fieldname] = fieldValue;
            return {...currData,
                [fieldname]: fieldValue
            };
        });
    };
        let handleSubmit = (event)=>{
        event.preventDefault();
        console.log(formData);
        setData(init);
    };



    return (
        <div>
            <h3>Give some comments</h3>
            <form onSubmit={handleSubmit}>
                <label htmlFor="username">Username: </label>
                <input
                 type="text" 
                 name="username" 
                 placeholder="Enter your name" 
                 value={formData.username}
                 onChange={handleInputChange}
                 /><br></br><br></br>
                <label htmlFor="message">Type your message here: </label>
                <textarea placeholder="your opinion matters" onChange={handleInputChange} name="message" value={formData.message}></textarea><br></br><br></br>
                <label htmlFor="rating">Rating  </label>
                <input type="number" max={5} min={1} onChange={handleInputChange} value={formData.rating} name="rating"/><br></br><br></br>
                <button>Add Comment!</button>
            </form>
        </div>
    )
}