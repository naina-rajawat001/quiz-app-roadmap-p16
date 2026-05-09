import {useState, useContext} from 'react'
import { UserContext } from '../src/App.jsx'
import '../css/footer.css'


export default function Footer() {
    
    const { start,i, userAns, isSubmit, disable , isStart, next, previous, detectUserAns, handleSubmit} = useContext(UserContext)


    return (
        start == true
        ? 
        <footer className='footer'>
            <button onClick={previous}><i className="fa-solid fa-angle-left"></i> Previous</button>
            <button onClick={handleSubmit} disabled= {disable}>Submit</button>
            <button onClick={next}>Next<i className="fa-solid fa-angle-right"></i></button>
        </footer>
        :
        <footer>
            <button className='start-btn' onClick={isStart}>Start Game</button>
        </footer>
       
    )
}