import Header from "./Components/Header.jsx";
import UserInput from "./Components/UserInput.jsx";
import {useState} from "react";
import Results from "./Components/Results.jsx";

function App() {

    const [userInput, setUserInput] = useState({
        initialInvestment: 1000,
        annualInvestment: 1200,
        expectedReturn: 6,
        duration: 10
    });

    const isInputValid = Object.values(userInput).every(value => value >= 0);

    function handleInputChange(inputIdentifier, newValue) {
        setUserInput((prevValue) => ({
            ...prevValue,
            [inputIdentifier]: +newValue
        }));
    }

    return (
        <>
            <Header />
            <UserInput onChange={handleInputChange} userInput={userInput}/>
            {!isInputValid && <p style={{color: 'red', textAlign: 'center'}}>Please enter valid (non-negative) input values.</p>}
            {isInputValid && <Results input={userInput}/>}
        </>
    )
}

export default App
