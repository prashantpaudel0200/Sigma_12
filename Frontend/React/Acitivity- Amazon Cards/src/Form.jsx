export default function Form(){
    return(
        <form onSubmit={handleSubmit}>
            <input placeholder="Write something" />
            <button >Submit</button>
        </form>
    )
}

function handleSubmit (event){
    event.preventDefault();
    console.log("Form Was summited")
}