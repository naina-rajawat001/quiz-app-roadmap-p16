import '../css/card.css'
import questions from '../src/datafile'
import {useState, useContext, useEffect} from 'react'
import { UserContext } from '../src/App.jsx'
import Footer from '../components/footer'

export default function Card() {


    const {start, isStart, i} = useContext(UserContext)
    const [userAns , setUserAns] = useState("")
    
    const detectUserAns = (event) => {
        setUserAns(event.target.value)
    }

   
    const option = questions[i].options.map((el) => {
        

        return (
            <div className='option' key={el}>
                <label htmlFor={el}>{el}</label>
                <input id={el}  type='radio' value={el} name="radio" checked= {userAns === el} onChange={detectUserAns}/>
            </div>
        )
        
})

    return (
        start == true ? 
        <>
            <section className="card">
                <h1>{questions[i].ques}</h1>
                <form>
                    {option}
                </form>
            </section>
            <Footer selectesAns = {userAns}/>
        </>
      
        :
        <>
            <section >
                <ul className='instructions'>
                    <li>This quiz consists of [X] multiple-choice questions.</li>
                    <li> You have [X] minutes to complete the quiz. A timer will be displayed.</li>
                    <li>Select one answer per question. Once you click "Next" or submit an answer, you cannot change it.</li>
                    <li>Use the "Next" button to move to the next question.</li>
                    <li>You will receive [X] points for each correct answer. score will increase immediately </li>
                    <li> Your final score will be displayed immediately upon completion.</li>
                </ul>
            </section>
            <Footer />
        </>
        
  
    )
}