import '../css/card.css'
import questions from '../src/datafile'


export default function Card() {


    const option = questions[0].options.map((el) => (
        <div className='option'>
            <label>{el}</label>
            <input type='radio' value={el} name="radio"/>
        </div>
    ))
    return (
        <section className="card">
            <h1>{questions[0].ques}</h1>
            <form>
                {option}
            </form>
        </section>
    )
}