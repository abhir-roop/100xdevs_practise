import {useState,useMemo} from "react";

function Counter_App(){
    const [counter,setCounter]=useState(0);
    const [inputValue,setInputValue]=useState(1);
    let count=useMemo(()=>{
        let count=0;
    for(let i=1;i<=inputValue;i++){
        count+=i;
    }
    return count;
},[inputValue]);
    return(
        <div>
            <input onChange={function(e){
                setInputValue(Number(e.target.value));
            }}placeholder="find the sum from 1 to n" type="number"></input>
            <br>
             </br>
            Sum from 1 to {inputValue} is {count}
           
            <button onClick={()=>{
                setCounter(counter+1);
            }}>counter {counter}</button>
        </div>
    );
}

export default Counter_App;