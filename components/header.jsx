import questions from "../src/datafile"
import '../css/header.css'


export default function Header() {
    
    const progress = `${(100 / questions.length)}`
    const progressStyling = {
        width: `${progress}%`, 
        maxWidth:'81%',
        backgroundColor: "#657868",
        borderRadius: "6px",
        color: "#657868",
        padding: "10px"

    }

    
    return(
        <>
            {/* <h1 className="app-name">Quiz App</h1> */}
            <header>
                <nav className="headerdiv">
                    <div className="progress" style={progressStyling}>g</div>
                    <p> of {questions.length}</p>
                </nav>
                <div role = "score" className="scorebox">
                    <p>Score: </p>
                </div>
               
            </header>
        </>
        
    )
}

    


    

