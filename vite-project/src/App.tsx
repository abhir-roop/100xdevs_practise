import { useState, useEffect } from "react";
import Counter_App from "./Counter";
import Assignment3 from "./Callback";

function App() {
  return (
    <>
    <Counter_App/>
    <Assignment3/>
    </>
  );

}

export default App;
import {useState,useEffect} from "react";

const Timer=()=>{
  const [sec,setsec]=useState(0);
  useEffect(()=>{
    const interval=setInterval(()=>{
      setsec(prev=>prev+1);
    },1000);
    return ()=>clearInterval(interval);
  },[]);
  return <div>{sec} seconds elapsed</div>
} 
function App(){
  const [currtab,setcurrtab]=useState(1);
  const [tab,settab]=useState({});
  const [load,setload]=useState(true);
useEffect(function(){
    setload(true);
    fetch("https://jsonplaceholder.typicode.com/todos/" + currtab)
    .then(async res=>{
      const json=await res.json();
      settab(json);
      setload(false)
    })
}, [currtab])
  return <div>
    <Greeting name="Alice"/>
    <Timer></Timer>
    <ToggleMessage></ToggleMessage>
    <UserList></UserList>
    <button onClick={function(){
      setcurrtab(1)
    }} style={{color:currtab==1?"red":"black"}}>Todo #1</button>
     <button onClick={function(){
      setcurrtab(2)
    }} style={{color:currtab==2?"red":"black"}}>Todo #2</button>
     <button onClick={function(){
      setcurrtab(3)
    }} style={{color:currtab==3?"red":"black"}}>Todo #3</button>
     <button onClick={function(){
      setcurrtab(4)
    }} style={{color:currtab==4?"red":"black"}}>Todo #4</button>
  <br/>
  {load?"loading..":tab.title}
  </div>
}

const UserList=()=>{
  const [user,setuser]=useState([]);
  const [load,setload]=useState(true);
  useEffect(()=>{
    const fetchData=async()=>{
      try{
        const response=await fetch('https://jsonplaceholder.typicode.com/users');
        const data=await response.json();
        setuser(data);
      }
      catch(err){
        console.log("error fetching data",err);
      }
      finally{
        setload(false);
      }
    }
    fetchData();

  },[]);
  if(load){
    return <div>loading</div>
  }
  return (
    <div>
      <ul>{user.map(u=>(
        <li key={u.id}>{u.name}</li>))}</ul>
    </div>
  );
}
const Greeting=({name})=>{
  return <h1>hello,{name}</h1>
}

const ToggleMessage=()=>{
  const [visi,setvisi]=useState(false);
  return(
    <>
    <button onClick={()=>setvisi(!visi)}>
      Toggle Button
    </button>
    {visi && <p>this is conditonally rendered message</p>}
    </>
  )
}
export default App;