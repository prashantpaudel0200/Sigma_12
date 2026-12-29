import { useState } from "react"

export default function LudoBoard(){
    let [moves, setMove] = useState({blue: 0, yellow: 0, green: 0, red: 0 });
    let updateBlue= ()=>{
        setMove((prevMove) =>{
            return {...prevMove, blue: moves.blue + 1}
        })
    }
    let updateYellow = ()=>{
        setMove((prevMove)=>{
            return { ...prevMove, yellow: moves.yellow + 1}
        })
    }
    let updateGreen = ()=>{
        setMove((prevMove)=>{
            return{ ...prevMove, green: moves.green+1}
        })
    }
    let updateRed = ()=>{
        setMove((prevMove)=>{
            return{ ...prevMove, red: moves.red+1}
        })
    }    
    return(
        <div>
            <p>Game Begains</p>
            <div className="board">
                <p>Blue Moves = {moves.blue}</p>
                <button style={{backgroundColor: "blue", height: "10vh", width: "10vh", border: "1px solid white"}} onClick={updateBlue}>+1</button>
                <p>Yellow Moves = {moves.yellow} </p>
                <button style={{backgroundColor: "yellow", height: "10vh", width: "10vh", border: "1px solid white"}} onClick={updateYellow}>+1</button>
                <p>Green Moves = {moves.green} </p>
                <button style={{backgroundColor: "Green", height: "10vh", width: "10vh", border: "1px solid white"}} onClick={updateGreen}>+1</button>
                <p>Red Moves = {moves.red}</p>
                <button style={{backgroundColor: "red", height: "10vh", width: "10vh", border: "1px solid white"}} onClick={updateRed}>+1</button>
            </div>
        </div>
    )
}