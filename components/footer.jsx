import {useState, useContext} from 'react'
import { UserContext } from '../src/App.jsx'
import '../css/footer.css'


export default function Footer({selectesAns}) {
    
    const { start, isStart, next, previous, i } = useContext(UserContext)
    const handleClick = (event) => {
        console.log(selectesAns)
    }
  

    return (
        start == true
        ? 
        <footer className='footer'>
            <button onClick={previous}><i className="fa-solid fa-angle-left"></i> Previous</button>
            <button onClick={handleClick}>Submit</button>
            <button onClick={next}>Next<i className="fa-solid fa-angle-right"></i></button>
        </footer>
        :
        <footer>
            <button className='start-btn' onClick={isStart}>Start Game</button>
        </footer>
       
    )
}