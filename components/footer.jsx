import {useState, useContext, useEffect, useRef} from 'react'
import { UserContext } from '../src/App.jsx'
import '../css/footer.css'
import questions from '../src/datafile.js'


export default function Footer() {
    
    const { start,i, handleStart, previous, next, handleSubmit, submit, previousbtn, submitBtn, nextbtn, submittedQues,handleStartAgain} = useContext(UserContext)
   
    

    return (
        submittedQues.includes(questions.length-1) ? 
        <>
            <footer className='footer center'>
                <button  onClick={handleStartAgain}>Start again</button>
            </footer>
        </>
        :
        <>
            {  start == true? 
                (<footer className='footer'>
                    <button ref={previousbtn} onClick={previous} disabled = { i == 0}><i className="fa-solid fa-angle-left"></i> Previous</button>
                    <button ref={submitBtn} onClick={handleSubmit} disabled={submittedQues.includes(i)}>Submit</button>
                    <button ref={nextbtn} onClick={next} disabled = {!submittedQues.includes(i) || i == questions.length-1}>Next<i className="fa-solid fa-angle-right"></i></button>
                </footer>)
                :
                (<footer className='footer center'>
                    <button onClick={handleStart}>Start Game</button>
                </footer>)
            }
        </>
            
       
    )
}