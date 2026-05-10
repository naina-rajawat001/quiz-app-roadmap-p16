import { useState , useContext, createContext, useRef, useEffect} from 'react'
import './App.css'
import './index.css'
import questions from './datafile'
import Header from '../components/header'
import Card from '../components/card'

export const UserContext = createContext()


function App() {

  const [i, setI] = useState(0)
  const [start, setStart] = useState(false)

  const previousbtn = useRef()
    if (i == 0) {
        previousbtn.disableb = true
    }
  
  function previous() {  
      setI(prev => (prev > 0 ? prev - 1: 0))
  }

  function next() {
    setI(prev => (prev < questions.length-1 ? prev + 1: questions-1))
  }

  function handleStart () {
    setStart(true)
  }

  return (
    <>
    <UserContext.Provider value={{i, start, handleStart, previousbtn , previous, next}}>
        <Header />
        <Card />
    </UserContext.Provider>
        
    </>
  )
}

export default App
