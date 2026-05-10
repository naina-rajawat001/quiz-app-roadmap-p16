import {useState, useContext} from 'react'
import { UserContext } from '../src/App.jsx'
import '../css/footer.css'


export default function Footer() {
    
    const { start,i, handleStart, previousbtn , previous, next} = useContext(UserContext)


    return (
        start == true
        ? 
        <footer className='footer'>
            <button ref={previousbtn} onClick={previous}><i className="fa-solid fa-angle-left"></i> Previous</button>
            <button>Submit</button>
            <button onClick={next}>Next<i className="fa-solid fa-angle-right"></i></button>
        </footer>
        :
        <footer>
            <button className='start-btn' onClick={handleStart}>Start Game</button>
        </footer>
       
    )
}