import {useState,useRef,useEffect } from "react";
import ReactDOM from "react-dom/client";
export default function UseRef2() {
  var inputElement = useRef(null);


  //  var inputElement = useRef({value:10,disabled:true,type:"password"});  
  //  <input ref={inputElement} value={inputElement.current.value} type={inputElement.current.type} disabled={inputElement.current.disabled}/>

  const assignDefault = () => {
    inputElement.current.value=10;
    inputElement.current.disabled=true;
    inputElement.current.type="text";
  };

  
const focusInput = () => {
    console.log(inputElement.current);                              //inputElement.current return the full input tag(<input />) with respective properties.
    inputElement.current.disabled=false;
    inputElement.current.focus(); 
    inputElement.current.value="2023-03-18";
    inputElement.current.type="date";
  };


useEffect(()=>{  
  console.log(inputElement.current); 
  assignDefault();               //function cant be declare insiide the useEffect(),if you want to use a function insiide the useEffect(),we can calll that function which is declare outside the useEffect().
},[]);



  return (
    <>
     <center>
      <input ref={inputElement}/>
      <button onClick={focusInput}>Focus Input</button>
      </center>
    </>
  );
}
