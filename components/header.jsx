import questions from "../src/datafile"
import '../css/header.css'
import {useState, useContext} from 'react'
import { UserContext } from '../src/App.jsx'

export default function Header() {
    const { start, isStart, i , count} = useContext(UserContext)

    const progress = `${(87 / questions.length)*i+1}`
    const progressStyling = {
        width: `${progress}%`,
        maxWidth: '85%',
        backgroundColor: "#657868",
        borderRadius: "6px",
        color: "#657868",
        padding: "5px",

    }
    

    
    return (
    
            start == true ? 
            <header>
                <nav className="headerdiv">
                    <div className="progress" style={progressStyling}>g</div>
                    <p> {i+1} of {questions.length}</p>
                </nav>
                <div role = "score" className="scorebox">
                    <p>Score: {count}</p>
                </div>    
            </header>
            :
            <h1 className="app-name">Quiz App</h1>
      
    

    )
}

    


    

