import { useState , useContext, createContext} from 'react'
import './App.css'
import './index.css'
import Header from '../components/header'
import Card from '../components/card'
import Footer from '../components/footer'
const UserContext = createContext()


function App() {

  return (
    <>
      {/* <UserContext.Provider> */}
        <Header />
        {/* <Card /> */}
        {/* <Footer /> */}
      {/* </UserContext.Provider> */}
    </>
  )
}

export default App
