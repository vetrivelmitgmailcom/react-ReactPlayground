//  getSnapshotBeforeUpdate(prevProps, prevState) in Class Lifecycle
import { useState, useEffect, useRef } from "react";
import ReactDOM from "react-dom/client";

export default function UseRef3() {
  const [inputValue, setInputValue] = useState("");
  const [inputValue2, setInputValue2] = useState("");
  const previousInputValue = useRef("");

  useEffect(() => {
    console.log("useEffect");
    previousInputValue.current = inputValue;                   //  It is similar to  getSnapshotBeforeUpdate(prevProps, prevState)
  }, [inputValue]);

  return (
    <>
     <center>
      <input
        type="text"
        value={inputValue}
        onChange={(e) => {setInputValue(e.target.value);console.log("return")}}
      />
      <h2>Current Value: {inputValue}</h2>
      <h2>Previous Value: {previousInputValue.current}</h2>
      </center>
    </>
  );
}

