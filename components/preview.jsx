import questions from "../src/datafile"
import {useState, useContext} from 'react'
import { UserContext } from '../src/App.jsx'
import "../css/preview.css"

export default function Preview() {
    const {userAns, count} = useContext(UserContext)

    const question = questions.map(q => {
        let styleclass = ""

        if(q.ans == userAns[q.id]) {   
            styleclass = "correct"
        }else {
            styleclass = "wrong"
        }

        return(
            <div className={`previewques ${styleclass}`}>
                <h2>{q.ques}</h2>
                <div key = {q.id} className="ans">
                    
                    <span>Your Ans: {userAns[q.id]}</span>
                    {styleclass == "wrong" && <span>Original Ans: {q.ans}</span>}
                </div>
            </div>
        )
        
    })
    return(
        <div className='preview'>
            <h1>Your Score</h1>
            <h2>{count} / {questions.length}</h2>
            <hr></hr>
            {question}
        </div>
        
    )
}