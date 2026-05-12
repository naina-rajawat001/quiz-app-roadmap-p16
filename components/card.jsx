import '../css/card.css'
import questions from '../src/datafile'
import {useState, useContext, useEffect} from 'react'
import { UserContext } from '../src/App.jsx'
import Footer from '../components/footer'

export default function Card() {

    const {start, i, userAns, detectAns, submittedQues, isCorrect, count} = useContext(UserContext)

    
   
    const option = questions[i].options.map((option) => {

        let statusClass = null


        if (submittedQues.includes(i)){

            if(option == questions[i].ans) {
                statusClass = "correct"
            }else if(userAns[i] == option && !isCorrect){
                statusClass = "incorrect"
            }

        }

        return (
            <div className={`option ${statusClass}`}  key={option}  name={option}>
                <label htmlFor={option} disabled = {submittedQues.includes(i)}>{option}
                    <input id={option}  type='radio' name="radio" value={option} checked={userAns[i] == option} onChange={detectAns}  disabled={submittedQues.includes(i)}/>
                </label>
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
            </>

            :
            <>
                <section >
                    <ul className='instructions'>
                        <li>This quiz consists of {questions.length} multiple-choice questions.</li>
                        <li>Select one answer per question. Once you click "Next" or submit an answer, you cannot change it.</li>
                        <li>Use the "Next" button to move to the next question.</li>
                        <li>You will receive 1 points for each correct answer. score will increase immediately </li>
                        <li> Your final score will be displayed immediately upon completion.</li>
                    </ul>
                </section>
            </>
      
  
    )
}