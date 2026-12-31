import {useState,useMemo} from 'react';
const words=["hi","my","name","is","for","to","random","word"]

const TOTAL_LINES=1000;
const ALL_WORDS=[]
for(let i=0;i<TOTAL_LINES;i++){
    let sentence="";
    for(let j=0;j<words.length;j++){
        sentence+=(words[Math.floor(words.length*Math.random())])
        sentence+=" ";
    }
    ALL_WORDS.push(sentence);
}

function Assignment2(){
    const [sentences,setSentences]=useState(ALL_WORDS);
    const [filter,setFilter]=useState("");
    const filteredSentences=useMemo(()=>{sentences.filter(x=>x.includes(filter))},[filter,setSentences]);
    return (
        <div>
            <input type="text" onChange={(e)=>{
                setFilter(e.target.value)
            }}></input>
            {filteredSentences.map(word=><div>{word}</div>)}
        </div>
    );
}


const Assignment3=()=>{
    const [items,SetItems]=useState([
        {name:'choclates',value:10},
        {name:'Chips',value:23},
        {name:'Onions',value:48},
        {name:'Tomato',value:64},
    ]);

    const totalValue=useMemo(()=>{
        let totalValue=0;
    for(let i=0;i<items.length;i++){
        totalValue+=items[i].value;
    }
    return totalValue;
},[items])
    
    return(
        <>
            <ul>
                {items.map((item,idx)=>(
                    <li key={idx}>{item.name}</li>
                ))}
            </ul>
            <p>Total_Value={totalValue}</p>
        </>
    )

}

export default Assignment3;