import { useState,useCallback } from "react";
import ReactDOM from "react-dom/client";
import Memo_Inner from "./Memo_Inner";


const App = () => {
  const [count, setCount] = useState(0);
  const [count2, setCount2] = useState(0);
  const [list, setList] = useState(["list 1", "list 2"]);

    //This is Nonmemoized callback function
  const increment1 = () => {
    setCount((c) => c + 1);
  };


  //This is memoized callback function
  const increment2 = useCallback(()=>{                    //see the console and try this(this lines of code is correct)
    setCount2((c) => c + 1);
  },[]);

  
  //This is Nonmemoized callback function
  // const increment2 = ()=>{                             //see the console and try this(this lines of code is wrong)-->this time when you click the increment 1 button children render will happen,because you defined the nonmemoized function(without callback)
  //   setCount2((c) => c + 1);
  // };


  return (
    <>
     {console.log("%c parent render","color:red;")}
      <h1 style={{color:"red"}}>Memo.js</h1><h4>see the console</h4>
      <div className={"a"} >
        Count 1 : {count}&nbsp;&nbsp;
        <button onClick={increment1}>increment 1</button>
        <h5>here,child render should not be happen when you click the increment2 button,see the console</h5>
        <h5>child render will happen only once when any child component props are changed otherwise it wont happen</h5>
        <h5>parent render always happen</h5>
        <h5>when you pass a function(For Ex : increment 2) to the child component,that function should be callback() function.</h5>
      </div>

      <Memo_Inner list={list} empty={"I am from Empty Property"} count2={count2} increment2={increment2} />
    </>
  );
};

export default App;