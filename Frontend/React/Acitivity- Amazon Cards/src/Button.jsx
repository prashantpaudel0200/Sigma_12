export default function Button(){
    return(
        <div>
            <button onClick={printHello}>Click Me!</button>
            <p onMouseOver={printhover}>Lorem ipsum dolor sit amet consectetur adipisicing elit. Tenetur laudantium ullam rem. Corporis tempore delectus autem laborum! Sunt consectetur, mollitia quos ipsam architecto laudantium harum exercitationem tempore incidunt ipsum itaque.</p>
        </div>
    )
}

function printHello(event){
    console.log("Hello World");
    console.log(event);
}
function printhover(){
    console.log("Hover GARYO HAII");
}