//#region 
import React, { useState } from 'react';
import "../Style.css";

function SetTimeOut_and_async_without_FunctionComponent() {    //function name must be start with a upper case letter.but class component not like this
  const [text, setText] = useState("");
  const [words, setWords] = useState(0);
  const [letters, setLetters] = useState(0);
  const [find,setFind ] = useState(false);
  const [cal, setCal] = useState('');


  const calculation = (e) => {
    setText(e);
    setFind(true);
    console.log("a=>" + e);
    console.log("b=>" + text);
    const word = e.split(/\s+/).filter(Boolean).length;
    const letter = e.split(/\s+/).join("").length;     //arr.filter(Boolean) is the same as writing: arr.filter( function(x) { return Boolean(x); }); 
    
    setWords(word);
    setLetters(letter);
    setCal(<div><span className="redColor">No of words2 = {words}</span> (I am from Inner Function,so it will be displayed before the state updated,if you want to correctly dislay from the inner function use setTimeOut() or async() function see the "With_SetTimeOut_and_Async_Classcomponent.jsx" file)<br></br><span className="redColor">No of letters2 = {letters}</span> (I am from Inner Function,so it will be displayed before the state updated,if you want to correctly dislay from the inner function use setTimeOut() or async() function see the "With_SetTimeOut_and_Async_Classcomponent.jsx" file)</div>);
  };


  return (
    <div><br/><br/>
       whenever you run see the console : <br/><br/>
      <textarea rows={10} cols={60} placeholder="Enter your text" value={text} onChange={(e) => calculation(e.target.value)}></textarea><br />
      {find && <div><span className="redColor">No of words1 = {words}</span> (I am from return statement,so it will be displayed after the state updated)<br /><span className="redColor">No of letters1 = {letters}</span> (I am from return statement,so it will be displayed after the state updated)</div>}
      {find && cal}
    </div>
  );
}

export default SetTimeOut_and_async_without_FunctionComponent;
//#endregion