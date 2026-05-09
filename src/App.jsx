import { useState , useContext, createContext} from 'react'
import './App.css'
import './index.css'
import questions from './datafile'
import Header from '../components/header'
import Card from '../components/card'

export const UserContext = createContext()


function App() {

  const [start, setStart] = useState(false)
  const [i, setI] = useState(0)
  const [userAns , setUserAns] = useState("")
  const [isSubmit, setSubmit] = useState(false)
  const [count, setCount] = useState(0)


  function isStart() {
    setStart(true)
    console.log(start)
  }


  function previous() {
    setI(prevI => (prevI > 0 ? prevI - 1 : 0 ))
      console.log(i)
  }

  function next() {
    setSubmit(false)
    setI(prevI => (prevI < questions.length-1 ? prevI + 1 : questions.length-1 ))
   
    console.log(i)
  }
    
    
  const detectUserAns = (event) => {
      setUserAns(event.target.value)
  }

  const handleSubmit = (event) => {
      setSubmit(true)
      console.log(userAns)
      const isCorrect = (userAns === questions[i].ans ? true : false) 
      setCount(prev => (isCorrect ? prev + 1 : prev))
      console.log(isCorrect)
      document.getElementById(`${userAns}`).style.backgroundColor = isCorrect? "green" : "red"                                                                                                                                                                        
      document.getElementById(`${questions[i].ans}`).style.backgroundColor = "green"

  }

    let disable = isSubmit ? true : false
  
   


  return (
    <>
    <UserContext.Provider value={{start,i, userAns, isSubmit, disable ,count, isStart, next, previous, detectUserAns, handleSubmit}}>
        <Header />
        <Card />
    </UserContext.Provider>
        
    </>
  )
}

export default App
