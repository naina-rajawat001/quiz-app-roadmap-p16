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

  function isStart() {
    setStart(true)
    console.log(start)
  }

  function next() {
    setI(prevI => (prevI < questions.length-1 ? prevI + 1 : questions.length-1 ))
    console.log(i)
  }

  function previous() {
    setI(prevI => (prevI > 0 ? prevI - 1 : 0 ))
      console.log(i)
  }

  function handleSubmit() {
    console.log
  }
  return (
    <>
    <UserContext.Provider value={{start, isStart, next, previous, i}}>
        <Header />
        <Card />
    </UserContext.Provider>
        
    </>
  )
}

export default App
