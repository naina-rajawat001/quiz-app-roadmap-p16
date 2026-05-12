import { useState , useContext, createContext, useRef, useEffect} from 'react'
import './App.css'
import './index.css'
import questions from './datafile'
import Header from '../components/header'
import Card from '../components/card'
import Footer from '../components/footer'
import Preview from '../components/preview'
export const UserContext = createContext()



function App() {

  const [i, setI] = useState(0)
  const [start, setStart] = useState(false)
  const [userAns, setUserAns] = useState({})
  const [submit , setSubmit] = useState(false)
  const [submittedQues, setSubmittedQues] = useState([])
  const [isCorrect, setIsCorrect] = useState(false)
  const [count, setCount] = useState(0)
  
  const previousbtn = useRef(null)
  const submitBtn = useRef(null)
  const nextbtn = useRef(null)
 
  


  function previous() {  
      setI(prev => (prev > 0 ? prev - 1: 0))
  }

  function next() {
    setI(prev => (prev < questions.length-1 ? prev + 1: questions.length-1))
  }

  function handleStart () {
    setStart(true)
  }

  function detectAns(event) {
      setUserAns(prev => ({...prev, [i]: event.target.value }))       
      console.log(userAns)
  }


  const handleSubmit = (event)=> {
    const currentAns = userAns[i]
    const hasAnswed = currentAns? true: false
    const checkAnsIsRorW = currentAns == questions[i].ans
    setCount(prev => (checkAnsIsRorW ? prev + 1 : prev))
    setSubmit(hasAnswed)
    if(hasAnswed) {
      setSubmittedQues(prev => ([...prev, i]))
    } 
    setIsCorrect(()=> (checkAnsIsRorW))
  }

  function handleStartAgain () {
    setCount(0)
    setStart(true)
    setI(0)
    setUserAns({})
    setSubmittedQues([])
  }
  return (
    <>
    <UserContext.Provider value={{i, start, handleStart , previous, next, userAns,handleSubmit, detectAns, submit , previousbtn, submitBtn, nextbtn, isCorrect, submittedQues, count,handleStartAgain}}>
        <Header />
        {submittedQues.includes(questions.length-1) ? 
          <Preview />
          : 
          <Card />
        }
        <Footer />
    </UserContext.Provider>
        
    </>
  )
}

export default App
