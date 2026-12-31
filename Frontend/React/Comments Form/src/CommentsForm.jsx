import { useState } from "react"
export default function CommentsForm() {

    let [formData, setData] = useState({
        username: "",
        message: "",
        rating: 5,
    });


    return (
        <div>
            <h3>Give some comments</h3>
            <form>
                <input type="text" name="username" placeholder="Enter your name" value={formData.username}/><br></br><br></br>
                <textarea name="message" value={formData.message}></textarea>

                <fieldset>
                    <legend>Give a rating:</legend>

                    <div>
                        <input type="radio" name="rating" value="1" />
                        <label for="rating-1">1</label>
                    </div>

                    <div>
                        <input type="radio" name="rating" value="2" />
                        <label for="rating-2">2</label>
                    </div>

                    <div>
                        <input type="radio" name="rating" value="3" />
                        <label for="rating-3">3</label>
                    </div>
                </fieldset>
                <button>Add Comment!</button>
            </form>
        </div>
    )
}